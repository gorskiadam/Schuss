// Network transports for multiplayer rooms. Star topology: one host, up to 3 guests.
//  - PeerTransport: WebRTC data channels via PeerJS (the free public PeerJS server only introduces the peers).
//  - LocalTransport: BroadcastChannel between tabs of the same browser (offline testing, `?net=local`).
import type { DataConnection, Peer as PeerT } from 'peerjs';

export type NetMsg = { k: string; [key: string]: unknown };

export interface TransportEvents {
  /** a link (guest side: the host; host side: a guest) is open */
  onLink: (link: string) => void;
  onLinkClosed: (link: string) => void;
  onMessage: (link: string, msg: NetMsg) => void;
  /** fatal / status problems: 'taken' (room code in use), 'no-room', 'network', 'unsupported' */
  onProblem: (kind: 'taken' | 'no-room' | 'network' | 'unsupported', detail?: string) => void;
}

export interface Transport {
  send(link: string, msg: NetMsg): void;
  links(): string[];
  close(): void;
}

const PREFIX = 'schuss-mp-v1-';

// ------------------------------------------------------------------ PeerJS
type PeerCtor = typeof import('peerjs').Peer;
let peerLib: Promise<PeerCtor> | null = null;
function loadPeer(): Promise<PeerCtor> {
  peerLib ??= import('peerjs').then((m) => m.Peer);
  return peerLib;
}

class PeerTransport implements Transport {
  private peer: PeerT | null = null;
  private conns = new Map<string, DataConnection>();
  private closed = false;
  private retry = 0;
  private timer = 0;

  constructor(private code: string, private isHost: boolean, private ev: TransportEvents) {
    void this.boot();
  }

  private async boot() {
    let Peer: PeerCtor;
    try {
      Peer = await loadPeer();
    } catch {
      this.ev.onProblem('network', 'peerjs');
      return;
    }
    if (this.closed) return;
    const peer = this.isHost ? new Peer(PREFIX + this.code, { debug: 0 }) : new Peer({ debug: 0 });
    this.peer = peer;
    peer.on('open', () => {
      this.retry = 0;
      if (!this.isHost) this.dial();
    });
    peer.on('connection', (c) => {
      if (!this.isHost) return c.close();
      this.adopt(c);
    });
    peer.on('disconnected', () => {
      // lost the signalling server: existing data channels keep working, but reconnect for new joins
      if (!this.closed && !peer.destroyed) setTimeout(() => !this.closed && !peer.destroyed && peer.reconnect(), 1500);
    });
    peer.on('error', (err) => {
      const type = (err as { type?: string }).type ?? '';
      if (this.closed) return;
      if (type === 'unavailable-id') {
        // the room code is still registered (e.g. the host just reloaded): retry for a while
        peer.destroy();
        this.retry++;
        if (this.retry > 12) this.ev.onProblem('taken');
        else this.timer = window.setTimeout(() => void this.boot(), 1500);
      } else if (type === 'peer-unavailable') {
        // host not there (yet): keep knocking
        this.retry++;
        if (this.retry === 6) this.ev.onProblem('no-room');
        this.timer = window.setTimeout(() => this.dial(), 1500);
      } else if (type === 'browser-incompatible') {
        this.ev.onProblem('unsupported');
      } else if (type === 'network' || type === 'server-error' || type === 'socket-error' || type === 'socket-closed') {
        this.ev.onProblem('network', type);
        peer.destroy();
        this.timer = window.setTimeout(() => void this.boot(), 3000);
      }
    });
  }

  /** guest: connect (or reconnect) to the host */
  private dial() {
    if (this.closed || !this.peer || this.peer.destroyed || this.peer.disconnected) return;
    if (this.conns.size) return;
    const c = this.peer.connect(PREFIX + this.code, { serialization: 'json', reliable: true });
    this.adopt(c, 'host');
    // a connect attempt that never opens: try again
    window.setTimeout(() => {
      if (!this.closed && !c.open && this.conns.get('host') === c) {
        this.conns.delete('host');
        c.close();
        this.dial();
      }
    }, 6000);
  }

  private adopt(c: DataConnection, name?: string) {
    const link = name ?? c.peer;
    const old = this.conns.get(link);
    if (old && old !== c) old.close();
    this.conns.set(link, c);
    c.on('open', () => this.ev.onLink(link));
    c.on('data', (d) => {
      if (d && typeof d === 'object' && typeof (d as NetMsg).k === 'string') this.ev.onMessage(link, d as NetMsg);
    });
    const gone = () => {
      if (this.conns.get(link) !== c) return;
      this.conns.delete(link);
      this.ev.onLinkClosed(link);
      if (!this.isHost && !this.closed) this.timer = window.setTimeout(() => this.dial(), 1000);
    };
    c.on('close', gone);
    c.on('error', gone);
  }

