// Actions, rebindable keyboard bindings, gamepad, mouse drag / pointer lock.

export type Action =
  | 'left' | 'right' | 'push' | 'brake' | 'tuck' | 'jump' | 'respawn' | 'restart'
  | 'camera' | 'map' | 'photo' | 'pause' | 'board' | 'music' | 'debug'
  | 'liftSpeed' | 'skip' | 'getOff'
  | 'up' | 'down' | 'confirm' | 'back'
  | 'photoUp' | 'photoDown' | 'photoSave'
  | 'boost';

export const DEFAULT_BINDINGS: Record<Action, string[]> = {
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  push: ['KeyW', 'ArrowUp'],
  brake: ['KeyS', 'ArrowDown'],
  tuck: ['ShiftLeft', 'ShiftRight'],
  jump: ['Space'],
  boost: ['KeyE'],
  respawn: ['KeyR'],
  restart: ['Shift+KeyR'],
  camera: ['KeyC'],
  map: ['KeyM'],
  photo: ['KeyV'],
  pause: ['Escape', 'KeyP'],
  board: ['KeyH'],
  music: ['KeyN'],
  debug: ['F3'],
  liftSpeed: ['KeyF'],
  skip: ['Tab'],
  getOff: ['Enter'],
  up: ['ArrowUp', 'KeyW'],
  down: ['ArrowDown', 'KeyS'],
  confirm: ['Enter', 'Space'],
  back: ['Escape'],
  photoUp: ['KeyE'],
  photoDown: ['KeyQ'],
  photoSave: ['Enter'],
};

/** actions the player may rebind (others are fixed system keys) */
export const REBINDABLE: Action[] = [
  'left', 'right', 'push', 'brake', 'tuck', 'jump', 'respawn', 'camera', 'map', 'photo', 'board', 'music',
  'boost', 'liftSpeed', 'skip', 'getOff',
];

// standard gamepad buttons
export const PAD = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, VIEW: 8, MENU: 9, LS: 10, RS: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
export const PAD_NAMES = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'LS', 'RS', 'D↑', 'D↓', 'D←', 'D→'];

export const PAD_BINDINGS: Partial<Record<Action, number[]>> = {
  push: [PAD.X],
  brake: [PAD.B, PAD.LT],
  tuck: [PAD.RT, PAD.RB],
  jump: [PAD.A],
  boost: [PAD.LB],
  respawn: [PAD.DOWN],
  restart: [PAD.UP],
  camera: [PAD.Y],
  map: [PAD.VIEW],
  pause: [PAD.MENU],
  photo: [PAD.RS],
  board: [PAD.LS],
  music: [PAD.RIGHT],
  liftSpeed: [PAD.A],
  skip: [PAD.X],
  getOff: [PAD.B],
  up: [PAD.UP],
  down: [PAD.DOWN],
  confirm: [PAD.A],
  back: [PAD.B],
  photoUp: [PAD.RB],
  photoDown: [PAD.LB],
  photoSave: [PAD.A],
};

export function keyLabel(code: string): string {
  const parts = code.split('+');
  return parts
    .map((c) => {
      if (c.startsWith('Key')) return c.slice(3);
      if (c.startsWith('Digit')) return c.slice(5);
      if (c.startsWith('Numpad')) return 'Num' + c.slice(6);
      const map: Record<string, string> = {
        ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', ShiftLeft: 'Shift', ShiftRight: 'Shift',
        Shift: 'Shift', Space: 'Space', Escape: 'Esc', Enter: 'Enter', Tab: 'Tab', ControlLeft: 'Ctrl',
        ControlRight: 'Ctrl', AltLeft: 'Alt', AltRight: 'Alt', Backspace: '⌫', Comma: ',', Period: '.',
        Slash: '/', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Backquote: '`', Minus: '-', Equal: '=',
      };
      return map[c] ?? c;
    })
    .join('+');
}

type Listener = (a: Action) => void;