  /** drop a link that went silent (the browser can take ages to notice a dead channel) */
  drop(link: string) {
    const c = this.conns.get(link);
    if (c) c.close();
  }

  send(link: string, msg: NetMsg) {
    const c = this.conns.get(link);
    if (c?.open) {
      try {
        c.send(msg);
      } catch {
        /* channel closing */
      }
    }
  }

  links() {
    return [...this.conns.entries()].filter(([, c]) => c.open).map(([l]) => l);
  }

  close() {
    this.closed = true;
    clearTimeout(this.timer);
    for (const c of this.conns.values()) c.close();
    this.conns.clear();
    this.peer?.destroy();
  }
}

// ------------------------------------------------------------------ BroadcastChannel (same browser)
interface LocalFrame {
  from: string;
  to?: string;
  t: 'probe' | 'here' | 'knock' | 'welcome' | 'msg' | 'bye';
  m?: NetMsg;
}

class LocalTransport implements Transport {
  private ch: BroadcastChannel;
  private me = Math.random().toString(36).slice(2, 10);
  private open = new Map<string, number>();
  private hostLink = '';
  private timer = 0;
  private closed = false;

  constructor(code: string, private isHost: boolean, private ev: TransportEvents) {
    this.ch = new BroadcastChannel(PREFIX + code);
    this.ch.onmessage = (e) => this.recv(e.data as LocalFrame);
    if (isHost) {
      // is someone already hosting this code?
      let taken = false;
      this.post({ from: this.me, t: 'probe' });
      const onHere = (e: MessageEvent) => {
        if ((e.data as LocalFrame).t === 'here') taken = true;
      };
      this.ch.addEventListener('message', onHere);
      setTimeout(() => {
        this.ch.removeEventListener('message', onHere);
        if (taken) this.ev.onProblem('taken');
      }, 250);
    } else {
      const knock = () => {
        if (this.closed) return;
        if (!this.hostLink) this.post({ from: this.me, t: 'knock' });
        this.timer = window.setTimeout(knock, 800);
      };
      knock();
    }
  }

  private post(f: LocalFrame) {
    if (!this.closed) this.ch.postMessage(f);
  }

  private recv(f: LocalFrame) {
    if (this.closed || f.from === this.me || (f.to && f.to !== this.me)) return;
    if (this.isHost) {
      if (f.t === 'probe') this.post({ from: this.me, t: 'here' });
      else if (f.t === 'knock') {
        this.post({ from: this.me, to: f.from, t: 'welcome' });
        if (!this.open.has(f.from)) {
          this.open.set(f.from, 1);
          this.ev.onLink(f.from);
        }
      } else if (f.t === 'msg' && f.m) {
        if (this.open.has(f.from)) this.ev.onMessage(f.from, f.m);
        // a guest we dropped: tell it so it knocks again
        else this.post({ from: this.me, to: f.from, t: 'bye' });
      }
      else if (f.t === 'bye' && this.open.delete(f.from)) this.ev.onLinkClosed(f.from);
    } else {
      if (f.t === 'welcome' && !this.hostLink) {
        this.hostLink = f.from;
        this.ev.onLink('host');
      } else if (f.t === 'msg' && f.m && f.from === this.hostLink) this.ev.onMessage('host', f.m);
      else if (f.t === 'bye' && f.from === this.hostLink) {
        this.hostLink = '';
        this.ev.onLinkClosed('host');
      }
    }
  }

  drop(link: string) {
    if (this.isHost) {
      if (this.open.delete(link)) this.ev.onLinkClosed(link);
    } else if (this.hostLink) {
      this.hostLink = '';
      this.ev.onLinkClosed('host');
    }
  }

  send(link: string, msg: NetMsg) {
    const to = this.isHost ? link : this.hostLink;
    if (to) this.post({ from: this.me, to, t: 'msg', m: msg });
  }

  links() {
    return this.isHost ? [...this.open.keys()] : this.hostLink ? ['host'] : [];
  }

  close() {
    this.post({ from: this.me, t: 'bye' });
    this.closed = true;
    clearTimeout(this.timer);
    this.ch.close();
  }
}

export type DroppableTransport = Transport & { drop(link: string): void };

export function useLocalNet(): boolean {
  return new URLSearchParams(location.search).get('net') === 'local' || sessionStorage.getItem('schuss.net') === 'local';
}

export function createTransport(code: string, isHost: boolean, ev: TransportEvents): DroppableTransport {
  if (useLocalNet()) {
    sessionStorage.setItem('schuss.net', 'local');
    return new LocalTransport(code, isHost, ev);
  }
  return new PeerTransport(code, isHost, ev);
}