export class Input {
  bindings: Record<Action, string[]>;
  private down = new Set<string>();
  private pressedQ = new Set<Action>();
  private releasedQ = new Set<Action>();
  private padPrev: boolean[] = [];
  private padHeld = new Set<Action>();
  lastDevice: 'kb' | 'pad' = 'kb';
  padStickX = 0;
  padStickY = 0;
  padLookX = 0;
  padLookY = 0;
  dragX = 0;
  dragY = 0;
  mouseX = 0;
  mouseY = 0;
  wheel = 0;
  private dragging = false;
  pointerLocked = false;
  private listeners: Listener[] = [];
  private deviceListeners: (() => void)[] = [];
  private capture: ((code: string) => void) | null = null;
  /** when true, keyboard events targeting inputs are ignored */
  enabled = true;
  /** actions active in the current context (so a key can mean different things) */
  context: 'skiing' | 'lift' | 'menu' | 'photo' = 'menu';
  private canvas: HTMLElement;

  constructor(canvas: HTMLElement, custom: Record<string, string[]>) {
    this.canvas = canvas;
    this.bindings = { ...DEFAULT_BINDINGS };
    for (const [k, v] of Object.entries(custom)) {
      if (k in this.bindings && Array.isArray(v) && v.length) this.bindings[k as Action] = v;
    }
    window.addEventListener('keydown', this.onKeyDown, { capture: true });
    window.addEventListener('keyup', this.onKeyUp, { capture: true });
    window.addEventListener('blur', () => {
      this.down.clear();
    });
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 0 || e.button === 2) {
        this.dragging = true;
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener('pointerup', (e) => {
      this.dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (this.dragging || this.pointerLocked) {
        this.dragX += e.movementX;
        this.dragY += e.movementY;
      }
      // plain mouse movement over the game (mouse look)
      if (e.pointerType === 'mouse') {
        this.mouseX += e.movementX;
        this.mouseY += e.movementY;
      }
    });
    canvas.addEventListener('wheel', (e) => {
      this.wheel += Math.sign(e.deltaY);
    }, { passive: true });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === canvas;
    });
  }

  requestPointerLock() {
    try {
      void this.canvas.requestPointerLock();
    } catch {
      /* not supported */
    }
  }
  exitPointerLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  onAction(l: Listener) {
    this.listeners.push(l);
  }
  onDeviceChange(l: () => void) {
    this.deviceListeners.push(l);
  }

  captureNextKey(cb: (code: string) => void) {
    this.capture = cb;
  }

  setBinding(a: Action, codes: string[]) {
    this.bindings[a] = codes;
  }

  private setDevice(d: 'kb' | 'pad') {
    if (this.lastDevice !== d) {
      this.lastDevice = d;
      this.deviceListeners.forEach((l) => l());
    }
  }

  private matches(a: Action, code: string, shift: boolean): boolean {
    for (const b of this.bindings[a]) {
      if (b.includes('+')) {
        const [mod, key] = b.split('+');
        if (mod === 'Shift' && shift && key === code) return true;
      } else if (b === code) {
        // a plain binding does not fire when a Shift+ combo for the same key matches
        if (shift && this.hasShiftCombo(code) && a !== 'tuck') return false;
        return true;
      }
    }
    return false;
  }

  private hasShiftCombo(code: string) {
    for (const list of Object.values(this.bindings)) for (const b of list) if (b === 'Shift+' + code) return true;
    return false;
  }

  private onKeyDown = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA') && e.code !== 'Escape') return;
    if (this.capture) {
      e.preventDefault();
      e.stopPropagation();
      const cb = this.capture;
      this.capture = null;
      if (e.code !== 'Escape') cb(e.code);
      else cb('');
      return;
    }
    if (!this.enabled) return;
    this.setDevice('kb');
    if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow') || e.code === 'F3') e.preventDefault();
    if (e.repeat) return;
    this.down.add(e.code);
    for (const a of Object.keys(this.bindings) as Action[]) {
      if (this.matches(a, e.code, e.shiftKey)) {
        this.pressedQ.add(a);
        this.listeners.forEach((l) => l(a));
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.down.delete(e.code);
    for (const a of Object.keys(this.bindings) as Action[]) {
      if (this.bindings[a].some((b) => b === e.code || b.endsWith('+' + e.code))) this.releasedQ.add(a);
    }
  };

  /** keyboard / pad hold state */
  held(a: Action): boolean {
    if (this.padHeld.has(a)) return true;
    for (const b of this.bindings[a]) {
      if (b.includes('+')) {
        const [, key] = b.split('+');
        if (this.down.has(key) && (this.down.has('ShiftLeft') || this.down.has('ShiftRight'))) return true;
      } else if (this.down.has(b)) return true;
    }
    return false;
  }

  pressed(a: Action): boolean {
    return this.pressedQ.has(a);
  }
  released(a: Action): boolean {
    return this.releasedQ.has(a);
  }

  /** -1..1, + = right */
  steer(): number {
    let s = 0;
    if (this.held('left')) s -= 1;
    if (this.held('right')) s += 1;
    if (Math.abs(this.padStickX) > 0.15) s = this.padStickX;
    return Math.max(-1, Math.min(1, s));
  }

  /** read pads; call once per frame before game logic */
  poll() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp: Gamepad | null = null;
    for (const p of pads) if (p && p.connected) {
      gp = p;
      break;
    }
    this.padHeld.clear();
    if (!gp) {
      this.padStickX = 0;
      this.padStickY = 0;
      this.padLookX = 0;
      this.padLookY = 0;
      return;
    }
    const dz = (v: number) => (Math.abs(v) < 0.15 ? 0 : v);
    this.padStickX = dz(gp.axes[0] ?? 0);
    this.padStickY = dz(gp.axes[1] ?? 0);
    this.padLookX = dz(gp.axes[2] ?? 0);
    this.padLookY = dz(gp.axes[3] ?? 0);
    const now: boolean[] = gp.buttons.map((b) => b.pressed || b.value > 0.4);
    let any = this.padStickX !== 0 || this.padStickY !== 0;
    const ctxActions = this.contextActions();
    for (const [a, btns] of Object.entries(PAD_BINDINGS) as [Action, number[]][]) {
      if (!ctxActions.has(a)) continue;
      for (const b of btns) {
        if (now[b]) {
          this.padHeld.add(a);
          any = true;
          if (!this.padPrev[b]) {
            this.pressedQ.add(a);
            this.listeners.forEach((l) => l(a));
          }
        } else if (this.padPrev[b]) this.releasedQ.add(a);
      }
    }
    // stick as menu navigation
    if (this.context === 'menu') {
      const y = this.padStickY;
      const prevY = (this.padPrev as unknown as { stickY?: number }).stickY ?? 0;
      if (y < -0.6 && prevY >= -0.6) this.pressedQ.add('up');
      if (y > 0.6 && prevY <= 0.6) this.pressedQ.add('down');
      (now as unknown as { stickY?: number }).stickY = y;
    }
    if (any) this.setDevice('pad');
    this.padPrev = now;
  }

  private contextActions(): Set<Action> {
    const c = this.context;
    if (c === 'skiing') return new Set<Action>(['push', 'brake', 'tuck', 'jump', 'boost', 'respawn', 'restart', 'camera', 'map', 'pause', 'photo', 'board', 'music']);
    if (c === 'lift') return new Set<Action>(['liftSpeed', 'skip', 'camera', 'getOff', 'map', 'pause', 'board', 'music', 'photo']);
    if (c === 'photo') return new Set<Action>(['photo', 'photoUp', 'photoDown', 'photoSave', 'back', 'tuck', 'board', 'music']);
    return new Set<Action>(['up', 'down', 'confirm', 'back', 'pause', 'map', 'board', 'music']);
  }

  /** clear one-frame edges; call at the end of a frame */
  endFrame() {
    this.pressedQ.clear();
    this.releasedQ.clear();
    this.dragX = 0;
    this.dragY = 0;
    this.mouseX = 0;
    this.mouseY = 0;
    this.wheel = 0;
  }

  isKeyDown(code: string) {
    return this.down.has(code);
  }
}
