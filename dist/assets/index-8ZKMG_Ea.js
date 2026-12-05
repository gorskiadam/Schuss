(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`olimpia`,nameKey:`run.olimpia`,difficulty:`black`,width:44,bank:26,tilt:.25,smooth:14,minGrade:.015,control:[[-470,-1172],[-400,-1150],[-310,-1105],[-215,-1052],[-140,-1004],[-100,-965],[-82,-905],[-72,-840],[-62,-780],[-40,-715],[10,-660],[70,-606],[110,-556],[105,-496],[55,-428],[-25,-360],[-70,-276],[-40,-188],[40,-108],[115,-32],[140,52],[95,136],[25,216],[-5,304],[40,392],[130,476],[195,560],[215,636],[212,704],[208,760],[205,808]],features:[{t:.125,kind:`roller`,height:1.3,length:34},{t:.4,kind:`roller`,height:1.6,length:38},{t:.585,kind:`roller`,height:1.8,length:40},{t:.8,kind:`roller`,height:1.5,length:44}],ice:[[.14,.32]],nets:[[.03,.3],[.37,.925]],walls:[[.155,.3]],pinch:[{from:.15,to:.305,width:30,bank:12},{from:.935,to:1.05,width:96,bank:22}],timing:{start:0,finish:.948,splits:[.16,.33,.58,.82],gateSpacing:72,gateWidth:20,medals:{bronze:132,silver:118,gold:109,record:101}},showOnMap:!0},{id:`red`,nameKey:`run.red`,difficulty:`red`,width:36,bank:22,tilt:.3,smooth:18,minGrade:.04,control:[[260,-630],[330,-568],[400,-496],[430,-408],[400,-312],[430,-216],[470,-120],[455,-16],[410,88],[430,192],[470,296],[440,408],[390,512],[350,600],[320,688],[300,752]],features:[{t:.55,kind:`roller`,height:1,length:34}],timing:{start:0,finish:.97,splits:[.35,.7],gateSpacing:0,gateWidth:30,medals:{bronze:76,silver:66,gold:59.5,record:54.5}},showOnMap:!0},{id:`blue`,nameKey:`run.blue`,difficulty:`blue`,width:16,bank:18,tilt:0,smooth:22,minGrade:.045,uniformGrade:!0,control:[[-430,-1205],[-330,-1218],[-180,-1222],[-20,-1215],[150,-1195],[320,-1160],[470,-1110],[560,-1040],[585,-960],[545,-880],[450,-830],[350,-790],[300,-740],[270,-690],[255,-650]],features:[],timing:{start:0,finish:.97,splits:[.4,.75],gateSpacing:0,gateWidth:20,medals:{bronze:110,silver:97,gold:89.5,record:84}},showOnMap:!0},{id:`practice`,nameKey:`run.practice`,difficulty:`practice`,width:40,bank:20,tilt:0,smooth:10,minGrade:0,control:[[375,584],[372,632],[362,680],[345,728],[330,764]],features:[{t:.5,kind:`kicker`,height:1.4,length:14}],showOnMap:!1},{id:`park`,nameKey:`run.park`,difficulty:`park`,width:46,bank:18,tilt:0,smooth:30,minGrade:.02,control:[[590,-540],[612,-420],[622,-300],[616,-180],[622,-60],[626,60],[616,180],[604,300],[588,420],[556,520],[484,598],[404,652]],features:[{t:.1,kind:`kicker`,height:1.4,length:10},{t:.2,kind:`kicker`,height:1.9,length:12},{t:.31,kind:`roller`,height:1.2,length:22},{t:.41,kind:`kicker`,height:2.4,length:13},{t:.53,kind:`kicker`,height:2.9,length:14},{t:.65,kind:`kicker`,height:3.4,length:16},{t:.77,kind:`roller`,height:1.4,length:24},{t:.86,kind:`kicker`,height:2.2,length:12}],showOnMap:!0}],t=[{id:`lift1`,nameKey:`lift.lift1`,typeKey:`lift.type.detachable4`,type:`detachable`,seats:4,bottom:[292,800],top:[252,-652],lineSpeed:5,stationSpeed:.85,spacing:48,towerSpacing:135,cableHeight:9.5,gauge:5.4,bullwheel:2.7,bottomStation:`rumerlo`,topStation:`duca`,occupancy:.35},{id:`lift2`,nameKey:`lift.lift2`,typeKey:`lift.type.fixed3`,type:`fixed`,seats:3,bottom:[205,-708],top:[-392,-1238],lineSpeed:2.2,stationSpeed:2.2,spacing:17.6,towerSpacing:105,cableHeight:8,gauge:4.4,bullwheel:2.2,bottomStation:`duca`,topStation:`pomedes`,occupancy:.3}],n=[{id:`pomedes`,nameKey:`place.pomedes`,pos:[-480,-1262],rotation:.2,altitude:2303},{id:`duca`,nameKey:`place.duca`,pos:[150,-705],rotation:-.4,altitude:2098},{id:`rumerlo`,nameKey:`place.rumerlo`,pos:[352,822],rotation:.1,altitude:1560}],r=[{key:`place.schuss`,pos:[-150,-860]},{key:`place.cortina`,pos:[-200,2300]}],i={liftsOpen:510,liftsClose:990,freeRideStart:530,hardEnd:1060},a={bluebird:{id:`bluebird`,nameKey:`weather.bluebird`,turbidity:2.2,rayleigh:1.1,cloudCoverage:.06,cloudDensity:.35,sunIntensity:3.2,fogDensity:55e-6,snowfall:0,valleyFog:0},snow:{id:`snow`,nameKey:`weather.snow`,turbidity:18,rayleigh:.35,cloudCoverage:1,cloudDensity:1,sunIntensity:.55,fogDensity:9e-4,snowfall:1,valleyFog:0},fog:{id:`fog`,nameKey:`weather.fog`,turbidity:4,rayleigh:1.4,cloudCoverage:.3,cloudDensity:.4,sunIntensity:2.7,fogDensity:8e-5,snowfall:0,valleyFog:1}},o=1760,s=[`fact.1`,`fact.2`,`fact.3`,`fact.4`,`fact.5`,`fact.6`,`fact.7`,`fact.8`],c=[{name:`Tofana di Rozes`,a:[-2300,-2700],b:[-1500,-2600],r:520,h:3225,apron:2550},{name:`Tofana di Mezzo`,a:[-700,-2350],b:[700,-2300],r:520,h:3244,apron:2600},{name:`Tofana di Dentro`,a:[1300,-2400],b:[2200,-2700],r:480,h:3238,apron:2550},{name:`Punta Anna`,a:[-900,-1830],b:[-100,-1740],r:170,h:2731,apron:2440},{name:`Cinque Torri`,a:[-3300,-2250],b:[-3300,-2250],r:260,h:2361,apron:2150,towers:5},{name:`Averau`,a:[-4300,-2900],b:[-4e3,-3100],r:380,h:2649,apron:2250},{name:`Cristallo`,a:[3600,6400],b:[4600,5600],r:650,h:3221,apron:2300},{name:`Pomagagnon`,a:[2900,3300],b:[1900,5200],r:320,h:2450,apron:1900},{name:`Sorapiss`,a:[-3600,7800],b:[-5e3,7200],r:700,h:3205,apron:2300},{name:`Croda da Lago`,a:[-5600,1200],b:[-6e3,2600],r:360,h:2701,apron:2100},{name:`Faloria`,a:[-1600,5600],b:[-2600,5200],r:600,h:2350,apron:1850},{name:`Antelao`,a:[-7600,9800],b:[-7600,9800],r:800,h:3264,apron:2400}],l={x0:-1600,z0:-2200,width:3200,depth:4e3,cell:4,farHalf:14e3,seed:1956},u={id:`cortina`,name:`Cortina d’Ampezzo`,country:`Italy`,flag:`🇮🇹`,region:`Olimpia delle Tofane · Cortina d’Ampezzo`,routes:e,lifts:t,landmarks:n,mapLabels:r,massifs:c,terrain:{mirror:1,dh:0,vs:1,rockTint:[1,1,1],treeline:2100,wiggle:0,wave:300,phase:0},banners:[`OLIMPIA`,`CORTINA`,`TOFANE`,`1956`,`DOLOMITI`,`SCHUSS`],finishBanner:`OLIMPIA DELLE TOFANE`};function d(r){let i=r.terrain.mirror,a=e=>[e[0]*i,e[1]],o=(e,t)=>e.map((n,a)=>{let o=e.length>1?a/(e.length-1):0,s=Math.sin(Math.PI*o);return[(n[0]+t*s*Math.sin(n[1]/r.terrain.wave+r.terrain.phase))*i,n[1]]}),s=1/Math.sqrt(r.terrain.vs),c=e.map(e=>{let t=e.id===`practice`?0:e.id===`park`?r.terrain.wiggle*.4:r.terrain.wiggle,n={...e,control:o(e.control,t)};if((e.id===`olimpia`||e.id===`red`||e.id===`blue`)&&(n.nameKey=r.runs[e.id]),e.timing){let t=e.timing.medals;n.timing={...e.timing,medals:{bronze:Math.round(t.bronze*s*2)/2,silver:Math.round(t.silver*s*2)/2,gold:Math.round(t.gold*s*2)/2,record:Math.round(t.record*s*2)/2}}}return n});return{id:r.id,name:r.name,country:r.country,flag:r.flag,region:r.region,routes:c,lifts:t.map((e,t)=>({...e,nameKey:r.lifts[t],bottom:a(e.bottom),top:a(e.top)})),landmarks:n.map(e=>({...e,nameKey:r.places[e.id],pos:a(e.pos),rotation:e.rotation*i})),mapLabels:[{key:r.steepLabel,pos:a([-150,-860])},{key:r.townLabel,pos:a([-200,2300])}],massifs:r.massifs,terrain:r.terrain,banners:r.banners,finishBanner:r.finishBanner}}var f=[u,d({id:`solden`,name:`Sölden`,country:`Austria`,flag:`🇦🇹`,region:`Ötztal · Tirol, Austria`,terrain:{mirror:-1,dh:250,vs:1.15,rockTint:[.62,.62,.66],treeline:2050,wiggle:70,wave:260,phase:1.1},runs:{olimpia:`Rettenbach Weltcup`,red:`Gaislachkogl Rot`,blue:`Giggijoch Panorama`},places:{pomedes:`Gaislachkogl`,duca:`Giggijoch`,rumerlo:`Sölden`},lifts:[`Giggijochbahn`,`Gaislachkogl Sessel`],steepLabel:`Rettenbach Wand`,townLabel:`Sölden`,massifs:[{name:`Gaislachkogl`,a:[-600,-2400],b:[600,-2350],r:380,h:3058,apron:2650,shape:`peak`},{name:`Wildspitze`,a:[1600,-3200],b:[2400,-3300],r:600,h:3768,apron:2900,shape:`peak`},{name:`Schwarze Schneid`,a:[-2400,-2700],b:[-1600,-2500],r:420,h:3370,apron:2700,shape:`peak`},{name:`Tiefenbachkogl`,a:[800,-1900],b:[200,-1800],r:180,h:2900,apron:2600,shape:`peak`},{name:`Hochfirst`,a:[4e3,6200],b:[5e3,5400],r:650,h:3400,apron:2400,shape:`peak`},{name:`Nederkogel`,a:[-3800,7400],b:[-5e3,7e3],r:700,h:3163,apron:2300,shape:`peak`},{name:`Hohe Mut`,a:[-5600,1400],b:[-6e3,2600],r:380,h:2760,apron:2200,shape:`peak`},{name:`Ötztal Ridge`,a:[-1800,5600],b:[-2600,5200],r:600,h:2900,apron:2100,shape:`peak`}],banners:[`SÖLDEN`,`ÖTZTAL`,`TIROL`,`RETTENBACH`,`WELTCUP`,`GAISLACHKOGL`],finishBanner:`RETTENBACH WELTCUP`}),d({id:`salzburg`,name:`Salzburg`,country:`Austria`,flag:`🇦🇹`,region:`Salzburger Land, Austria`,terrain:{mirror:1,dh:-560,vs:.9,rockTint:[.92,.92,.95],treeline:1760,wiggle:55,wave:330,phase:2.3},runs:{olimpia:`Nordabfahrt`,red:`Hochalm Rot`,blue:`Almweg`},places:{pomedes:`Kogelalm`,duca:`Hochalm`,rumerlo:`Talstation`},lifts:[`Hochalmbahn`,`Kogel Sessel`],steepLabel:`Nordwand`,townLabel:`Salzburg`,massifs:[{name:`Kogel`,a:[-700,-2350],b:[700,-2300],r:600,h:2150,apron:1850,shape:`dome`},{name:`Hochkönig`,a:[-2600,-2900],b:[-1500,-2700],r:600,h:2941,apron:2100,shape:`mesa`},{name:`Tennengebirge`,a:[1300,-2600],b:[2600,-2900],r:560,h:2431,apron:1900,shape:`mesa`},{name:`Schmittenhöhe`,a:[3e3,3300],b:[2e3,5200],r:500,h:1965,apron:1500,shape:`dome`},{name:`Untersberg`,a:[-3600,7800],b:[-5e3,7200],r:700,h:1973,apron:1300,shape:`mesa`},{name:`Gaisberg`,a:[-5600,1200],b:[-6e3,2600],r:500,h:1700,apron:1250,shape:`dome`},{name:`Dachstein`,a:[-7600,9800],b:[-7600,9800],r:900,h:2995,apron:2100,shape:`mesa`}],banners:[`SALZBURG`,`SALZBURGER LAND`,`NORDABFAHRT`,`HOCHALM`,`TAUERN`,`AUSTRIA`],finishBanner:`NORDABFAHRT SALZBURG`}),d({id:`saalbach`,name:`Saalbach`,country:`Austria`,flag:`🇦🇹`,region:`Saalbach Hinterglemm · Salzburger Land, Austria`,terrain:{mirror:-1,dh:-555,vs:1.02,rockTint:[.78,.74,.7],treeline:1820,wiggle:65,wave:290,phase:5.1},runs:{olimpia:`Schneekristall Weltcup`,red:`Schattberg Rot`,blue:`Bernkogel`},places:{pomedes:`Zwölferkogel`,duca:`Panoramaalm`,rumerlo:`Hinterglemm`},lifts:[`Panorama Sessel`,`Zwölferkogel Sessel`],steepLabel:`Zwölfer Steilhang`,townLabel:`Saalbach`,massifs:[{name:`Zwölferkogel`,a:[-700,-2350],b:[700,-2300],r:620,h:2100,apron:1800,shape:`dome`},{name:`Schattberg`,a:[-2600,-2800],b:[-1500,-2600],r:620,h:2097,apron:1750,shape:`dome`},{name:`Kohlmaiskopf`,a:[1300,-2500],b:[2500,-2800],r:560,h:1950,apron:1650,shape:`dome`},{name:`Leoganger Steinberge`,a:[3600,6400],b:[4700,5500],r:650,h:2634,apron:1900},{name:`Hohe Tauern`,a:[-3600,7800],b:[-5e3,7200],r:760,h:3200,apron:2300,shape:`peak`},{name:`Spieleckkogel`,a:[-5600,1200],b:[-6e3,2600],r:520,h:2e3,apron:1500,shape:`dome`},{name:`Bernkogel`,a:[-1600,5600],b:[-2600,5200],r:560,h:1700,apron:1300,shape:`dome`}],banners:[`SAALBACH`,`HINTERGLEMM`,`ZWÖLFERKOGEL`,`SCHNEEKRISTALL`,`SALZBURGER LAND`,`AUSTRIA`],finishBanner:`SCHNEEKRISTALL SAALBACH`}),d({id:`madonna`,name:`Madonna di Campiglio`,country:`Italy`,flag:`🇮🇹`,region:`Dolomiti di Brenta · Trentino, Italy`,terrain:{mirror:-1,dh:-80,vs:1.05,rockTint:[1.04,.95,.84],treeline:2e3,wiggle:45,wave:240,phase:.4},runs:{olimpia:`Canalone Miramonti`,red:`Spinale Direttissima`,blue:`Pradalago`},places:{pomedes:`Monte Spinale`,duca:`Rifugio Boch`,rumerlo:`Campiglio`},lifts:[`Seggiovia Boch`,`Seggiovia Spinale`],steepLabel:`Canalone`,townLabel:`Madonna di Campiglio`,massifs:[{name:`Brenta Centrale`,a:[-800,-2400],b:[800,-2300],r:480,h:3173,apron:2450},{name:`Campanile Basso`,a:[-2300,-2600],b:[-2300,-2600],r:240,h:2883,apron:2250,towers:5},{name:`Cima Tosa`,a:[1300,-2500],b:[2200,-2800],r:500,h:3136,apron:2400},{name:`Presanella`,a:[3600,6400],b:[4600,5600],r:650,h:3558,apron:2400,shape:`peak`},{name:`Adamello`,a:[-3600,7800],b:[-5e3,7200],r:760,h:3539,apron:2300,shape:`peak`},{name:`Grostè`,a:[-5600,1200],b:[-6e3,2600],r:380,h:2901,apron:2100},{name:`Pradalago`,a:[-1600,5600],b:[-2600,5200],r:560,h:2100,apron:1700,shape:`dome`}],banners:[`CAMPIGLIO`,`MIRAMONTI`,`BRENTA`,`TRENTINO`,`DOLOMITI`,`SPINALE`],finishBanner:`CANALONE MIRAMONTI`}),d({id:`valdisere`,name:`Val d’Isère`,country:`France`,flag:`🇫🇷`,region:`Tarentaise · Savoie, France`,terrain:{mirror:1,dh:300,vs:1.2,rockTint:[.72,.66,.6],treeline:2150,wiggle:60,wave:280,phase:3.4},runs:{olimpia:`Face de Bellevarde`,red:`Bellevarde Rouge`,blue:`Solaise Bleue`},places:{pomedes:`Rocher de Bellevarde`,duca:`Solaise`,rumerlo:`Val d’Isère`},lifts:[`Télésiège Solaise`,`Télésiège Bellevarde`],steepLabel:`La Face`,townLabel:`Val d’Isère`,massifs:[{name:`Rocher de Bellevarde`,a:[-700,-2350],b:[700,-2300],r:420,h:2827,apron:2600,shape:`peak`},{name:`Grande Motte`,a:[-2600,-2900],b:[-1500,-2700],r:700,h:3653,apron:2800,shape:`peak`},{name:`Pointe de la Sana`,a:[1300,-2500],b:[2400,-2900],r:560,h:3436,apron:2700,shape:`peak`},{name:`Tsanteleina`,a:[3600,6400],b:[4600,5600],r:650,h:3602,apron:2500,shape:`peak`},{name:`Mont Pourri`,a:[-3600,7800],b:[-5e3,7200],r:760,h:3779,apron:2600,shape:`peak`},{name:`Rocher du Charvet`,a:[-5600,1200],b:[-6e3,2600],r:380,h:2836,apron:2300,shape:`peak`},{name:`Solaise`,a:[-1600,5600],b:[-2600,5200],r:560,h:2551,apron:2100,shape:`dome`}],banners:[`VAL D’ISÈRE`,`LA FACE`,`BELLEVARDE`,`SAVOIE`,`TARENTAISE`,`1992`],finishBanner:`FACE DE BELLEVARDE`})],p=u,m=u.routes,h=u.lifts,g=u.landmarks,_=u.mapLabels,v=u.massifs;function y(e){let t=f.find(t=>t.id===e)??u;return p=t,m=t.routes,h=t.lifts,g=t.landmarks,_=t.mapLabels,v=t.massifs,t}function b(){return p.terrain.dh}function x(){return o+p.terrain.dh}function S(e){return p.id===`cortina`?e:`${p.id}.${e}`}function C(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function w(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var T=.5*(Math.sqrt(3)-1),E=(3-Math.sqrt(3))/6,D=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],O=class{perm=new Uint8Array(512);constructor(e=1){let t=C(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}for(let e=0;e<512;e++)this.perm[e]=n[e&255]}noise(e,t){let n=this.perm,r=(e+t)*T,i=Math.floor(e+r),a=Math.floor(t+r),o=(i+a)*E,s=e-(i-o),c=t-(a-o),l=+(s>c),u=s>c?0:1,d=s-l+E,f=c-u+E,p=s-1+2*E,m=c-1+2*E,h=i&255,g=a&255,_=0,v=0,y=0,b=.5-s*s-c*c;if(b>0){let e=D[n[h+n[g]]&7];b*=b,_=b*b*(e[0]*s+e[1]*c)}let x=.5-d*d-f*f;if(x>0){let e=D[n[h+l+n[g+u]]&7];x*=x,v=x*x*(e[0]*d+e[1]*f)}let S=.5-p*p-m*m;if(S>0){let e=D[n[h+1+n[g+1]]&7];S*=S,y=S*S*(e[0]*p+e[1]*m)}return 70*(_+v+y)}fbm(e,t,n,r=2,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise(e*o,t*o),c+=a,a*=i,o*=r;return s/c}ridged(e,t,n){let r=.5,i=1,a=0,o=1;for(let s=0;s<n;s++){let n=1-Math.abs(this.noise(e*i,t*i));n*=n,a+=n*r*o,o=n,r*=.5,i*=2.1}return a}},k=(e,t,n)=>e<t?t:e>n?n:e,A=(e,t,n)=>e+(t-e)*n,j=(e,t,n)=>{let r=k((n-e)/(t-e),0,1);return r*r*(3-2*r)},ee=[`powder`,`groomed`,`ice`,`rock`,`slush`],M=class{x0;z0;cell;nx;nz;h;piste;surf;dir;route;fallback;constructor(e,t,n,r,i,a){this.x0=e,this.z0=t,this.cell=n,this.nx=r,this.nz=i;let o=r*i;this.h=new Float32Array(o),this.piste=new Uint8Array(o),this.surf=new Uint8Array(o),this.dir=new Int8Array(o*2),this.route=new Uint8Array(o).fill(255),this.fallback=a}get x1(){return this.x0+(this.nx-1)*this.cell}get z1(){return this.z0+(this.nz-1)*this.cell}inside(e,t,n=0){return e>=this.x0+n&&t>=this.z0+n&&e<=this.x1-n&&t<=this.z1-n}height(e,t){let n=(e-this.x0)/this.cell,r=(t-this.z0)/this.cell;if(n<0||r<0||n>=this.nx-1||r>=this.nz-1)return this.fallback(e,t);let i=n|0,a=r|0,o=n-i,s=r-a,c=a*this.nx+i,l=this.h;return o>s?l[c]+(l[c+1]-l[c])*o+(l[c+this.nx+1]-l[c+1])*s:l[c]+(l[c+this.nx]-l[c])*s+(l[c+this.nx+1]-l[c+this.nx])*o}gradient(e,t,n=1.5){return[(this.height(e+n,t)-this.height(e-n,t))/(2*n),(this.height(e,t+n)-this.height(e,t-n))/(2*n)]}normal(e,t,n,r=1.5){let[i,a]=this.gradient(e,t,r),o=Math.sqrt(i*i+1+a*a);return n.x=-i/o,n.y=1/o,n.z=-a/o,n}slopeDeg(e,t){let[n,r]=this.gradient(e,t);return Math.atan(Math.hypot(n,r))*180/Math.PI}nearestIndex(e,t){let n=Math.round((e-this.x0)/this.cell),r=Math.round((t-this.z0)/this.cell);return n<0||r<0||n>=this.nx||r>=this.nz?-1:r*this.nx+n}surfaceAt(e,t){let n=this.nearestIndex(e,t);return n<0?0:this.surf[n]}pisteAt(e,t){let n=(e-this.x0)/this.cell,r=(t-this.z0)/this.cell;if(n<0||r<0||n>=this.nx-1||r>=this.nz-1)return 0;let i=n|0,a=r|0,o=n-i,s=r-a,c=a*this.nx+i,l=this.piste,u=l[c]+(l[c+1]-l[c])*o;return(u+(l[c+this.nx]+(l[c+this.nx+1]-l[c+this.nx])*o-u)*s)/255}routeAt(e,t){let n=this.nearestIndex(e,t);return n<0?255:this.route[n]}},te=class{def;n;xs;zs;tx;tz;hs;curv;length;gates=[];constructor(e){this.def=e;let t=ne(e.control,2);this.n=t.length,this.xs=new Float32Array(this.n),this.zs=new Float32Array(this.n),this.tx=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.hs=new Float32Array(this.n),this.curv=new Float32Array(this.n);for(let e=0;e<this.n;e++)this.xs[e]=t[e][0],this.zs[e]=t[e][1];for(let e=0;e<this.n;e++){let t=Math.max(0,e-2),n=Math.min(this.n-1,e+2),r=this.xs[n]-this.xs[t],i=this.zs[n]-this.zs[t],a=Math.hypot(r,i)||1;r/=a,i/=a,this.tx[e]=r,this.tz[e]=i}for(let e=0;e<this.n;e++){let t=Math.max(0,e-4),n=Math.min(this.n-1,e+4),r=this.tx[t]*this.tz[n]-this.tz[t]*this.tx[n],i=(n-t)*2||1;this.curv[e]=Math.asin(Math.max(-1,Math.min(1,r)))/i}this.length=(this.n-1)*2}idxAt(e){return Math.max(0,Math.min(this.n-1,Math.round(e/2)))}rightAt(e){return[-this.tz[e],this.tx[e]]}pointAt(e){let t=Math.max(0,Math.min(this.n-1.001,e/2)),n=Math.floor(t),r=t-n,i=Math.min(this.n-1,n+1);return{x:this.xs[n]+(this.xs[i]-this.xs[n])*r,z:this.zs[n]+(this.zs[i]-this.zs[n])*r,h:this.hs[n]+(this.hs[i]-this.hs[n])*r,tx:this.tx[n],tz:this.tz[n],idx:n}}widthAt(e){let t=this.def,n=t.width,r=t.bank;if(!t.pinch)return{width:n,bank:r};let i=e/this.length;for(let e of t.pinch){let a=.02,o=j(e.from-a,e.from,i)*(1-j(e.to,e.to+a,i));n+=(e.width-t.width)*o,r+=(e.bank-t.bank)*o}return{width:n,bank:r}}inRanges(e,t){if(!t)return!1;let n=e/this.length;for(let[e,r]of t)if(n>=e&&n<=r)return!0;return!1}project(e,t,n=-1,r=80){let i=0,a=this.n-1;n>=0&&(i=Math.max(0,n-r),a=Math.min(this.n-1,n+r));let o=1/0,s=i,c=n>=0?1:3;for(let n=i;n<=a;n+=c){let r=e-this.xs[n],i=t-this.zs[n],a=r*r+i*i;a<o&&(o=a,s=n)}if(c>1){let n=Math.max(0,s-3),r=Math.min(this.n-1,s+3);for(let i=n;i<=r;i++){let n=e-this.xs[i],r=t-this.zs[i],a=n*n+r*r;a<o&&(o=a,s=i)}}let l=e-this.xs[s],u=t-this.zs[s],d=l*this.tx[s]+u*this.tz[s],[f,p]=this.rightAt(s),m=l*f+u*p,h=Math.max(0,Math.min(this.length,s*2+d));return{idx:s,s:h,d:m,dist:Math.sqrt(o)}}buildGates(e,t,n,r){if(this.gates=[],e<=0)return;let i=0;for(let a=n+e;a<r-e*.6;a+=e){let e=this.idxAt(a),n=Math.min(this.n-1,e+10),r=(this.curv[e]+this.curv[n])*.5,o=this.widthAt(a),s=Math.max(0,Math.min(6,o.width/2-t/2-2)),c=Math.max(-s,Math.min(s,r*450)),[l,u]=this.rightAt(e),d=Math.min(t,o.width-4);this.gates.push({index:i++,s:a,offset:c,width:d,x:this.xs[e]+l*c,z:this.zs[e]+u*c,rx:l,rz:u})}}};function ne(e,t){let n=[],r=[[2*e[0][0]-e[1][0],2*e[0][1]-e[1][1]],...e,[2*e[e.length-1][0]-e[e.length-2][0],2*e[e.length-1][1]-e[e.length-2][1]]];for(let e=1;e<r.length-2;e++){let t=r[e-1],i=r[e],a=r[e+1],o=r[e+2],s=0+Math.hypot(i[0]-t[0],i[1]-t[1])**.5+1e-6,c=s+Math.hypot(a[0]-i[0],a[1]-i[1])**.5+1e-6,l=c+Math.hypot(o[0]-a[0],o[1]-a[1])**.5+1e-6;for(let e=0;e<40;e++){let r=s+(c-s)*e/40,u=[0,0];for(let e=0;e<2;e++){let n=(s-r)/+s*t[e]+ +r/s*i[e],d=(c-r)/(c-s)*i[e]+(r-s)/(c-s)*a[e],f=(l-r)/(l-c)*a[e]+(r-c)/(l-c)*o[e],p=(c-r)/+c*n+ +r/c*d,m=(l-r)/(l-s)*d+(r-s)/(l-s)*f;u[e]=(c-r)/(c-s)*p+(r-s)/(c-s)*m}n.push(u)}}n.push(e[e.length-1]);let i=[n[0]],a=0;for(let e=1;e<n.length;e++){let r=n[e-1],o=n[e],s=Math.hypot(o[0]-r[0],o[1]-r[1]),c=t-a;for(;c<=s;){let e=c/s;i.push([r[0]+(o[0]-r[0])*e,r[1]+(o[1]-r[1])*e]),c+=t}a=s-(c-t)}return i}var N=new O(l.seed),re=new O(l.seed+7),ie=new O(l.seed+31),ae=[[-520,2060],[-120,1925],[200,1800],[560,1626],[680,1582],[760,1568],[920,1560],[1600,1440],[2300,1270],[2700,1222],[3200,1240],[4200,1420],[6200,1800],[9e3,2e3],[15e3,2100]],oe=[[-15e3,2380],[-6e3,2580],[-2500,2540],[-1800,2440]],P=[...oe,[-1500,2385],[-1300,2322],[-1160,2297],[-1050,2272],[-990,2250],[-950,2235],[-900,2203],[-850,2169],[-800,2137],[-760,2116],[-720,2100],[-680,2091],[-600,2083],...ae],se=[...oe,[-1500,2385],[-1250,2312],[-1100,2270],[-900,2195],[-700,2120],[-600,2088],...ae];function ce(e){let t=e.length,n=e.map(e=>e[0]),r=e.map(e=>e[1]),i=[],a=Array(t).fill(0);for(let e=0;e<t-1;e++)i.push((r[e+1]-r[e])/(n[e+1]-n[e]));a[0]=i[0],a[t-1]=i[t-2];for(let e=1;e<t-1;e++)i[e-1]*i[e]<=0?a[e]=0:a[e]=(i[e-1]+i[e])/2;for(let e=0;e<t-1;e++){if(i[e]===0){a[e]=0,a[e+1]=0;continue}let t=a[e]/i[e],n=a[e+1]/i[e],r=t*t+n*n;if(r>9){let o=3/Math.sqrt(r);a[e]=o*t*i[e],a[e+1]=o*n*i[e]}}return e=>{if(e<=n[0])return r[0];if(e>=n[t-1])return r[t-1];let i=0,o=t-1;for(;o-i>1;){let t=i+o>>1;n[t]>e?o=t:i=t}let s=n[o]-n[i],c=(e-n[i])/s,l=c*c,u=l*c;return(2*u-3*l+1)*r[i]+(u-2*l+c)*s*a[i]+(-2*u+3*l)*r[o]+(u-l)*s*a[o]}}var le=ce(P),ue=ce(se),de=``;function fe(){if(de===p.id)return;de=p.id;let{dh:e,vs:t}=p.terrain,n=n=>n.map(([n,r])=>[n,1559+e+(r-1559)*t]);le=ce(n(P)),ue=ce(n(se))}function pe(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.max(e,t)+r*r*n/4}function me(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=k(l,0,1),Math.hypot(e-(n+o*l),t-(r+s*l))}var he=(()=>{let e=C(5),t=[],n=[2361,2290,2255,2310,2220];for(let r=0;r<5;r++){let i=r/5*Math.PI*2+e()*.6,a=r===0?0:90+e()*70;t.push({ox:Math.cos(i)*a,oz:Math.sin(i)*a,h:n[r],r:26+e()*18})}return t})();function ge(e,t){let n=p.terrain.mirror,r=j(150,450,Math.abs(e+60*n)),i=A(le(t),ue(t),r),a=-.04*n*k(e,-2500,2500),o=j(1800,6e3,Math.hypot(e,t)),s=o>0?(ie.fbm(e/2600,t/2600,3)*220+ie.ridged(e/1400,t/1400,3)*160)*o:0;return i+a+s}function _e(e,t){let n=ge(e,t);for(let r of v){let i=r.apronLen??480,a=r.r+i,o=Math.min(r.a[0],r.b[0])-a,s=Math.max(r.a[0],r.b[0])+a,c=Math.min(r.a[1],r.b[1])-a,l=Math.max(r.a[1],r.b[1])+a;if(e<o||e>s||t<c||t>l)continue;let u=me(e,t,r.a[0],r.a[1],r.b[0],r.b[1]);if(u>a)continue;let d=u/r.r,f=re.ridged(e/210,t/210,4),p;if(r.towers){p=r.apron*(1-j(.6,1,d))+ge(e,t)*j(.6,1,d);for(let n of he){let i=Math.hypot(e-(r.a[0]+n.ox),t-(r.a[1]+n.oz))/n.r+re.noise(e/30,t/30)*.15,a=n.h-2361+r.h;i<1.2&&(p=Math.max(p,A(a-i*i*12,r.apron-40,j(.8,1.05,i))))}}else if(r.shape===`peak`){let n=j(r.r*.9,a,u),i=A(r.apron+(f-.4)*40,ge(e,t),n),o=ie.ridged(e/300,t/300,4),s=r.h-(r.h-r.apron)*Math.min(1.4,d)**.8+(f-.4)*140+(o-.5)*160;p=Math.max(i,s)}else if(r.shape===`dome`){let n=j(r.r*.9,a,u),i=A(r.apron,ge(e,t),n),o=r.apron+(r.h-r.apron)*(1-j(0,1.15,d))+re.fbm(e/400,t/400,3)*40;p=Math.max(i,o)}else{let n=d+(re.noise(e/260,t/260)*.22+(f-.4)*.28),i=ie.ridged(e/380,t/380,3),o=r.h-d*d*160+(f-.4)*120+(i-.5)*220,s=1-j(.55,1,n),c=j(r.r*.9,a,u);p=A(A(r.apron+(f-.4)*30,ge(e,t),c),o,s)}n=pe(n,p,30)}return n}var ve=()=>new Promise(e=>setTimeout(e,0));async function ye(e=()=>{}){fe();let t=l.cell,n=Math.round(l.width/t)+1,r=Math.round(l.depth/t)+1,i=new M(l.x0,l.z0,t,n,r,_e),a=m.map(e=>new te(e)),o=new Float32Array(n*r),s=new Float32Array(n*r).fill(1e9);for(let e of a)for(let i=0;i<e.n;i+=4){let a=e.xs[i],o=e.zs[i],c=Math.max(0,Math.floor((a-150-l.x0)/t)),u=Math.min(n-1,Math.ceil((a+150-l.x0)/t)),d=Math.max(0,Math.floor((o-150-l.z0)/t)),f=Math.min(r-1,Math.ceil((o+150-l.z0)/t));for(let e=d;e<=f;e++){let r=l.z0+e*t-o;for(let i=c;i<=u;i++){let o=l.x0+i*t-a,c=o*o+r*r,u=e*n+i;c<s[u]&&(s[u]=c)}}}for(let i=0;i<r;i++){let a=l.z0+i*t;for(let e=0;e<n;e++){let c=l.x0+e*t,u=_e(c,a),d=Math.min(e,n-1-e)*t,f=Math.min(i,r-1-i)*t,m=j(0,320,Math.min(d,f)),h=0;if(m>0){let t=j(p.terrain.treeline-20,p.terrain.treeline+280,u),r=N.fbm(c/620,a/620,4)*26,o=(N.ridged(c/260,a/260,3)-.32)*(10+30*t),l=re.fbm(c/70,a/70,2)*2.2,d=A(.18,1,j(25,140,Math.sqrt(s[i*n+e])));h=((r+o)*d+l)*m}o[i*n+e]=u+h}i%60==0&&(e(i/r*.55,`loading.terrain`),await ve())}let c=(e,i)=>{let a=k((e-l.x0)/t,0,n-1.001),s=k((i-l.z0)/t,0,r-1.001),c=a|0,u=s|0,d=a-c,f=s-u,p=u*n+c,m=o[p]+(o[p+1]-o[p])*d;return m+(o[p+n]+(o[p+n+1]-o[p+n])*d-m)*f},u=a[0];if(u.def.walls){let e=new Float32Array(n*r);for(let[i,a]of u.def.walls){let o=Math.floor(i*u.length/2),s=Math.ceil(a*u.length/2);for(let i=o;i<=s;i+=2){let a=j(o,o+25,i)*(1-j(s-25,s,i)),c=u.xs[i],d=u.zs[i],[f,p]=u.rightAt(i),m=Math.max(0,Math.floor((c-80-l.x0)/t)),h=Math.min(n-1,Math.ceil((c+80-l.x0)/t)),g=Math.max(0,Math.floor((d-80-l.z0)/t)),_=Math.min(r-1,Math.ceil((d+80-l.z0)/t));for(let r=g;r<=_;r++)for(let o=m;o<=h;o++){let s=l.x0+o*t,m=l.z0+r*t,h=s-c,g=m-d,_=h*u.tx[i]+g*u.tz[i];if(Math.abs(_)>3)continue;let v=h*f+g*p,y=Math.abs(v),b=v>0?1:.8,x=.35+1.1*(ie.fbm(s/55,m/55,3)*.5+.5),S=40+ie.noise(s/90,m/90)*14,C=j(14,26,y)*(1-j(S-8,S+22,y)),w=26*b*x*C*a,T=r*n+o;w>e[T]&&(e[T]=w)}}}for(let t=0;t<o.length;t++)o[t]+=e[t]}e(.6,`loading.pistes`),await ve();let d=[];for(let e of a){let t=new Float32Array(e.n),n=new Float32Array(e.n);for(let r=0;r<e.n;r++){t[r]=c(e.xs[r],e.zs[r]);let[i,a]=e.rightAt(r);n[r]=(c(e.xs[r]+i*6,e.zs[r]+a*6)-c(e.xs[r]-i*6,e.zs[r]-a*6))/12}let r=e.def.smooth/2,i=Math.ceil(r*2.5),a=[];for(let e=-i;e<=i;e++)a.push(Math.exp(-(e*e)/(2*r*r)));let o=new Float32Array(e.n),s=new Float32Array(e.n);for(let r=0;r<e.n;r++){let c=0,l=0,u=0;for(let o=-i;o<=i;o++){let s=k(r+o,0,e.n-1);c+=t[s]*a[o+i],u+=n[s]*a[o+i],l+=a[o+i]}o[r]=c/l,s[r]=k(u/l,-.5,.5)}if(e.def.uniformGrade){let t=o[0],n=o[e.n-1];for(let r=0;r<e.n;r++)o[r]=t+(n-t)*r/(e.n-1)}for(let t=1;t<e.n;t++){let n=o[t-1]-e.def.minGrade*2;o[t]>n&&(o[t]=n)}for(let t of e.def.features){let n=t.t*e.length;for(let r=0;r<e.n;r++){let e=(r*2-n)/t.length;t.kind===`roller`?Math.abs(e)<.5&&(o[r]+=t.height*Math.cos(Math.PI*e)**2):e>-1&&e<=0?o[r]+=t.height*(1+e)**2:e>0&&e<.35&&(o[r]+=t.height*(1-j(0,.35,e)))}}e.hs.set(o),d.push(s)}let f=n*r,_=new Float32Array(f),v=new Float32Array(f),y=new Float32Array(f),b=new Float32Array(f),x=new Int32Array(f);for(let o=0;o<a.length;o++){let s=a[o];b.fill(1/0),x.fill(-1);let c=[];for(let e=0;e<s.n;e++){let{width:i,bank:a}=s.widthAt(e*2),o=i/2+a+4,u=s.xs[e],d=s.zs[e],f=Math.max(0,Math.floor((u-o-l.x0)/t)),p=Math.min(n-1,Math.ceil((u+o-l.x0)/t)),m=Math.max(0,Math.floor((d-o-l.z0)/t)),h=Math.min(r-1,Math.ceil((d+o-l.z0)/t));for(let r=m;r<=h;r++){let i=l.z0+r*t;for(let a=f;a<=p;a++){let s=(l.x0+a*t-u)**2+(i-d)**2;if(s>o*o)continue;let f=r*n+a;s<b[f]&&(x[f]<0&&c.push(f),b[f]=s,x[f]=e)}}}let u=s.def.ice;for(let e of c){let r=x[e],a=e%n,c=e/n|0,f=l.x0+a*t,p=l.z0+c*t,m=f-s.xs[r],h=p-s.zs[r],g=m*s.tx[r]+h*s.tz[r],[b,S]=s.rightAt(r),C=m*b+h*S,w=k(r*2+g,0,s.length),{width:T,bank:E}=s.widthAt(w),D=1-j(T/2,T/2+E,Math.abs(C));if((r===0&&g<0||r===s.n-1&&g>0)&&(D*=1-j(0,E+6,Math.abs(g))),D<=0)continue;let O=s.pointAt(w),A=k(C,-T/2-E,T/2+E),ee=O.h+s.def.tilt*d[o][r]*A;_[e]+=D,v[e]+=D*ee;let M=1-j(T/2-2,T/2+3,Math.abs(C));(M>y[e]||M===y[e]&&D>y[e])&&(y[e]=M,i.route[e]=M>.05?o:i.route[e],i.dir[e*2]=Math.round(s.tx[r]*127),i.dir[e*2+1]=Math.round(s.tz[r]*127),M>.5&&(i.surf[e]=s.inRanges(w,u)?2:1))}e(.62+o/a.length*.2,`loading.pistes`),await ve()}for(let e=0;e<f;e++){let t=_[e];i.h[e]=t>1?v[e]/t:o[e]*(1-t)+v[e];let n=_[e]>.25&&y[e]<.02?6:0;i.piste[e]=Math.max(n,Math.round(k(y[e],0,1)*255))}let S=[];for(let e of h)S.push({x:e.bottom[0],z:e.bottom[1],r:30,h:0}),S.push({x:e.top[0],z:e.top[1],r:12,h:0});for(let e of g)S.push({x:e.pos[0],z:e.pos[1],r:26,h:0});for(let e of S)e.h=i.height(e.x,e.z);for(let e of S){let a=e.r+26,o=Math.max(0,Math.floor((e.x-a-l.x0)/t)),s=Math.min(n-1,Math.ceil((e.x+a-l.x0)/t)),c=Math.max(0,Math.floor((e.z-a-l.z0)/t)),u=Math.min(r-1,Math.ceil((e.z+a-l.z0)/t));for(let r=c;r<=u;r++)for(let c=o;c<=s;c++){let o=l.x0+c*t,s=l.z0+r*t,u=Math.hypot(o-e.x,s-e.z),d=1-j(e.r*.6,a,u);if(d<=0)continue;let f=r*n+c;i.h[f]=A(i.h[f],e.h,d),d>.5&&i.surf[f]===0&&(i.surf[f]=1,i.piste[f]=Math.max(i.piste[f],Math.round(d*255)))}}for(let e=1;e<r-1;e++)for(let r=1;r<n-1;r++){let a=e*n+r,o=(i.h[a+1]-i.h[a-1])/(2*t),s=(i.h[a+n]-i.h[a-n])/(2*t);Math.atan(Math.hypot(o,s))>.72&&i.piste[a]<128&&(i.surf[a]=3)}e(.85,`loading.pistes`);for(let e of a){let t=e.def.timing;t&&e.buildGates(t.gateSpacing,t.gateWidth,t.start*e.length,t.finish*e.length)}return{hf:i,routes:a,pads:S}}var be=e=>e.airTime>=.5;function xe(e){return Math.abs(e.spin*180/Math.PI)}function Se(e){let t=xe(e),n=e.airTime*1.1+e.height*.22+e.distance*.015+Math.floor(t/170)*.7+Math.abs(e.flips)*1.1+(e.grab>.25?.5:0),r=n<1.2?1:n<2.3?2:3;return e.impact>9&&r--,(e.misalign>.45||e.pitchError>.35)&&r--,Math.max(1,Math.min(3,r))}function Ce(e,t){let n=xe(e);return Math.round((e.airTime*120+e.height*30+Math.floor(n/170)*250+Math.abs(e.flips)*600+(e.grab>.25?150:0)+(e.switchLanding?100:0))*(.5+t*.5))}var F=1e3,we=1001,Te=1002,Ee=1003,I=1004,De=1005,L=1006,R=1007,Oe=1008,ke=1009,Ae=1010,je=1011,Me=1012,Ne=1013,Pe=1014,Fe=1015,Ie=1016,Le=1017,Re=1018,ze=1020,Be=35902,Ve=35899,He=1021,Ue=1022,We=1023,Ge=1026,Ke=1027,qe=1028,Je=1029,Ye=1030,Xe=1031,Ze=1033,Qe=33776,$e=33777,et=33778,tt=33779,nt=35840,rt=35841,it=35842,at=35843,ot=36196,st=37492,ct=37496,lt=37488,ut=37489,dt=37490,ft=37491,pt=37808,mt=37809,ht=37810,gt=37811,_t=37812,vt=37813,yt=37814,bt=37815,xt=37816,St=37817,Ct=37818,wt=37819,Tt=37820,Et=37821,Dt=36492,Ot=36494,kt=36495,At=36283,jt=36284,Mt=36285,Nt=36286,Pt=2300,Ft=2301,It=2302,Lt=2303,Rt=2400,zt=2401,Bt=2402,Vt=3200,Ht=3201,Ut=`srgb`,Wt=`srgb-linear`,Gt=`linear`,Kt=`srgb`,qt=7680,Jt=35044,Yt=35048,Xt=2e3;function Zt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $t(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function en(){let e=$t(`canvas`);return e.style.display=`block`,e}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in tn||(tn[t]=!0,z(...e))}function on(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ln=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+`-`+ln[t&255]+ln[t>>8&255]+`-`+ln[t>>16&15|64]+ln[t>>24&255]+`-`+ln[n&63|128]+ln[n>>8&255]+`-`+ln[n>>16&255]+ln[n>>24&255]+ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function gn(e,t,n){return e===t?0:(n-e)/(t-e)}function _n(e,t,n){return(1-n)*e+n*t}function vn(e,t,n,r){return _n(e,t,1-Math.exp(-n*r))}function yn(e,t=1){return t-Math.abs(mn(e,t*2)-t)}function bn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function xn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Sn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Cn(e,t){return e+Math.random()*(t-e)}function wn(e){return e*(.5-Math.random())}function Tn(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function En(e){return e*dn}function Dn(e){return e*fn}function On(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function kn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function An(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function jn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nn(e,t){if(t.constructor===Float32Array)return e;let n=Mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Pn(e,t){if(t.constructor===Float32Array)return e;let n=Mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Fn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:V,euclideanModulo:mn,mapLinear:hn,inverseLerp:gn,lerp:_n,damp:vn,pingpong:yn,smoothstep:bn,smootherstep:xn,randInt:Sn,randFloat:Cn,randFloatSpread:wn,seededRandom:Tn,degToRad:En,radToDeg:Dn,isPowerOfTwo:On,ceilPowerOfTwo:kn,floorPowerOfTwo:An,setQuaternionFromProperEuler:jn,normalize:Pn,denormalize:Nn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ln.copy(this).projectOnVector(e),this.sub(Ln)}reflect(e){return this.sub(Ln.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ln=new U,Rn=new In,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(zn.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(zn.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(zn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zn=new W,Bn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hn(){let e={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Wn(e.r),e.g=Wn(e.g),e.b=Wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Gn(e.r),e.g=Gn(e.g),e.b=Gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Wt]:{primaries:t,whitePoint:r,transfer:Gt,toXYZ:Bn,fromXYZ:Vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:t,whitePoint:r,transfer:Kt,toXYZ:Bn,fromXYZ:Vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),e}var Un=Hn();function Wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Kn,qn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kn===void 0&&(Kn=$t(`canvas`)),Kn.width=e.width,Kn.height=e.height;let t=Kn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Kn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=$t(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Wn(t[e]/255)*255):t[e]=Wn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Jn=0,Yn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jn++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Xn(r[t].image)):e.push(Xn(r[t]))}else e=Xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?qn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Zn=0,Qn=new U,$n=class e extends cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=we,i=we,a=L,o=Oe,s=We,c=ke,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zn++}),this.uuid=pn(),this.name=``,this.source=new Yn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qn).x}get height(){return this.source.getSize(Qn).y}get depth(){return this.source.getSize(Qn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case F:e.x-=Math.floor(e.x);break;case we:e.x=e.x<0?0:1;break;case Te:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case F:e.y-=Math.floor(e.y);break;case we:e.y=e.y<0?0:1;break;case Te:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null,$n.DEFAULT_MAPPING=300,$n.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:L,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new $n({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:L,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Yn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=we,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ir=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=we,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ar=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new U,sr=new ar,cr=new U(0,0,0),lr=new U(1,1,1),ur=new U,dr=new U,fr=new U,pr=new ar,mr=new In,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new U,yr=new In,br=new ar,xr=new U,Sr=new U,Cr=new U,wr=new In,Tr=new U(1,0,0),Er=new U(0,1,0),Dr=new U(0,0,1),Or={type:`added`},kr={type:`removed`},Ar={type:`childadded`,child:null},jr={type:`childremoved`,child:null},Mr=class e extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new hr,r=new In,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ar},normalMatrix:{value:new W}}),this.matrix=new ar,this.matrixWorld=new ar,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(Dr,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(Dr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Or),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kr),jr.child=e,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Or),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Mr.DEFAULT_UP=new U(0,1,0),Mr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nr=class extends Mr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Pr={type:`move`},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ir={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Lr={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function zr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Un.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Un.workingColorSpace){return this.r=e,this.g=t,this.b=n,Un.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Un.workingColorSpace){if(e=mn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=zr(i,r,e+1/3),this.g=zr(i,r,e),this.b=zr(i,r,e-1/3)}return Un.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Ir[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Un.workingToColorSpace(Br.copy(this),e),Math.round(V(Br.r*255,0,255))*65536+Math.round(V(Br.g*255,0,255))*256+Math.round(V(Br.b*255,0,255))}getHexString(e=Ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Un.workingColorSpace){Un.workingToColorSpace(Br.copy(this),t);let n=Br.r,r=Br.g,i=Br.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Un.workingColorSpace){return Un.workingToColorSpace(Br.copy(this),t),e.r=Br.r,e.g=Br.g,e.b=Br.b,e}getStyle(e=Ut){Un.workingToColorSpace(Br.copy(this),e);let t=Br.r,n=Br.g,r=Br.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(Rr);let n=_n(Lr.h,Rr.h,t),r=_n(Lr.s,Rr.s,t),i=_n(Lr.l,Rr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Br=new G;G.NAMES=Ir;var Vr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Hr=class extends Mr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ur=new U,Wr=new U,Gr=new U,Kr=new U,qr=new U,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=new er,ei=new er,ti=new er,ni=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ur.subVectors(e,t),r.cross(Ur);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ur.subVectors(r,t),Wr.subVectors(n,t),Gr.subVectors(e,t);let a=Ur.dot(Ur),o=Ur.dot(Wr),s=Ur.dot(Gr),c=Wr.dot(Wr),l=Wr.dot(Gr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kr)!==null&&Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Kr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Kr.x),s.addScaledVector(a,Kr.y),s.addScaledVector(o,Kr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return $r.setScalar(0),ei.setScalar(0),ti.setScalar(0),$r.fromBufferAttribute(e,t),ei.fromBufferAttribute(e,n),ti.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($r,i.x),a.addScaledVector(ei,i.y),a.addScaledVector(ti,i.z),a}static isFrontFacing(e,t,n,r){return Ur.subVectors(n,t),Wr.subVectors(e,t),Ur.cross(Wr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ur.subVectors(this.c,this.b),Wr.subVectors(this.a,this.b),Ur.cross(Wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;qr.subVectors(r,n),Jr.subVectors(i,n),Xr.subVectors(e,n);let s=qr.dot(Xr),c=Jr.dot(Xr);if(s<=0&&c<=0)return t.copy(n);Zr.subVectors(e,r);let l=qr.dot(Zr),u=Jr.dot(Zr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(qr,a);Qr.subVectors(e,i);let f=qr.dot(Qr),p=Jr.dot(Qr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Jr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Yr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Yr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(qr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ai):ai.fromBufferAttribute(r,t),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oi.copy(e.boundingBox)),oi.applyMatrix4(e.matrixWorld),this.union(oi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pi),mi.subVectors(this.max,pi),si.subVectors(e.a,pi),ci.subVectors(e.b,pi),li.subVectors(e.c,pi),ui.subVectors(ci,si),di.subVectors(li,ci),fi.subVectors(si,li);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-fi.z,fi.y,ui.z,0,-ui.x,di.z,0,-di.x,fi.z,0,-fi.x,-ui.y,ui.x,0,-di.y,di.x,0,-fi.y,fi.x,0];return!_i(t,si,ci,li,mi)||(t=[1,0,0,0,1,0,0,0,1],!_i(t,si,ci,li,mi))?!1:(hi.crossVectors(ui,di),t=[hi.x,hi.y,hi.z],_i(t,si,ci,li,mi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new U,new U,new U,new U,new U,new U,new U,new U],ai=new U,oi=new ri,si=new U,ci=new U,li=new U,ui=new U,di=new U,fi=new U,pi=new U,mi=new U,hi=new U,gi=new U;function _i(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gi.fromArray(e,a);let o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),s=t.dot(gi),c=n.dot(gi),l=r.dot(gi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vi=new U,yi=new H,bi=0,xi=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Jt,this.updateRanges=[],this.gpuType=Fe,this.version=0,this._normalizationScale=e===void 0?void 0:Mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXY(t,yi.x,yi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix3(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Nn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Pn(e,this.array):Math.round(e*t)}},Si=class extends xi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ci=class extends xi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends xi{constructor(e,t,n){super(new Float32Array(e),t,n)}},wi=new ri,Ti=new U,Ei=new U,Di=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ti.subVectors(e,this.center);let t=Ti.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ti,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ei.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ti.copy(e.center).add(Ei)),this.expandByPoint(Ti.copy(e.center).sub(Ei))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=0,ki=new ar,Ai=new Mr,ji=new U,Mi=new ri,Ni=new ri,Pi=new U,Fi=class e extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oi++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Zt(e)?Ci:Si)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,n){return ki.makeTranslation(e,t,n),this.applyMatrix4(ki),this}scale(e,t,n){return ki.makeScale(e,t,n),this.applyMatrix4(ki),this}lookAt(e){return Ai.lookAt(e),Ai.updateMatrix(),this.applyMatrix4(Ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mi.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ni.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(Mi.min,Ni.min),Mi.expandByPoint(Pi),Pi.addVectors(Mi.max,Ni.max),Mi.expandByPoint(Pi)):(Mi.expandByPoint(Ni.min),Mi.expandByPoint(Ni.max))}Mi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pi.fromBufferAttribute(a,t),o&&(ji.fromBufferAttribute(e,t),Pi.add(ji)),r=Math.max(r,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xi(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ii=new U,Li=new U,Ri=new W,zi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ii.subVectors(n,t).cross(Li.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ii),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ri.getNormalMatrix(e),r=this.coplanarPoint(Ii).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bi=0,Vi=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bi++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qt,this.stencilZFail=qt,this.stencilZPass=qt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hi=new U,Ui=new U,Wi=new U,Gi=new U,Ki=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ui.copy(e).add(t).multiplyScalar(.5),Wi.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Ui);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wi),o=Gi.dot(this.direction),s=-Gi.dot(Wi),c=Gi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ui).addScaledVector(Wi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,P=j-te*M,se=ee-ne*M,ce=P*oe-se*ae,le=re*se-ie*P,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=N*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ji=new ar,Yi=new Ki,Xi=new Di,Zi=new U,Qi=new U,$i=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,q=class extends Mr{constructor(e=new Fi,t=new qi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){na.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ta.fromBufferAttribute(s,e),a?na.addScaledVector(ta,r):na.addScaledVector(ta.sub(t),r))}t.add(na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xi.copy(n.boundingSphere),Xi.applyMatrix4(i),Yi.copy(e.ray).recast(e.near),Xi.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Xi,Zi)===null||Yi.origin.distanceToSquared(Zi)>(e.far-e.near)**2)||(Ji.copy(i).invert(),Yi.copy(e.ray).applyMatrix4(Ji),(n.boundingBox===null||Yi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oa(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oa(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oa(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oa(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function aa(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ia.copy(s),ia.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ia);return l<n.near||l>n.far?null:{distance:l,point:ia.clone(),object:e}}function oa(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qi),e.getVertexPosition(c,$i),e.getVertexPosition(l,ea);let u=aa(e,t,n,r,Qi,$i,ea,ra);if(u){let e=new U;ni.getBarycoord(ra,Qi,$i,ea,e),i&&(u.uv=ni.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=ni.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=ni.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};ni.getNormal(Qi,$i,ea,t.normal),u.face=t,u.barycoord=e}return u}var sa=class extends $n{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ee,l=Ee,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ca=class extends xi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new ar,ua=new ar,da=[],fa=new ri,pa=new ar,ma=new q,ha=new Di,ga=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pa)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),fa.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(fa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),ha.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,la),ua.multiplyMatrices(n,la),ma.matrixWorld=ua,ma.raycast(e,da);for(let e=0,n=da.length;e<n;e++){let n=da[e];n.instanceId=i,n.object=this,t.push(n)}da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(r*this.count),r,this.count,qe,Fe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_a=new Di,va=new H(.5,.5),ya=new U,ba=class{constructor(e=new zi,t=new zi,n=new zi,r=new zi,i=new zi,a=new zi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_a)}intersectsSprite(e){return _a.center.set(0,0,0),_a.radius=.7071067811865476+va.distanceTo(e.center),_a.applyMatrix4(e.matrixWorld),this.intersectsSphere(_a)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ya.x=r.normal.x>0?e.max.x:e.min.x,ya.y=r.normal.y>0?e.max.y:e.min.y,ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xa=new ar,Sa=class e{constructor(){this.coordinateSystem=Xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xa.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ba),n[e].setFromProjectionMatrix(xa,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ba),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ca=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wa=new U,Ta=new U,Ea=new ar,Da=new Ki,Oa=new Di,ka=new U,Aa=new U,ja=class extends Mr{constructor(e=new Fi,t=new Ca){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wa.fromBufferAttribute(t,e-1),Ta.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wa.distanceTo(Ta);e.setAttribute(`lineDistance`,new K(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=i,e.ray.intersectsSphere(Oa)===!1)return;Ea.copy(r).invert(),Da.copy(e.ray).applyMatrix4(Ea);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ma(this,e,Da,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ma(this,e,Da,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ma(this,e,Da,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ma(this,e,Da,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ma(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wa.fromBufferAttribute(s,i),Ta.fromBufferAttribute(s,a),n.distanceSqToSegment(wa,Ta,ka,Aa)>r)return;ka.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ka);if(!(c<t.near||c>t.far))return{distance:c,point:Aa.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Na=new U,Pa=new U,Fa=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Na.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Na.distanceTo(Pa);e.setAttribute(`lineDistance`,new K(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ia=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},La=new ar,Ra=new Ki,za=new Di,Ba=new U,Va=class extends Mr{constructor(e=new Fi,t=new Ia){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),za.radius+=i,e.ray.intersectsSphere(za)===!1)return;La.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(La);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ba.fromBufferAttribute(l,n),Ha(Ba,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ba.fromBufferAttribute(l,a),Ha(Ba,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ha(e,t,n,r,i,a,o){let s=Ra.distanceSqToPoint(e);if(s<n){let n=new U;Ra.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ua=class extends $n{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends $n{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ga=class extends $n{constructor(e,t,n=Pe,r,i,a,o=Ee,s=Ee,c,l=Ge,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ka=class extends Ga{constructor(e,t=Pe,n=301,r,i,a=Ee,o=Ee,s,c=Ge){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},J=class e extends Fi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ja=class e extends Fi{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ya=class e extends Fi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class e extends Ya{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class e extends Fi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Qa=class e extends Za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$a=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new ar;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends $a{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends eo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function no(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ro=new U,io=new U,ao=new no,oo=new no,so=new no,co=class extends $a{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(io.subVectors(r[0],r[1]).add(r[0]),c=io);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ro.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ro),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ao.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),oo.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),so.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ao.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),oo.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),so.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ao.calc(s),oo.calc(s),so.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lo(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function uo(e,t){let n=1-e;return n*n*t}function fo(e,t){return 2*(1-e)*e*t}function po(e,t){return e*e*t}function mo(e,t,n,r){return uo(e,t)+fo(e,n)+po(e,r)}function ho(e,t){let n=1-e;return n*n*n*t}function go(e,t){let n=1-e;return 3*n*n*e*t}function _o(e,t){return 3*(1-e)*e*e*t}function vo(e,t){return e*e*e*t}function yo(e,t,n,r,i){return ho(e,t)+go(e,n)+_o(e,r)+vo(e,i)}var bo=class extends $a{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(yo(e,r.x,i.x,a.x,o.x),yo(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends $a{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(yo(e,r.x,i.x,a.x,o.x),yo(e,r.y,i.y,a.y,o.y),yo(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends $a{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends $a{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends $a{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(mo(e,r.x,i.x,a.x),mo(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends $a{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(mo(e,r.x,i.x,a.x),mo(e,r.y,i.y,a.y),mo(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends $a{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(lo(o,s.x,c.x,l.x,u.x),lo(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:co,CubicBezierCurve:bo,CubicBezierCurve3:xo,EllipseCurve:eo,LineCurve:So,LineCurve3:Co,QuadraticBezierCurve:wo,QuadraticBezierCurve3:To,SplineCurve:Eo}),Oo=class extends $a{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Do[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ko=class extends Oo{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new So(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new wo(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new bo(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Eo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new eo(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ao=class extends ko{constructor(e){super(e),this.uuid=pn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ko().fromJSON(n))}return this}};function jo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Mo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=zo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Po(a,o,n,s,c,l,0),o}function Mo(e,t,n,r,i){let a;if(i===ls(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=os(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=os(i/r|0,e[i],e[i+1],a);return a&&Qo(a,a.next)&&(ss(a),a=a.next),a}function No(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Qo(n,n.next)||Zo(n.prev,n,n.next)===0)){if(ss(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Po(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Wo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Io(e,r,i,a):Fo(e))t.push(c.i,e.i,l.i),ss(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Lo(No(e),t),Po(e,t,n,r,i,a,2)):o===2&&Ro(e,t,n,r,i,a):Po(No(e),t,n,r,i,a,1);break}}}function Fo(e){let t=e.prev,n=e,r=e.next;if(Zo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Yo(i,s,a,c,o,l,m.x,m.y)&&Zo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Io(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Zo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ko(p,m,t,n,r),v=Ko(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Yo(s,u,c,d,l,f,y.x,y.y)&&Zo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Yo(s,u,c,d,l,f,b.x,b.y)&&Zo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Yo(s,u,c,d,l,f,y.x,y.y)&&Zo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Yo(s,u,c,d,l,f,b.x,b.y)&&Zo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Lo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Qo(r,i)&&$o(r,n,n.next,i)&&rs(r,i)&&rs(i,r)&&(t.push(r.i,n.i,i.i),ss(n),ss(n.next),n=e=i),n=n.next}while(n!==e);return No(n)}function Ro(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Xo(o,e)){let s=as(o,e);o=No(o,o.next),s=No(s,s.next),Po(o,t,n,r,i,a,0),Po(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function zo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Mo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(qo(o))}i.sort(Bo);for(let e=0;e<i.length;e++)n=Vo(i[e],n);return n}function Bo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Vo(e,t){let n=Ho(e,t);if(!n)return t;let r=as(n,e);return No(r,r.next),No(n,n.next)}function Ho(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Qo(e,n))return n;do{if(Qo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Jo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rs(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Uo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Uo(e,t){return Zo(e.prev,e,t.prev)<0&&Zo(t.next,e,e.next)<0}function Wo(e,t,n,r){let i=e;do i.z===0&&(i.z=Ko(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Go(i)}function Go(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ko(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function qo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Jo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Yo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Jo(e,t,n,r,i,a,o,s)}function Xo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ns(e,t)&&(rs(e,t)&&rs(t,e)&&is(e,t)&&(Zo(e.prev,e,t.prev)||Zo(e,t.prev,t))||Qo(e,t)&&Zo(e.prev,e,e.next)>0&&Zo(t.prev,t,t.next)>0)}function Zo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Qo(e,t){return e.x===t.x&&e.y===t.y}function $o(e,t,n,r){let i=ts(Zo(e,t,n)),a=ts(Zo(e,t,r)),o=ts(Zo(n,r,e)),s=ts(Zo(n,r,t));return!!(i!==a&&o!==s||i===0&&es(e,n,t)||a===0&&es(e,r,t)||o===0&&es(n,e,r)||s===0&&es(n,t,r))}function es(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ts(e){return e>0?1:e<0?-1:0}function ns(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&$o(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function rs(e,t){return Zo(e.prev,e,e.next)<0?Zo(e,t,e.next)>=0&&Zo(e,e.prev,t)>=0:Zo(e,t,e.prev)<0||Zo(e,e.next,t)<0}function is(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function as(e,t){let n=cs(e.i,e.x,e.y),r=cs(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function os(e,t,n,r){let i=cs(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ss(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cs(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ls(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var us=class{static triangulate(e,t,n=2){return jo(e,t,n)}},ds=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];fs(e),ps(n,e);let a=e.length;t.forEach(fs);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ps(n,t[e]);let o=us.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function fs(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ps(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ms=class e extends Fi{constructor(e=new Ao([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?hs:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ds.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ds.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=ds.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);P(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);P(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=ds.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),P(x.x,x.y,x.z)):P(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),P(x.x,x.y,x.z)):P(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);P(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?P(i.x,i.y+g[s-1].y,g[s-1].x+n):P(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function P(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return gs(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Do[i.type]().fromJSON(i)),new e(r,t.options)}},hs={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function gs(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var _s=class e extends Fi{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vs=class e extends Fi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ys=class e extends Fi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bs=class e extends Fi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xs=class e extends Fi{constructor(e=new To(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Do[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ss(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ws(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ws(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cs(e){let t={};for(let n=0;n<e.length;n++){let r=Ss(e[n]);for(let e in r)t[e]=r[e]}return t}function ws(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ts(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Es(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Un.workingColorSpace}var Ds={clone:Ss,merge:Cs},Os=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ks=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,As=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Os,this.fragmentShader=ks,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Ts(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},js=class extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ms=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ps=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Is(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ls=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Rs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rt,endingEnd:Rt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zt:i=e,o=2*t-n;break;case Bt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case zt:a=e,s=2*n-t;break;case Bt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vs=class extends Ls{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ws(n,t,g,y,r);i[p]=Hs(x,o,_,b,m)}return i}};function Hs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Us(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ws(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Hs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Us(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Gs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Is(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pt:t=this.InterpolantFactoryMethodDiscrete;break;case Ft:t=this.InterpolantFactoryMethodLinear;break;case It:t=this.InterpolantFactoryMethodSmooth;break;case Lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pt;case this.InterpolantFactoryMethodLinear:return Ft;case this.InterpolantFactoryMethodSmooth:return It;case this.InterpolantFactoryMethodBezier:return Lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Is(this.settings)&&(Ks(this.settings.inTangents,e),Ks(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Is(this.settings)&&(qs(this.settings.inTangents,e),qs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Qt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===It,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Is(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ks(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function qs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Gs.prototype.ValueTypeName=``,Gs.prototype.TimeBufferType=Float32Array,Gs.prototype.ValueBufferType=Float32Array,Gs.prototype.DefaultInterpolation=Ft;var Js=class extends Gs{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName=`bool`,Js.prototype.ValueBufferType=Array,Js.prototype.DefaultInterpolation=Pt,Js.prototype.InterpolantFactoryMethodLinear=void 0,Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}};Ys.prototype.ValueTypeName=`color`;var Xs=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}};Xs.prototype.ValueTypeName=`number`;var Zs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)In.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qs=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zs(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName=`quaternion`,Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Gs{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName=`string`,$s.prototype.ValueBufferType=Array,$s.prototype.DefaultInterpolation=Pt,$s.prototype.InterpolantFactoryMethodLinear=void 0,$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Gs{constructor(e,t,n,r){super(e,t,n,r)}};ec.prototype.ValueTypeName=`vector`;var tc=class extends Mr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nc=class extends tc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Mr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rc=new ar,ic=new U,ac=new U,oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=ke,this.map=null,this.mapPass=null,this.matrix=new ar,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new er(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(ic),ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ac),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=new U,cc=new In,lc=new U,uc=class extends Mr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ar,this.projectionMatrix=new ar,this.projectionMatrixInverse=new ar,this.coordinateSystem=Xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,cc,lc),lc.x===1&&lc.y===1&&lc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,cc,lc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sc,cc,lc),lc.x===1&&lc.y===1&&lc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,cc,lc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dc=new U,fc=new H,pc=new H,mc=class extends uc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dc.x,dc.y).multiplyScalar(-e/dc.z),dc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dc.x,dc.y).multiplyScalar(-e/dc.z)}getViewSize(e,t){return this.getViewBounds(e,fc,pc),t.subVectors(pc,fc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hc=class extends uc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends oc{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_c=class extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Mr.DEFAULT_UP),this.updateMatrix(),this.target=new Mr,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vc=-90,yc=1,bc=class extends Mr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mc(vc,yc,e,t);r.layers=this.layers,this.add(r);let i=new mc(vc,yc,e,t);i.layers=this.layers,this.add(i);let a=new mc(vc,yc,e,t);a.layers=this.layers,this.add(a);let o=new mc(vc,yc,e,t);o.layers=this.layers,this.add(o);let s=new mc(vc,yc,e,t);s.layers=this.layers,this.add(s);let c=new mc(vc,yc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xc=class extends mc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cc.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Cc(){this._document.hidden===!1&&this.reset()}var wc=`\\[\\]\\.:\\/`,Tc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ec=`[^\\[\\]\\.:\\/]`,Dc=`[^`+wc.replace(`\\.`,``)+`]`,Oc=`((?:WC+[\\/:])*)`.replace(`WC`,Ec),kc=`(WCOD+)?`.replace(`WCOD`,Dc),Ac=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ec),jc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ec),Mc=RegExp(`^`+Oc+kc+Ac+jc+`$`),Nc=[`material`,`materials`,`bones`,`map`],Pc=class{constructor(e,t,n){let r=n||Fc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Fc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tc,``)}static parseTrackName(e){let t=Mc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Nc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fc.Composite=Pc,Fc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Fc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Fc.prototype.GetterByBindingType=[Fc.prototype._getValue_direct,Fc.prototype._getValue_array,Fc.prototype._getValue_arrayElement,Fc.prototype._getValue_toArray],Fc.prototype.SetterByBindingTypeAndVersioning=[[Fc.prototype._setValue_direct,Fc.prototype._setValue_direct_setNeedsUpdate,Fc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fc.prototype._setValue_array,Fc.prototype._setValue_array_setNeedsUpdate,Fc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fc.prototype._setValue_arrayElement,Fc.prototype._setValue_arrayElement_setNeedsUpdate,Fc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fc.prototype._setValue_fromArray,Fc.prototype._setValue_fromArray_setNeedsUpdate,Fc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ic(e,t,n,r){let i=Lc(r);switch(n){case He:return e*t;case qe:case Je:return e*t/i.components*i.byteLength;case Ye:case Xe:return e*t*2/i.components*i.byteLength;case Ue:return e*t*3/i.components*i.byteLength;case We:case Ze:return e*t*4/i.components*i.byteLength;case Qe:case $e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rt:case at:return Math.max(e,16)*Math.max(t,8)/4;case nt:case it:return Math.max(e,8)*Math.max(t,8)/2;case ot:case st:case lt:case ut:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ct:case dt:case ft:case pt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ht:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _t:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ct:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Dt:case Ot:case kt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case At:case jt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Mt:case Nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Lc(e){switch(e){case ke:case Ae:return{byteLength:1,components:1};case Me:case je:case Ie:return{byteLength:2,components:1};case Le:case Re:return{byteLength:2,components:4};case Pe:case Ne:case Fe:return{byteLength:4,components:1};case Be:case Ve:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Rc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function zc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Bc={basic:{uniforms:Cs([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Cs([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Cs([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Cs([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Cs([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new G(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Cs([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Cs([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Cs([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Cs([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Cs([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Cs([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Cs([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Cs([X.lights,X.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Bc.physical={uniforms:Cs([Bc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Vc={r:0,b:0,g:0},Hc=new ar,Uc=new W;Uc.set(-1,0,0,0,1,0,0,0,1);function Wc(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new J(1,1,1),new As({name:`BackgroundCubeMaterial`,uniforms:Ss(Bc.backgroundCube.uniforms),vertexShader:Bc.backgroundCube.vertexShader,fragmentShader:Bc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uc),l.material.toneMapped=Un.getTransfer(i.colorSpace)!==Kt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new vs(2,2),new As({name:`BackgroundMaterial`,uniforms:Ss(Bc.background.uniforms),vertexShader:Bc.background.vertexShader,fragmentShader:Bc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Un.getTransfer(i.colorSpace)!==Kt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Vc,Es(e)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Gc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Kc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function qc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Jc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zi,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Yc=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new J(5,5,5),i=new As({name:`CubemapFromEquirect`,uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=L),new bc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Xc=256,Zc=3,Qc=20,$c=256,el=16,tl=3,nl=new U,rl=new G,il=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bc(1,10,null),this._boxMesh=new q(new J(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=nl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rl));let h=new bc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xc,An(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Xc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=al(e,!1,!1),n=Math.log2(e)-Zc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=al(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ul()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sl(),this._integrationMaterial=cl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/el);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/($c*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ll());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function al(e,t,n){return new Yc(e,{minFilter:Oe,generateMipmaps:t,type:Ie,colorSpace:Wt,depthBuffer:n})}function ol(e,t,n){return new As({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sl(){return ol(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$c}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cl(){return ol(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:el}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ll(){return ol(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ul(){return ol(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dl(){return ol(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Yc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new il(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new il(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function pl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ml(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ci:Si)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function hl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function _l(e,t,n){let r=new WeakMap,i=new er;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new rr(h,p,m,u);g.type=Fe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function vl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var yl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bl(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fi;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new js({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new hc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new nr(t,n,{type:Ie,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:Ie,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ga(t,n),a===!0&&(l.format=Ke,l.type=ze)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Un.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var xl=new $n,Sl=new Ga(1,1),Cl=new Ka(1),wl=new rr,Tl=new ir,El=new Ua,Dl=[],Ol=[],kl=new Float32Array(16),Al=new Float32Array(9),jl=new Float32Array(4);function Ml(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Dl[i];if(a===void 0&&(a=new Float32Array(i),Dl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Nl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Pl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Fl(e,t){let n=Ol[t];n===void 0&&(n=new Int32Array(t),Ol[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Il(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Nl(n,t))return;e.uniform2fv(this.addr,t),Pl(n,t)}}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Nl(n,t))return;e.uniform3fv(this.addr,t),Pl(n,t)}}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Nl(n,t))return;e.uniform4fv(this.addr,t),Pl(n,t)}}function Bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Nl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Pl(n,t)}else{if(Nl(n,r))return;jl.set(r),e.uniformMatrix2fv(this.addr,!1,jl),Pl(n,r)}}function Vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Nl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Pl(n,t)}else{if(Nl(n,r))return;Al.set(r),e.uniformMatrix3fv(this.addr,!1,Al),Pl(n,r)}}function Hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Nl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Pl(n,t)}else{if(Nl(n,r))return;kl.set(r),e.uniformMatrix4fv(this.addr,!1,kl),Pl(n,r)}}function Ul(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Nl(n,t))return;e.uniform2iv(this.addr,t),Pl(n,t)}}function Gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Nl(n,t))return;e.uniform3iv(this.addr,t),Pl(n,t)}}function Kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Nl(n,t))return;e.uniform4iv(this.addr,t),Pl(n,t)}}function ql(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Nl(n,t))return;e.uniform2uiv(this.addr,t),Pl(n,t)}}function Yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Nl(n,t))return;e.uniform3uiv(this.addr,t),Pl(n,t)}}function Xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Nl(n,t))return;e.uniform4uiv(this.addr,t),Pl(n,t)}}function Zl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ql(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Zl(Sl):xl,n.setTexture2D(t||a,i)}function $l(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tl,i)}function eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Zl(Cl):El,n.setTextureCube(t||a,i)}function tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wl,i)}function nu(e){switch(e){case 5126:return Il;case 35664:return Ll;case 35665:return Rl;case 35666:return zl;case 35674:return Bl;case 35675:return Vl;case 35676:return Hl;case 5124:case 35670:return Ul;case 35667:case 35671:return Wl;case 35668:case 35672:return Gl;case 35669:case 35673:return Kl;case 5125:return ql;case 36294:return Jl;case 36295:return Yl;case 36296:return Xl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ql;case 35679:case 36299:case 36307:return $l;case 35680:case 36300:case 36308:case 36293:return eu;case 36289:case 36303:case 36311:case 36292:return tu}}function ru(e,t){e.uniform1fv(this.addr,t)}function iu(e,t){let n=Ml(t,this.size,2);e.uniform2fv(this.addr,n)}function au(e,t){let n=Ml(t,this.size,3);e.uniform3fv(this.addr,n)}function ou(e,t){let n=Ml(t,this.size,4);e.uniform4fv(this.addr,n)}function su(e,t){let n=Ml(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cu(e,t){let n=Ml(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lu(e,t){let n=Ml(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uu(e,t){e.uniform1iv(this.addr,t)}function du(e,t){e.uniform2iv(this.addr,t)}function fu(e,t){e.uniform3iv(this.addr,t)}function pu(e,t){e.uniform4iv(this.addr,t)}function mu(e,t){e.uniform1uiv(this.addr,t)}function hu(e,t){e.uniform2uiv(this.addr,t)}function gu(e,t){e.uniform3uiv(this.addr,t)}function _u(e,t){e.uniform4uiv(this.addr,t)}function vu(e,t,n){let r=this.cache,i=t.length,a=Fl(n,i);Nl(r,a)||(e.uniform1iv(this.addr,a),Pl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Zl(Sl):xl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function yu(e,t,n){let r=this.cache,i=t.length,a=Fl(n,i);Nl(r,a)||(e.uniform1iv(this.addr,a),Pl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tl,a[e])}function bu(e,t,n){let r=this.cache,i=t.length,a=Fl(n,i);Nl(r,a)||(e.uniform1iv(this.addr,a),Pl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Zl(Cl):El;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xu(e,t,n){let r=this.cache,i=t.length,a=Fl(n,i);Nl(r,a)||(e.uniform1iv(this.addr,a),Pl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wl,a[e])}function Su(e){switch(e){case 5126:return ru;case 35664:return iu;case 35665:return au;case 35666:return ou;case 35674:return su;case 35675:return cu;case 35676:return lu;case 5124:case 35670:return uu;case 35667:case 35671:return du;case 35668:case 35672:return fu;case 35669:case 35673:return pu;case 5125:return mu;case 36294:return hu;case 36295:return gu;case 36296:return _u;case 35678:case 36198:case 36298:case 36306:case 35682:return vu;case 35679:case 36299:case 36307:return yu;case 35680:case 36300:case 36308:case 36293:return bu;case 36289:case 36303:case 36311:case 36292:return xu}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nu(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Su(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Du(e,t){e.seq.push(t),e.map[t.id]=t}function Ou(e,t,n){let r=e.name,i=r.length;for(Eu.lastIndex=0;;){let a=Eu.exec(r),o=Eu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Du(n,l===void 0?new Cu(s,e,t):new wu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Tu(s),Du(n,e)),n=e}}}var ku=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ou(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Au(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ju=37297,Mu=0;function Nu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Pu=new W;function Fu(e){Un._getMatrix(Pu,Un.workingColorSpace,e);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(Un.getTransfer(e)){case Gt:return[t,`LinearTransferOETF`];case Kt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Iu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Nu(e.getShaderSource(t),r)}return i}function Lu(e,t){let n=Fu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ru={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function zu(e,t){let n=Ru[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Bu=new U;function Vu(){return Un.getLuminanceCoefficients(Bu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Bu.x.toFixed(4)}, ${Bu.y.toFixed(4)}, ${Bu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Hu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Gu).join(`
`)}function Uu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Wu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Gu(e){return e!==``}function Ku(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ju=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(e){return e.replace(Ju,Xu)}function Xu(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Yu(n)}var Zu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(e){return e.replace(Zu,$u)}function $u(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ed(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var td={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function nd(e){return td[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var rd={302:`ENVMAP_MODE_REFRACTION`};function id(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:rd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ad={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function od(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ad[e.combine]||`ENVMAP_BLENDING_NONE`}function sd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=nd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=id(n),d=od(n),f=Hu(n),p=Uu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Gu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Gu).join(`
`),g.length>0&&(g+=`
`)):(h=[ed(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Gu).join(`
`),g=[ed(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:zu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Lu(`linearToOutputTexel`,n.outputColorSpace),Vu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Gu).join(`
`)),o=Yu(o),o=Ku(o,n),o=qu(o,n),s=Yu(s),s=Ku(s,n),s=qu(s,n),o=Qu(o),s=Qu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Au(i,i.VERTEX_SHADER,v),x=Au(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Iu(i,b,`vertex`),n=Iu(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ku(i,m),w=Wu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ju)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cd=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=cd++,this.code=e,this.usedTimes=0}};function dd(e){return e===1030||e===37490||e===36285}function fd(e,t,n,r,i,a){let o=new gr,s=new ld,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Bc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,F=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,I=!!i.specularMap,De=!!i.specularColorMap,L=!!i.specularIntensityMap,R=ve&&!!i.transmissionMap,Oe=ve&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Un.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Fe.length-1:null,envMapSize:re?Fe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:P,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&dd(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:F,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:I,specularColorMap:De,specularIntensityMap:L,transmission:ve,transmissionMap:R,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:I&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:R&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(P||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Un.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Un.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Bc[t];n=Ds.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new sd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function pd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function md(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||md),r.length>1&&r.sort(t||hd),i.length>1&&i.sort(t||hd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function _d(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new gd,e.set(t,[i])):n>=r.length?(i=new gd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function vd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function yd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var bd=0;function xd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sd(e){let t=new vd,n=yd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new ar,o=new ar;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(xd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=bd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Cd(e){let t=new Sd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function wd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Cd(e),t.set(n,[a])):r>=i.length?(a=new Cd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Td=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ed=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dd=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Od=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],kd=new ar,Ad=new U,jd=new U;function Md(e,t,n){let r=new ba,i=new H,a=new H,o=new er,s=new Ns,c=new Ps,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Td,fragmentShader:Ed}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Fi;m.setAttribute(`position`,new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new nr(i.x,i.y,{format:Ye,type:Ie,minFilter:L,magFilter:L,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ga(i.x,i.y,Fe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ge,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee}else l.isPointLight?(d.map=new Yc(i.x),d.map.depthTexture=new Ka(i.x,Pe)):(d.map=new nr(i.x,i.y),d.map.depthTexture=new Ga(i.x,i.y,Pe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ge,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ee,d.map.depthTexture.magFilter=Ee);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ad.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ad),jd.copy(e.position),jd.add(Dd[t]),e.up.copy(Od[t]),e.lookAt(jd),e.updateMatrixWorld(),n.makeTranslation(-Ad.x,-Ad.y,-Ad.z),kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(kd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(i.x,i.y,{format:Ye,type:Ie}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Nd(e,t){function n(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new er().fromArray(ie),P=new er().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function F(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:F,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:I,texSubImage3D:De,compressedTexSubImage2D:L,compressedTexSubImage3D:R,scissor:Pe,viewport:Fe,reset:Re}}function Pd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):$t(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Gt:Un.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&ye(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[F]:e.REPEAT,[we]:e.CLAMP_TO_EDGE,[Te]:e.MIRRORED_REPEAT},ae={[Ee]:e.NEAREST,[I]:e.NEAREST_MIPMAP_NEAREST,[De]:e.NEAREST_MIPMAP_LINEAR,[L]:e.LINEAR,[R]:e.LINEAR_MIPMAP_NEAREST,[Oe]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Un.getPrimaries(Un.workingColorSpace),r=o.colorSpace===``?null:Un.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);P(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ke,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&le(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ic(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ic(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Un.getPrimaries(Un.workingColorSpace),r=o.colorSpace===``?null:Un.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);P(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ke,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=_e(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Un.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Fd(e,t){function n(n,r=``){let i,a=Un.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Id=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ld=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new As({vertexShader:Id,fragmentShader:Ld,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Rd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new mc;T.viewport=new er;let E=new mc;E.viewport=new er;let D=[T,E],O=new xc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Fr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Fr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Fr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ke:Ge,a=_.stencil?ze:Pe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nr(d.textureWidth,d.textureHeight,{format:We,type:ke,depthTexture:new Ga(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nr(f.framebufferWidth,f.framebufferHeight,{format:We,type:ke,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mc,o.layers.enable(n),o.viewport=new er,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new qa,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Rc;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},Bd=new ar,Vd=new W;Vd.set(-1,0,0,0,1,0,0,0,1);function Hd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Es(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Bd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Vd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ud(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Wd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gd=null;function Kd(){return Gd===null&&(Gd=new sa(Wd,16,16,Ye,Ie),Gd.name=`DFG_LUT`,Gd.minFilter=L,Gd.magFilter=L,Gd.wrapS=we,Gd.wrapT=we,Gd.generateMipmaps=!1,Gd.needsUpdate=!0),Gd}var qd=class{constructor(e={}){let{canvas:t=en(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ke}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ze,Xe,Je]),g=new Set([ke,Pe,Me,ze,Le,Re]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ut;let j=0,ee=0,M=null,te=-1,ne=null,N=new er,re=new er,ie=null,ae=new G(0),oe=0,P=t.width,se=t.height,ce=1,le=null,ue=null,de=new er(0,0,P,se),fe=new er(0,0,P,se),pe=!1,me=new ba,he=new Sa,ge=!1,_e=!1,ve=new ar,ye=new U,be=new er,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?ce:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,De,L,R,Ae,je,Ne,Fe,Be,Ve,He,Ue,We,Ge,Ke,qe,Ye,Qe,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),F===null){let t=`webgl2`;if(F=we(t,e),F===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),B(`WebGLRenderer: `+e.message),e}function nt(){Te=new pl(F),Te.init(),$e=new Fd(F,Te),Ee=new qc(F,Te,e,$e),I=new Nd(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),De=new gl(F),L=new pd,R=new Pd(F,Te,I,L,Ee,$e,De),Ae=new fl(T),je=new zc(F),et=new Gc(F,je),Ne=new ml(F,je,De,et),Fe=new vl(F,Ne,je,et,De),qe=new _l(F,Ee,R),We=new Jc(L),Be=new fd(T,Ae,Te,Ee,et,We),Ve=new Hd(T,L),He=new _d,Ue=new wd(Te),Ke=new Wc(T,Ae,I,Fe,p,s),Ge=new Md(T,Fe,Ee),tt=new Ud(F,De,Ee,I),Ye=new Kc(F,Te,De),Qe=new hl(F,Te,De),De.programs=Be.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=He,T.shadowMap=Ge,T.state=I,T.info=De}m!==1009&&(w=new bl(m,t.width,t.height,o,r,i));let rt=new zd(T,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(P,se,!1))},this.getSize=function(e){return e.set(P,se)},this.setSize=function(e,n,r=!0){rt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(P*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(N.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(re.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Ke.dispose(),He.dispose(),Ue.dispose(),R.dispose(),L.dispose(),Ae.dispose(),Fe.dispose(),Ne.dispose(),et.dispose(),tt.dispose(),Be.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,pt),rt.removeEventListener(`sessionend`,mt),ht.stop()};function it(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),E=!0}function at(){nn(`WebGLRenderer: Context Restored.`),E=!1;let e=De.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;nt(),De.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function ot(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),L.remove(e)}function lt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=je.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?je.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ue.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,ge=We.init(this.clippingPlanes,_e),ge===!0&&We.setGlobalState(this.clippingPlanes,t),D!==null&&Ge.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Rc;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,rt.setAnimationLoop(e),e===null?ht.stop():ht.start()},rt.addEventListener(`sessionstart`,pt),rt.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ue.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,Xt,t.reversedDepth),_e=this.localClippingEnabled,ge=We.init(this.clippingPlanes,_e),b=He.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,T.sortObjects)}gt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),Se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Se&&Ke.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ge.render(i,e,t),ge===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Se&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(b,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Se&&Ke.render(e),_t(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),et.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&We.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=Fe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Fe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&We.setGlobalState(T.clippingPlanes,n),r&&I.viewport(N.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?Ie:ke,minFilter:Oe,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Un.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&Ke.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&We.setGlobalState(T.clippingPlanes,r),yt(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Be.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Tt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ku.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Un.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ct(r,t,i,s,h):St(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&qe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Kd()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Dt(j,k),a&&r.fog===!0&&Ve.refreshFogUniforms(j,a),Ve.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ku.upload(F,wt(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ku.upload(F,wt(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,w),tt.bind(n,w)}}return w}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(N),I.scissor(re),I.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(de).multiplyScalar(ce).floor(),re.copy(fe).multiplyScalar(ce).floor(),ie=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(N),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1};function kt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await on(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Un._getDrawingBufferColorSpace(e),t.unpackColorSpace=Un._getUnpackColorSpace()}},Jd={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Yd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Xd=new hc(-1,1,1,-1,0,1),Zd=new class extends Fi{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},Qd=class{constructor(e){this._mesh=new q(Zd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},$d=class extends Yd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof As?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ds.clone(e.uniforms),this.material=new As({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ef=class extends Yd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},tf=class extends Yd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},nf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new nr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ie}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $d(Jd),this.copyPass.material.blending=0,this.timer=new Sc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ef!==void 0&&(r instanceof ef?n=!0:r instanceof tf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},rf=class extends Yd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},af={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},of=class e extends Yd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nr(i,a,{type:Ie,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new nr(i,a,{type:Ie,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new nr(i,a,{type:Ie,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=af;this.highPassUniforms=Ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new As({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ds.clone(Jd.uniforms),this.blendMaterial=new As({uniforms:this.copyUniforms,vertexShader:Jd.vertexShader,fragmentShader:Jd.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new qi,this._fsQuad=new Qd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new As({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new As({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};of.BlurDirectionX=new H(1,0),of.BlurDirectionY=new H(0,1);var sf={name:`BokehShader`,defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`},cf=class extends Yd{constructor(e,t,n){super(),this.scene=e,this.camera=t;let r=n.focus===void 0?1:n.focus,i=n.aperture===void 0?.025:n.aperture,a=n.maxblur===void 0?1:n.maxblur;this._renderTargetDepth=new nr(1,1,{minFilter:Ee,magFilter:Ee,type:Ie}),this._renderTargetDepth.texture.name=`BokehPass.depth`,this._materialDepth=new Ns,this._materialDepth.depthPacking=Ht,this._materialDepth.blending=0;let o=Ds.clone(sf.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=r,o.aspect.value=t.aspect,o.aperture.value=i,o.maxblur.value=a,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new As({defines:Object.assign({},sf.defines),uniforms:o,vertexShader:sf.vertexShader,fragmentShader:sf.fragmentShader}),this.uniforms=o,this._fsQuad=new Qd(this.materialBokeh),this._oldClearColor=new G}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let r=e.getClearAlpha(),i=e.autoClear;e.autoClear=!1,e.setClearColor(0xffffff),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(r),e.autoClear=i}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}},lf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},uf=class extends Yd{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ds.clone(lf.uniforms),this.material=new js({name:lf.name,uniforms:this.uniforms,vertexShader:lf.vertexShader,fragmentShader:lf.fragmentShader}),this._fsQuad=new Qd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Un.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},df={uTime:{value:0},uSunDir:{value:new U(0,1,0)},uSunColor:{value:new G(1,1,1)},uGlow:{value:new G(0,0,0)},uSlush:{value:0},uSparkle:{value:1},uSnowCover:{value:0},uAltShift:{value:0},uRockTint:{value:new G(1,1,1)}};function ff(){let e=new Ms({color:0xffffff,roughness:.82,metalness:0,side:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,df),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 aData;
        varying vec4 vData;
        varying vec3 vWPos;
        varying vec3 vWNormal;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        vData = aData;
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vWNormal = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uGlow;
        uniform float uSlush;
        uniform float uSparkle;
        uniform float uSnowCover;
        uniform float uAltShift;
        uniform vec3 uRockTint;
        varying vec4 vData;
        varying vec3 vWPos;
        varying vec3 vWNormal;
        float th(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float tn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(th(i), th(i+vec2(1,0)), f.x), mix(th(i+vec2(0,1)), th(i+vec2(1,1)), f.x), f.y); }
        float tfbm(vec2 p){ return tn(p)*0.5 + tn(p*2.07)*0.25 + tn(p*4.13)*0.125 + tn(p*8.3)*0.0625; }
        float gRock; float gPiste; float gIce; float gStripe; vec2 gPerp; float gDist;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          vec3 N = normalize(vWNormal);
          float slope = 1.0 - N.y;
          gDist = length(vWPos - cameraPosition);
          gPiste = vData.x;
          float surfCode = vData.w * 4.0;
          gIce = smoothstep(1.5, 2.0, surfCode) * (1.0 - step(2.5, surfCode)) * gPiste;
          float isFar = step(4.5, surfCode);
          float n1 = tfbm(vWPos.xz * 0.02);
          float n2 = tfbm(vWPos.xz * 0.15);
          float rockEdge = mix(0.26, 0.12, isFar) + (n1 - 0.5) * 0.12 - uSnowCover * 0.05;
          float bankSnow = smoothstep(0.004, 0.02, gPiste);
          gRock = smoothstep(rockEdge, rockEdge + 0.1, slope) * (1.0 - bankSnow);
          gPiste = smoothstep(0.05, 1.0, gPiste);
          // ledges keep snow on dolomite cliffs
          gRock *= mix(1.0, smoothstep(0.35, 0.6, tn(vec2(vWPos.y * 0.09, n1 * 6.0)) + slope * 0.4), 0.6);
          // pale limestone with strata
          float strataF = mix(0.55, 0.11, isFar);
          float strata = (sin(vWPos.y * strataF + n1 * 9.0 + tn(vWPos.xz * 0.004) * 6.0) * 0.5 + 0.5) * mix(1.0, 0.45, isFar);
          vec3 rock = mix(vec3(0.50, 0.46, 0.41), vec3(0.76, 0.70, 0.62), strata * 0.6 + n2 * 0.4);
          rock *= mix(0.78, 1.05, tn(vWPos.xz * 0.05 + vWPos.y * 0.02));
          rock = mix(rock, vec3(0.42, 0.38, 0.35), smoothstep(0.6, 0.9, n2) * 0.45);
          // vertical weathering streaks on the walls
          rock *= 0.85 + 0.15 * tn(vec2(dot(vWPos.xz, vec2(0.7, 0.7)) * 0.35, vWPos.y * 0.02));
          // snow: cool in shade, warm in sun (lighting handles), a touch of variation
          vec3 snow = vec3(0.93, 0.95, 0.99) * mix(0.94, 1.0, n2);
          // forest floor / wind-blown snow off piste
          snow = mix(snow, vec3(0.86, 0.89, 0.95), (1.0 - gPiste) * smoothstep(0.45, 0.75, n1) * 0.5);
          // groomed corduroy
          vec2 dir = normalize(vData.yz + vec2(1e-4));
          gPerp = vec2(-dir.y, dir.x);
          float c = dot(vWPos.xz, gPerp) * 11.0;
          float fw = fwidth(c);
          gStripe = sin(c) * (1.0 - smoothstep(0.12, 0.5, fw)) * (1.0 - smoothstep(18.0, 35.0, gDist));
          vec3 groomed = vec3(0.97, 0.98, 1.0) * (0.98 + 0.02 * gStripe);
          vec3 ice = vec3(0.80, 0.86, 0.92);
          snow = mix(snow, groomed, gPiste);
          snow = mix(snow, ice, gIce * (0.55 + 0.25 * n2));
          // slush late in the day, low on the mountain
          float slushMask = uSlush * smoothstep(1780.0, 1640.0, vWPos.y - uAltShift) * gPiste;
          snow = mix(snow, vec3(0.80, 0.80, 0.80), slushMask * 0.55);
          diffuseColor.rgb = mix(snow, rock * uRockTint, gRock);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.78, 0.92, gRock);
        roughnessFactor = mix(roughnessFactor, 0.42, gIce * 0.8);
        roughnessFactor = mix(roughnessFactor, 0.55, uSlush * smoothstep(1780.0, 1640.0, vWPos.y - uAltShift) * gPiste);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          // corduroy ridges bend the normal a little
          vec3 perpV = normalize((viewMatrix * vec4(gPerp.x, 0.0, gPerp.y, 0.0)).xyz);
          normal = normalize(normal + perpV * gStripe * 0.03 * gPiste);
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          // enrosadira: pale rock high up glows pink-orange at sunset
          float high = smoothstep(2250.0, 2900.0, vWPos.y - uAltShift);
          totalEmissiveRadiance += uGlow * (gRock * 0.9 + 0.25) * high;
          // snow sparkle: tiny glints facing the sun
          vec2 cellP = floor(vWPos.xz * 6.0);
          float h = th(cellP + floor(vWPos.y * 6.0));
          vec3 V = normalize(cameraPosition - vWPos);
          vec3 H = normalize(V + uSunDir);
          float facing = pow(max(dot(normalize(vWNormal), H), 0.0), 12.0);
          float tw = step(0.992, fract(h * 13.7 + dot(V, vec3(3.1, 5.7, 2.3)) * 2.0));
          float near = 1.0 - smoothstep(15.0, 60.0, gDist);
          totalEmissiveRadiance += uSunColor * tw * facing * near * (1.0 - gRock) * uSparkle * 1.6;
        }`)},e.customProgramCacheKey=()=>`terrain-v1`,e}var pf=64,mf=[1,2,4,8],hf=class{group=new Nr;material;hf;chunks=[];lodDistances=[320,700,1400];normals;constructor(e,t){this.hf=e,this.material=t,this.normals=this.computeNormals();let n=e.nx-1,r=e.nz-1;for(let t=0;t<r;t+=pf)for(let i=0;i<n;i+=pf){let a=Math.min(pf,n-i),o=Math.min(pf,r-t),s=e.x0+(i+a/2)*e.cell,c=e.z0+(t+o/2)*e.cell,l=e.height(s,c);this.chunks.push({cx:i,cz:t,cells:[a,o],center:new U(s,l,c),radius:Math.hypot(a,o)*e.cell*.5,meshes:[null,null,null,null],current:-1})}}computeNormals(){let e=this.hf,t=new Float32Array(e.nx*e.nz*3),n=e.cell*2;for(let r=0;r<e.nz;r++)for(let i=0;i<e.nx;i++){let a=r*e.nx+i,o=e.h[r*e.nx+Math.max(0,i-1)],s=e.h[r*e.nx+Math.min(e.nx-1,i+1)],c=e.h[Math.max(0,r-1)*e.nx+i],l=e.h[Math.min(e.nz-1,r+1)*e.nx+i],u=(s-o)/n,d=(l-c)/n,f=Math.sqrt(u*u+1+d*d);t[a*3]=-u/f,t[a*3+1]=1/f,t[a*3+2]=-d/f}return t}build(e,t){let n=this.hf,r=mf[t],[i,a]=e.cells,o=Math.floor(i/r)+1,s=Math.floor(a/r)+1,c=2*(o+s),l=o*s+c,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l*4),p=(e,t,r,i)=>{let a=r*n.nx+t;u[e*3]=n.x0+t*n.cell,u[e*3+1]=n.h[a]-i,u[e*3+2]=n.z0+r*n.cell,d[e*3]=this.normals[a*3],d[e*3+1]=this.normals[a*3+1],d[e*3+2]=this.normals[a*3+2],f[e*4]=n.piste[a]/255,f[e*4+1]=n.dir[a*2]/127,f[e*4+2]=n.dir[a*2+1]/127,f[e*4+3]=n.surf[a]/4};for(let t=0;t<s;t++)for(let n=0;n<o;n++)p(t*o+n,e.cx+n*r,e.cz+t*r,0);let m=[];for(let e=0;e<s-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+1,i=n+o,a=i+1;m.push(n,i,a,n,a,r)}let h=o*s,g=10+r*6,_=(t,n)=>{let i=h;for(let n of t){let t=e.cx+n%o*r,i=e.cz+Math.floor(n/o)*r;p(h++,t,i,g)}for(let e=0;e<t.length-1;e++){let r=t[e],a=t[e+1],o=i+e,s=i+e+1;n?m.push(r,s,o,r,a,s):m.push(r,o,s,r,s,a)}},v=[],y=[],b=[],x=[];for(let e=0;e<o;e++)v.push(e),y.push((s-1)*o+e);for(let e=0;e<s;e++)b.push(e*o),x.push(e*o+o-1);_(v,!0),_(y,!1),_(b,!1),_(x,!0);let S=new Fi;S.setAttribute(`position`,new xi(u,3)),S.setAttribute(`normal`,new xi(d,3)),S.setAttribute(`aData`,new xi(f,4)),S.setIndex(m),S.computeBoundingSphere();let C=new q(S,this.material);return C.receiveShadow=!0,C.castShadow=t<=1,C.matrixAutoUpdate=!1,C.updateMatrix(),C}prebuild(){for(let e of this.chunks)e.meshes[3]=this.build(e,3),this.group.add(e.meshes[3]),e.meshes[3].visible=!1}update(e,t=3){let n=0;for(let r of this.chunks){let i=Math.max(0,Math.hypot(e.x-r.center.x,e.z-r.center.z)-r.radius),[a,o,s]=this.lodDistances,c=i<a?0:i<o?1:i<s?2:3;if(r.current>=0&&c!==r.current){let e=[a,o,s][Math.min(c,r.current)];Math.abs(i-e)<25&&(c=r.current)}if(!r.meshes[c]){if(n>=t){let e=-1;for(let t=c;t<4;t++)if(r.meshes[t]){e=t;break}if(e<0)continue;c=e}else r.meshes[c]=this.build(r,c),this.group.add(r.meshes[c]),n++}if(r.current!==c){for(let e=0;e<4;e++)r.meshes[e]&&(r.meshes[e].visible=e===c);r.current=c}}}warm(e){this.update(e,1e3)}};function gf(e){let t=l.farHalf,n=Math.floor(t*2/110)+1,r=new Float32Array(n*n*3),i=new Float32Array(n*n*4),a=-t+0,o=-t+1500,s={x0:l.x0+30,x1:l.x0+l.width-30,z0:l.z0+30,z1:l.z0+l.depth-30};for(let e=0;e<n;e++)for(let t=0;t<n;t++){let c=a+t*110,l=o+e*110,u=_e(c,l);c>s.x0&&c<s.x1&&l>s.z0&&l<s.z1&&(u-=90);let d=Math.hypot(c,l-1500);u-=d*d/12742e3;let f=e*n+t;r[f*3]=c,r[f*3+1]=u,r[f*3+2]=l,i[f*4+3]=5/4}let c=[];for(let e=0;e<n-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;c.push(r,a,o,r,o,i)}let u=new Fi;u.setAttribute(`position`,new xi(r,3)),u.setAttribute(`aData`,new xi(i,4)),u.setIndex(c),u.computeVertexNormals(),u.computeBoundingSphere();let d=new q(u,e);return d.receiveShadow=!1,d.matrixAutoUpdate=!1,d}var _f=class e extends q{constructor(){let t=e.SkyShader,n=new As({name:t.name,uniforms:Ds.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new J(1,1,1),n),this.isSky=!0}};_f.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var vf=46.54*Math.PI/180,yf=-11*Math.PI/180,bf=12.42;function xf(e,t=new U){let n=(e/60-bf)*15*Math.PI/180,r=Math.sin(vf)*Math.sin(yf)+Math.cos(vf)*Math.cos(yf)*Math.cos(n),i=Math.asin(r),a=Math.atan2(Math.sin(n),Math.cos(n)*Math.sin(vf)-Math.tan(yf)*Math.cos(vf))+Math.PI,o=Math.cos(i);return t.set(Math.cos(a)*o,Math.sin(i),-Math.sin(a)*o),t}var Sf=class{sky;sun;hemi;fog;sunDir=new U;weather=a.bluebird;minutes=720;renderer;scene;pmrem;envScene=new Hr;envSky;envRT=null;lastEnvKey=``;shadowRange=90;glow=0;exposure=.55;constructor(e,t){this.renderer=e,this.scene=t,this.sky=new _f,this.sky.scale.setScalar(8e4),this.sky.frustumCulled=!1,t.add(this.sky),this.envSky=new _f,this.envSky.scale.setScalar(1e3),this.envScene.add(this.envSky),this.pmrem=new il(e),this.sun=new _c(0xffffff,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=900,t.add(this.sun),t.add(this.sun.target),this.hemi=new nc(0xbfd4ff,0xf2eee8,.6),t.add(this.hemi),this.fog=new Vr(0xcfdcec,6e-5),t.fog=this.fog}setShadows(e,t,n){this.sun.castShadow=e,this.shadowRange=n,this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);let r=this.sun.shadow.camera;r.left=-n,r.right=n,r.top=n,r.bottom=-n,r.updateProjectionMatrix()}setWeather(e){this.weather=a[e],this.lastEnvKey=``,this.apply()}setTime(e){this.minutes=e,this.apply()}apply(){let e=this.weather;xf(this.minutes,this.sunDir);let t=Math.asin(this.sunDir.y)*180/Math.PI;this.sky.material.uniforms;for(let n of[this.sky,this.envSky]){let r=n.material.uniforms;r.turbidity.value=e.turbidity+(t<12?(12-t)*.25:0),r.rayleigh.value=e.rayleigh+(t<10?(10-Math.max(t,-2))*.12:0),r.mieCoefficient.value=.004+(e.snowfall?.06:0),r.mieDirectionalG.value=.82,r.sunPosition.value.copy(this.sunDir).multiplyScalar(1e3),r.cloudCoverage.value=e.cloudCoverage,r.cloudDensity.value=e.cloudDensity,r.cloudElevation.value=.55,r.showSunDisc.value=+!e.snowfall}let n=Fn.clamp(t/25,0,1),r=new G(1,.52,.28),i=new G(1,.97,.92),a=r.clone().lerp(i,n**.6),o=Fn.smoothstep(t,-1.5,3);this.sun.color.copy(a),this.sun.intensity=e.sunIntensity*o*(.55+.45*n),df.uSunColor.value.copy(a).multiplyScalar(o*(e.snowfall?.2:1)),df.uSunDir.value.copy(this.sunDir);let s=1-Fn.smoothstep(t,-4,14),c=new G(.62,.74,1).lerp(new G(.55,.5,.72),s*.7);e.snowfall&&c.lerp(new G(.72,.74,.78),.8),this.hemi.color.copy(c),this.hemi.groundColor.set(.95,.92,.9).lerp(new G(.6,.5,.55),s*.6);let l=Fn.smoothstep(t,-8,10);this.hemi.intensity=(.25+.4*l)*(e.snowfall?2:1),this.glow=Fn.smoothstep(t,-5,-.5)*(1-Fn.smoothstep(t,3,9)),e.snowfall&&(this.glow*=.15),df.uGlow.value.setRGB(1,.42,.38).multiplyScalar(this.glow*.55);let u=new G(.8,.86,.93),d=new G(.86,.62,.55),f=new G(.22,.24,.32),p=u.clone().lerp(d,s*.8).lerp(f,1-Fn.smoothstep(t,-8,0));e.snowfall&&p.lerp(new G(.7,.72,.75),.92),this.fog.color.copy(p),this.fog.density=e.fogDensity,this.exposure=.42+.3*s+(e.snowfall?.42:0)-.1*(1-Fn.smoothstep(t,-6,0)),this.renderer.toneMappingExposure=this.exposure;let m=e.snowfall>0;this.sky.visible=!m,m?(this.scene.background=p.clone().multiplyScalar(.92),this.scene.environment&&(this.scene.environment=null),this.lastEnvKey=`overcast`):(this.scene.background=null,this.lastEnvKey===`overcast`&&(this.lastEnvKey=``),this.updateEnv(t),!this.scene.environment&&this.envRT&&(this.scene.environment=this.envRT.texture))}updateEnv(e){let t=`${this.weather.id}:${Math.round(e*2)}:${Math.round(Math.atan2(this.sunDir.z,this.sunDir.x)*20)}`;if(t===this.lastEnvKey)return;this.lastEnvKey=t;let n=this.pmrem.fromScene(this.envScene,0,1,2e3);this.envRT&&this.envRT.dispose(),this.envRT=n,this.scene.environment=n.texture,this.scene.environmentIntensity=this.weather.snowfall?.32:.3}follow(e){let t=this.sunDir.y>.05?this.sunDir:new U(this.sunDir.x,.05,this.sunDir.z).normalize(),n=this.shadowRange*2/this.sun.shadow.mapSize.x,r=Math.round(e.x/n)*n,i=Math.round(e.z/n)*n;this.sun.target.position.set(r,e.y,i),this.sun.position.set(r+t.x*400,e.y+t.y*400,i+t.z*400),this.sun.target.updateMatrixWorld()}},Cf=class{cell=8;map=new Map;key(e,t){return(e+2e3)*1e4+(t+2e3)}add(e){let t=Math.floor(e.x/this.cell),n=Math.floor(e.z/this.cell),r=this.key(t,n),i=this.map.get(r);i||this.map.set(r,i=[]),i.push(e)}query(e,t,n,r=[]){r.length=0;let i=Math.floor((e-n-2)/this.cell),a=Math.floor((e+n+2)/this.cell),o=Math.floor((t-n-2)/this.cell),s=Math.floor((t+n+2)/this.cell);for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=this.map.get(this.key(e,t));if(n)for(let e of n)r.push(e)}return r}};function wf(e,t,n,r,i,a,o,s,c=0){let l=e.pos.length/3;for(let n=0;n<i;n++){let o=n/i*Math.PI*2+c,l=r*(.85+s()*.3);e.pos.push(Math.cos(o)*l,t+(s()-.5)*.3,Math.sin(o)*l);let u=s()<.45?a.clone().lerp(new G(.92,.94,.98),.55):a;e.col.push(u.r,u.g,u.b)}e.pos.push(0,n,0),e.col.push(o.r,o.g,o.b);let u=l+i;for(let t=0;t<i;t++)e.idx.push(l+t,u,l+(t+1)%i);e.pos.push(0,t+(n-t)*.15,0),e.col.push(a.r*.5,a.g*.5,a.b*.5);let d=l+i+1;for(let t=0;t<i;t++)e.idx.push(l+(t+1)%i,d,l+t)}function Tf(e,t,n,r){let i=e.pos.length/3;for(let i=0;i<5;i++){let a=i/5*Math.PI*2;e.pos.push(Math.cos(a)*n,0,Math.sin(a)*n,Math.cos(a)*n*.4,t,Math.sin(a)*n*.4),e.col.push(r.r,r.g,r.b,r.r,r.g,r.b)}for(let t=0;t<5;t++){let n=i+t*2,r=i+(t+1)%5*2;e.idx.push(n,n+1,r,r,n+1,r+1)}}function Ef(e){let t=new Fi;return t.setAttribute(`position`,new K(e.pos,3)),t.setAttribute(`color`,new K(e.col,3)),t.setIndex(e.idx),t.computeVertexNormals(),t}function Df(){let e=C(42),t={pos:[],col:[],idx:[]},n=new G(.08,.17,.12),r=new G(.05,.12,.09);Tf(t,.25,.035,new G(.22,.15,.1)),wf(t,.12,.55,.25,9,r,n,e,0),wf(t,.32,.78,.2,9,n,n,e,.3),wf(t,.55,1,.13,8,n,new G(.7,.75,.8),e,.6);let i=Ef(t),a={pos:[],col:[],idx:[]};wf(a,.05,1,.24,5,n,new G(.5,.56,.6),C(1),0);let o=Ef(a),s={pos:[],col:[],idx:[]},c=new G(.42,.3,.2),l=new G(.55,.4,.27);Tf(s,.95,.03,new G(.3,.22,.16)),wf(s,.15,.5,.2,7,c,l,e,0),wf(s,.38,.74,.16,7,l,c,e,.4),wf(s,.6,1,.1,6,c,l,e,.8);let u=Ef(s),d={pos:[],col:[],idx:[]};return wf(d,.08,1,.19,5,c,l,C(2),0),{spruceHi:i,spruceLo:o,larchHi:u,larchLo:Ef(d)}}function Of(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-n-o*l,t-r-s*l)}var kf=class{group=new Nr;hash=new Cf;chunks=[];count=0;hiDist=260;drawDist=1900;farTrees=!0;constructor(e){let t=e.hf,n=Df(),r=new Ms({vertexColors:!0,roughness:.92,metalness:0}),i=new Ms({color:0xbdb3a6,roughness:.95,flatShading:!0}),a=new Qa(1,0),o=new O(77),s=C(1234),c=9.5,l=p.terrain.treeline,u=new Map,d=[];for(let e of h)d.push({x:e.bottom[0],z:e.bottom[1],r:45}),d.push({x:e.top[0],z:e.top[1],r:40});for(let e of g)d.push({x:e.pos[0],z:e.pos[1],r:45});for(let e=t.z0+20;e<t.z1-20;e+=c)for(let n=t.x0+20;n<t.x1-20;n+=c){let r=n+(s()-.5)*c*.9,i=e+(s()-.5)*c*.9,a=t.height(r,i),f=o.fbm(r/380,i/380,3)*.5+.5,m=o.noise(r/60,i/60)*.5+.5,g=f*.85+m*.45-.42;g*=1-j(l-120,l+90,a+o.noise(r/90,i/90)*60),o.noise(r/140+31,i/140-17)>.25&&(g*=.12),a<1600+p.terrain.dh&&(g*=.7);let _=s()<.012&&a>l-50;if(!_&&s()>g||t.slopeDeg(r,i)>40||t.surfaceAt(r,i)===3&&!_)continue;let v=_?3:6;if(t.pisteAt(r,i)>.05||t.pisteAt(r+v,i)>.05||t.pisteAt(r-v,i)>.05||t.pisteAt(r,i+v)>.05||t.pisteAt(r,i-v)>.05)continue;let y=!1;for(let e of h)Of(r,i,e.bottom[0],e.bottom[1],e.top[0],e.top[1])<14&&(y=!0);for(let e of d)Math.hypot(r-e.x,i-e.z)<e.r&&(y=!0);if(y)continue;let b=s()<.25+j(l-200,l,a)*.4,x=_?.8+s()*2.2:(b?12:10)+s()*12,S=`${Math.floor((r-t.x0)/256)},${Math.floor((i-t.z0)/256)}`,C=u.get(S);C||u.set(S,C=[]),C.push({x:r,y:a-(_?x*.35:.3),z:i,s:x,rot:s()*Math.PI*2,larch:b,rock:_}),this.hash.add({x:r,z:i,r:_?x*.75:.45+x*.035,kind:_?`rock`:`tree`}),this.count++}let f=new ar,m=new In,_=new U(0,1,0),v=new U,y=new U;for(let e of u.values()){let t=[{geoHi:n.spruceHi,geoLo:n.spruceLo,items:e.filter(e=>!e.larch&&!e.rock),m:r},{geoHi:n.larchHi,geoLo:n.larchLo,items:e.filter(e=>e.larch&&!e.rock),m:r},{geoHi:a,geoLo:null,items:e.filter(e=>e.rock),m:i}],o={center:new U,hi:[],lo:[],state:-1},s=0,c=0;for(let t of e)s+=t.x,c+=t.z;o.center.set(s/e.length,0,c/e.length);for(let e of t){if(!e.items.length)continue;let t=new ga(e.geoHi,e.m,e.items.length),n=e.geoLo?new ga(e.geoLo,e.m,e.items.length):null;e.items.forEach((e,r)=>{m.setFromAxisAngle(_,e.rot),v.set(e.x,e.y,e.z),e.rock?y.set(e.s*1.3,e.s*.8,e.s):y.set(e.s*(e.larch?.85:1),e.s,e.s*(e.larch?.85:1)),f.compose(v,m,y),t.setMatrixAt(r,f),n?.setMatrixAt(r,f)}),t.castShadow=!e.items[0].rock||!0,t.receiveShadow=!0,t.computeBoundingSphere(),t.visible=!1,this.group.add(t),o.hi.push(t),n?(n.computeBoundingSphere(),n.visible=!1,this.group.add(n),o.lo.push(n)):o.lo.push(t)}this.chunks.push(o)}}update(e){for(let t of this.chunks){let n=Math.hypot(e.x-t.center.x,e.z-t.center.z),r=n<this.hiDist?0:n<this.drawDist&&this.farTrees||n<this.drawDist*.5?1:2;if(r!==t.state){t.state=r;for(let e=0;e<t.hi.length;e++)t.hi[e]===t.lo[e]?t.hi[e].visible=r<=1:(t.hi[e].visible=r===0,t.lo[e].visible=r===1)}}}forceRefresh(){for(let e of this.chunks)e.state=-1}};function Af(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new Wa(r);return i.colorSpace=Ut,i.anisotropy=4,i}function jf(e,t){return e.widthAt(t).width/2+1.5}var Mf=class{group=new Nr;clockCtx=null;clockTex=null;lastClock=``;windowMats=[];finishPos=new U;obstacles=[];startPos=new U;constructor(e){let t=e.hf,n=e.routes[0];this.buildNets(e,n),this.buildGates(e,n),this.buildStart(e,n),this.buildFinish(e,n),this.buildBanners(e,n);for(let e of g){let n=e.id!==`rumerlo`,r=this.chalet(n?22:14,n?14:10,n?2:1);r.position.set(e.pos[0],t.height(e.pos[0],e.pos[1])-.5,e.pos[1]),r.rotation.y=e.rotation;let i=n?22:14,a=n?14:10;for(let t=-1;t<=1;t++){let n=t*i/3;this.obstacles.push({x:e.pos[0]+Math.cos(e.rotation)*n,z:e.pos[1]-Math.sin(e.rotation)*n,r:a/2+.6,kind:`building`})}this.group.add(r)}}buildNets(e,t){let n=e.hf,r=Af(64,64,e=>{e.clearRect(0,0,64,64),e.strokeStyle=`#ff6a1a`,e.lineWidth=5;for(let t=-64;t<128;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t+64,64),e.stroke(),e.beginPath(),e.moveTo(t+64,0),e.lineTo(t,64),e.stroke();e.fillStyle=`#ff6a1a`,e.fillRect(0,0,64,6)});r.wrapS=F;let i=new Ms({map:r,color:0xffffff,transparent:!0,alphaTest:.35,side:2,roughness:.8}),a=new Ya(.04,.04,2.4,5),o=new Ms({color:3355443,roughness:.6}),s=[];for(let[e,r]of t.def.nets??[])for(let a of[-1,1]){let o=[],c=[],l=[],u=0;for(let i=e*t.length;i<=r*t.length;i+=3){let e=t.pointAt(i),[r,d]=t.rightAt(e.idx),f=jf(t,i)*a,p=e.x+r*f,m=e.z+d*f,h=n.height(p,m);if(o.push(p,h-.1,m,p,h+2,m),c.push(i/3.2,0,i/3.2,1),u>0){let e=(u-1)*2;l.push(e,e+2,e+1,e+1,e+2,e+3)}u%3==0&&s.push(new ar().makeTranslation(p,h+1.1,m)),u++}let d=new Fi;d.setAttribute(`position`,new K(o,3)),d.setAttribute(`uv`,new K(c,2)),d.setIndex(l),d.computeVertexNormals();let f=new q(d,i);f.castShadow=!0,this.group.add(f)}let c=new ga(a,o,s.length);s.forEach((e,t)=>c.setMatrixAt(t,e)),c.computeBoundingSphere(),this.group.add(c)}buildGates(e,t){let n=e.hf,r=new Ms({map:Af(64,64,e=>{e.fillStyle=`#1b5fd6`,e.fillRect(0,0,64,64),e.fillStyle=`rgba(255,255,255,0.85)`,e.fillRect(0,26,64,10)}),side:2,roughness:.7}),i=new Ms({color:1794006,roughness:.5}),a=new vs(1.3,.95),o=new Ya(.03,.03,1.9,6),s=[],c=[],l=new In,u=new U(1,1,1);for(let e of t.gates)for(let t of[-1,1]){let r=e.offset+t*(e.width/2),i=e.x+e.rx*(r-e.offset),a=e.z+e.rz*(r-e.offset),o=i+e.rx*t*1.3,d=a+e.rz*t*1.3,f=(i+o)/2,p=(a+d)/2,m=n.height(f,p);l.setFromAxisAngle(new U(0,1,0),Math.atan2(e.rx,e.rz)+Math.PI/2),s.push(new ar().compose(new U(f,m+1.2,p),l,u)),c.push(new ar().makeTranslation(i,n.height(i,a)+.95,a)),c.push(new ar().makeTranslation(o,n.height(o,d)+.95,d)),this.obstacles.push({x:f,z:p,r:.75,kind:`gate`})}let d=new ga(a,r,s.length);s.forEach((e,t)=>d.setMatrixAt(t,e)),d.castShadow=!0,d.computeBoundingSphere();let f=new ga(o,i,c.length);c.forEach((e,t)=>f.setMatrixAt(t,e)),f.computeBoundingSphere(),this.group.add(d,f)}banner(e,t,n,r=`#E63B2E`,i=`#ffffff`){return new Ms({map:Af(512,Math.round(512*n/t),t=>{t.fillStyle=r,t.fillRect(0,0,t.canvas.width,t.canvas.height),t.fillStyle=i,t.font=`800 ${Math.round(t.canvas.height*.58)}px "Barlow Condensed", Manrope, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,t.canvas.width/2,t.canvas.height*.54)}),side:2,roughness:.8})}buildStart(e,t){let n=e.hf,r=t.pointAt(3),i=Math.atan2(r.tx,r.tz),a=new Nr,o=new Ms({color:7031346,roughness:.9}),s=new Ms({color:0xf2f4f7,roughness:.85}),c=new q(new J(8,3.2,5),o);c.position.set(0,1.6,-5.5),c.castShadow=!0;let l=new q(new J(9,.5,6),s);l.position.set(0,3.45,-5.5);let u=new q(new J(.3,2.4,.3),o);u.position.set(-1.6,1.2,-.5);let d=u.clone();d.position.x=1.6;let f=new q(new J(4,.9,.3),this.banner(`START`,4,.9));f.position.set(0,2.6,-.5);let p=new q(new Ya(.03,.03,3.2,6),new Ms({color:0xffd400}));p.rotation.z=Math.PI/2,p.position.set(0,.55,-.5),a.add(c,l,u,d,f,p),a.position.set(r.x,n.height(r.x,r.z),r.z),a.rotation.y=i,this.startPos.copy(a.position),this.obstacles.push({x:r.x-Math.sin(i)*5.5,z:r.z-Math.cos(i)*5.5,r:3.6,kind:`building`}),this.group.add(a)}buildFinish(e,t){let n=e.hf,r=(t.def.timing?.finish??.95)*t.length,i=t.pointAt(r),a=Math.atan2(i.tx,i.tz),o=new Nr,s=new Ms({color:0xe63b2e,roughness:.5}),c=new Ms({color:1382683,roughness:.6});for(let e of[-1,1]){let t=new q(new J(1.4,8,1.4),s);t.position.set(e*34/2,4,0),t.castShadow=!0,o.add(t)}let l=new q(new J(35.4,2.6,1.2),c);l.position.set(0,8.6,0),l.castShadow=!0,o.add(l);let u=document.createElement(`canvas`);u.width=1024,u.height=128,this.clockCtx=u.getContext(`2d`),this.clockTex=new Wa(u),this.clockTex.colorSpace=Ut;let d=new q(new vs(16,2),new Ms({map:this.clockTex,emissive:0xffffff,emissiveMap:this.clockTex,emissiveIntensity:.9}));d.position.set(0,8.6,-.62),d.rotation.y=Math.PI,o.add(d);let f=new q(new vs(14.28,1.6),this.banner(p.finishBanner,12,1.6,`#15191b`));f.position.set(0,6.4,-.62),f.rotation.y=Math.PI,o.add(f),this.setClock(`0:00.00`);let m=new q(new vs(34,.6),new qi({color:0xe63b2e,transparent:!0,opacity:.8}));m.rotation.x=-Math.PI/2,m.position.y=.06,o.add(m);let h=new Ms({color:9082275,roughness:.7});for(let e of[-1,1])for(let t=0;t<4;t++){let n=new q(new J(3,.8+t*.8,22),h);n.position.set(e*(23+t*2.6),.4+t*.4,22),n.castShadow=!0,o.add(n)}o.position.set(i.x,n.height(i.x,i.z),i.z),o.rotation.y=a,this.finishPos.copy(o.position);let g=(e,t)=>({x:i.x+Math.cos(a)*e+Math.sin(a)*t,z:i.z-Math.sin(a)*e+Math.cos(a)*t});for(let e of[-1,1]){this.obstacles.push({...g(e*34/2,0),r:1.1,kind:`post`});for(let t=0;t<4;t++)for(let n of[14,22,30])this.obstacles.push({...g(e*(23+t*2.6),n),r:2.2,kind:`building`})}this.group.add(o),m.position.y=.05}setClock(e){if(!this.clockCtx||e===this.lastClock)return;this.lastClock=e;let t=this.clockCtx;t.fillStyle=`#15191b`,t.fillRect(0,0,1024,128),t.fillStyle=`#ffd34d`,t.font=`700 104px "Barlow Condensed", monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,512,68),this.clockTex.needsUpdate=!0}buildBanners(e,t){let n=e.hf,r=p.banners.map((e,t)=>this.banner(e,6,1.1,t%2?`#15191b`:`#E63B2E`)),i=new vs(6,1.1),a=0;for(let e=.05;e<.92;e+=.075){let o=e*t.length;if(!t.inRanges(o,t.def.nets))continue;let s=t.pointAt(o),[c,l]=t.rightAt(s.idx),u=a%2?1:-1,d=jf(t,o)*u,f=s.x+c*d,p=s.z+l*d,m=new q(i,r[a%r.length]);m.position.set(f-s.tx*3,n.height(f,p)+.75,p-s.tz*3),m.rotation.y=Math.atan2(s.tx,s.tz),this.group.add(m),a++}}chalet(e,t,n){let r=new Nr,i=new Ms({color:0x9c958b,roughness:.95}),a=new Ms({color:8016438,roughness:.85}),o=new Ms({color:0xf4f6fa,roughness:.8}),s=new Ms({color:2763306,emissive:0xffb35c,emissiveIntensity:.2,roughness:.3});this.windowMats.push(s);let c=new q(new J(e,3.2,t),i);c.position.y=1.6;let l=new q(new J(e,3*n,t),a);l.position.y=3.2+1.5*n,c.castShadow=l.castShadow=!0,c.receiveShadow=l.receiveShadow=!0;let u=3.2+3*n,d=new Ao;d.moveTo(-t/2-1.2,0),d.lineTo(0,t*.42),d.lineTo(t/2+1.2,0),d.lineTo(-t/2-1.2,0);let f=new ms(d,{depth:e+2,bevelEnabled:!1});f.translate(0,0,-(e+2)/2);let p=new q(f,o);p.rotation.y=Math.PI/2,p.position.y=u,p.castShadow=!0,r.add(c,l,p);let m=new vs(1.2,1.3);for(let i=0;i<n+1;i++){let n=i===0?1.8:4.7+(i-1)*3;for(let i=-e/2+2;i<=e/2-2;i+=3){let e=new q(m,s);e.position.set(i,n,t/2+.02);let a=e.clone();a.position.z=-t/2-.02,a.rotation.y=Math.PI,r.add(e,a)}}let h=new q(new J(e*.8,.25,1.6),a);h.position.set(0,3.4,t/2+.8);let g=new q(new J(1,3,1),i);return g.position.set(e*.25,u+t*.3,0),r.add(h,g),r}setWindowGlow(e){for(let t of this.windowMats)t.emissiveIntensity=.15+e*2.5}},Nf=class{mesh;max=9e3;pos;alpha;head=0;last=null;lastDrop=new U;hf;constructor(e){this.hf=e,this.pos=new Float32Array(this.max*4*3),this.alpha=new Float32Array(this.max*4);let t=new Uint32Array(this.max*6);for(let e=0;e<this.max;e++){let n=e*4;t.set([n,n+2,n+1,n+1,n+2,n+3],e*6)}let n=new Fi;n.setAttribute(`position`,new xi(this.pos,3).setUsage(Yt)),n.setAttribute(`alpha`,new xi(this.alpha,1).setUsage(Yt)),n.setIndex(new xi(t,1)),n.boundingSphere=new Di(new U,1e6);let r=new As({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uColor:{value:new G(.48,.55,.7)}},vertexShader:`attribute float alpha; varying float vA;
        void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 uColor; varying float vA;
        void main(){ gl_FragColor = vec4(uColor, vA * 0.42); }`});this.mesh=new q(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}break(){this.last=null}add(e,t,n,r){if(this.last&&e.distanceTo(this.lastDrop)<.7)return;this.lastDrop.copy(e);let i=Math.cos(t),a=-Math.sin(t),o=t=>{let n=e.x+i*t*.14,r=e.z+a*t*.14;return new U(n,this.hf.height(n,r)+.03,r)},s={l:o(-1),r:o(1)};if(this.last){for(let e of[`l`,`r`]){let t=this.last[e],o=s[e],c=this.head,l=n/2,u=c*12;this.pos.set([t.x-i*l,t.y,t.z-a*l,t.x+i*l,t.y,t.z+a*l,o.x-i*l,o.y,o.z-a*l,o.x+i*l,o.y,o.z+a*l],u),this.alpha.set([r,r,r,r],c*4),this.head=(this.head+1)%this.max}let e=this.mesh.geometry;e.attributes.position.needsUpdate=!0,e.attributes.alpha.needsUpdate=!0}this.last=s}clear(){this.pos.fill(0),this.alpha.fill(0),this.head=0,this.last=null;let e=this.mesh.geometry;e.attributes.position.needsUpdate=!0,e.attributes.alpha.needsUpdate=!0}},Pf=class{points;n=1600;pos;vel;life;size;alpha;next=0;scale=1;constructor(){this.pos=new Float32Array(this.n*3),this.vel=new Float32Array(this.n*3),this.life=new Float32Array(this.n),this.size=new Float32Array(this.n),this.alpha=new Float32Array(this.n);let e=new Fi;e.setAttribute(`position`,new xi(this.pos,3).setUsage(Yt)),e.setAttribute(`size`,new xi(this.size,1).setUsage(Yt)),e.setAttribute(`alpha`,new xi(this.alpha,1).setUsage(Yt)),e.boundingSphere=new Di(new U,1e6);let t=new As({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:600},uColor:{value:new G(1,1,1)}},vertexShader:`attribute float size; attribute float alpha; varying float vA; uniform float uScale;
        void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; uniform vec3 uColor;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
          gl_FragColor = vec4(uColor, vA * smoothstep(0.25, 0.0, d)); }`});this.points=new Va(e,t),this.points.frustumCulled=!1}setViewport(e){this.points.material.uniforms.uScale.value=e*.9}setColor(e){this.points.material.uniforms.uColor.value.copy(e)}emit(e,t,n,r,i,a=.8){r=Math.round(r*this.scale);for(let o=0;o<r;o++){let r=this.next;this.next=(this.next+1)%this.n,this.pos[r*3]=e.x+(Math.random()-.5)*.4,this.pos[r*3+1]=e.y+Math.random()*.2,this.pos[r*3+2]=e.z+(Math.random()-.5)*.4,this.vel[r*3]=t.x+(Math.random()-.5)*n,this.vel[r*3+1]=t.y+Math.random()*n*.8,this.vel[r*3+2]=t.z+(Math.random()-.5)*n,this.life[r]=a*(.6+Math.random()*.8),this.size[r]=i*(.5+Math.random()),this.alpha[r]=.9}}update(e){for(let t=0;t<this.n;t++){if(this.life[t]<=0){this.alpha[t]!==0&&(this.alpha[t]=0);continue}this.life[t]-=e,this.vel[t*3+1]-=4.5*e;let n=1-Math.min(1,e*2.2);this.vel[t*3]*=n,this.vel[t*3+1]*=n,this.vel[t*3+2]*=n,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.size[t]+=e*.6,this.alpha[t]=Math.max(0,Math.min(.85,this.life[t]*1.4))}let t=this.points.geometry;t.attributes.position.needsUpdate=!0,t.attributes.size.needsUpdate=!0,t.attributes.alpha.needsUpdate=!0}},Ff=class{points;n=5e3;box=60;pos;intensity=0;constructor(){this.pos=new Float32Array(this.n*3);for(let e=0;e<this.n;e++)this.pos[e*3]=(Math.random()-.5)*this.box*2,this.pos[e*3+1]=(Math.random()-.5)*this.box,this.pos[e*3+2]=(Math.random()-.5)*this.box*2;let e=new Fi;e.setAttribute(`position`,new xi(this.pos,3).setUsage(Yt)),e.boundingSphere=new Di(new U,1e6);let t=new Ia({color:0xffffff,size:.16,transparent:!0,opacity:.85,depthWrite:!1});this.points=new Va(e,t),this.points.frustumCulled=!1,this.points.visible=!1}update(e,t,n,r){if(this.points.visible=this.intensity>.01,!this.points.visible)return;let i=this.box;for(let a=0;a<this.n;a++){let o=a*3;this.pos[o]+=(n.x*.2+Math.sin(r*.7+a)*.4)*e,this.pos[o+1]-=(1.1+a%7*.08)*e,this.pos[o+2]+=(n.z*.2+Math.cos(r*.5+a*.3)*.4)*e;let s=this.pos[o]-t.x,c=this.pos[o+1]-t.y,l=this.pos[o+2]-t.z;s>i?s-=2*i:s<-i&&(s+=2*i),c>i/2?c-=i:c<-i/2&&(c+=i),l>i?l-=2*i:l<-i&&(l+=2*i),this.pos[o]=t.x+s,this.pos[o+1]=t.y+c,this.pos[o+2]=t.z+l}this.points.geometry.attributes.position.needsUpdate=!0,this.points.material.opacity=.85*this.intensity}},If=class{lines;n=70;seeds=[];pos;amount=0;constructor(){this.pos=new Float32Array(this.n*6);for(let e=0;e<this.n;e++)this.seeds.push(this.seed());let e=new Fi;e.setAttribute(`position`,new xi(this.pos,3).setUsage(Yt)),e.boundingSphere=new Di(new U,1e6);let t=new Ca({color:0xffffff,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1});this.lines=new Fa(e,t),this.lines.frustumCulled=!1,this.lines.renderOrder=10}seed(e=-30-Math.random()*20){let t=Math.random()*Math.PI*2,n=2.5+Math.random()*5;return{x:Math.cos(t)*n,y:Math.sin(t)*n*.65,z:e}}update(e,t){let n=this.lines.material;if(n.opacity=this.amount*.35,this.lines.visible=this.amount>.02,!this.lines.visible)return;let r=1+t*.12;for(let n=0;n<this.n;n++){let i=this.seeds[n];i.z+=t*1.4*e,i.z>-1&&(this.seeds[n]=this.seed());let a=this.seeds[n];this.pos.set([a.x,a.y,a.z,a.x,a.y,a.z-r],n*6)}this.lines.geometry.attributes.position.needsUpdate=!0}},Lf=class{group=new Nr;mats=[];amount=0;constructor(){for(let e=0;e<4;e++){let t=new As({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uAmount:{value:0},uColor:{value:new G(.9,.92,.95)},uSeed:{value:e*17.3}},vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform float uAmount; uniform vec3 uColor; uniform float uSeed; varying vec3 vW;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
            return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
          void main(){
            vec2 p = vW.xz * 0.0016 + vec2(uTime * 0.004, uTime * 0.002) + uSeed;
            float f = n(p) * 0.55 + n(p * 2.3) * 0.3 + n(p * 5.1) * 0.15;
            float d = length(vW - cameraPosition);
            float fade = smoothstep(20.0, 160.0, d) * (1.0 - smoothstep(9000.0, 15000.0, d));
            float a = smoothstep(0.25, 0.75, f) * uAmount * fade * 0.5;
            gl_FragColor = vec4(uColor, a);
          }`});this.mats.push(t);let n=new q(new vs(3e4,3e4,1,1),t);n.rotation.x=-Math.PI/2,n.position.set(0,x()-110+e*32,3e3),n.renderOrder=2,this.group.add(n)}this.group.visible=!1}update(e,t){this.group.visible=this.amount>.01;for(let n of this.mats)n.uniforms.uTime.value=e,n.uniforms.uAmount.value=this.amount,n.uniforms.uColor.value.setRGB(.88,.9,.94).lerp(t,.15)}},Rf=9.81,zf=.7,Bf=.35,Vf=1.4,Hf={0:{friction:.09,grip:.75,sink:.1,hardness:.1},1:{friction:.055,grip:1,sink:0,hardness:.55},2:{friction:.046,grip:.62,sink:0,hardness:1},3:{friction:.3,grip:.45,sink:0,hardness:1},4:{friction:.085,grip:.86,sink:.05,hardness:.2}};function Uf(e,t=Rf){let n=-t*e.y;return{x:-n*e.x,y:-t-n*e.y,z:-n*e.z}}function Wf(e,t,n=1,r=80){return .5*n*t*e*e/r}function Gf(e,t,n,r){let i=n*r,a=Math.min(Math.abs(t),i);return{vAlong:e,vLat:t-Math.sign(t)*a,latAccel:a/r}}var Kf=class{pos={x:0,y:0,z:0};vel={x:0,y:0,z:0};yaw=0;grounded=!0;airTime=0;airPitch=0;crashed=!1;crashTime=0;gettingUp=0;tuckAmt=0;compress=0;edgeDeg=0;lean=0;skid=0;slopeDeg=0;surface=1;grip=1;braking=0;hockey=0;pushing=0;speed=0;steerHold=0;lastSteerSign=0;steerShaped=0;slush=0;pushImpulse=0;boosting=!1;boostTime=0;jumpHold=0;jumpCharge=0;tricksAlways=!1;trickJump=!1;flipAngle=0;grabbing=0;flipActive=!1;flipAuto=0;flipTarget=0;balance=0;balanceVel=0;balanceDrift=0;air={spin:0,grab:0,height:0,x0:0,z0:0,charged:!1};softCap=0;draft=0;crashSpeed=0;crashYaw=0;events=[];n={x:0,y:1,z:0};place(e,t,n,r,i=0){this.pos.x=e,this.pos.z=t,this.pos.y=r.height(e,t),this.yaw=n,r.normal(e,t,this.n);let a=this.skiDir(this.n);this.vel.x=a.x*i,this.vel.y=a.y*i,this.vel.z=a.z*i,this.grounded=!0,this.crashed=!1,this.crashTime=0,this.gettingUp=0,this.airTime=0,this.compress=0,this.speed=i}skiDir(e){let t=Math.sin(this.yaw),n=Math.cos(this.yaw),r=t*e.x+n*e.z,i=t-r*e.x,a=-r*e.y,o=n-r*e.z,s=Math.hypot(i,a,o)||1;return i/=s,a/=s,o/=s,{x:i,y:a,z:o}}alignToTravel(e,t,n){if(Math.hypot(this.vel.x,this.vel.z)<2)return;let r=Math.atan2(this.vel.x,this.vel.z)-this.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),n&&Math.abs(r)>Math.PI/2&&(r=Math.atan2(Math.sin(r+Math.PI),Math.cos(r+Math.PI))),this.yaw+=Math.sign(r)*Math.min(Math.abs(r),t*e)}startFlip(e,t){if(this.grounded||this.crashed||this.flipActive)return!1;let n=Math.max(0,this.pos.y-t.height(this.pos.x,this.pos.z)),r=this.vel.y,i=(r+Math.sqrt(r*r+2*Rf*n))/Rf,a=Math.max(4.2,Math.min(9.5,Math.PI*2/Math.max(.2,i*.8)));return this.flipActive=!0,this.flipAuto=e*a,this.flipTarget=Math.round(this.flipAngle/(Math.PI*2))*Math.PI*2+e*Math.PI*2,this.balance=0,this.balanceVel=0,this.balanceDrift=(Math.random()<.5?-1:1)*(.6+Math.random()*.6),this.airPitch=0,!0}burst(){return this.crashed||this.gettingUp>0?!1:(this.boostTime=Math.min(Vf,this.boostTime+Bf),!0)}step(e,t,n){this.boostTime=Math.max(0,this.boostTime-e),this.crashed&&(this.boostTime=0);let r=n.normal(this.pos.x,this.pos.z,this.n);this.slopeDeg=Math.acos(Math.min(1,r.y))*180/Math.PI;let i=n.surface(this.pos.x,this.pos.z);i===1&&this.slush>.5&&(i=4),this.surface=i;let a=Hf[i]??Hf[1],o=t.tuck&&!this.crashed&&this.gettingUp<=0;if(this.tuckAmt+=(+!!o-this.tuckAmt)*Math.min(1,e*6),t.jumpHeld&&this.grounded&&!this.crashed&&(this.compress=Math.min(1,this.compress+e*2.2),this.jumpHold+=e),this.jumpCharge=Math.min(1,this.jumpHold/2),this.crashed){this.stepCrashed(e,n,r);return}if(this.gettingUp>0){this.gettingUp-=e,this.vel.x*=.9,this.vel.z*=.9,this.vel.y*=.9,this.pos.y=n.height(this.pos.x,this.pos.z),this.speed=Math.hypot(this.vel.x,this.vel.y,this.vel.z);return}let s=Math.sign(t.steer);s!==0&&s===this.lastSteerSign?this.steerHold+=e:this.steerHold=0,this.lastSteerSign=s;let c=.38+.62*Math.min(1,this.steerHold/.55),l=t.steer*c;this.steerShaped+=(l-this.steerShaped)*Math.min(1,e*10);let u=Math.hypot(this.vel.x,this.vel.y,this.vel.z);if(this.grounded?this.stepGround(e,t,n,r,a,u):this.stepAir(e,t,n),n.collide){let t=n.collide(this.pos.x,this.pos.z,this.pos.x-this.vel.x*e,this.pos.z-this.vel.z*e);t&&this.resolveHit(t,n)}this.speed=Math.hypot(this.vel.x,this.vel.y,this.vel.z)}stepGround(e,t,n,r,i,a){let o=this.tuckAmt,s=i.grip*(1-.22*o)*(this.slush>.5?.95:1);this.grip=s;let c=Math.min(2.6,Math.max(.42,19/Math.max(Math.max(a,.1),7)));c*=1-.5*o,this.yaw-=this.steerShaped*c*e,this.vel.y-=Rf*e;let l=this.skiDir(r),u=r.y*l.z-r.z*l.y,d=r.z*l.x-r.x*l.z,f=r.x*l.y-r.y*l.x,p=this.vel.x*r.x+this.vel.y*r.y+this.vel.z*r.z,m=this.vel.x*l.x+this.vel.y*l.y+this.vel.z*l.z,h=this.vel.x*u+this.vel.y*d+this.vel.z*f;p<0&&(p=0);let g=Math.hypot(m,h);if(g>2){let t=Math.atan2(h,Math.abs(m)),n=1.6*(1-Math.min(1,Math.abs(this.steerShaped)))*(m>=0);this.yaw+=Math.max(-n*e,Math.min(n*e,t*Math.min(1,e*3)))}let _=t.brake,v=g>8;this.braking+=(+!!_-this.braking)*Math.min(1,e*8),this.hockey+=((_&&v?1:0)-this.hockey)*Math.min(1,e*7);let y=0;_&&(y=v?7.2*Math.max(.55,s):3*Math.max(.6,s));let b=s*Rf*1.05+(_&&!v?2:0),x=Math.abs(h),S=Gf(m,h,b,e);m=S.vAlong,h=S.vLat,this.skid+=((g>1.5?Math.min(1,x/g*2.2):0)-this.skid)*Math.min(1,e*10),_&&v&&(this.skid=Math.max(this.skid,.9));let C=Math.min(68,Math.atan(S.latAccel/Rf)*180/Math.PI);this.edgeDeg+=(C-this.edgeDeg)*Math.min(1,e*8);let w=Math.sign(-this.steerShaped)*Math.min(1,Math.atan(S.latAccel/Rf))*+(g>3);this.lean+=(w-this.lean)*Math.min(1,e*8),this.pushing+=((t.push&&g<6.944444444444445?1:0)-this.pushing)*Math.min(1,e*8),t.push&&g<6.944444444444445&&!_&&(m+=3.2*e),this.boosting=this.boostTime>0&&!_&&g<50,this.boosting&&(m+=16*e),this.pushImpulse>0&&(g<6.944444444444445&&!_&&(m+=this.pushImpulse,this.pushing=1),this.pushImpulse=0),this.vel.x=l.x*m+u*h+r.x*p,this.vel.y=l.y*m+d*h+r.y*p,this.vel.z=l.z*m+f*h+r.z*p;let T=Math.hypot(m,h);if(T>1e-4){let n=(zf+-.35999999999999993*o+this.braking*.15)*(1-.4*this.draft),a=i.friction*Rf*r.y+Wf(T,n)+i.sink*T+this.skid*1.4*i.hardness+y+(this.softCap>0&&T>this.softCap?(T-this.softCap)*1.6:0),s=Math.max(0,T-a*e)/T,c=this.vel.x-r.x*p,l=this.vel.y-r.y*p,u=this.vel.z-r.z*p;this.vel.x=c*s+r.x*p,this.vel.y=l*s+r.y*p,this.vel.z=u*s+r.z*p,T<.25&&(this.slopeDeg<9||_)&&!t.push&&!this.boosting&&m<.3&&(this.vel.x=0,this.vel.y=0,this.vel.z=0)}if(!t.jumpHeld&&this.compress>.08){let t=Math.max(0,Math.min(1,(this.jumpHold-.5)/1.5)),n=2+2.6*this.compress+8.5*t;this.trickJump=t>.25,this.air.charged=t>.25,this.jumpHold=0,this.vel.x+=r.x*n,this.vel.y+=r.y*n,this.vel.z+=r.z*n,this.compress=0,this.integrate(e),this.takeoff();return}t.jumpHeld||(this.compress=Math.max(0,this.compress-e*4),this.jumpHold=0),this.integrate(e);let E=n.height(this.pos.x,this.pos.z),D=this.pos.y-E;if(D<=0){this.pos.y=E,this.removeIntoGround(n);return}let O=n.normal(this.pos.x,this.pos.z,this.n);this.vel.x*O.x+this.vel.y*O.y+this.vel.z*O.z>.65||D>.3?this.takeoff():this.pos.y=E}takeoff(){this.grounded=!1,this.airTime=0,this.airPitch=0,this.flipAngle=0,this.flipActive=!1,this.flipAuto=0,this.balance=0,this.balanceVel=0,this.grabbing=0,this.air.spin=0,this.air.grab=0,this.air.height=0,this.air.x0=this.pos.x,this.air.z0=this.pos.z,this.air.charged||(this.trickJump=!1),this.air.charged=this.trickJump,this.events.push({type:`takeoff`})}removeIntoGround(e){let t=e.normal(this.pos.x,this.pos.z,this.n),n=this.vel.x*t.x+this.vel.y*t.y+this.vel.z*t.z;n<0&&(this.vel.x-=n*t.x,this.vel.y-=n*t.y,this.vel.z-=n*t.z)}stepAir(e,t,n){this.airTime+=e,this.vel.y-=Rf*e;let r=Math.hypot(this.vel.x,this.vel.y,this.vel.z),i=(zf+-.35999999999999993*this.tuckAmt)*(1-.4*this.draft),a=Math.max(0,r-Wf(r,i)*e)/(r||1);this.vel.x*=a,this.vel.y*=a,this.vel.z*=a;let o=this.tricksAlways||this.trickJump,s=n.height(this.pos.x,this.pos.z),c=this.vel.y<0&&this.pos.y-s<1.6+Math.max(0,-this.vel.y)*.25;if(this.flipActive){let n=this.flipTarget-this.flipAngle,r=this.flipAuto*e;Math.abs(r)>=Math.abs(n)?(this.flipAngle=this.flipTarget,this.flipAuto=0):this.flipAngle+=r;let i=0;t.push&&(i-=3.4),t.brake&&(i+=3.4),this.balanceVel+=(this.balance*2.4+this.balanceDrift+i-this.balanceVel*.6)*e,this.balance=Math.max(-1.5,Math.min(1.5,this.balance+this.balanceVel*e)),this.yaw-=this.steerShaped*.55*e,c&&this.flipAuto===0&&this.alignToTravel(e,3.5,!1)}else if(o){let n=t.steer*(this.tricksAlways?5.2:2.6);this.yaw-=n*e,this.air.spin+=n*e;let r=0;if(t.push&&(r+=4.6),t.brake&&(r-=4.6),this.flipAngle+=r*e,this.grabbing+=(+!!t.tuck-this.grabbing)*Math.min(1,e*10),t.tuck&&(this.air.grab+=e),this.airPitch*=.9,c){if(r===0){let t=Math.round(this.flipAngle/(Math.PI*2))*Math.PI*2-this.flipAngle;this.flipAngle+=Math.sign(t)*Math.min(Math.abs(t),3.5*e)}(Math.abs(t.steer)<.5||!this.tricksAlways)&&this.alignToTravel(e,4.5,!0)}}else{this.yaw-=this.steerShaped*.55*e;let n=.12;t.push&&(n-=1.6),t.brake&&(n+=.8),!t.push&&!t.brake&&(n-=this.airPitch*.9),this.airPitch=Math.max(-1.2,Math.min(1.4,this.airPitch+n*e)),c&&this.alignToTravel(e,3,!1)}this.compress=Math.max(0,this.compress-e*3),this.edgeDeg*=.95,this.skid=0,this.integrate(e);let l=n.height(this.pos.x,this.pos.z);this.air.height=Math.max(this.air.height,this.pos.y-l),this.pos.y<=l&&(this.pos.y=l,this.land(n))}land(e){let t=e.normal(this.pos.x,this.pos.z,this.n),n=-(this.vel.x*t.x+this.vel.y*t.y+this.vel.z*t.z),r=this.airTime;this.grounded=!0,this.removeIntoGround(e);let i=this.skiDir(t),a=Math.hypot(this.vel.x,this.vel.y,this.vel.z),o=a>.1?(this.vel.x*i.x+this.vel.y*i.y+this.vel.z*i.z)/a:1,s=Math.acos(Math.max(-1,Math.min(1,o))),c=r>.3,l=this.tricksAlways||this.trickJump,u=!1;l&&s>Math.PI-1.1&&(u=!0,this.yaw+=Math.PI,s=Math.PI-s);let d=this.flipAngle%(Math.PI*2);d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2);let f=Math.abs(d)+Math.max(0,Math.abs(this.airPitch)-.3)+(this.flipActive?Math.max(0,Math.abs(this.balance)-.3):0),p=this.airPitch,m={airTime:r,height:this.air.height,distance:Math.hypot(this.pos.x-this.air.x0,this.pos.z-this.air.z0),spin:this.air.spin,flips:Math.round(this.flipAngle/(Math.PI*2)),grab:this.air.grab,charged:this.air.charged,impact:n,misalign:s,pitchError:f,switchLanding:u},h=!1;if(c&&(n>(this.air.charged||l?21:17)&&(h=!0),(p>.95||p<-1)&&(h=!0),Math.abs(d)>1.1&&(h=!0),this.flipActive&&Math.abs(this.balance)>.65&&(h=!0),s>1.35&&a>12&&(h=!0)),this.trickJump=!1,this.air.charged=!1,this.flipAngle=0,this.flipActive=!1,this.flipAuto=0,this.balance=0,this.balanceVel=0,this.grabbing=0,h)this.events.push({type:`land`,impact:n,airTime:r,hard:!0,jump:m,wipeout:!0}),this.crash(`landing`,m);else{if(s>.6){let e=1-Math.min(.45,(s-.6)*.5);this.vel.x*=e,this.vel.z*=e,this.yaw=Math.atan2(this.vel.x,this.vel.z)}if(n>6){let e=Math.max(.8,1-(n-6)*.03);this.vel.x*=e,this.vel.y*=e,this.vel.z*=e}this.events.push({type:`land`,impact:n,airTime:r,hard:n>6,jump:m}),this.airTime=0,this.airPitch=0}}crash(e,t){this.crashed||(this.crashSpeed=Math.hypot(this.vel.x,this.vel.z),this.crashYaw=this.crashSpeed>1?Math.atan2(this.vel.x,this.vel.z):this.yaw,this.flipAngle=0,this.flipActive=!1,this.flipAuto=0,this.balance=0,this.balanceVel=0,this.grabbing=0,this.jumpHold=0,this.crashed=!0,this.crashTime=0,this.grounded=!0,this.tuckAmt=0,this.compress=0,this.events.push({type:`crash`,reason:e,jump:t}))}stepCrashed(e,t,n){this.crashTime+=e;let r=Uf(n);this.vel.x+=r.x*e,this.vel.y+=r.y*e,this.vel.z+=r.z*e;let i=Math.hypot(this.vel.x,this.vel.y,this.vel.z),a=Math.max(0,i-(.55*Rf+.02*i*i)*e)/(i||1);this.vel.x*=a,this.vel.y*=a,this.vel.z*=a,this.integrate(e);let o=t.height(this.pos.x,this.pos.z);if(this.pos.y<o?this.pos.y=o:this.pos.y=Math.max(o,this.pos.y-4*e),t.collide){let e=t.collide(this.pos.x,this.pos.z,this.pos.x,this.pos.z);e&&(this.pos.x+=e.nx*e.depth,this.pos.z+=e.nz*e.depth,this.vel.x*=.3,this.vel.z*=.3)}this.speed=Math.hypot(this.vel.x,this.vel.y,this.vel.z)}standUp(e){this.crashed=!1,this.gettingUp=.9,this.yaw=e,this.vel.x=0,this.vel.y=0,this.vel.z=0,this.airTime=0,this.airPitch=0,this.events.push({type:`getup`})}resolveHit(e,t){let n=-(this.vel.x*e.nx+this.vel.z*e.nz);if(e.kind===`gate`&&(e.depth=0),this.pos.x+=e.nx*e.depth,this.pos.z+=e.nz*e.depth,this.grounded&&(this.pos.y=t.height(this.pos.x,this.pos.z)),e.kind===`gate`){n>.5&&(this.vel.x*=.9,this.vel.z*=.9,this.events.push({type:`bounce`,strength:.5,kind:`gate`}));return}if(n<=0)return;let r=Math.hypot(this.vel.x,this.vel.z)||1;if(e.hard&&n>10&&n/r>.55){this.vel.x*=.25,this.vel.z*=.25,this.crash(e.kind===`tree`?`tree`:e.kind===`rock`?`rock`:`wall`);return}let i=e.hard?.1:.35;this.vel.x+=e.nx*n*(1+i),this.vel.z+=e.nz*n*(1+i);let a=e.hard?.5:.82;this.vel.x*=a,this.vel.z*=a,this.vel.y*=a,this.events.push({type:`bounce`,strength:n,kind:e.kind})}integrate(e){this.pos.x+=this.vel.x*e,this.pos.y+=this.vel.y*e,this.pos.z+=this.vel.z*e}};function qf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Fi;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Jf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Jf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Jf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new xi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Yf={suit:0xe63b2e,accent:1843760,helmet:0xf4f4f2,skis:1911628},Xf={slim:{girth:.84,coat:.86,legs:.82},classic:{girth:1.1,coat:1.14,legs:1.08},big:{girth:1.42,coat:1.48,legs:1.3}},Zf={crouch:.25,lean:0,edge:0,plow:0,hockey:0,push:0,pushPhase:0,air:0,airPitch:0,tumble:0,tumbleT:0,getUp:0,seated:0,compress:0,flip:0,grab:0,tumbleSide:1,tumbleTurns:0},Qf=.45,$f=.43,ep=.15,tp=.095,np=.188,rp=0xd6a184,ip=1776929,ap=2830133,op=0xb9c0c7;function Z(e,t,n){let r=e.index?e.toNonIndexed():e;n&&r.applyMatrix4(n),r.deleteAttribute(`uv`),r.attributes.normal||r.computeVertexNormals();let i=t instanceof G?t:new G(t),a=r.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o[e*3]=i.r,o[e*3+1]=i.g,o[e*3+2]=i.b;return r.setAttribute(`color`,new xi(o,3)),r===e&&(r=e.clone()),r}var sp=(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=1,c=1)=>new ar().compose(new U(e,t,n),new In().setFromEuler(new hr(r,i,a)),new U(o,s,c));function cp(e,t,n,r=12){let i=[];for(let t=0;t<=5;t++){let n=t/5*(Math.PI/2);i.push(new H(Math.sin(n)*e,Math.cos(n)*e*.8))}for(let r=1;r<6;r++){let a=r/6,o=e+(t-e)*a+Math.sin(a*Math.PI)*(e-t)*.35;i.push(new H(o,-n*a))}for(let e=0;e<=5;e++){let r=e/5*(Math.PI/2);i.push(new H(Math.cos(r)*t,-n-Math.sin(r)*t*.8))}return new _s(i,r)}function lp(e,t,n=18){let r=new _s(e.map(([e,t])=>new H(e,t)),n);return r.scale(1,1,t),r}function up(e){let t=1.74,n=t/2,r=new Ao,i=e=>{let t=e/n;return .036+.012*t*t};r.moveTo(-i(-.87),-.87);for(let e=0;e<=24;e++){let n=-.87+t*e/24;r.lineTo(i(n),n)}r.quadraticCurveTo(i(n)*.6,.92,0,.925),r.quadraticCurveTo(-i(n)*.6,.92,-i(n),n);for(let e=24;e>=0;e--){let n=-.87+t*e/24;r.lineTo(-i(n),n)}let a=new ms(r,{depth:.018,bevelEnabled:!1,curveSegments:6}),o=a.attributes.position,s=new Float32Array(o.count*3),c=new G(e),l=new G(0xf2f2f2),u=new G(3159098);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),r=o.getZ(e),i=t,a=r,d=n;d>.61&&(a+=((d-.61)/.3)**2*.1),d<-.75&&(a+=((-.75-d)/.12)**2*.025),o.setXYZ(e,i,a,d);let f=r>.017,p=r<.001?u:c;f&&(d>.45||Math.abs(i)<.008)&&(p=l),f&&d>-.25&&d<.25&&Math.abs(i)>.02&&(p=c.clone().multiplyScalar(.7)),s.set([p.r,p.g,p.b],e*3)}return a.setAttribute(`color`,new xi(s,3)),a.deleteAttribute(`uv`),a.computeVertexNormals(),a.index?a.toNonIndexed():a}function dp(e){let t=new Ao,n=[[-.15,0],[.16,0],[.175,.02],[.165,.055],[.09,.085],[.075,.2],[.085,.27],[-.08,.29],[-.11,.2],[-.12,.09],[-.155,.05]];t.moveTo(n[0][0],n[0][1]);for(let e of n.slice(1))t.lineTo(e[0],e[1]);t.closePath();let r=new ms(t,{depth:.08499999999999999,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2}),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e);i.setXYZ(e,r-.042499999999999996,n+.035,t)}r.computeVertexNormals();let a=[Z(r,ap)];for(let[t,n]of[[.11,.1],[.17,.085],[.235,.07]])a.push(Z(new J(.115,.016,.03),e,sp(0,t+.035,n,.3)));return a.push(Z(new J(.118,.035,.17),1118998,sp(0,.29,0))),a.push(Z(new J(.075,.045,.08),3817286,sp(0,.04,.2))),a.push(Z(new J(.078,.06,.1),3817286,sp(0,.045,-.2))),a.push(Z(new J(.06,.012,.06),e,sp(0,.075,-.2))),a.push(Z(new J(.1,.035,.5),2764083,sp(0,.028,0))),a}function fp(e){let t=qf(e,!1);return t.computeBoundingSphere(),t}var pp=class{root=new Nr;body=new Nr;skis=[];pelvis=new Nr;spineLow=new Nr;spineUp=new Nr;neck=new Nr;head=new Nr;thighs=[];shins=[];upperArms=[];foreArms=[];hands=[];poles=[];materials=[];build;constructor(e=Yf,t={}){let n=!!t.ghost;this.build=t.build??`classic`;let r=e=>{let t=new Ms(e);return n&&(t.vertexColors=!1,t.transparent=!0,t.opacity=.38,t.depthWrite=!1,t.color.set(0x9fd0ff),t.emissive.set(3829672),t.metalness=0),this.materials.push(t),t},i=r({vertexColors:!0,roughness:.62,metalness:0}),a=r({vertexColors:!0,roughness:.32,metalness:.05}),o=r({color:0xff8a2a,roughness:.08,metalness:.9,emissive:3806464,emissiveIntensity:.6}),s=r({vertexColors:!0,roughness:.3,metalness:.7}),c=new G(e.suit),l=c.clone().multiplyScalar(.72),u=new G(e.accent),d=u.getHex()===0xf4f4f4||u.r+u.g+u.b>2.4?new G(2237996):new G(0xf2f2f0),f=(e,t,n)=>{let r=new q(e,t);return r.castShadow=!0,r.receiveShadow=!0,n.add(r),r};this.root.add(this.body);for(let t of[-1,1]){let n=new Nr;n.position.x=t*.12,f(fp([up(e.skis),...dp(e.suit)].map(e=>e)),a,n),this.body.add(n),this.skis.push(n)}this.body.add(this.pelvis),f(fp([Z(new ys(1,16,12),u,sp(0,-.01,0,0,0,0,.165,.12,.12)),Z(lp([[0,-.02],[.17,-.02],[.175,.03],[.168,.09],[0,.09]],.72),c,sp(0,.02,0)),Z(new bs(.168,.012,6,24),l,sp(0,0,0,Math.PI/2,0,0,1,.72,1))]),i,this.pelvis);for(let e of[-1,1]){let t=new Nr;t.position.set(e*tp,-.02,0),f(fp([Z(cp(.088,.062,Qf),u)]),i,t);let n=new Nr;n.position.y=-.45,f(fp([Z(cp(.062,.068,.38),u),Z(new Ya(.068,.078,.09,14,1,!0),u,sp(0,-.37,0))]),i,n),t.add(n),this.pelvis.add(t),this.thighs.push(t),this.shins.push(n)}this.pelvis.add(this.spineLow),this.spineLow.position.y=.06,f(fp([Z(lp([[0,-.02],[.155,-.02],[.152,.08],[.146,.2],[0,.22]],.7),c)]),i,this.spineLow),this.spineLow.add(this.spineUp),this.spineUp.position.y=.2,f(fp([Z(lp([[0,-.02],[.148,-.02],[.162,.08],[.172,.18],[.165,.27],[.12,.33],[.06,.35],[0,.36]],.68),c),Z(lp([[0,.25],[.168,.25],[.15,.3],[.11,.335],[.06,.352],[0,.36]],.69),l),Z(new Ya(.178,.176,.026,28,1,!0),d,sp(0,.17,0,0,0,0,1,1,.7)),Z(new Ya(.078,.092,.085,16,1,!0),c,sp(0,.37,0)),Z(new ys(1,12,8),l,sp(0,.17,-.07,0,0,0,.13,.15,.06))]),i,this.spineUp),this.neck.position.y=.3400000000000001,this.spineUp.add(this.neck),this.head.position.y=.1,this.neck.add(this.head),f(fp([Z(new ys(.1,22,16),rp,sp(0,0,.006,0,0,0,.88,1.08,.98)),Z(new Xa(.016,.036,10),rp,sp(0,-.012,.1,Math.PI/2+.3)),Z(new Ya(.09,.078,.12,20,1,!1),u.clone().lerp(c,.3),sp(0,-.085,.008,0,0,0,1,1,.98)),Z(new bs(.088,.008,6,24),u.clone().lerp(c,.3).multiplyScalar(.8),sp(0,-.026,.008,Math.PI/2,0,0,1,.98,1))]),i,this.head),f(fp([Z(new ys(.128,28,18,0,Math.PI*2,0,Math.PI*.56),e.helmet,sp(0,.03,-.005,-.1,0,0,1,1.02,1.12)),Z(new bs(.121,.008,6,32),new G(e.helmet).multiplyScalar(.82),sp(0,.024,-.008,Math.PI/2-.1,0,0,1,1.13,1)),Z(new Ya(.131,.131,.036,32,1,!0),1382170,sp(0,.036,-.012,0,0,0,1,1,1.1)),Z(new Ya(.1315,.1315,.012,32,1,!0),e.suit,sp(0,.036,-.012,0,0,0,1,1,1.1)),Z(new Ya(.119,.119,.07,24,1,!0,-1.05,2.1),1382170,sp(0,.035,.016,0,0,0,1,1,1.02))]),a,this.head);let p=new q(new Ya(.122,.122,.056,24,1,!0,-.9,1.8),o);p.position.set(0,.035,.018),p.scale.z=1.035,p.castShadow=!1,this.head.add(p);for(let e of[-1,1]){let t=new Nr;t.position.set(e*np*Xf[this.build].coat,.27,-.01),f(fp([Z(cp(.066,.054,.26999999999999996),c),Z(new Ya(.0625,.061,.022,14,1,!0),d,sp(0,-.08,0))]),i,t);let n=new Nr;n.position.y=-.29,f(fp([Z(cp(.056,.048,.21),c),Z(new Ya(.05,.052,.05,14),l,sp(0,-.22,0))]),i,n);let r=new Nr;r.position.y=-.25,f(fp([Z(new Ya(.05,.046,.06,12),ip,sp(0,-.005,0)),Z(new ys(1,12,10),ip,sp(0,-.07,.008,0,0,0,.046,.06,.04)),Z(new Ja(.016,.03,3,6),ip,sp(-e*.035,-.055,.03,.6,0,-e*.4))]),i,r);let a=new Nr;a.position.set(0,-.07,.02),f(fp([Z(new Ya(.019,.016,.14,10),1382170,sp(0,-0,0)),Z(new Ya(.009,.007,1.12,6),op,sp(0,-.62,0)),Z(new Ya(.048,.048,.008,12),2303531,sp(0,-1.08,0)),Z(new Xa(.008,.05,6),7829367,sp(0,-1.2,0,Math.PI))]),s,a),r.add(a),n.add(r),t.add(n),this.spineUp.add(t),this.upperArms.push(t),this.foreArms.push(n),this.hands.push(r),this.poles.push(a)}this.applyBuild()}applyBuild(){let e=Xf[this.build],t=(e,t,n)=>{for(let r of e.children)r.isMesh&&r.scale.set(t,1,n)};t(this.spineLow,e.coat,e.coat*1.06),t(this.spineUp,e.coat,e.coat),t(this.pelvis,e.girth,e.girth*1.05);for(let n of this.thighs)t(n,e.legs,e.legs);for(let n of this.shins)t(n,Math.sqrt(e.legs),Math.sqrt(e.legs));for(let n of this.upperArms)t(n,e.coat,e.coat);for(let n of this.foreArms)t(n,Math.sqrt(e.coat),Math.sqrt(e.coat));this.thighs[0].position.x=-.095*Math.sqrt(e.girth),this.thighs[1].position.x=tp*Math.sqrt(e.girth)}setOpacity(e){for(let t of this.materials)t.transparent=e<1,t.opacity=e}pivotQ=new In;pivotV=new U;rotateBodyAbout(e,t,n,r,i){this.body.rotation.set(e,t,n,`XYZ`),this.pivotQ.setFromEuler(this.body.rotation),this.pivotV.set(0,r,0).applyQuaternion(this.pivotQ),this.body.position.set(-this.pivotV.x,r-this.pivotV.y+i,-this.pivotV.z)}place(e,t,n,r=.65){this.root.position.copy(e);let i=new U(0,1,0).lerp(n,r).normalize(),a=new U(Math.sin(t),0,Math.cos(t));a.sub(i.clone().multiplyScalar(a.dot(i))).normalize();let o=new U().crossVectors(a,i).normalize(),s=new ar().makeBasis(o.clone().negate(),i,a);this.root.quaternion.setFromRotationMatrix(s)}pose(e){let t=Math.min(1,e.crouch+e.compress*.6+e.grab*.5),n=Fn.lerp;if(e.seated>.5){this.body.rotation.set(0,0,0),this.body.position.set(0,0,0),this.pelvis.position.set(0,.1,-.02),this.pelvis.rotation.set(0,0,0),this.spineLow.rotation.set(-.08,0,0),this.spineUp.rotation.set(.02,0,0),this.neck.rotation.set(.05,0,0),this.head.rotation.set(0,0,0);for(let e=0;e<2;e++){let t=e===0?-1:1;this.thighs[e].rotation.set(-Math.PI/2+.12,0,t*.06),this.shins[e].rotation.set(Math.PI/2-.1,0,0),this.upperArms[e].rotation.set(-.35,0,t*.18),this.foreArms[e].rotation.set(-.95,0,0),this.hands[e].rotation.set(0,0,0),this.poles[e].visible=!1;let n=.08-Math.sin(.12)*Qf,r=Math.cos(.12)*Qf-.02,i=this.skis[e];i.position.set(t*.125,n-$f-ep+.02,r+.04),i.rotation.set(.28,0,0)}return}for(let e of this.poles)e.visible=!0;let r=e.tumble>.01;if(r){let t=e.tumbleT,n=Fn.smoothstep(t,0,.55),r=e.tumbleSide*e.tumbleTurns*Math.PI*2*Fn.smoothstep(t,.15,1.4),i=e.tumbleSide*.35*Math.sin(Math.min(1,t/1.2)*Math.PI);this.rotateBodyAbout(1.45*n,r,i,.55,.2*Math.sin(Math.min(1,t/.6)*Math.PI)-.42*n)}else if(e.getUp>.01){let t=Fn.smoothstep(e.getUp,0,1);this.rotateBodyAbout(1.45*t,0,0,.55,-.42*t)}else Math.abs(e.flip)>.001?this.rotateBodyAbout(e.flip,0,e.lean*.95,.95,0):(this.body.rotation.set(0,0,e.lean*.95),this.body.position.set(0,0,0));let i=n(.98,.6,t)-e.air*.06,a=n(-.06,-.24,t)-e.airPitch*.08;this.pelvis.position.set(0,i,a),this.pelvis.rotation.set(n(.08,.35,t),0,0);let o=e.plow*.22,s=e.push;for(let t=0;t<2;t++){let n=t===0?-1:1,r=s*Math.sin(e.pushPhase+(t===0?0:Math.PI)),c=n*(.12+o*.8)-n*tp,l=-(i-.02-ep)+Math.max(0,r)*.06,u=-a+r*.1,d=Fn.clamp(Math.hypot(l,u),.04000000000000002,.878),f=Math.acos(Fn.clamp((.38739999999999997-d*d)/(2*Qf*$f),-1,1)),p=Math.atan2(u,-l),m=Math.acos(Fn.clamp((Qf*Qf+d*d-$f*$f)/(2*Qf*d),-1,1)),h=this.pelvis.rotation.x;this.thighs[t].rotation.set(-(p+m)-h,0,Math.atan2(c,i)+r*.1),this.shins[t].rotation.set(Math.PI-f,0,0);let g=this.skis[t];g.position.set(n*(.12+o)+r*n*.08,Math.max(0,r)*.06,r*.1);let _=-n*e.plow*.35;g.rotation.set(0,_+r*n*.25,-e.lean*.6*(1+e.edge*.01))}if(e.hockey>.01){let t=e.hockey*1.25*(e.lean>=0?1:-1);for(let e of this.skis)e.rotation.y+=t;this.pelvis.rotation.y=t*.55,this.spineLow.rotation.y=-t*.25}else this.pelvis.rotation.y=0,this.spineLow.rotation.y=0;let c=n(.18,1.2,t)+e.airPitch*-.6+e.push*.25,l=c*.45-this.pelvis.rotation.x,u=c*.55;this.spineLow.rotation.x=l,this.spineUp.rotation.set(u,0,-e.lean*.15),this.neck.rotation.set(-c*.45,0,0),this.head.rotation.set(-c*.4,0,e.lean*.25);let d=this.pelvis.rotation.x+l+u,f=t>.55?(t-.55)/.45:0;for(let t=0;t<2;t++){let i=t===0?-1:1,a=n(-.5,-1.55,f),o=i*n(.32,.12,f),s=n(-.85,-1.55,f);if(a+=e.lean*i*.25*(1-f),e.push>.01){let t=Math.sin(e.pushPhase*2);a=n(a,-.9+t*.9,e.push),s=n(s,-.35,e.push)}if(e.air>.01&&(a=n(a,-.9,e.air*.6),o=n(o,i*.75,e.air*.7)),e.grab>.01&&(a=n(a,-.35,e.grab),o=n(o,i*.2,e.grab),s=n(s,-.25,e.grab)),r){let n=e.tumbleT,r=Math.exp(-n*1.6);a=-1.3+.5*Math.sin(n*4+t*1.7)*r,o=i*(.9+.3*r),s=-.6-.3*r}this.upperArms[t].rotation.set(a,0,o),this.foreArms[t].rotation.set(s,0,0),this.hands[t].rotation.set(.15,0,0);let c=d+a+s+.15;this.poles[t].rotation.set(n(.5,1.5,f)-c,0,-o*.85)}}};function mp(e,t,n){let r=(e.index?e.toNonIndexed():e).applyMatrix4(n);r.deleteAttribute(`uv`);let i=new G(t),a=new Float32Array(r.attributes.position.count*3);for(let e=0;e<a.length;e+=3)a.set([i.r,i.g,i.b],e);return r.setAttribute(`color`,new xi(a,3)),r}var hp=(e,t,n,r=0,i=0,a=0,o=1,s=1,c=1)=>new ar().compose(new U(e,t,n),new In().setFromEuler(new hr(r,i,a)),new U(o,s,c)),gp=class{kind;root=new Nr;bodyG=new Nr;head=new Nr;tail=new Nr;legs=[];pos=new U;yaw=0;speed=0;mood=`hidden`;friendly=!0;timer=0;gait=0;sit=0;topSpeed;legLen;constructor(e,t){this.kind=e;let n=e===`wolf`,r=(n?1:.62)*(t?.size??1);this.topSpeed=n?13:10;let i=t?.fur??(n?0xe9edf0:0xfafaf7),a=t?.shade??(n?0xc5ccd3:0xe8e6df),o=1711135,s=new Ms({vertexColors:!0,roughness:.9}),c=.95*r,l=.62*r;this.legLen=l*.92;let u=new q(qf([mp(new ys(1,16,12),i,hp(0,0,0,0,0,0,.22*r,.22*r,c*.55)),mp(new ys(1,14,10),i,hp(0,.03*r,c*.3,0,0,0,.24*r,.25*r,.26*r)),mp(new ys(1,12,8),a,hp(0,.12*r,-.05,0,0,0,.17*r,.1*r,c*.45))]),s);u.castShadow=!0,this.bodyG.add(u),this.bodyG.position.y=l,this.root.add(this.bodyG),this.head.position.set(0,.16*r,c*.55);let d=new q(qf([mp(new ys(1,14,10),i,hp(0,0,0,0,0,0,.15*r,.14*r,.16*r)),mp(new Xa(.07*r,.24*r,10),i,hp(0,-.03*r,.2*r,Math.PI/2,0,0,1,1,.8)),mp(new Xa(.055*r,(n?.14:.17)*r,6),i,hp(-.075*r,.14*r,-.02*r,-.15,0,.25)),mp(new Xa(.055*r,(n?.14:.17)*r,6),i,hp(.075*r,.14*r,-.02*r,-.15,0,-.25)),mp(new ys(.022*r,8,6),o,hp(0,-.03*r,.32*r)),mp(new ys(.018*r,8,6),n?6983605:o,hp(-.06*r,.04*r,.11*r)),mp(new ys(.018*r,8,6),n?6983605:o,hp(.06*r,.04*r,.11*r))]),s);d.castShadow=!0,this.head.add(d),this.bodyG.add(this.head),this.tail.position.set(0,.06*r,-c*.55);let f=new q(mp(new ys(1,10,8),i,hp(0,-.08*r,-.22*r,.5,0,0,(n?.07:.1)*r,(n?.07:.1)*r,(n?.26:.32)*r)),s);f.castShadow=!0,this.tail.add(f),this.bodyG.add(this.tail);for(let[e,t]of[[-.1,.36],[.1,.36],[-.1,-.36],[.1,-.36]]){let n=new Nr;n.position.set(e*r,0,t*c);let o=new q(qf([mp(new Ya(.045*r,.03*r,this.legLen,8),i,hp(0,-this.legLen/2,0)),mp(new ys(.04*r,8,6),a,hp(0,-this.legLen,.02*r,0,0,0,1,.6,1.4))]),s);o.castShadow=!0,n.add(o),this.bodyG.add(n),this.legs.push(n)}this.root.visible=!1}update(e,t){if(this.mood===`hidden`)return;this.pos.y=t.height(this.pos.x,this.pos.z),this.root.position.copy(this.pos);let[n,r]=t.gradient(this.pos.x,this.pos.z),i=-Math.atan(n*Math.sin(this.yaw)+r*Math.cos(this.yaw))*.8;this.root.rotation.set(0,this.yaw,0),this.bodyG.rotation.x=i;let a=+(this.mood===`greet`);this.sit+=(a-this.sit)*Math.min(1,e*4),this.gait+=e*(4+this.speed*1.1);let o=Math.min(1,this.speed/6)*.7;this.legs.forEach((e,t)=>{let n=this.gait+(t===0||t===3?0:Math.PI)+(t>=2?.6:0);e.rotation.x=Math.sin(n)*o}),this.bodyG.rotation.x+=-this.sit*.55,this.bodyG.position.y=this.legLen+.05-this.sit*this.legLen*.35+Math.abs(Math.sin(this.gait))*o*.04,this.legs[2].rotation.x+=this.sit*1.2,this.legs[3].rotation.x+=this.sit*1.2,this.head.rotation.x=this.mood===`greet`?-.45:this.mood===`chase`?.15:0;let s=this.friendly&&this.mood!==`chase`?Math.sin(performance.now()*.015)*.6:Math.sin(this.gait)*.15;this.tail.rotation.set(this.mood===`chase`?.3:-.2,s,0)}},_p=class{group=new Nr;fox=new gp(`fox`);wolf=new gp(`wolf`);hf;forestTime=0;nextEncounter=6;cooldown=0;enabled=!0;constructor(e){this.hf=e,this.group.add(this.fox.root,this.wolf.root)}get chasing(){return this.wolf.mood===`chase`}wolfDistance(e){return this.wolf.mood===`hidden`?1/0:Math.hypot(this.wolf.pos.x-e.x,this.wolf.pos.z-e.z)}reset(){for(let e of[this.fox,this.wolf])e.mood=`hidden`,e.root.visible=!1;this.forestTime=0,this.cooldown=4}update(e,t){let n=[];this.cooldown=Math.max(0,this.cooldown-e),![this.fox,this.wolf].find(e=>e.mood!==`hidden`)&&this.enabled&&t.inForest&&!t.crashed?(this.forestTime+=e,this.forestTime>this.nextEncounter&&this.cooldown<=0&&(this.spawn(Math.random()<.45?this.fox:this.wolf,t),this.forestTime=0,this.nextEncounter=7+Math.random()*10)):t.inForest||(this.forestTime=Math.max(0,this.forestTime-e*2));for(let r of[this.fox,this.wolf]){if(r.mood===`hidden`)continue;r.timer+=e;let i=t.pos.x-r.pos.x,a=t.pos.z-r.pos.z,o=Math.hypot(i,a),s=Math.atan2(i,a),c=r.yaw,l=0;if(r.mood===`approach`)c=s,l=Math.min(r.topSpeed,Math.max(4,o*.6,Math.hypot(t.vel.x,t.vel.z)*.95)),o<(r.kind===`fox`?5:7)&&(r.kind===`fox`||r.friendly?(r.mood=`greet`,r.timer=0,n.push({type:r.kind===`fox`?`fox-greet`:`wolf-greet`})):(r.mood=`chase`,r.timer=0)),!r.friendly&&r.kind===`wolf`&&o<30&&r.timer>.2&&(r.mood=`chase`,r.timer=0,n.push({type:`wolf-chase`})),r.timer>25&&this.leave(r);else if(r.mood===`greet`)c=s,l=o>9?Math.min(r.topSpeed,Math.hypot(t.vel.x,t.vel.z)):0,(r.timer>4.5||o>45)&&this.leave(r);else if(r.mood===`chase`){let e=t.pos.x+t.vel.x*.4-r.pos.x,i=t.pos.z+t.vel.z*.4-r.pos.z;c=Math.atan2(e,i),l=r.topSpeed*Math.min(1,.75+r.timer*.05),t.safe?(n.push({type:`wolf-escaped`}),this.leave(r)):o<1.7&&!t.crashed&&t.height<1.2?(n.push({type:`wolf-caught`}),this.leave(r)):(r.timer>28||o>120)&&(n.push({type:`wolf-escaped`}),this.leave(r))}else r.mood===`leave`&&(c=s+Math.PI,l=r.topSpeed*.7,(o>90||r.timer>12)&&(r.mood=`hidden`,r.root.visible=!1,this.cooldown=10));let u=c-r.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;r.yaw+=u*Math.min(1,e*5),r.speed+=(l-r.speed)*Math.min(1,e*3),r.pos.x+=Math.sin(r.yaw)*r.speed*e,r.pos.z+=Math.cos(r.yaw)*r.speed*e,r.update(e,this.hf)}return n}spawn(e,t){let n=Math.hypot(t.vel.x,t.vel.z)>1?Math.atan2(t.vel.x,t.vel.z):0,r=Math.random()<.5?-1:1,i=e.kind===`fox`?n+r*(.9+Math.random()*.8):n+Math.PI+r*(.5+Math.random()*.7),a=32+Math.random()*14;e.pos.set(t.pos.x+Math.sin(i)*a,0,t.pos.z+Math.cos(i)*a),e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),e.speed=0,e.timer=0,e.friendly=e.kind===`fox`||Math.random()<.35,e.mood=`approach`,e.root.visible=!0,e.update(0,this.hf)}leave(e){e.mood=`leave`,e.timer=0}},vp=class{frames=[];next=0;hz=15;reset(){this.frames=[],this.next=0}sample(e,t,n,r,i,a,o){e<this.next||(this.next=e+1/this.hz,this.frames.push({t:+e.toFixed(3),x:+t.toFixed(2),y:+n.toFixed(2),z:+r.toFixed(2),yaw:+i.toFixed(3),tuck:+a.toFixed(2),lean:+o.toFixed(2)}))}};function yp(e,t){if(!e.length||t<0||t>=e[e.length-1].t)return null;let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i].t>t?r=i:n=i}let i=e[n],a=e[r],o=(t-i.t)/(a.t-i.t||1),s=a.yaw-i.yaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return{t,x:i.x+(a.x-i.x)*o,y:i.y+(a.y-i.y)*o,z:i.z+(a.z-i.z)*o,yaw:i.yaw+s*o,tuck:i.tuck+(a.tuck-i.tuck)*o,lean:i.lean+(a.lean-i.lean)*o}}var bp=[{suit:2781168,accent:1382683,helmet:0xffffff,skis:0xe63b2e},{suit:0xf2c94c,accent:2960685,helmet:1382683,skis:2781168},{suit:2600544,accent:0xf4f4f4,helmet:0xe63b2e,skis:1118481},{suit:9323693,accent:1382683,helmet:0xf4f4f4,skis:0xf2c94c},{suit:0xff8a3d,accent:1382683,helmet:2781168,skis:1382683},{suit:0xecf0f1,accent:0xe63b2e,helmet:1382683,skis:2781168}],xp=class{group=new Nr;bots=[];hf;constructor(e,t,n=8){this.hf=e;let r=C(99),i=t.filter(e=>e.def.id===`red`||e.def.id===`blue`||e.def.id===`olimpia`);for(let e=0;e<n;e++){let t=i[e%i.length],n=new pp(bp[e%bp.length]);n.root.scale.setScalar(.95+r()*.1),this.group.add(n.root),this.bots.push({model:n,route:t,s:t.def.id===`olimpia`?t.length*(.4+r()*.5):r()*t.length,speed:t.def.difficulty===`blue`?7+r()*3:10+r()*5,phase:r()*10,amp:4+r()*6,freq:.04+r()*.03,yaw:0,lean:0,pose:{...Zf},prev:new U})}}update(e,t){let n=new U,r=new U;for(let i of this.bots){i.s+=i.speed*e;let a=i.route.length-8;i.s>a&&(i.s=i.route.def.id===`olimpia`?i.route.length*.38:5);let o=i.route.pointAt(i.s),[s,c]=i.route.rightAt(o.idx),l=i.route.widthAt(i.s).width/2-3,u=Math.sin(i.s*i.freq+i.phase)*Math.min(i.amp,l),d=Math.cos(i.s*i.freq+i.phase)*Math.min(i.amp,l)*i.freq;r.set(o.x+s*u,0,o.z+c*u),r.y=this.hf.height(r.x,r.z);let f=o.tx+s*d,p=o.tz+c*d,m=Math.atan2(f,p)-i.yaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;i.yaw+=m*Math.min(1,e*8);let h=-Math.sin(i.s*i.freq+i.phase)*Math.min(i.amp,l)*i.freq*i.freq*i.speed*i.speed;i.lean+=(Math.atan(h/9.81)*1.2-i.lean)*Math.min(1,e*5);let g=r.distanceToSquared(t)>81e4;i.model.root.visible=!g,g||(this.hf.normal(r.x,r.z,n),i.model.place(r,i.yaw,n),i.pose.lean=i.lean,i.pose.crouch=.3,i.model.pose(i.pose))}}setVisible(e){this.group.visible=e}},Sp=[1,2,4,8];function Cp(e){return Sp[(Sp.indexOf(e)+1)%Sp.length]}function wp(e,t){if(e.slowZones.length===0||e.stationSpeed>=e.lineSpeed)return e.lineSpeed;let n=(t%e.loop+e.loop)%e.loop,r=e.lineSpeed;for(let[t,i]of e.slowZones){if(t<=i?n>=t&&n<=i:n>=t||n<=i)return e.stationSpeed;let a=Tp(n,t,e.loop),o=Tp(i,n,e.loop);a<e.ramp&&(r=Math.min(r,Ep(e.stationSpeed,e.lineSpeed,a/e.ramp))),o<e.ramp&&(r=Math.min(r,Ep(e.stationSpeed,e.lineSpeed,o/e.ramp)))}return r}function Tp(e,t,n){return((t-e)%n+n)%n}var Ep=(e,t,n)=>e+(t-e)*n;function Dp(e,t){return e*t/60}function Op(e){let t=Math.max(0,Math.round(e));return`${Math.floor(t/60)}:${(t%60).toString().padStart(2,`0`)}`}var kp=2.95,Ap=class{def;group=new Nr;hf;px;py;pz;ps;loop;profile;pt;period;chairCount;interval;time=0;loadS;unloadS;towerS=[];upLength;u;right;bottom;top;chairs;riders;occupied=[];riderSlot=[];playerChair=-1;wheels=[];loadZone;seatSpacing;obstacles=[];chairWidth;constructor(e,t){this.def=e,this.hf=t;let n=new H(e.bottom[0],e.bottom[1]),r=new H(e.top[0],e.top[1]);this.u=r.clone().sub(n).normalize(),this.right=new H(-this.u.y,this.u.x);let i=t.height(n.x,n.y),a=t.height(r.x,r.y);this.bottom=new U(n.x,i,n.y),this.top=new U(r.x,a,r.y);let o=e.gauge/2,s=n.distanceTo(r),c=[],l=Math.max(1,Math.round((s-60)/e.towerSpacing));for(let e=0;e<l;e++)c.push(32+(s-64)*(e+.5)/l);let u=e=>{let r=n.x+this.u.x*e,i=n.y+this.u.y*e;return Math.max(t.height(r+this.right.x*o,i+this.right.y*o),t.height(r-this.right.x*o,i-this.right.y*o))},d=[{d:0,y:i+kp}];for(let t of c)d.push({d:t,y:u(t)+e.cableHeight});d.push({d:s,y:a+kp});for(let e=0;e<6;e++)for(let e=0;e<d.length-1;e++){let t=d[e],n=d[e+1];for(let r=t.d+4;r<n.d-4;r+=4){let i=(r-t.d)/(n.d-t.d),a=4*i*(1-i)*.012*(n.d-t.d),o=t.y+(n.y-t.y)*i-a,s=u(r)+5.5-o;s>0&&(e+1<d.length-1&&(d[e+1].y+=s*.6),e>0&&(d[e].y+=s*.6))}}let f=e=>{for(let t=0;t<d.length-1;t++){let n=d[t],r=d[t+1];if(e>=n.d&&e<=r.d){let t=(e-n.d)/(r.d-n.d||1),i=4*t*(1-t)*.012*(r.d-n.d);return n.y+(r.y-n.y)*t-i}}return d[d.length-1].y},p=[],m=(e,t)=>new U(n.x+this.u.x*e+this.right.x*o*t,f(e),n.y+this.u.y*e+this.right.y*o*t);for(let e=0;e<s;e+=2)p.push(m(e,1));let h=p.length,g=(e,t,n)=>{for(let r=0;r<=18;r++){let i=r/18*Math.PI,a=n>0?Math.sin(i):-Math.sin(i),s=Math.cos(i)*n;p.push(new U(e.x+this.u.x*a*o+this.right.x*s*o,t,e.y+this.u.y*a*o+this.right.y*s*o))}};g(r,a+kp,1);for(let e=s;e>0;e-=2)p.push(m(e,-1));g(n,i+kp,-1);let _=p.length;this.px=new Float32Array(_),this.py=new Float32Array(_),this.pz=new Float32Array(_),this.ps=new Float32Array(_);let v=0;for(let e=0;e<_;e++)e>0&&(v+=p[e].distanceTo(p[e-1])),this.px[e]=p[e].x,this.py[e]=p[e].y,this.pz[e]=p[e].z,this.ps[e]=v;this.loop=v+p[_-1].distanceTo(p[0]);let y=e=>{let t=Math.max(0,Math.min(h-1,e/2)),n=Math.floor(t),r=Math.min(h-1,n+1);return this.ps[n]+(this.ps[r]-this.ps[n])*(t-n)},b=this.ps[h-1]+p[h-1].distanceTo(p[h]);this.upLength=b;let x=b,S=Math.PI*o,w=e.type===`detachable`,T=w?26:0;this.profile={loop:this.loop,lineSpeed:e.lineSpeed,stationSpeed:e.stationSpeed,slowZones:w?[[this.loop-S-T,T],[x-T,x+S+T]]:[],ramp:16},this.loadS=y(w?12:5),this.unloadS=b-(w?10:4);for(let e of c)this.towerS.push(y(e));this.pt=new Float32Array(_+1);let E=0;for(let e=1;e<_;e++){let t=this.ps[e]-this.ps[e-1];E+=t/wp(this.profile,this.ps[e-1]+t/2),this.pt[e]=E}let D=this.loop-this.ps[_-1];E+=D/wp(this.profile,this.ps[_-1]+D/2),this.pt[_]=E,this.period=E,this.chairCount=Math.max(4,Math.round(this.period/(e.spacing/e.lineSpeed))),this.interval=this.period/this.chairCount,this.seatSpacing=e.seats===4?.62:.6,this.chairWidth=this.seatSpacing*e.seats+.2;let O=new Ms({color:7305344,roughness:.45,metalness:.7}),k=new Ms({color:w?2896440:3107663,roughness:.5,metalness:.3}),A=new Ms({color:w?1845828:8071973,roughness:.6});for(let r=1;r<d.length-1;r++){let i=d[r].d,a=n.x+this.u.x*i,s=n.y+this.u.y*i,c=Math.min(t.height(a,s),u(i)),l=d[r].y-c+.6,f=new Nr,p=new q(new Ya(.32,.5,l,8),k);p.position.y=l/2,p.castShadow=!0,f.add(p);let m=new q(new J(e.gauge+1.4,.35,.4),k);m.position.y=l-.1,m.castShadow=!0,f.add(m);for(let e of[-1,1]){let t=new q(new J(.25,.3,2.6),O);t.position.set(e*o,l-.55,0),f.add(t);for(let t=-1;t<=1;t++){let n=new q(new Ya(.22,.22,.12,10),O);n.rotation.z=Math.PI/2,n.position.set(e*o,l-.62,t*.8),f.add(n)}}let h=new q(new J(.4,l*.95,.05),O);h.position.set(0,l*.48,.5),f.add(h),f.position.set(a,c,s),this.obstacles.push({x:a,z:s,r:.75,kind:`post`}),f.rotation.y=Math.atan2(this.right.x,this.right.y)-Math.PI/2,this.group.add(f)}let j=p.map(e=>e.clone());j.push(p[0].clone());let ee=[];for(let e=0;e<j.length-1;e++)ee.push(j[e].x,j[e].y,j[e].z,j[e+1].x,j[e+1].y,j[e+1].z);let M=new Fi;M.setAttribute(`position`,new K(ee,3));let te=new Fa(M,new Ca({color:1710618}));this.group.add(te);let ne=new q(new xs(new co(j,!1,`catmullrom`,0),Math.min(2400,j.length),.03,4,!1),new Ms({color:2236962,roughness:.4,metalness:.6}));this.group.add(ne);for(let[t,s,c]of[[n,i,!1],[r,a,!0]]){let n=new Nr,r=new q(new Ya(o,o,.3,28),O);r.position.y=3.1,this.wheels.push(r),n.add(r);let i=c?1:-1;if(w){let t=new q(new J(e.gauge+4.5,1.6,30),new Ms({color:0xd8dde2,roughness:.4,metalness:.3}));t.position.set(0,5.550000000000001,i*6),t.castShadow=!0,n.add(t);for(let e of[-1,1])for(let t of[-1,1]){let r=new q(new J(.4,4.95,.4),k);r.position.set(e*(o+1.8),2.475,i*6+t*13),n.add(r)}let r=new q(new J(e.gauge+6,5,8),new Ms({color:9411236,roughness:.7}));r.position.set(0,2.5,i*24),r.castShadow=!0,n.add(r)}else{let e=new q(new J(.6,3.5500000000000003,.6),k);e.position.set(0,1.7750000000000001,i*.5);let t=new q(new J(.5,.5,6),k);t.position.set(0,3.45,i*2.5);let r=new q(new J(4,3,4),new Ms({color:8016438,roughness:.9}));r.position.set(o+5,1.5,i*3),r.castShadow=!0;let a=new q(new J(4.6,.4,4.6),new Ms({color:0xf2f4f7}));a.position.set(o+5,3.2,i*3),n.add(e,t,r,a)}if(n.position.set(t.x,s,t.y),n.rotation.y=Math.atan2(this.u.x,this.u.y),this.group.add(n),w)this.obstacles.push({x:t.x+this.u.x*i*24,z:t.y+this.u.y*i*24,r:6,kind:`building`});else{let e=t.x+this.right.x*(o+5)+this.u.x*i*3,n=t.y+this.right.y*(o+5)+this.u.y*i*3;this.obstacles.push({x:e,z:n,r:2.6,kind:`building`})}}let N=this.pointAt(this.loadS),re=N.x-this.u.x*7,ie=N.z-this.u.y*7;this.loadZone={x:re,z:ie,r:11};let ae=new qi({color:2781168,transparent:!0,opacity:.55,depthWrite:!1}),oe=new q(new vs(this.chairWidth+.6,2.2),ae);oe.rotation.x=-Math.PI/2,oe.rotation.z=-Math.atan2(this.u.x,this.u.y)+Math.PI,oe.position.set(N.x,t.height(N.x,N.z)+.06,N.z),oe.rotation.order=`YXZ`,oe.rotation.set(-Math.PI/2,0,0);let P=new Nr;P.add(oe),P.position.copy(oe.position),oe.position.set(0,0,0),P.rotation.y=Math.atan2(this.u.x,this.u.y),this.group.add(P);let se=new Ya(.05,.05,1.1,5),ce=new Ms({color:2781168});for(let e of[-1,1])for(let n=1;n<=3;n++){let r=N.x-this.u.x*n*3+this.right.x*e*(this.chairWidth/2+.8),i=N.z-this.u.y*n*3+this.right.y*e*(this.chairWidth/2+.8),a=new q(se,ce);a.position.set(r,t.height(r,i)+.55,i),this.group.add(a)}let le=this.chairGeometry(e.seats);this.chairs=new ga(le,A,this.chairCount),this.chairs.castShadow=!0,this.chairs.frustumCulled=!1,this.group.add(this.chairs);let ue=C(e.id===`lift1`?11:22),de=jp();this.riders=new ga(de,new Ms({roughness:.6}),this.chairCount*2),this.riders.frustumCulled=!1,this.riders.castShadow=!0;let fe=[0xe63b2e,2781168,0xf2c94c,2600544,9323693,1382683,0xff8a3d,0xeeeeee];for(let e=0;e<this.chairCount*2;e++)this.riders.setColorAt(e,new G(fe[Math.floor(ue()*fe.length)]));for(let t=0;t<this.chairCount;t++)this.occupied.push(ue()<e.occupancy),this.riderSlot.push(Math.floor(ue()*e.seats));this.group.add(this.riders),this.update(0)}chairGeometry(e){let t=this.seatSpacing*e+.2,n=[],r=(e,t,r,i,a=0)=>{e.rotateX(a),e.translate(t,r,i),n.push(e)};return r(new J(.08,2.1500000000000004,.08),0,-1.0750000000000002,-.15),r(new J(t*.6,.08,.08),0,-2.45+.75,-.25),r(new J(t,.1,.55),0,-2.45,.1),r(new J(t,.65,.07),0,-2.45+.38,-.2,-.2),r(new J(.06,.06,.6),-t/2,-2.2,.1),r(new J(.06,.06,.6),t/2,-2.2,.1),r(new J(t,.04,.04),0,-2.45+.55,.45),r(new J(t*.9,.04,.3),0,-2.87,.55),r(new J(.2,.18,.35),0,0,-.15),Mp(n)}pointAt(e,t=new U){let n=(e%this.loop+this.loop)%this.loop,r=0,i=this.ps.length-1;if(n>=this.ps[i]){let e=(n-this.ps[i])/(this.loop-this.ps[i]||1);return t.set(this.px[i]+(this.px[0]-this.px[i])*e,this.py[i]+(this.py[0]-this.py[i])*e,this.pz[i]+(this.pz[0]-this.pz[i])*e)}for(;i-r>1;){let e=r+i>>1;this.ps[e]>n?i=e:r=e}let a=(n-this.ps[r])/(this.ps[i]-this.ps[r]||1);return t.set(this.px[r]+(this.px[i]-this.px[r])*a,this.py[r]+(this.py[i]-this.py[r])*a,this.pz[r]+(this.pz[i]-this.pz[r])*a)}timeAt(e){let t=(e%this.loop+this.loop)%this.loop,n=0,r=this.ps.length-1;if(t>=this.ps[r]){let e=(t-this.ps[r])/(this.loop-this.ps[r]||1);return this.pt[r]+(this.pt[r+1]-this.pt[r])*e}for(;r-n>1;){let e=n+r>>1;this.ps[e]>t?r=e:n=e}let i=(t-this.ps[n])/(this.ps[r]-this.ps[n]||1);return this.pt[n]+(this.pt[r]-this.pt[n])*i}sAtTime(e){let t=(e%this.period+this.period)%this.period,n=0,r=this.pt.length-1;for(;r-n>1;){let e=n+r>>1;this.pt[e]>t?r=e:n=e}let i=n<this.ps.length?this.ps[n]:this.loop,a=r<this.ps.length?this.ps[r]:this.loop,o=(t-this.pt[n])/(this.pt[r]-this.pt[n]||1);return i+(a-i)*o}chairPhase(e){return this.time-e*this.interval}chairS(e){return this.sAtTime(this.chairPhase(e))}nextChair(e=0){let t=this.timeAt(this.loadS),n=-1,r=1/0;for(let i=0;i<this.chairCount;i++){let a=t-(this.chairPhase(i)%this.period+this.period)%this.period;for(;a<e;)a+=this.period;a<r&&(r=a,n=i)}return{index:n,wait:r}}remaining(e){let t=(this.chairPhase(e)%this.period+this.period)%this.period,n=this.timeAt(this.unloadS)-t;return n<-1&&(n+=this.period),Math.max(0,n)}rideTotal(){return this.timeAt(this.unloadS)-this.timeAt(this.loadS)}tmpM=new ar;tmpQ=new In;tmpP=new U;tmpP2=new U;tmpS=new U(1,1,1);chairTransform(e,t,n){let r=this.chairS(e);this.pointAt(r,t),this.pointAt(r+1.5,this.tmpP2);let i=this.tmpP2.x-t.x,a=this.tmpP2.z-t.z,o=Math.atan2(i,a),s=0;for(let e of this.towerS){let t=r-e;t>0&&t<25&&(s+=Math.sin(t*.6)*Math.exp(-t*.15)*.05)}return n.setFromEuler(new hr(s,o,0,`YXZ`)),r}seatTransform(e,t,n,r){this.chairTransform(e,n,r);let i=new U((t-(this.def.seats-1)/2)*this.seatSpacing,-2.39,.15);i.applyQuaternion(r),n.add(i)}seatAtS(e,t,n){this.pointAt(e,n),this.pointAt(e+1.5,this.tmpP2);let r=Math.atan2(this.tmpP2.x-n.x,this.tmpP2.z-n.z),i=new In().setFromEuler(new hr(0,r,0)),a=new U((t-(this.def.seats-1)/2)*this.seatSpacing,-2.39,.15).applyQuaternion(i);return n.add(a),r}update(e){this.time+=e;let t=0;for(let e=0;e<this.chairCount;e++)if(this.chairTransform(e,this.tmpP,this.tmpQ),this.tmpM.compose(this.tmpP,this.tmpQ,this.tmpS),this.chairs.setMatrixAt(e,this.tmpM),this.occupied[e]&&e!==this.playerChair){let n=this.chairS(e);if(n>this.loadS+1&&n<this.unloadS-1)for(let n=0;n<(this.occupied[e]?1+e%2:0);n++){let r=(this.riderSlot[e]+n*2)%this.def.seats;this.seatTransform(e,r,this.tmpP,this.tmpQ),this.tmpM.compose(this.tmpP,this.tmpQ,this.tmpS),this.riders.setMatrixAt(t++,this.tmpM)}}this.riders.count=t,this.chairs.instanceMatrix.needsUpdate=!0,this.riders.instanceMatrix.needsUpdate=!0;let n=wp(this.profile,0)/(this.def.gauge/2);for(let t of this.wheels)t.rotation.y+=e*Math.min(n,this.def.lineSpeed/(this.def.gauge/2))}get yawUp(){return Math.atan2(this.u.x,this.u.y)}};function jp(){let e=[],t=(t,n,r,i,a=0)=>{t.rotateX(a),t.translate(n,r,i),e.push(t)};return t(new J(.34,.55,.24),0,.33,-.02),t(new ys(.13,8,6),0,.72,0),t(new J(.3,.16,.45),0,.05,.2),t(new J(.28,.45,.14),0,-.18,.42),t(new J(.3,.03,1.5),0,-.42,.55),Mp(e)}function Mp(e){let t=0,n=0,r=e.map(e=>(e.index,e));for(let e of r)t+=e.attributes.position.count,n+=e.index?e.index.count:e.attributes.position.count;let i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Uint32Array(n),s=0,c=0;for(let e of r){if(e.attributes.normal||e.computeVertexNormals(),i.set(e.attributes.position.array,s*3),a.set(e.attributes.normal.array,s*3),e.index){let t=e.index.array;for(let e=0;e<t.length;e++)o[c+e]=t[e]+s;c+=t.length}else{for(let t=0;t<e.attributes.position.count;t++)o[c+t]=s+t;c+=e.attributes.position.count}s+=e.attributes.position.count}let l=new Fi;return l.setAttribute(`position`,new xi(i,3)),l.setAttribute(`normal`,new xi(a,3)),l.setIndex(new xi(o,1)),l.computeBoundingSphere(),l}var Np=[`chase`,`close`,`helmet`,`tv`],Pp=[`chair`,`back`,`side`],Fp=class{camera;hf;baseFov=70;reduceMotion=!1;skiCam=`chase`;liftCam=`chair`;pos=new U;look=new U;smYaw=0;shakeT=0;shakeAmp=0;tvAnchor=new U;tvValid=!1;lookYaw=0;lookPitch=0;bump=0;camOffset=new U(0,2,-5);lookOffset=new U(0,1,3);boost=0;initialized=!1;constructor(e,t){this.hf=e,this.camera=new mc(70,t,.15,9e4)}reset(){this.initialized=!1,this.tvValid=!1,this.lookYaw=0,this.lookPitch=0}addShake(e){this.reduceMotion||(this.shakeAmp=Math.min(1.5,this.shakeAmp+e))}groundClamp(e,t=1.2){let n=this.hf.height(e.x,e.z);e.y<n+t&&(e.y=n+t)}skiing(e,t,n,r){let i=this.camera,a=t.speed*3.6,o=t.speed>2?Math.atan2(t.vel.x,t.vel.z):t.yaw;this.initialized||(this.smYaw=o);let s=o-this.smYaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;this.smYaw+=s*Math.min(1,e*(this.skiCam===`helmet`?9:3.2));let c=new U(Math.sin(this.smYaw),0,Math.cos(this.smYaw)),l=t.tuck*.55,u=new U,d=t.pos.clone(),f=this.baseFov+Math.min(12,Math.max(0,a-30)*.1)+this.boost*5;if(this.skiCam===`chase`){let e=4.9+Math.min(.8,t.speed*.015);u.copy(t.pos).addScaledVector(c,-e),u.y=Math.max(u.y,t.pos.y)+2.2-l,this.groundClamp(u,1.6),d.y+=1.1-l*.5,d.addScaledVector(c,3)}else if(this.skiCam===`close`)u.copy(t.pos).addScaledVector(c,-3.3),u.y=Math.max(u.y,t.pos.y)+1.6-l,this.groundClamp(u,1),d.y+=.9-l*.5,d.addScaledVector(c,3);else if(this.skiCam===`helmet`){let e=new U(Math.sin(t.yaw),0,Math.cos(t.yaw));u.copy(t.pos),u.y+=1.62-t.tuck*.75,u.addScaledVector(e,.15+t.tuck*.3),d.copy(u).addScaledVector(c,10),d.y=this.hf.height(d.x,d.z)+1.2,f+=6}else{(!this.tvValid||this.tvAnchor.distanceTo(t.pos)>70||this.passed(t))&&this.placeTv(t,n,r),u.copy(this.tvAnchor),d.copy(t.pos),d.y+=.9;let a=this.tvAnchor.distanceTo(t.pos);f=Fn.clamp(2*Math.atan(5.5/Math.max(a,1))*(180/Math.PI),9,55),i.position.copy(u),this.look.lerp(d,this.initialized?Math.min(1,e*12):1),i.lookAt(this.look),this.applyFov(f,e),this.initialized=!0;return}t.crashed&&(u=t.pos.clone().add(new U(4,3,-4)),this.groundClamp(u,2));let p=this.initialized?Math.min(1,e*(this.skiCam===`helmet`?30:7)):1;this.camOffset.lerp(u.clone().sub(t.pos),p),this.lookOffset.lerp(d.clone().sub(t.pos),this.initialized?Math.min(1,e*12):1),this.pos.copy(t.pos).add(this.camOffset),this.groundClamp(this.pos,1),this.look.copy(t.pos).add(this.lookOffset),i.position.copy(this.pos);let m=this.reduceMotion?0:Math.max(0,a-70)/90*.05+this.shakeAmp*.18;this.shakeT+=e*30,i.position.x+=Math.sin(this.shakeT*1.3)*m,i.position.y+=Math.sin(this.shakeT*1.7+1)*m,this.shakeAmp=Math.max(0,this.shakeAmp-e*2.5),i.lookAt(this.look),this.skiCam===`helmet`&&i.rotateZ(-0),this.applyFov(f,e),this.initialized=!0}passed(e){let t=this.tvAnchor.clone().sub(e.pos),n=e.vel.clone();return n.y=0,t.y=0,n.lengthSq()>4&&t.dot(n)<-t.length()*n.length()*.6&&t.length()>25}placeTv(e,t,n){let r,i;if(t){let e=t.pointAt(Math.min(t.length,n+55)),[a,o]=t.rightAt(e.idx),s=Math.floor(n/150)%2?1:-1,c=t.widthAt(n+55).width/2+6;r=e.x+a*c*s,i=e.z+o*c*s}else{let t=new U(e.vel.x,0,e.vel.z).normalize();r=e.pos.x+t.x*55+t.z*15,i=e.pos.z+t.z*55-t.x*15}this.tvAnchor.set(r,this.hf.height(r,i)+3.2,i),this.tvValid=!0}applyFov(e,t){let n=this.camera;n.fov+=(e-n.fov)*Math.min(1,t*3),n.updateProjectionMatrix()}lift(e,t,n,r,i,a){let o=this.camera;this.lookYaw-=i*.004,this.lookPitch=Fn.clamp(this.lookPitch-a*.004,-1.2,1),this.lookYaw*=1-Math.min(1,e*.15);let s=new U(Math.sin(n),0,Math.cos(n)),c=new U(s.z,0,-s.x),l,u=n,d=.08;this.liftCam===`chair`?(l=t.clone().add(new U(0,1.15,0)).addScaledVector(s,.1),d=.05):this.liftCam===`back`?(l=t.clone().add(new U(0,1.7,0)).addScaledVector(s,1.4),u=n+Math.PI,d=-.25):(l=t.clone().add(new U(0,.8,0)).addScaledVector(c,9).addScaledVector(s,-4),u=Math.atan2(-c.x,-c.z)-.35,d=.05),l.y+=Math.sin(this.bump*25)*this.bump*.12,this.bump=Math.max(0,this.bump-e*1.5),this.pos.copy(l),o.position.copy(l);let f=u+this.lookYaw,p=d+this.lookPitch,m=new U(Math.sin(f)*Math.cos(p),Math.sin(p),Math.cos(f)*Math.cos(p));this.look.copy(l).add(m.multiplyScalar(10)),o.lookAt(this.look),this.applyFov(this.baseFov,e),this.initialized=!0}orbit(e,t,n,r=9,i=3.5){let a=t.clone().add(new U(-Math.sin(n)*r+Math.cos(n)*3,i,-Math.cos(n)*r-Math.sin(n)*3));this.groundClamp(a,1.5),this.pos.lerp(a,this.initialized?Math.min(1,e*3):1),this.look.lerp(t.clone().add(new U(0,1.2,0)),this.initialized?Math.min(1,e*5):1),this.camera.position.copy(this.pos),this.camera.lookAt(this.look),this.applyFov(this.baseFov,e),this.initialized=!0}set(e,t,n){this.pos.copy(e),this.look.copy(t),this.camera.position.copy(e),this.camera.lookAt(t),n&&(this.camera.fov=n,this.camera.updateProjectionMatrix()),this.initialized=!0}},Ip=class{course;started=!1;finished=!1;startTime=0;splitTimes;gatesPassed=0;missed=[];nextGate=0;nextSplit=0;finishTime=NaN;penaltyPerGate;constructor(e,t=5){this.course=e,this.splitTimes=e.splits.map(()=>NaN),this.penaltyPerGate=t}get penalty(){return this.missed.length*this.penaltyPerGate}elapsed(e){return this.started?this.finished?this.finishTime:e-this.startTime:0}start(e){return this.started=!0,this.startTime=e,{type:`start`,time:0}}update(e,t,n,r,i,a){let o=[];if(this.finished||t<=e)return o;let s=o=>{let s=(o-e)/(t-e);return{t:i+(a-i)*s,d:n+(r-n)*s}},c=this.course;if(!this.started){if(e<c.startS&&t>=c.startS){let e=s(c.startS);this.started=!0,this.startTime=e.t,o.push({type:`start`,time:0})}else return o}for(;this.nextGate<c.gates.length&&t>=c.gates[this.nextGate].s;){let t=c.gates[this.nextGate];if(e<t.s||e===t.s){let e=s(t.s),n=e.t-this.startTime;Math.abs(e.d-t.offset)<=t.width/2?(this.gatesPassed++,o.push({type:`gate`,index:this.nextGate,time:n})):(this.missed.push(this.nextGate),o.push({type:`miss`,index:this.nextGate,time:n}))}else this.missed.push(this.nextGate),o.push({type:`miss`,index:this.nextGate,time:a-this.startTime});this.nextGate++}for(;this.nextSplit<c.splits.length&&t>=c.splits[this.nextSplit];){let t=s(Math.max(e,c.splits[this.nextSplit])).t-this.startTime;this.splitTimes[this.nextSplit]=t,o.push({type:`split`,index:this.nextSplit,time:t+this.penalty}),this.nextSplit++}if(t>=c.finishS){for(;this.nextGate<c.gates.length;)this.missed.push(this.nextGate),o.push({type:`miss`,index:this.nextGate,time:a-this.startTime}),this.nextGate++;let t=s(Math.max(e,c.finishS)).t-this.startTime;this.finished=!0,this.finishTime=t+this.penalty,o.push({type:`finish`,time:this.finishTime,raw:t,penalty:this.penalty})}return o}};function Lp(e,t){return t===void 0||!isFinite(t)?null:e-t}function Rp(e,t){return isFinite(e)?e<=t.record?`record`:e<=t.gold?`gold`:e<=t.silver?`silver`:e<=t.bronze?`bronze`:null:null}function zp(e,t=!1){if(!isFinite(e))return`--:--.--`;let n=e<0?`-`:t?`+`:``,r=Math.abs(e),i=Math.floor(r/60),a=r-i*60,o=a.toFixed(2).padStart(5,`0`);return i>0?`${n}${i}:${o}`:`${n}${a.toFixed(2)}`}function Bp(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function Vp(e){let t=w(`schuss-daily-`+e),n=C(t),r=n(),i=r<.55?`bluebird`:r<.8?`fog`:`snow`,a=Math.round((9.5+n()*7.2)*60),o=n()<.75?`olimpia`:`red`,s=`top`,c=0;if(o===`olimpia`){let e=n();e<.5?s=`top`:e<.8?(s=`schuss`,c=.13):(s=`duca`,c=.36)}else s=`duca`;return{date:e,seed:t,weather:i,minutes:a,route:o,gate:s,startT:c}}var Hp={left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],push:[`KeyW`,`ArrowUp`],brake:[`KeyS`,`ArrowDown`],tuck:[`ShiftLeft`,`ShiftRight`],jump:[`Space`],boost:[`KeyE`],respawn:[`KeyR`],restart:[`Shift+KeyR`],camera:[`KeyC`],map:[`KeyM`],photo:[`KeyV`],pause:[`Escape`,`KeyP`],board:[`KeyH`],music:[`KeyN`],debug:[`F3`],liftSpeed:[`KeyF`],skip:[`Tab`],getOff:[`Enter`],up:[`ArrowUp`,`KeyW`],down:[`ArrowDown`,`KeyS`],confirm:[`Enter`,`Space`],back:[`Escape`],photoUp:[`KeyE`],photoDown:[`KeyQ`],photoSave:[`Enter`]},Up=[`left`,`right`,`push`,`brake`,`tuck`,`jump`,`respawn`,`camera`,`map`,`photo`,`board`,`music`,`boost`,`liftSpeed`,`skip`,`getOff`],Wp={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,MENU:9,LS:10,RS:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},Gp=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`,`LS`,`RS`,`D↑`,`D↓`,`D←`,`D→`],Kp={push:[Wp.X],brake:[Wp.B,Wp.LT],tuck:[Wp.RT,Wp.RB],jump:[Wp.A],boost:[Wp.LB],respawn:[Wp.DOWN],restart:[Wp.UP],camera:[Wp.Y],map:[Wp.VIEW],pause:[Wp.MENU],photo:[Wp.RS],board:[Wp.LS],music:[Wp.RIGHT],liftSpeed:[Wp.A],skip:[Wp.X],getOff:[Wp.B],up:[Wp.UP],down:[Wp.DOWN],confirm:[Wp.A],back:[Wp.B],photoUp:[Wp.RB],photoDown:[Wp.LB],photoSave:[Wp.A]};function qp(e){return e.split(`+`).map(e=>e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):e.startsWith(`Numpad`)?`Num`+e.slice(6):{ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,ShiftLeft:`Shift`,ShiftRight:`Shift`,Shift:`Shift`,Space:`Space`,Escape:`Esc`,Enter:`Enter`,Tab:`Tab`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`,Backspace:`⌫`,Comma:`,`,Period:`.`,Slash:`/`,Semicolon:`;`,Quote:`'`,BracketLeft:`[`,BracketRight:`]`,Backquote:"`",Minus:`-`,Equal:`=`}[e]??e).join(`+`)}var Jp=class{bindings;down=new Set;pressedQ=new Set;releasedQ=new Set;padPrev=[];padHeld=new Set;lastDevice=`kb`;padStickX=0;padStickY=0;padLookX=0;padLookY=0;dragX=0;dragY=0;wheel=0;dragging=!1;pointerLocked=!1;listeners=[];deviceListeners=[];capture=null;enabled=!0;context=`menu`;canvas;constructor(e,t){this.canvas=e,this.bindings={...Hp};for(let[e,n]of Object.entries(t))e in this.bindings&&Array.isArray(n)&&n.length&&(this.bindings[e]=n);window.addEventListener(`keydown`,this.onKeyDown,{capture:!0}),window.addEventListener(`keyup`,this.onKeyUp,{capture:!0}),window.addEventListener(`blur`,()=>{this.down.clear()}),e.addEventListener(`pointerdown`,t=>{(t.button===0||t.button===2)&&(this.dragging=!0,e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointerup`,t=>{this.dragging=!1,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{(this.dragging||this.pointerLocked)&&(this.dragX+=e.movementX,this.dragY+=e.movementY)}),e.addEventListener(`wheel`,e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{this.pointerLocked=document.pointerLockElement===e})}requestPointerLock(){try{this.canvas.requestPointerLock()}catch{}}exitPointerLock(){document.pointerLockElement&&document.exitPointerLock()}onAction(e){this.listeners.push(e)}onDeviceChange(e){this.deviceListeners.push(e)}captureNextKey(e){this.capture=e}setBinding(e,t){this.bindings[e]=t}setDevice(e){this.lastDevice!==e&&(this.lastDevice=e,this.deviceListeners.forEach(e=>e()))}matches(e,t,n){for(let r of this.bindings[e])if(r.includes(`+`)){let[e,i]=r.split(`+`);if(e===`Shift`&&n&&i===t)return!0}else if(r===t)return!(n&&this.hasShiftCombo(t)&&e!==`tuck`);return!1}hasShiftCombo(e){for(let t of Object.values(this.bindings))for(let n of t)if(n===`Shift+`+e)return!0;return!1}onKeyDown=e=>{let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`SELECT`&&t.tagName!==`TEXTAREA`||e.code===`Escape`){if(this.capture){e.preventDefault(),e.stopPropagation();let t=this.capture;this.capture=null,e.code===`Escape`?t(``):t(e.code)}else if(this.enabled&&(this.setDevice(`kb`),(e.code===`Tab`||e.code===`Space`||e.code.startsWith(`Arrow`)||e.code===`F3`)&&e.preventDefault(),!e.repeat)){this.down.add(e.code);for(let t of Object.keys(this.bindings))this.matches(t,e.code,e.shiftKey)&&(this.pressedQ.add(t),this.listeners.forEach(e=>e(t)))}}};onKeyUp=e=>{this.down.delete(e.code);for(let t of Object.keys(this.bindings))this.bindings[t].some(t=>t===e.code||t.endsWith(`+`+e.code))&&this.releasedQ.add(t)};held(e){if(this.padHeld.has(e))return!0;for(let t of this.bindings[e])if(t.includes(`+`)){let[,e]=t.split(`+`);if(this.down.has(e)&&(this.down.has(`ShiftLeft`)||this.down.has(`ShiftRight`)))return!0}else if(this.down.has(t))return!0;return!1}pressed(e){return this.pressedQ.has(e)}released(e){return this.releasedQ.has(e)}steer(){let e=0;return this.held(`left`)&&--e,this.held(`right`)&&(e+=1),Math.abs(this.padStickX)>.15&&(e=this.padStickX),Math.max(-1,Math.min(1,e))}poll(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n&&n.connected){t=n;break}if(this.padHeld.clear(),!t){this.padStickX=0,this.padStickY=0,this.padLookX=0,this.padLookY=0;return}let n=e=>Math.abs(e)<.15?0:e;this.padStickX=n(t.axes[0]??0),this.padStickY=n(t.axes[1]??0),this.padLookX=n(t.axes[2]??0),this.padLookY=n(t.axes[3]??0);let r=t.buttons.map(e=>e.pressed||e.value>.4),i=this.padStickX!==0||this.padStickY!==0,a=this.contextActions();for(let[e,t]of Object.entries(Kp))if(a.has(e))for(let n of t)r[n]?(this.padHeld.add(e),i=!0,this.padPrev[n]||(this.pressedQ.add(e),this.listeners.forEach(t=>t(e)))):this.padPrev[n]&&this.releasedQ.add(e);if(this.context===`menu`){let e=this.padStickY,t=this.padPrev.stickY??0;e<-.6&&t>=-.6&&this.pressedQ.add(`up`),e>.6&&t<=.6&&this.pressedQ.add(`down`),r.stickY=e}i&&this.setDevice(`pad`),this.padPrev=r}contextActions(){let e=this.context;return e===`skiing`?new Set([`push`,`brake`,`tuck`,`jump`,`boost`,`respawn`,`restart`,`camera`,`map`,`pause`,`photo`,`board`,`music`]):e===`lift`?new Set([`liftSpeed`,`skip`,`camera`,`getOff`,`map`,`pause`,`board`,`music`,`photo`]):e===`photo`?new Set([`photo`,`photoUp`,`photoDown`,`photoSave`,`back`,`tuck`,`board`,`music`]):new Set([`up`,`down`,`confirm`,`back`,`pause`,`map`,`board`,`music`])}endFrame(){this.pressedQ.clear(),this.releasedQ.clear(),this.dragX=0,this.dragY=0,this.wheel=0}isKeyDown(e){return this.down.has(e)}},Yp=class{ctx=null;master;sfx;amb;music;noise;windGain;windFilter;scrapeGain;scrapeFilter;hissGain;cableGain;cableFilter;bedGain;murmurGain;chaletGain;crowdGain;vol={master:.8,sfx:.9,ambience:.7,music:.45};musicOn=!0;nextBird=0;nextChord=0;chordIdx=0;nextPluck=0;nextClink=0;padVoices=[];paused=!1;start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain();let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,this.master.connect(n).connect(t.destination),this.sfx=t.createGain(),this.amb=t.createGain(),this.music=t.createGain(),this.sfx.connect(this.master),this.amb.connect(this.master),this.music.connect(this.master),this.applyVolumes();let r=t.sampleRate*2;this.noise=t.createBuffer(1,r,t.sampleRate);let i=this.noise.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;a=.99765*a+t*.099046,o=.963*o+t*.2965164,s=.57*s+t*1.0526913,i[e]=(a+o+s+t*.1848)*.18}let c=this.loopNoise();this.windFilter=t.createBiquadFilter(),this.windFilter.type=`bandpass`,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=0,c.connect(this.windFilter).connect(this.windGain).connect(this.sfx);let l=this.loopNoise();this.scrapeFilter=t.createBiquadFilter(),this.scrapeFilter.type=`bandpass`,this.scrapeFilter.frequency.value=2400,this.scrapeFilter.Q.value=1.2,this.scrapeGain=t.createGain(),this.scrapeGain.gain.value=0,l.connect(this.scrapeFilter).connect(this.scrapeGain).connect(this.sfx);let u=this.loopNoise(),d=t.createBiquadFilter();d.type=`highpass`,d.frequency.value=3800,this.hissGain=t.createGain(),this.hissGain.gain.value=0,u.connect(d).connect(this.hissGain).connect(this.sfx);let f=t.createOscillator();f.type=`sawtooth`,f.frequency.value=92;let p=t.createOscillator();p.frequency.value=.23;let m=t.createGain();m.gain.value=40,p.connect(m).connect(f.frequency),this.cableFilter=t.createBiquadFilter(),this.cableFilter.type=`bandpass`,this.cableFilter.frequency.value=700,this.cableFilter.Q.value=14,this.cableGain=t.createGain(),this.cableGain.gain.value=0;let h=this.loopNoise(),g=t.createBiquadFilter();g.type=`lowpass`,g.frequency.value=140,h.connect(g).connect(this.cableGain),f.connect(this.cableFilter).connect(this.cableGain).connect(this.sfx),f.start(),p.start();let _=this.loopNoise(),v=t.createBiquadFilter();v.type=`lowpass`,v.frequency.value=380,this.bedGain=t.createGain(),this.bedGain.gain.value=.12,_.connect(v).connect(this.bedGain).connect(this.amb),this.murmurGain=t.createGain(),this.murmurGain.gain.value=0,this.murmurGain.connect(this.amb);for(let e of[320,540,880]){let n=this.loopNoise(),r=t.createBiquadFilter();r.type=`bandpass`,r.frequency.value=e,r.Q.value=6;let i=t.createGain();i.gain.value=.5;let a=t.createOscillator();a.frequency.value=3+Math.random()*3;let o=t.createGain();o.gain.value=.5,a.connect(o).connect(i.gain),a.start(),n.connect(r).connect(i).connect(this.murmurGain)}this.chaletGain=t.createGain(),this.chaletGain.gain.value=0;let y=t.createBiquadFilter();y.type=`lowpass`,y.frequency.value=900,y.connect(this.chaletGain).connect(this.amb);for(let e of[196,246.9,293.7,392])for(let n of[-4,4]){let r=t.createOscillator();r.type=`sawtooth`,r.frequency.value=e,r.detune.value=n;let i=t.createGain();i.gain.value=.018,r.connect(i).connect(y),r.start()}let b=this.loopNoise(),x=t.createBiquadFilter();x.type=`bandpass`,x.frequency.value=1100,x.Q.value=.6,this.crowdGain=t.createGain(),this.crowdGain.gain.value=0,b.connect(x).connect(this.crowdGain).connect(this.amb)}loopNoise(){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=!0,e.loopStart=Math.random(),e.start(0,Math.random()*1.5),e}setVolumes(e,t){this.vol={...e},this.musicOn=t,this.applyVolumes()}applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.paused?this.vol.master*.35:this.vol.master,e,.1),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.1),this.amb.gain.setTargetAtTime(this.vol.ambience,e,.1),this.music.gain.setTargetAtTime(this.musicOn?this.vol.music*.5:0,e,.4)}setPaused(e){this.paused=e,this.applyVolumes()}update(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime,i=t.skiing?t.speed:0,a=Math.min(1,i/38);this.windGain.gain.setTargetAtTime(.02+a*a*.5,r,.15),this.windFilter.frequency.setTargetAtTime(300+a*1500,r,.2);let o=t.skiing&&!t.airborne;this.scrapeGain.gain.setTargetAtTime(o?Math.min(.5,t.skid*t.hardness*Math.min(1,i/8)*.6):0,r,.05),this.scrapeFilter.frequency.setTargetAtTime(1800+t.hardness*1800,r,.1),this.hissGain.gain.setTargetAtTime(o?Math.min(.25,i/30)*(t.powder?.9:.35):0,r,.08),this.cableGain.gain.setTargetAtTime(t.onLift?.06:0,r,.3),this.murmurGain.gain.setTargetAtTime(t.rifugio*.25,r,.5),this.chaletGain.gain.setTargetAtTime(t.rifugio*t.rifugio*.5,r,.8),this.crowdGain.gain.setTargetAtTime(t.crowd*.12,r,.4),this.bedGain.gain.setTargetAtTime(.08+(t.onLift?.05:0),r,.5),r>this.nextBird&&(this.nextBird=r+1.5+Math.random()*5,t.forest>.3&&Math.random()<t.forest&&this.bird()),t.rifugio>.4&&r>this.nextClink&&(this.nextClink=r+1+Math.random()*4,this.clink()),this.musicOn&&(r>this.nextChord&&(this.nextChord=r+9,this.chord()),r>this.nextPluck&&(this.nextPluck=r+.9+Math.random()*2.6,this.pluck()))}env(e,t,n,r,i=this.ctx.currentTime){e.gain.setValueAtTime(1e-4,i),e.gain.exponentialRampToValueAtTime(t,i+n),e.gain.exponentialRampToValueAtTime(1e-4,i+n+r)}burst(e,t,n,r,i,a,o=this.sfx){let s=this.ctx;if(!s)return;let c=s.createBufferSource();c.buffer=this.noise;let l=s.createBiquadFilter();l.type=n,l.frequency.value=e,l.Q.value=t;let u=s.createGain();c.connect(l).connect(u).connect(o),this.env(u,r,i,a),c.start(s.currentTime,Math.random()),c.stop(s.currentTime+i+a+.05)}tone(e,t,n,r,i,a=this.sfx,o=0,s=0){let c=this.ctx;if(!c)return;let l=c.currentTime+o,u=c.createOscillator();u.type=t,u.frequency.setValueAtTime(e,l),s&&u.frequency.exponentialRampToValueAtTime(s,l+r+i);let d=c.createGain();u.connect(d).connect(a),this.env(d,n,r,i,l),u.start(l),u.stop(l+r+i+.05)}crunch(e){this.burst(700,.8,`lowpass`,Math.min(.9,.2+e*.07),.005,.28),this.tone(80,`sine`,Math.min(.6,.1+e*.05),.005,.2)}gateClack(){this.burst(1900,4,`bandpass`,.5,.002,.07),this.tone(880,`triangle`,.12,.002,.08)}beep(e=!1){this.tone(e?1320:880,`sine`,.35,.005,e?.6:.18)}splitChime(e){this.tone(e?988:523,`sine`,.22,.005,.25),this.tone(e?1319:440,`sine`,.18,.005,.35,this.sfx,.1)}clunk(){this.tone(62,`sine`,.5,.004,.25),this.burst(300,1,`lowpass`,.35,.003,.15),this.tone(1400,`triangle`,.05,.003,.3)}bell(){for(let[e,t]of[[880,.25],[1760*1.003,.1],[2637,.06],[1188,.08]])this.tone(e,`sine`,t,.004,2.2)}whoosh(){let e=this.ctx;if(!e)return;let t=e.createBufferSource();t.buffer=this.noise;let n=e.createBiquadFilter();n.type=`bandpass`,n.Q.value=1.5;let r=e.currentTime;n.frequency.setValueAtTime(200,r),n.frequency.exponentialRampToValueAtTime(3500,r+.7);let i=e.createGain();t.connect(n).connect(i).connect(this.sfx),this.env(i,.6,.25,.6),t.start(r),t.stop(r+1)}tumble(){for(let e=0;e<4;e++)setTimeout(()=>this.crunch(4+Math.random()*4),e*140)}bump(){this.burst(400,1,`lowpass`,.3,.003,.12)}howl(){let e=this.ctx;if(!e)return;let t=e.currentTime,n=e.createOscillator();n.type=`triangle`,n.frequency.setValueAtTime(330,t),n.frequency.exponentialRampToValueAtTime(560,t+.6),n.frequency.setValueAtTime(560,t+1.3),n.frequency.exponentialRampToValueAtTime(380,t+2.2);let r=e.createOscillator();r.frequency.value=5.5;let i=e.createGain();i.gain.value=9,r.connect(i).connect(n.frequency);let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=1400;let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.16,t+.4),o.gain.setValueAtTime(.16,t+1.5),o.gain.exponentialRampToValueAtTime(1e-4,t+2.4),n.connect(a).connect(o).connect(this.amb),n.start(t),r.start(t),n.stop(t+2.5),r.stop(t+2.5)}growl(){this.burst(150,3,`bandpass`,.45,.06,.7,this.amb),this.tone(70,`sawtooth`,.08,.05,.6,this.amb,0,55)}yip(){for(let e=0;e<3;e++)this.tone(1300+e*120,`triangle`,.08,.005,.09,this.amb,e*.16,900)}click(){this.tone(1200,`sine`,.06,.002,.04)}bird(){let e=2200+Math.random()*2500,t=2+Math.floor(Math.random()*5);for(let n=0;n<t;n++){let t=e*(.85+Math.random()*.3);this.tone(t,`sine`,.05,.01,.08,this.amb,n*.12,t*(Math.random()<.5?1.25:.8))}}clink(){this.tone(2600+Math.random()*800,`sine`,.03,.002,.25,this.amb)}chord(){let e=this.ctx,t=e.currentTime,n=[[146.8,220,277.2,329.6,440],[123.5,185,220,293.7,370],[98,196,246.9,293.7,370],[110,164.8,246.9,293.7,370]],r=n[this.chordIdx%n.length];this.chordIdx++;for(let e of this.padVoices)e.gain.gain.setTargetAtTime(1e-4,t,1.5),e.osc.forEach(e=>e.stop(t+6));this.padVoices=[];let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=1100,i.connect(this.music);for(let n of r){let r=e.createGain();r.gain.value=1e-4,r.gain.setTargetAtTime(.045,t,2.2);let a=[];for(let i of[-6,5]){let o=e.createOscillator();o.type=`triangle`,o.frequency.value=n,o.detune.value=i,o.connect(r),o.start(t),a.push(o)}r.connect(i),this.padVoices.push({osc:a,gain:r})}}pluck(){let e=[587.3,659.3,740,880,987.8,1174.7,1318.5],t=e[Math.floor(Math.random()*e.length)];this.tone(t,`sine`,.05,.004,1.6,this.music),this.tone(t*2,`sine`,.012,.004,.8,this.music)}},Xp=`schuss.cortina.`,Zp=1;function Qp(e,t,n){try{let r=localStorage.getItem(Xp+e);if(!r)return t;let i=JSON.parse(r);return i.v===Zp?t&&typeof t==`object`&&!Array.isArray(t)?{...t,...i.data}:i.data:(n?n(i.data,i.v):null)??t}catch{return t}}function $p(e,t){try{localStorage.setItem(Xp+e,JSON.stringify({v:Zp,data:t}))}catch{}}var em={runs:0,vertical:0,distance:0,topSpeed:0,skiTime:0,liftTime:0,crashes:0,days:0,airTime:0},tm={stats:()=>Qp(`stats`,{...em}),saveStats:e=>$p(`stats`,e),bests:()=>Qp(`bests`,{}),saveBests:e=>$p(`bests`,e),ghost:e=>Qp(`ghost.`+e,null),saveGhost:(e,t)=>$p(`ghost.`+e,t),lastProfile:()=>Qp(`lastProfile`,[]),saveLastProfile:e=>$p(`lastProfile`,e),daily:e=>Qp(`daily.`+e,[]),saveDaily:(e,t)=>$p(`daily.`+e,t),flags:()=>Qp(`flags`,{schoolDone:!1,seenBoard:!1}),saveFlags:e=>$p(`flags`,e)},nm={quality:`medium`,qualityAuto:!0,fov:70,units:`metric`,master:.8,sfx:.9,ambience:.7,music:.45,musicOn:!0,reduceMotion:!1,lang:`en`,autoSkipLifts:!1,dayPace:3,boardCollapsed:!1,bindings:{},playerName:``,weather:`bluebird`,resort:`cortina`,build:`classic`,jacket:0},rm={low:{pixelRatio:.75,shadows:!1,shadowSize:1024,shadowRange:60,terrainLod:[220,500,1e3],treeHiDist:140,treeDrawDist:1200,bloom:!1,farTrees:!1,particles:.4},medium:{pixelRatio:1,shadows:!0,shadowSize:2048,shadowRange:90,terrainLod:[320,700,1400],treeHiDist:260,treeDrawDist:1900,bloom:!1,farTrees:!0,particles:.7},high:{pixelRatio:1.5,shadows:!0,shadowSize:2048,shadowRange:120,terrainLod:[420,900,1800],treeHiDist:380,treeDrawDist:2600,bloom:!0,farTrees:!0,particles:1},ultra:{pixelRatio:2,shadows:!0,shadowSize:4096,shadowRange:150,terrainLod:[560,1200,2400],treeHiDist:520,treeDrawDist:3400,bloom:!0,farTrees:!0,particles:1}};function im(){try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return`low`;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)).toLowerCase():``,r=navigator.hardwareConcurrency||4;return/swiftshader|llvmpipe|software/.test(n)?`low`:/rtx|radeon rx|apple m[2-9]|apple m1 (pro|max|ultra)/.test(n)&&r>=8?`high`:/intel.*(hd|uhd)/.test(n)||r<=4?`low`:`medium`}catch{return`medium`}}function am(){let e={...nm,...Qp(`settings`,{...nm})};return e.bindings||={},[`en`,`pl`,`it`].includes(e.lang)||(e.lang=`en`),e}function om(e){$p(`settings`,e)}function sm(){let e=(navigator.language||`en`).slice(0,2);return e===`pl`||e===`it`?e:`en`}function Q(e,t=null,...n){let r=document.createElement(e);if(t)for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e===`class`?r.className=String(n):e===`style`&&typeof n==`object`?Object.assign(r.style,n):e===`html`?r.innerHTML=String(n):e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2).toLowerCase(),n):r.setAttribute(e,n===!0?``:String(n)));return cm(r,n),r}function cm(e,t){for(let n of t)n!=null&&n!==!1&&(Array.isArray(n)?cm(e,n):n instanceof Node?e.appendChild(n):e.appendChild(document.createTextNode(String(n))))}function lm(e,t={}){let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n}var um={settings:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,stats:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M6 16l4-6 4 3 5-8"/></svg>`,music:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,musicOff:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M2 2l20 20"/></svg>`},dm={"menu.mp":`Race a Friend`,"menu.mp.desc":`Online: create a room, send the code, race head to head`,"key.emotes":`Emotes: GG / 😂 / Catch me! / 👋`,"mp.title":`Race a Friend`,"mp.entrySub":`Up to 8 players, and bots for any free slot. One of you creates a room, the others join with its code or link.`,"mp.yourName":`Your name`,"mp.namePh":`e.g. Adam`,"mp.create":`Create room`,"mp.orJoin":`or join a room`,"mp.join":`Join`,"mp.needName":`Type your name first.`,"mp.needCode":`Room codes have 4 letters.`,"mp.netNote":`Connects you directly to each other (WebRTC). Some school or office Wi-Fi blocks this; home networks are fine.`,"mp.localNote":`Local test mode: rooms work between tabs of this browser only.`,"mp.roomCode":`Room code`,"mp.copyLink":`Copy invite link`,"mp.copied":`Invite link copied: send it to your friend`,"mp.players":`Players`,"mp.you":`You`,"mp.youShort":`you`,"mp.jacket":`Jacket`,"mp.raceSettings":`Race settings`,"mp.mode":`Mode`,"mp.kind.race":`Race`,"mp.kind.park":`Snow Park battle`,"mp.kind.tag":`Wolf tag`,"mp.kind.race.desc":`Same start, same gates. First to the finish wins. Bump, block and draft each other.`,"mp.kind.park.desc":`90 seconds in the Snow Park. Spins, flips and grabs: the most trick points wins.`,"mp.kind.tag.desc":`One player is the white wolf and starts 1.5 s late. Catch the others before they reach the finish.`,"mp.run":`Run`,"mp.weather":`Weather`,"mp.time":`Time`,"mp.time.morning":`Morning`,"mp.time.noon":`Midday`,"mp.time.afternoon":`Afternoon`,"mp.time.sunset":`Sunset`,"mp.collisions":`Contact`,"mp.boosts":`E bursts`,"mp.ghost":`My ghost`,"mp.series":`Series`,"mp.single":`Single race`,"mp.bestOf":`Best of {n}`,"mp.on":`On`,"mp.off":`Off`,"mp.hostPicks":`The host picks the race. You choose your own look.`,"mp.ready":`Ready`,"mp.notReady":`Not ready`,"mp.offline":`Reconnecting…`,"mp.loading":`Loading resort…`,"mp.readyBtn":`Ready!`,"mp.readyOn":`Ready, waiting…`,"mp.leave":`Leave room`,"mp.waitingFriend":`Waiting for a friend: code {code}`,"mp.openSlot":`Open slot`,"mp.shareCode":`Send your friend the code {code} or the invite link.`,"mp.isLoading":`{name} is loading {resort}…`,"mp.waitingFor":`Waiting for {names} to press Ready`,"mp.starting":`Everyone is ready: get to the start!`,"mp.connecting":`Connecting to the room…`,"mp.youHost":`You are the host`,"mp.hostIs":`host: {name}`,"mp.loadingResort":`Loading {resort}…`,"mp.player":`Player`,"mp.problem.closed":`The host closed the room.`,"mp.problem.full":`That room is full (8 players).`,"mp.problem.taken":`That room code is busy. Try again.`,"mp.problem.unsupported":`This browser can’t do online play (WebRTC missing).`,"mp.reconnecting":`Reconnecting…`,"mp.connection":`connection`,"mp.round":`Round {n}`,"mp.youAreWolf":`You are the wolf 🐺`,"mp.runFromWolf":`The wolf is right behind you. Reach the finish!`,"mp.wolfReleased":`The wolf is released in…`,"mp.hunt":`HUNT!`,"mp.timeUp":`Time!`,"mp.pts":`pts`,"mp.ahead":`{s} s ahead`,"mp.behind":`{s} s behind`,"mp.vs":`vs {name}`,"mp.finished":`Finished!`,"mp.grace":`Someone finished: you have {s} s to cross the line`,"mp.gaveUp":`{name} gave up`,"mp.takenOut":`Taken out!`,"mp.by":`by {name}`,"mp.youTookOut":`💥 You took out {name}!`,"mp.tookOut":`💥 {a} took out {b}`,"mp.caughtBy":`{name} caught you!`,"mp.youCaught":`You caught {name}!`,"mp.wasCaught":`🐺 {name} was caught`,"mp.caught":`Caught`,"mp.caughtN":`caught {n}`,"mp.slipstream":`Slipstream`,"mp.protected":`No contact`,"mp.spectating":`Spectating {name}`,"mp.emote.catch":`Catch me!`,"mp.noPause":`Map and photo mode are off during an online race`,"mp.pauseNote":`Online race: the run keeps going while this menu is open.`,"mp.giveUp":`Give up this run`,"mp.over":`Race over`,"mp.nobody":`Nobody made it down!`,"mp.youWin":`You win! 🏆`,"mp.wins":`{name} wins`,"mp.wolfWins":`The wolf {name} got everyone!`,"mp.wolfWinsYou":`You got everyone, wolf! 🐺`,"mp.top":`Top speed`,"mp.jumps":`Best jump`,"mp.pen":`pen.`,"mp.seriesTo":`First to {n} wins takes the series`,"mp.seriesWon":`{name} wins the series!`,"mp.rematch":`Rematch`,"mp.newSeries":`New series`,"mp.toLobby":`Back to lobby`,"mp.hostLobby":`The host can change the race`,"mp.ord.1":`1st`,"mp.ord.2":`2nd`,"mp.ord.3":`3rd`,"mp.ord.4":`4th`,"mp.ord.5":`5th`,"mp.ord.6":`6th`,"mp.ord.7":`7th`,"mp.ord.8":`8th`,"mp.tab.ffa":`Free for all`,"mp.tab.teams":`Teams`,"mp.kind.pack":`Wolf Pack`,"mp.kind.pack.desc":`Two teams, one run, a pack of wolves waiting along it. They charge anyone who comes close: jump right over a charging wolf and it misses. Get caught and you are out. The team with more skiers down safe wins.`,"mp.wolves":`Wolves`,"mp.team.blue":`Blue team`,"mp.team.red":`Red team`,"mp.switchTeam":`Switch team`,"mp.kick":`Remove from the room`,"mp.removeBot":`Remove bot`,"mp.addBot":`Add a bot`,"mp.openSlotBot":`Open slot: add a bot →`,"mp.shareCodeBots":`Send a friend the code {code}, or fill the free slots with bots.`,"mp.bot.easy":`Easy`,"mp.bot.normal":`Normal`,"mp.bot.hard":`Hard`,"mp.bot.boss":`Boss`,"mp.bot.easy.desc":`takes it easy`,"mp.bot.normal.desc":`skis like a regular player`,"mp.bot.hard.desc":`hard to beat`,"mp.bot.boss.desc":`the boss: almost perfect`,"mp.teamJacket":`In team modes everyone wears their team colour.`,"mp.needTeams":`Both teams need at least one skier.`,"mp.problem.kicked":`The host removed you from the room.`,"mp.pack.hint":`You ski for the {team}. Jump over charging wolves!`,"mp.pack.caught":`Caught by the wolves!`,"mp.pack.jumped":`🐺 Jumped the wolf!`,"mp.pack.wasCaught":`🐺 {name} was caught by the wolves`,"mp.teamWins":`{team} wins!`,"mp.teamWinsYou":`Your team wins!`,"mp.teamDraw":`It’s a draw!`,"mp.teamLine":`{n}/{m} down safe · {c} caught`,"mp.seriesWonTeam":`{team} wins the series!`},fm={"menu.mp":`Wyścig ze znajomym`,"menu.mp.desc":`Online: utwórz pokój, wyślij kod, ścigajcie się`,"key.emotes":`Emotki: GG / 😂 / Złap mnie! / 👋`,"mp.title":`Wyścig ze znajomym`,"mp.entrySub":`Do 8 graczy, a wolne miejsca zajmą boty. Jedna osoba tworzy pokój, reszta dołącza kodem albo linkiem.`,"mp.yourName":`Twoje imię`,"mp.namePh":`np. Adam`,"mp.create":`Utwórz pokój`,"mp.orJoin":`albo dołącz do pokoju`,"mp.join":`Dołącz`,"mp.needName":`Najpierw wpisz imię.`,"mp.needCode":`Kod pokoju ma 4 litery.`,"mp.netNote":`Łączy was bezpośrednio (WebRTC). Niektóre sieci w szkole lub biurze to blokują; domowe działają.`,"mp.localNote":`Tryb testowy: pokoje działają tylko między kartami tej przeglądarki.`,"mp.roomCode":`Kod pokoju`,"mp.copyLink":`Kopiuj link`,"mp.copied":`Link skopiowany: wyślij go znajomemu`,"mp.players":`Gracze`,"mp.you":`Ty`,"mp.youShort":`ty`,"mp.jacket":`Kurtka`,"mp.raceSettings":`Ustawienia wyścigu`,"mp.mode":`Tryb`,"mp.kind.race":`Wyścig`,"mp.kind.park":`Bitwa w Snow Parku`,"mp.kind.tag":`Berek z wilkiem`,"mp.kind.race.desc":`Ten sam start, te same bramki. Kto pierwszy na mecie, wygrywa. Pchajcie się, blokujcie, jedźcie w cieniu.`,"mp.kind.park.desc":`90 sekund w Snow Parku. Obroty, salta i grabsy: wygrywa najwięcej punktów.`,"mp.kind.tag.desc":`Jeden gracz jest białym wilkiem i startuje 1,5 s później. Złap resztę, zanim dojadą do mety.`,"mp.run":`Trasa`,"mp.weather":`Pogoda`,"mp.time":`Pora`,"mp.time.morning":`Rano`,"mp.time.noon":`Południe`,"mp.time.afternoon":`Popołudnie`,"mp.time.sunset":`Zachód`,"mp.collisions":`Kontakt`,"mp.boosts":`Doładowania E`,"mp.ghost":`Mój duch`,"mp.series":`Seria`,"mp.single":`Jeden wyścig`,"mp.bestOf":`Do {n}`,"mp.on":`Wł.`,"mp.off":`Wył.`,"mp.hostPicks":`Wyścig wybiera gospodarz. Wygląd wybierasz sam.`,"mp.ready":`Gotowy`,"mp.notReady":`Niegotowy`,"mp.offline":`Łączenie…`,"mp.loading":`Ładuje ośrodek…`,"mp.readyBtn":`Gotowy!`,"mp.readyOn":`Gotowy, czekam…`,"mp.leave":`Wyjdź z pokoju`,"mp.waitingFriend":`Czekam na znajomego: kod {code}`,"mp.openSlot":`Wolne miejsce`,"mp.shareCode":`Wyślij znajomemu kod {code} albo link.`,"mp.isLoading":`{name} ładuje {resort}…`,"mp.waitingFor":`Czekam, aż {names} kliknie Gotowy`,"mp.starting":`Wszyscy gotowi: na start!`,"mp.connecting":`Łączenie z pokojem…`,"mp.youHost":`Jesteś gospodarzem`,"mp.hostIs":`gospodarz: {name}`,"mp.loadingResort":`Ładowanie: {resort}…`,"mp.player":`Gracz`,"mp.problem.closed":`Gospodarz zamknął pokój.`,"mp.problem.full":`Ten pokój jest pełny (8 graczy).`,"mp.problem.taken":`Ten kod jest zajęty. Spróbuj ponownie.`,"mp.problem.unsupported":`Ta przeglądarka nie obsługuje gry online (brak WebRTC).`,"mp.reconnecting":`Łączenie ponownie…`,"mp.connection":`połączenie`,"mp.round":`Runda {n}`,"mp.youAreWolf":`Jesteś wilkiem 🐺`,"mp.runFromWolf":`Wilk jest tuż za tobą. Dojedź do mety!`,"mp.wolfReleased":`Wilk wyrusza za…`,"mp.hunt":`POLUJ!`,"mp.timeUp":`Koniec czasu!`,"mp.pts":`pkt`,"mp.ahead":`{s} s przed tobą`,"mp.behind":`{s} s za tobą`,"mp.vs":`vs {name}`,"mp.finished":`Meta!`,"mp.grace":`Ktoś dojechał: masz {s} s na metę`,"mp.gaveUp":`{name} się poddał`,"mp.takenOut":`Zostałeś staranowany!`,"mp.by":`przez: {name}`,"mp.youTookOut":`💥 Staranowałeś: {name}!`,"mp.tookOut":`💥 {a} staranował: {b}`,"mp.caughtBy":`{name} cię złapał!`,"mp.youCaught":`Złapałeś: {name}!`,"mp.wasCaught":`🐺 {name} złapany`,"mp.caught":`Złapany`,"mp.caughtN":`złapani: {n}`,"mp.slipstream":`Cień aerodynamiczny`,"mp.protected":`Bez kontaktu`,"mp.spectating":`Oglądasz: {name}`,"mp.emote.catch":`Złap mnie!`,"mp.noPause":`Mapa i tryb zdjęć są wyłączone w wyścigu online`,"mp.pauseNote":`Wyścig online: zjazd trwa, gdy to menu jest otwarte.`,"mp.giveUp":`Poddaj ten zjazd`,"mp.over":`Koniec wyścigu`,"mp.nobody":`Nikt nie dojechał!`,"mp.youWin":`Wygrywasz! 🏆`,"mp.wins":`Wygrywa {name}`,"mp.wolfWins":`Wilk {name} złapał wszystkich!`,"mp.wolfWinsYou":`Złapałeś wszystkich, wilku! 🐺`,"mp.top":`Prędkość maks.`,"mp.jumps":`Najlepszy skok`,"mp.pen":`kary`,"mp.seriesTo":`Kto pierwszy wygra {n}, wygrywa serię`,"mp.seriesWon":`{name} wygrywa serię!`,"mp.rematch":`Rewanż`,"mp.newSeries":`Nowa seria`,"mp.toLobby":`Wróć do lobby`,"mp.hostLobby":`Gospodarz może zmienić wyścig`,"mp.ord.1":`1.`,"mp.ord.2":`2.`,"mp.ord.3":`3.`,"mp.ord.4":`4.`,"mp.ord.5":`5.`,"mp.ord.6":`6.`,"mp.ord.7":`7.`,"mp.ord.8":`8.`,"mp.tab.ffa":`Każdy na każdego`,"mp.tab.teams":`Drużyny`,"mp.kind.pack":`Wilcza wataha`,"mp.kind.pack.desc":`Dwie drużyny, jedna trasa i wataha wilków czekająca wzdłuż niej. Rzucają się na każdego, kto podjedzie blisko: przeskocz nad szarżującym wilkiem, a chybi. Złapany odpada. Wygrywa drużyna, która sprowadzi więcej narciarzy na dół.`,"mp.wolves":`Wilki`,"mp.team.blue":`Niebiescy`,"mp.team.red":`Czerwoni`,"mp.switchTeam":`Zmień drużynę`,"mp.kick":`Usuń z pokoju`,"mp.removeBot":`Usuń bota`,"mp.addBot":`Dodaj bota`,"mp.openSlotBot":`Wolne miejsce: dodaj bota →`,"mp.shareCodeBots":`Wyślij znajomemu kod {code} albo zapełnij wolne miejsca botami.`,"mp.bot.easy":`Łatwy`,"mp.bot.normal":`Normalny`,"mp.bot.hard":`Trudny`,"mp.bot.boss":`Boss`,"mp.bot.easy.desc":`jedzie spokojnie`,"mp.bot.normal.desc":`jeździ jak zwykły gracz`,"mp.bot.hard.desc":`trudny do pokonania`,"mp.bot.boss.desc":`boss: prawie bez błędów`,"mp.teamJacket":`W trybach drużynowych każdy jeździ w kolorze swojej drużyny.`,"mp.needTeams":`Każda drużyna potrzebuje co najmniej jednego narciarza.`,"mp.problem.kicked":`Gospodarz usunął cię z pokoju.`,"mp.pack.hint":`Jedziesz dla drużyny: {team}. Przeskakuj szarżujące wilki!`,"mp.pack.caught":`Wilki cię złapały!`,"mp.pack.jumped":`🐺 Przeskoczony wilk!`,"mp.pack.wasCaught":`🐺 Wilki złapały: {name}`,"mp.teamWins":`Wygrywają: {team}!`,"mp.teamWinsYou":`Twoja drużyna wygrywa!`,"mp.teamDraw":`Remis!`,"mp.teamLine":`{n}/{m} bezpiecznie na dole · {c} złapanych`,"mp.seriesWonTeam":`Serię wygrywają: {team}!`},pm={"menu.mp":`Sfida un amico`,"menu.mp.desc":`Online: crea una stanza, manda il codice, sfidatevi`,"key.emotes":`Emote: GG / 😂 / Prendimi! / 👋`,"mp.title":`Sfida un amico`,"mp.entrySub":`Fino a 8 giocatori, e bot per i posti liberi. Uno crea la stanza, gli altri entrano con il codice o il link.`,"mp.yourName":`Il tuo nome`,"mp.namePh":`es. Adam`,"mp.create":`Crea stanza`,"mp.orJoin":`oppure entra in una stanza`,"mp.join":`Entra`,"mp.needName":`Scrivi prima il tuo nome.`,"mp.needCode":`Il codice ha 4 lettere.`,"mp.netNote":`Vi collega direttamente (WebRTC). Alcune reti di scuola o ufficio lo bloccano; quelle di casa vanno bene.`,"mp.localNote":`Modalità test locale: le stanze funzionano solo tra schede di questo browser.`,"mp.roomCode":`Codice stanza`,"mp.copyLink":`Copia link invito`,"mp.copied":`Link copiato: mandalo al tuo amico`,"mp.players":`Giocatori`,"mp.you":`Tu`,"mp.youShort":`tu`,"mp.jacket":`Giacca`,"mp.raceSettings":`Impostazioni gara`,"mp.mode":`Modalità`,"mp.kind.race":`Gara`,"mp.kind.park":`Sfida Snow Park`,"mp.kind.tag":`Lupo acchiappa`,"mp.kind.race.desc":`Stessa partenza, stesse porte. Vince chi arriva primo. Spingetevi, bloccatevi, sfruttate la scia.`,"mp.kind.park.desc":`90 secondi nello Snow Park. Rotazioni, flip e grab: vince chi fa più punti.`,"mp.kind.tag.desc":`Un giocatore è il lupo bianco e parte 1,5 s dopo. Prendi gli altri prima del traguardo.`,"mp.run":`Pista`,"mp.weather":`Meteo`,"mp.time":`Ora`,"mp.time.morning":`Mattina`,"mp.time.noon":`Mezzogiorno`,"mp.time.afternoon":`Pomeriggio`,"mp.time.sunset":`Tramonto`,"mp.collisions":`Contatto`,"mp.boosts":`Spinte E`,"mp.ghost":`Il mio ghost`,"mp.series":`Serie`,"mp.single":`Gara singola`,"mp.bestOf":`Al meglio di {n}`,"mp.on":`Sì`,"mp.off":`No`,"mp.hostPicks":`La gara la sceglie l’host. Il tuo look lo scegli tu.`,"mp.ready":`Pronto`,"mp.notReady":`Non pronto`,"mp.offline":`Riconnessione…`,"mp.loading":`Carica la località…`,"mp.readyBtn":`Pronto!`,"mp.readyOn":`Pronto, in attesa…`,"mp.leave":`Esci dalla stanza`,"mp.waitingFriend":`In attesa di un amico: codice {code}`,"mp.openSlot":`Posto libero`,"mp.shareCode":`Manda al tuo amico il codice {code} o il link.`,"mp.isLoading":`{name} sta caricando {resort}…`,"mp.waitingFor":`In attesa che {names} prema Pronto`,"mp.starting":`Tutti pronti: al cancelletto!`,"mp.connecting":`Connessione alla stanza…`,"mp.youHost":`Sei l’host`,"mp.hostIs":`host: {name}`,"mp.loadingResort":`Caricamento: {resort}…`,"mp.player":`Giocatore`,"mp.problem.closed":`L’host ha chiuso la stanza.`,"mp.problem.full":`Stanza piena (8 giocatori).`,"mp.problem.taken":`Codice occupato. Riprova.`,"mp.problem.unsupported":`Questo browser non supporta il gioco online (manca WebRTC).`,"mp.reconnecting":`Riconnessione…`,"mp.connection":`connessione`,"mp.round":`Manche {n}`,"mp.youAreWolf":`Sei il lupo 🐺`,"mp.runFromWolf":`Il lupo è dietro di te. Arriva al traguardo!`,"mp.wolfReleased":`Il lupo parte tra…`,"mp.hunt":`CACCIA!`,"mp.timeUp":`Tempo!`,"mp.pts":`pt`,"mp.ahead":`{s} s davanti`,"mp.behind":`{s} s dietro`,"mp.vs":`vs {name}`,"mp.finished":`Al traguardo!`,"mp.grace":`Qualcuno è arrivato: hai {s} s per finire`,"mp.gaveUp":`{name} si è ritirato`,"mp.takenOut":`Travolto!`,"mp.by":`da {name}`,"mp.youTookOut":`💥 Hai travolto {name}!`,"mp.tookOut":`💥 {a} ha travolto {b}`,"mp.caughtBy":`{name} ti ha preso!`,"mp.youCaught":`Hai preso {name}!`,"mp.wasCaught":`🐺 {name} è stato preso`,"mp.caught":`Preso`,"mp.caughtN":`presi: {n}`,"mp.slipstream":`Scia`,"mp.protected":`Nessun contatto`,"mp.spectating":`Stai guardando {name}`,"mp.emote.catch":`Prendimi!`,"mp.noPause":`Mappa e foto sono disattivate nella gara online`,"mp.pauseNote":`Gara online: la discesa continua mentre questo menu è aperto.`,"mp.giveUp":`Ritirati da questa discesa`,"mp.over":`Gara finita`,"mp.nobody":`Nessuno è arrivato!`,"mp.youWin":`Hai vinto! 🏆`,"mp.wins":`Vince {name}`,"mp.wolfWins":`Il lupo {name} ha preso tutti!`,"mp.wolfWinsYou":`Hai preso tutti, lupo! 🐺`,"mp.top":`Velocità max`,"mp.jumps":`Salto migliore`,"mp.pen":`pen.`,"mp.seriesTo":`Chi vince per primo {n} manche vince la serie`,"mp.seriesWon":`{name} vince la serie!`,"mp.rematch":`Rivincita`,"mp.newSeries":`Nuova serie`,"mp.toLobby":`Torna alla lobby`,"mp.hostLobby":`L’host può cambiare la gara`,"mp.ord.1":`1º`,"mp.ord.2":`2º`,"mp.ord.3":`3º`,"mp.ord.4":`4º`,"mp.ord.5":`5º`,"mp.ord.6":`6º`,"mp.ord.7":`7º`,"mp.ord.8":`8º`,"mp.tab.ffa":`Tutti contro tutti`,"mp.tab.teams":`Squadre`,"mp.kind.pack":`Branco di lupi`,"mp.kind.pack.desc":`Due squadre, una pista e un branco di lupi in agguato lungo il percorso. Caricano chiunque si avvicini: salta sopra un lupo in carica e ti manca. Chi viene preso è fuori. Vince la squadra con più sciatori arrivati sani e salvi.`,"mp.wolves":`Lupi`,"mp.team.blue":`Squadra blu`,"mp.team.red":`Squadra rossa`,"mp.switchTeam":`Cambia squadra`,"mp.kick":`Rimuovi dalla stanza`,"mp.removeBot":`Rimuovi bot`,"mp.addBot":`Aggiungi un bot`,"mp.openSlotBot":`Posto libero: aggiungi un bot →`,"mp.shareCodeBots":`Manda a un amico il codice {code}, oppure riempi i posti liberi con dei bot.`,"mp.bot.easy":`Facile`,"mp.bot.normal":`Normale`,"mp.bot.hard":`Difficile`,"mp.bot.boss":`Boss`,"mp.bot.easy.desc":`se la prende comoda`,"mp.bot.normal.desc":`scia come un giocatore normale`,"mp.bot.hard.desc":`difficile da battere`,"mp.bot.boss.desc":`il boss: quasi perfetto`,"mp.teamJacket":`Nelle modalità a squadre tutti vestono il colore della squadra.`,"mp.needTeams":`Ogni squadra ha bisogno di almeno uno sciatore.`,"mp.problem.kicked":`L’host ti ha rimosso dalla stanza.`,"mp.pack.hint":`Scii per la {team}. Salta i lupi in carica!`,"mp.pack.caught":`Preso dai lupi!`,"mp.pack.jumped":`🐺 Lupo saltato!`,"mp.pack.wasCaught":`🐺 {name} è stato preso dai lupi`,"mp.teamWins":`Vince la {team}!`,"mp.teamWinsYou":`Vince la tua squadra!`,"mp.teamDraw":`Pareggio!`,"mp.teamLine":`{n}/{m} arrivati sani · {c} presi`,"mp.seriesWonTeam":`La {team} vince la serie!`},mm={"app.title":`SCHUSS`,"app.subtitle":`Cortina`,"app.tagline":`Olimpia delle Tofane · Cortina d’Ampezzo`,"app.disclaimer":`Fan-made game. Not affiliated with Cortina d’Ampezzo, FIS, or any resort.`,"loading.title":`Grooming the Olimpia…`,"loading.terrain":`Shaping the mountain`,"loading.pistes":`Grooming the pistes`,"loading.forest":`Planting larches and spruces`,"loading.lifts":`Stringing the chairlifts`,"loading.sky":`Waiting for golden hour`,"loading.done":`Ready`,"loading.didyouknow":`Did you know?`,"fact.1":`Cortina d’Ampezzo hosted the 1956 Winter Olympics, the first Winter Games broadcast live on television.`,"fact.2":`The Olimpia delle Tofane was built for the 1956 Games and is a classic stop of the women’s World Cup downhill.`,"fact.3":`The Tofanaschuss is a steep chute between rock walls where racers top 120 km/h.`,"fact.4":`At sunset the Dolomites glow pink-orange. Locals call it the enrosadira.`,"fact.5":`Tofana di Mezzo reaches 3,244 m, the highest of the three Tofane.`,"fact.6":`In 1956 the Olympic speed-skating races were held on the frozen Lake Misurina near Cortina.`,"fact.7":`The Dolomites are made of pale dolomite rock, named after the French geologist Déodat de Dolomieu.`,"fact.8":`Rifugio Duca d’Aosta and Rifugio Pomedes have watched over the Tofane slopes for decades.`,"menu.freeride":`Free Ride Day`,"menu.freeride.desc":`Ride the lifts, ski all day, 08:30–16:30`,"menu.timetrial":`Time Trial`,"menu.timetrial.desc":`Gates, splits, ghost and medals`,"menu.daily":`Daily Challenge`,"menu.daily.desc":`Same run for everyone today`,"menu.settings":`Settings`,"menu.stats":`Journal`,"menu.school":`Ski School`,"menu.back":`Back`,"menu.start":`Start`,"menu.resume":`Resume`,"menu.restart":`Restart run`,"menu.quit":`Quit to title`,"menu.paused":`Paused`,"menu.retry":`Try again`,"menu.newday":`New day`,"menu.continue":`Continue`,"menu.title":`Title screen`,"menu.map":`Trail map`,"menu.endday":`End the day`,"menu.music":`Music`,"run.olimpia":`Olimpia delle Tofane`,"run.red":`Rumerlo Red`,"run.blue":`Strada del Rifugio`,"run.practice":`Practice slope`,"diff.black":`Black · expert`,"diff.red":`Red · intermediate`,"diff.blue":`Blue · easy`,"run.length":`Length`,"run.vertical":`Vertical`,"run.steep":`Max steepness`,"run.best":`Your best`,"run.none":`No time yet`,"run.select":`Pick a run`,"run.select.hint":`Hover a run for the numbers. Click to race it.`,"run.from":`From`,"run.to":`to`,"lift.lift1":`Rumerlo – Duca d’Aosta`,"lift.lift2":`Duca d’Aosta – Pomedes`,"lift.type.detachable4":`4-seat detachable chairlift`,"lift.type.fixed3":`3-seat fixed-grip chairlift`,"lift.eta":`ETA`,"lift.skip":`Skip lift`,"lift.getoff":`Get off at {mid}`,"lift.willgetoff":`Getting off at {mid}`,"lift.continue":`Continuing to {top}`,"lift.zone":`Glide into the loading zone`,"lift.closed":`Lifts closed. Ski down for your last run!`,"lift.boarding":`Boarding…`,"lift.boardMoving":`Chair coming. Sit down!`,"lift.transfer":`Transfer to the {top} chair`,"lift.arrive":`Unload: ski away from the chair`,"place.pomedes":`Rifugio Pomedes`,"place.duca":`Rifugio Duca d’Aosta`,"place.rumerlo":`Rumerlo · Piè Tofana`,"place.schuss":`Tofanaschuss`,"place.cortina":`Cortina d’Ampezzo`,"hud.speed":`km/h`,"hud.speed.mph":`mph`,"hud.alt":`m`,"hud.alt.ft":`ft`,"hud.time":`Time`,"hud.clock":`Clock`,"hud.split":`Split`,"hud.lastrun":`Last run!`,"hud.getup":`Get up!`,"hud.crash":`Wipeout!`,"hud.missed":`Missed gate +5 s`,"hud.offcourse":`Off course: press R to respawn`,"hud.leanfwd":`Lean forward (W)!`,"hud.respawn":`Back to checkpoint`,"hud.improve":`Improve your time!`,"hud.newbest":`New personal best!`,"hud.go":`GO!`,"hud.finish":`Finish`,"hud.runtime":`Run time`,"hud.goodlanding":`Clean landing`,"hud.air":`Air`,"hud.lifts.closing":`Lifts close in {m} min`,"board.title":`Keys`,"board.collapse":`hide`,"board.chip":`? Keys`,"board.ctx.skiing":`Skiing`,"board.ctx.lift":`On lift`,"board.ctx.menu":`Menus`,"board.ctx.photo":`Photo mode`,"key.carve":`Carve left / right`,"key.push":`Skate / pole push`,"key.brake":`Brake / hockey stop`,"key.tuck":`Tuck (hold)`,"key.jump":`Jump (hold 2 s for a mega jump)`,"key.boost":`Speed burst (tap, stacks)`,"hud.boost":`Boost`,"toast.noboost":`Boost is off in races: fair times only`,"key.respawn":`Respawn at checkpoint`,"key.restart":`Restart run from top`,"key.camera":`Cycle camera`,"key.map":`Trail map`,"key.photo":`Photo mode`,"key.pause":`Pause`,"key.board":`Hide / show keys`,"key.music":`Music on / off`,"key.debug":`Debug overlay`,"key.liftSpeed":`Lift speed 1×–8×`,"key.skip":`Skip lift`,"key.getOff":`Get off at mid-station`,"key.look":`Look around`,"key.navigate":`Navigate`,"key.confirm":`Select`,"key.back":`Back`,"key.photoMove":`Move camera`,"key.photoUpDown":`Up / down`,"key.photoSave":`Save PNG`,"key.photoFast":`Move faster (hold)`,"key.photoExit":`Exit photo mode`,"key.mouse":`Mouse drag`,"key.sticks":`Sticks`,"cam.chase":`Chase cam`,"cam.close":`Close chase`,"cam.helmet":`Helmet cam`,"cam.tv":`TV trackside`,"cam.chair":`In the chair`,"cam.back":`Valley view`,"cam.side":`Side view`,"tt.countdown":`Get ready`,"tt.results":`Results`,"tt.yourtime":`Your time`,"tt.best":`Personal best`,"tt.penalty":`Gate penalties`,"tt.gates":`Gates`,"tt.medal.record":`Course record!`,"tt.medal.gold":`Gold`,"tt.medal.silver":`Silver`,"tt.medal.bronze":`Bronze`,"tt.medal.none":`No medal, yet`,"tt.targets":`Targets`,"tt.ghost":`Ghost`,"tt.ghost.none":`Your best run will race you as a ghost`,"tt.splits":`Splits`,"tt.dnf":`DNF`,"daily.title":`Daily Challenge`,"daily.date":`Challenge for {d}`,"daily.conditions":`Conditions`,"daily.start":`Start gate`,"daily.run":`Run`,"daily.time":`Time of day`,"daily.board":`Today’s board (this device)`,"daily.empty":`No runs yet today. Be the first!`,"daily.attempts":`Attempts`,"daily.you":`You`,"daily.gate.top":`Top start`,"daily.gate.schuss":`Top of the steep`,"daily.gate.duca":`Mid-station`,"weather.bluebird":`Bluebird`,"weather.snow":`Light snow`,"weather.fog":`Valley fog`,"summary.title":`Day summary`,"summary.sub":`Lifts are closed. What a day on the mountain.`,"summary.runs":`Runs`,"summary.vertical":`Vertical skied`,"summary.distance":`Distance`,"summary.topspeed":`Top speed`,"summary.skitime":`Skiing`,"summary.lifttime":`On lifts`,"summary.crashes":`Crashes`,"summary.bestrun":`Best downhill`,"summary.air":`Airtime`,"stats.title":`Journal`,"stats.lifetime":`Lifetime`,"stats.days":`Days skied`,"stats.besttimes":`Best times`,"stats.lastrun":`Last run: elevation & speed`,"stats.norun":`Ski a run to see its profile here.`,"stats.slow":`slow`,"stats.fast":`fast`,"stats.reset":`Reset all progress`,"stats.reset.confirm":`Erase all times, ghosts and stats on this device?`,"settings.title":`Settings`,"settings.graphics":`Graphics`,"settings.quality":`Quality`,"settings.auto":`Auto`,"settings.low":`Low`,"settings.medium":`Medium`,"settings.high":`High`,"settings.ultra":`Ultra`,"settings.fov":`Field of view`,"settings.units":`Units`,"settings.metric":`km/h · m`,"settings.imperial":`mph · ft`,"settings.audio":`Audio`,"settings.master":`Master`,"settings.sfx":`Effects`,"settings.ambience":`Ambience`,"settings.music":`Music`,"settings.musicOn":`Ambient soundtrack`,"settings.gameplay":`Gameplay`,"settings.reduceMotion":`Reduce motion (no shake / streaks)`,"settings.autoSkip":`Auto-skip lifts`,"settings.dayPace":`Day pace`,"settings.pace.1":`Real time`,"settings.pace.3":`Brisk (3×)`,"settings.pace.6":`Quick (6×)`,"settings.language":`Language`,"settings.controls":`Controls`,"settings.rebind":`Click a key to rebind it, then press the new key (Esc cancels).`,"settings.press":`Press a key…`,"settings.resetKeys":`Reset keys`,"settings.on":`On`,"settings.off":`Off`,"settings.name":`Name on the daily board`,"settings.weather":`Weather (Free Ride / Time Trial)`,"weather.random":`Surprise me`,"school.title":`Ski School`,"school.skip":`Skip ski school`,"school.intro":`Welcome to Cortina! Five quick lessons, then the lift.`,"school.carve":`Carve: hold {left} or {right}. Hold longer for a tighter turn.`,"school.tuck":`Tuck: hold {tuck} to go faster. Turns get wider.`,"school.jump":`Jump: hold {jump} before the kicker, release at the lip.`,"school.brake":`Brake: hold {brake} to stop. At speed it’s a hockey stop.`,"school.skate":`Skate: tap {push} to push on the flat.`,"school.lift":`Glide into the blue loading zone to ride the lift up.`,"school.done":`Nice! You’re ready for the Olimpia.`,"school.good":`Great!`,"photo.title":`Photo mode`,"photo.time":`Time of day`,"photo.weather":`Weather`,"photo.focus":`Focus distance`,"photo.aperture":`Depth of field`,"photo.save":`Save PNG`,"photo.exit":`Exit`,"photo.saved":`Saved!`,"map.title":`Trail map`,"map.you":`You`,"map.legend":`Legend`,"map.lift":`Chairlift`,"map.close":`Close map`,"debug.fps":`fps`,"toast.music.on":`Music on`,"toast.music.off":`Music off`,"toast.speed":`Lift speed {x}×`,"toast.welcome":`{place}, {t}. First tracks!`,"toast.checkpoint":`Checkpoint`,"toast.closing":`Lifts close at 16:30`,"toast.gamepad":`Gamepad connected`,"clock.label":`Lifts 08:30–16:30`,"menu.park":`Snow Park`,"menu.park.desc":`Kickers, spins, flips and grabs`,"menu.resort":`Resort`,"menu.skier":`Skier`,"build.slim":`Slim racer`,"build.classic":`Classic`,"build.big":`Big puffy coat`,"run.park":`Snow Park`,"diff.park":`Park · tricks`,"park.title":`Snow Park`,"park.hint":`In the air: A/D spin, W/S flip, Shift grab. Land clean for points!`,"park.score":`Score`,"park.best":`Best`,"park.again":`Back to the top of the park`,"hud.jump":`Jump`,"judge.1":`Okay jump`,"judge.2":`Great jump!`,"judge.3":`Amazing jump!`,"judge.wipeout":`Wipeout`,"trick.frontflip":`Front flip`,"trick.backflip":`Backflip`,"trick.grab":`Grab`,"trick.switch":`Switch`,"fox.greet":`A white fox trots up and says hi 🦊`,"wolf.greet":`The white wolf greets you. Awoo! 🐺`,"wolf.chase":`White wolf!`,"wolf.chase.sub":`Get back on the piste: jump the fence to escape!`,"wolf.prompt":`Wolf on your tail! Back to the piste: hold Space to jump the fence`,"wolf.escaped":`You escaped the wolf!`,"wolf.caught":`The wolf got you!`,"key.tricks":`In the air: spin / flip / grab (park, mega jumps)`,"hud.balance":`Balance`,"key.flips":`In the air: backflip / front flip, then W/S to balance`},hm={"app.tagline":`Olimpia delle Tofane · Cortina d’Ampezzo`,"app.disclaimer":`Gra fanowska. Niezwiązana z Cortina d’Ampezzo, FIS ani żadnym ośrodkiem.`,"loading.title":`Ratrakujemy Olimpię…`,"loading.terrain":`Rzeźbimy góry`,"loading.pistes":`Ratrakujemy trasy`,"loading.forest":`Sadzimy modrzewie i świerki`,"loading.lifts":`Rozwieszamy wyciągi`,"loading.sky":`Czekamy na złotą godzinę`,"loading.done":`Gotowe`,"loading.didyouknow":`Czy wiesz, że…`,"fact.1":`Cortina d’Ampezzo gościła Zimowe Igrzyska 1956, pierwsze transmitowane na żywo w telewizji.`,"fact.2":`Olimpia delle Tofane powstała na Igrzyska 1956 i jest klasykiem kobiecego Pucharu Świata w zjeździe.`,"fact.3":`Tofanaschuss to stromy żleb między skałami, gdzie zawodniczki przekraczają 120 km/h.`,"fact.4":`O zachodzie Dolomity świecą różowo-pomarańczowo. Miejscowi mówią na to enrosadira.`,"fact.5":`Tofana di Mezzo ma 3244 m. To najwyższa z trzech Tofan.`,"fact.6":`W 1956 wyścigi łyżwiarskie odbyły się na zamarzniętym jeziorze Misurina koło Cortiny.`,"fact.7":`Dolomity zbudowane są z jasnego dolomitu, nazwanego na cześć geologa Déodata de Dolomieu.`,"fact.8":`Schroniska Duca d’Aosta i Pomedes od dekad czuwają nad stokami Tofan.`,"menu.freeride":`Dzień jazdy`,"menu.freeride.desc":`Wyciągi i jazda cały dzień, 08:30–16:30`,"menu.timetrial":`Czasówka`,"menu.timetrial.desc":`Bramki, międzyczasy, duch i medale`,"menu.daily":`Wyzwanie dnia`,"menu.daily.desc":`Ten sam przejazd dla wszystkich`,"menu.settings":`Ustawienia`,"menu.stats":`Dziennik`,"menu.school":`Szkółka`,"menu.back":`Wstecz`,"menu.start":`Start`,"menu.resume":`Wznów`,"menu.restart":`Zacznij od nowa`,"menu.quit":`Wyjdź do menu`,"menu.paused":`Pauza`,"menu.retry":`Jeszcze raz`,"menu.newday":`Nowy dzień`,"menu.continue":`Dalej`,"menu.title":`Ekran tytułowy`,"menu.map":`Mapa tras`,"menu.endday":`Zakończ dzień`,"menu.music":`Muzyka`,"run.olimpia":`Olimpia delle Tofane`,"run.red":`Czerwona Rumerlo`,"run.blue":`Strada del Rifugio`,"run.practice":`Ośla łączka`,"diff.black":`Czarna · eksperci`,"diff.red":`Czerwona · średnia`,"diff.blue":`Niebieska · łatwa`,"run.length":`Długość`,"run.vertical":`Przewyższenie`,"run.steep":`Maks. nachylenie`,"run.best":`Twój rekord`,"run.none":`Brak czasu`,"run.select":`Wybierz trasę`,"run.select.hint":`Najedź na trasę, by zobaczyć dane. Kliknij, by się ścigać.`,"run.from":`Od`,"run.to":`do`,"lift.lift1":`Rumerlo – Duca d’Aosta`,"lift.lift2":`Duca d’Aosta – Pomedes`,"lift.type.detachable4":`Kanapa 4-os. wyprzęgana`,"lift.type.fixed3":`Kanapa 3-os. stała`,"lift.eta":`Przyjazd`,"lift.skip":`Pomiń wyciąg`,"lift.getoff":`Wysiądź przy {mid}`,"lift.willgetoff":`Wysiadasz przy {mid}`,"lift.continue":`Jedziesz do {top}`,"lift.zone":`Wjedź w strefę wsiadania`,"lift.closed":`Wyciągi zamknięte. Ostatni zjazd w dół!`,"lift.boarding":`Wsiadanie…`,"lift.boardMoving":`Krzesło nadjeżdża. Siadaj!`,"lift.transfer":`Przesiadka na kanapę do {top}`,"lift.arrive":`Wysiadka: odjedź od krzesełka`,"place.pomedes":`Schronisko Pomedes`,"place.duca":`Schronisko Duca d’Aosta`,"place.rumerlo":`Rumerlo · Piè Tofana`,"place.schuss":`Tofanaschuss`,"place.cortina":`Cortina d’Ampezzo`,"hud.time":`Czas`,"hud.clock":`Zegar`,"hud.split":`Międzyczas`,"hud.lastrun":`Ostatni zjazd!`,"hud.getup":`Wstajemy!`,"hud.crash":`Gleba!`,"hud.missed":`Ominięta bramka +5 s`,"hud.offcourse":`Poza trasą: R, by wrócić`,"hud.leanfwd":`Pochyl się (W)!`,"hud.respawn":`Powrót do punktu kontrolnego`,"hud.improve":`Popraw swój czas!`,"hud.newbest":`Nowy rekord życiowy!`,"hud.go":`START!`,"hud.finish":`Meta`,"hud.runtime":`Czas przejazdu`,"hud.goodlanding":`Czyste lądowanie`,"hud.air":`Lot`,"hud.lifts.closing":`Wyciągi zamkną się za {m} min`,"board.title":`Klawisze`,"board.collapse":`ukryj`,"board.chip":`? Klawisze`,"board.ctx.skiing":`Jazda`,"board.ctx.lift":`Na wyciągu`,"board.ctx.menu":`Menu`,"board.ctx.photo":`Tryb foto`,"key.carve":`Skręt w lewo / prawo`,"key.push":`Łyżwa / odpych kijkami`,"key.brake":`Hamowanie / hokejówka`,"key.tuck":`Pozycja zjazdowa (przytrzymaj)`,"key.jump":`Skok (przytrzymaj 2 s = mega skok)`,"key.boost":`Zryw (stuknij, kumuluje się)`,"hud.boost":`Boost`,"toast.noboost":`Bez boosta w wyścigach: uczciwe czasy`,"key.respawn":`Wróć do punktu kontrolnego`,"key.restart":`Restart od startu`,"key.camera":`Zmień kamerę`,"key.map":`Mapa tras`,"key.photo":`Tryb foto`,"key.pause":`Pauza`,"key.board":`Ukryj / pokaż klawisze`,"key.music":`Muzyka wł. / wył.`,"key.debug":`Nakładka debug`,"key.liftSpeed":`Prędkość wyciągu 1×–8×`,"key.skip":`Pomiń wyciąg`,"key.getOff":`Wysiądź w połowie`,"key.look":`Rozglądaj się`,"key.navigate":`Nawigacja`,"key.confirm":`Wybierz`,"key.back":`Wstecz`,"key.photoMove":`Ruch kamery`,"key.photoUpDown":`Góra / dół`,"key.photoSave":`Zapisz PNG`,"key.photoFast":`Szybciej (przytrzymaj)`,"key.photoExit":`Wyjdź z trybu foto`,"key.mouse":`Przeciągnij myszą`,"key.sticks":`Gałki`,"cam.chase":`Kamera za`,"cam.close":`Bliska kamera`,"cam.helmet":`Kamera na kasku`,"cam.tv":`Kamera TV`,"cam.chair":`Na krzesełku`,"cam.back":`Widok na dolinę`,"cam.side":`Widok z boku`,"tt.countdown":`Przygotuj się`,"tt.results":`Wyniki`,"tt.yourtime":`Twój czas`,"tt.best":`Rekord życiowy`,"tt.penalty":`Kary za bramki`,"tt.gates":`Bramki`,"tt.medal.record":`Rekord trasy!`,"tt.medal.gold":`Złoto`,"tt.medal.silver":`Srebro`,"tt.medal.bronze":`Brąz`,"tt.medal.none":`Jeszcze bez medalu`,"tt.targets":`Cele`,"tt.ghost":`Duch`,"tt.ghost.none":`Twój najlepszy przejazd będzie się z Tobą ścigał jako duch`,"tt.splits":`Międzyczasy`,"tt.dnf":`DNF`,"daily.title":`Wyzwanie dnia`,"daily.date":`Wyzwanie na {d}`,"daily.conditions":`Warunki`,"daily.start":`Start`,"daily.run":`Trasa`,"daily.time":`Pora dnia`,"daily.board":`Dzisiejsza tablica (to urządzenie)`,"daily.empty":`Dziś jeszcze nikt nie jechał. Bądź pierwszy!`,"daily.attempts":`Próby`,"daily.you":`Ty`,"daily.gate.top":`Start na górze`,"daily.gate.schuss":`Szczyt stromizny`,"daily.gate.duca":`Stacja pośrednia`,"weather.bluebird":`Bezchmurnie`,"weather.snow":`Lekki śnieg`,"weather.fog":`Mgła w dolinie`,"summary.title":`Podsumowanie dnia`,"summary.sub":`Wyciągi zamknięte. Co za dzień w górach.`,"summary.runs":`Zjazdy`,"summary.vertical":`Przewyższenie`,"summary.distance":`Dystans`,"summary.topspeed":`Prędkość maks.`,"summary.skitime":`Jazda`,"summary.lifttime":`Wyciągi`,"summary.crashes":`Upadki`,"summary.bestrun":`Najlepszy zjazd`,"summary.air":`Czas w powietrzu`,"stats.title":`Dziennik`,"stats.lifetime":`Łącznie`,"stats.days":`Dni na nartach`,"stats.besttimes":`Najlepsze czasy`,"stats.lastrun":`Ostatni zjazd: wysokość i prędkość`,"stats.norun":`Zjedź, by zobaczyć tu profil.`,"stats.slow":`wolno`,"stats.fast":`szybko`,"stats.reset":`Wyczyść postępy`,"stats.reset.confirm":`Usunąć wszystkie czasy, duchy i statystyki z tego urządzenia?`,"settings.title":`Ustawienia`,"settings.graphics":`Grafika`,"settings.quality":`Jakość`,"settings.auto":`Auto`,"settings.low":`Niska`,"settings.medium":`Średnia`,"settings.high":`Wysoka`,"settings.ultra":`Ultra`,"settings.fov":`Pole widzenia`,"settings.units":`Jednostki`,"settings.audio":`Dźwięk`,"settings.master":`Główna`,"settings.sfx":`Efekty`,"settings.ambience":`Otoczenie`,"settings.music":`Muzyka`,"settings.musicOn":`Ścieżka ambient`,"settings.gameplay":`Rozgrywka`,"settings.reduceMotion":`Ogranicz ruch (bez wstrząsów / smug)`,"settings.autoSkip":`Automatycznie pomijaj wyciągi`,"settings.dayPace":`Tempo dnia`,"settings.pace.1":`Czas rzeczywisty`,"settings.pace.3":`Żwawo (3×)`,"settings.pace.6":`Szybko (6×)`,"settings.language":`Język`,"settings.controls":`Sterowanie`,"settings.rebind":`Kliknij klawisz, a potem naciśnij nowy (Esc anuluje).`,"settings.press":`Naciśnij klawisz…`,"settings.resetKeys":`Domyślne klawisze`,"settings.on":`Wł.`,"settings.off":`Wył.`,"settings.name":`Imię na tablicy wyzwań`,"settings.weather":`Pogoda (jazda / czasówka)`,"weather.random":`Losowo`,"school.title":`Szkółka`,"school.skip":`Pomiń szkółkę`,"school.intro":`Witaj w Cortinie! Pięć krótkich lekcji, potem wyciąg.`,"school.carve":`Skręt: przytrzymaj {left} lub {right}. Dłużej = ciaśniej.`,"school.tuck":`Pozycja zjazdowa: przytrzymaj {tuck}. Skręty będą szersze.`,"school.jump":`Skok: przytrzymaj {jump} przed skocznią, puść na progu.`,"school.brake":`Hamowanie: przytrzymaj {brake}. Przy prędkości to hokejówka.`,"school.skate":`Łyżwa: stukaj {push}, by odpychać się na płaskim.`,"school.lift":`Wjedź w niebieską strefę, by wsiąść na wyciąg.`,"school.done":`Świetnie! Jesteś gotów na Olimpię.`,"school.good":`Super!`,"photo.title":`Tryb foto`,"photo.time":`Pora dnia`,"photo.weather":`Pogoda`,"photo.focus":`Ostrość`,"photo.aperture":`Głębia ostrości`,"photo.save":`Zapisz PNG`,"photo.exit":`Wyjdź`,"photo.saved":`Zapisano!`,"map.title":`Mapa tras`,"map.you":`Ty`,"map.legend":`Legenda`,"map.lift":`Kolej krzesełkowa`,"map.close":`Zamknij mapę`,"toast.music.on":`Muzyka włączona`,"toast.music.off":`Muzyka wyłączona`,"toast.speed":`Prędkość wyciągu {x}×`,"toast.welcome":`{place}, {t}. Pierwsze ślady!`,"toast.checkpoint":`Punkt kontrolny`,"toast.closing":`Wyciągi do 16:30`,"toast.gamepad":`Pad podłączony`,"clock.label":`Wyciągi 08:30–16:30`,"menu.park":`Snow Park`,"menu.park.desc":`Skocznie, obroty, salta i graby`,"menu.resort":`Ośrodek`,"menu.skier":`Narciarz`,"build.slim":`Szczupły zawodnik`,"build.classic":`Klasyczny`,"build.big":`Duży w puchówce`,"run.park":`Snow Park`,"diff.park":`Park · triki`,"park.title":`Snow Park`,"park.hint":`W powietrzu: A/D obrót, W/S salto, Shift grab. Ląduj czysto!`,"park.score":`Punkty`,"park.best":`Rekord`,"park.again":`Z powrotem na górę parku`,"hud.jump":`Skok`,"judge.1":`Niezły skok`,"judge.2":`Świetny skok!`,"judge.3":`Niesamowity skok!`,"judge.wipeout":`Gleba`,"trick.frontflip":`Salto w przód`,"trick.backflip":`Salto w tył`,"trick.grab":`Grab`,"trick.switch":`Switch`,"fox.greet":`Biały lis podbiega i się wita 🦊`,"wolf.greet":`Biały wilk cię wita. Auuu! 🐺`,"wolf.chase":`Biały wilk!`,"wolf.chase.sub":`Wracaj na trasę: przeskocz siatkę, żeby uciec!`,"wolf.prompt":`Wilk cię goni! Na trasę: przytrzymaj Spację i przeskocz siatkę`,"wolf.escaped":`Uciekłeś wilkowi!`,"wolf.caught":`Wilk cię dopadł!`,"key.tricks":`W powietrzu: obrót / salto / grab (park, mega skoki)`,"hud.balance":`Równowaga`,"key.flips":`W powietrzu: salto w tył / w przód, potem W/S dla równowagi`},gm={"app.tagline":`Olimpia delle Tofane · Cortina d’Ampezzo`,"app.disclaimer":`Gioco amatoriale. Non affiliato a Cortina d’Ampezzo, FIS o a qualsiasi comprensorio.`,"loading.title":`Battiamo l’Olimpia…`,"loading.terrain":`Modelliamo la montagna`,"loading.pistes":`Battiamo le piste`,"loading.forest":`Piantiamo larici e abeti`,"loading.lifts":`Tendiamo le funi delle seggiovie`,"loading.sky":`Aspettiamo l’ora d’oro`,"loading.done":`Pronto`,"loading.didyouknow":`Lo sapevi?`,"fact.1":`Cortina d’Ampezzo ospitò i Giochi Invernali del 1956, i primi trasmessi in diretta TV.`,"fact.2":`L’Olimpia delle Tofane nacque per i Giochi del 1956 ed è una classica della discesa femminile di Coppa del Mondo.`,"fact.3":`Lo Schuss delle Tofane è un canalone ripido tra pareti di roccia dove si superano i 120 km/h.`,"fact.4":`Al tramonto le Dolomiti si tingono di rosa e arancio: è l’enrosadira.`,"fact.5":`La Tofana di Mezzo raggiunge 3.244 m, la più alta delle tre Tofane.`,"fact.6":`Nel 1956 le gare di pattinaggio di velocità si disputarono sul lago ghiacciato di Misurina.`,"fact.7":`Le Dolomiti prendono il nome dal geologo francese Déodat de Dolomieu.`,"fact.8":`I rifugi Duca d’Aosta e Pomedes vegliano da decenni sulle piste delle Tofane.`,"menu.freeride":`Giornata libera`,"menu.freeride.desc":`Impianti e sci tutto il giorno, 08:30–16:30`,"menu.timetrial":`Cronometro`,"menu.timetrial.desc":`Porte, intermedi, fantasma e medaglie`,"menu.daily":`Sfida del giorno`,"menu.daily.desc":`La stessa discesa per tutti oggi`,"menu.settings":`Impostazioni`,"menu.stats":`Diario`,"menu.school":`Scuola sci`,"menu.back":`Indietro`,"menu.start":`Via`,"menu.resume":`Riprendi`,"menu.restart":`Ricomincia la discesa`,"menu.quit":`Torna al titolo`,"menu.paused":`Pausa`,"menu.retry":`Riprova`,"menu.newday":`Nuova giornata`,"menu.continue":`Continua`,"menu.title":`Schermata iniziale`,"menu.map":`Mappa piste`,"menu.endday":`Chiudi la giornata`,"menu.music":`Musica`,"run.olimpia":`Olimpia delle Tofane`,"run.red":`Rossa Rumerlo`,"run.blue":`Strada del Rifugio`,"run.practice":`Campo scuola`,"diff.black":`Nera · esperti`,"diff.red":`Rossa · media`,"diff.blue":`Blu · facile`,"run.length":`Lunghezza`,"run.vertical":`Dislivello`,"run.steep":`Pendenza max`,"run.best":`Il tuo record`,"run.none":`Nessun tempo`,"run.select":`Scegli una pista`,"run.select.hint":`Passa sopra una pista per i dati. Clicca per sfidarla.`,"run.from":`Da`,"run.to":`a`,"lift.lift1":`Rumerlo – Duca d’Aosta`,"lift.lift2":`Duca d’Aosta – Pomedes`,"lift.type.detachable4":`Seggiovia quadriposto ad ammorsamento automatico`,"lift.type.fixed3":`Seggiovia triposto ad ammorsamento fisso`,"lift.eta":`Arrivo`,"lift.skip":`Salta impianto`,"lift.getoff":`Scendi a {mid}`,"lift.willgetoff":`Scendi a {mid}`,"lift.continue":`Prosegui per {top}`,"lift.zone":`Scivola nella zona d’imbarco`,"lift.closed":`Impianti chiusi. Ultima discesa a valle!`,"lift.boarding":`Imbarco…`,"lift.boardMoving":`Arriva la seggiola. Siediti!`,"lift.transfer":`Cambio sulla seggiovia per {top}`,"lift.arrive":`Sbarco: allontanati dalla seggiola`,"place.pomedes":`Rifugio Pomedes`,"place.duca":`Rifugio Duca d’Aosta`,"place.rumerlo":`Rumerlo · Piè Tofana`,"place.schuss":`Schuss delle Tofane`,"place.cortina":`Cortina d’Ampezzo`,"hud.time":`Tempo`,"hud.clock":`Ora`,"hud.split":`Intermedio`,"hud.lastrun":`Ultima discesa!`,"hud.getup":`In piedi!`,"hud.crash":`Caduta!`,"hud.missed":`Porta saltata +5 s`,"hud.offcourse":`Fuori pista: R per tornare`,"hud.leanfwd":`In avanti (W)!`,"hud.respawn":`Ritorno al checkpoint`,"hud.improve":`Migliora il tuo tempo!`,"hud.newbest":`Nuovo record personale!`,"hud.go":`VIA!`,"hud.finish":`Arrivo`,"hud.runtime":`Tempo`,"hud.goodlanding":`Atterraggio pulito`,"hud.air":`Volo`,"hud.lifts.closing":`Impianti chiudono tra {m} min`,"board.title":`Tasti`,"board.collapse":`nascondi`,"board.chip":`? Tasti`,"board.ctx.skiing":`Sci`,"board.ctx.lift":`In seggiovia`,"board.ctx.menu":`Menu`,"board.ctx.photo":`Modalità foto`,"key.carve":`Curva sinistra / destra`,"key.push":`Pattinare / spinta`,"key.brake":`Frenare / derapata`,"key.tuck":`Uovo (tieni premuto)`,"key.jump":`Salto (tieni 2 s per un mega salto)`,"key.boost":`Turbo (premi, si somma)`,"hud.boost":`Turbo`,"toast.noboost":`Niente turbo in gara: tempi leali`,"key.respawn":`Torna al checkpoint`,"key.restart":`Ricomincia dalla partenza`,"key.camera":`Cambia camera`,"key.map":`Mappa piste`,"key.photo":`Modalità foto`,"key.pause":`Pausa`,"key.board":`Mostra / nascondi tasti`,"key.music":`Musica sì / no`,"key.debug":`Debug`,"key.liftSpeed":`Velocità 1×–8×`,"key.skip":`Salta impianto`,"key.getOff":`Scendi a metà`,"key.look":`Guardati intorno`,"key.navigate":`Naviga`,"key.confirm":`Seleziona`,"key.back":`Indietro`,"key.photoMove":`Muovi camera`,"key.photoUpDown":`Su / giù`,"key.photoSave":`Salva PNG`,"key.photoFast":`Più veloce (tieni)`,"key.photoExit":`Esci dalla foto`,"key.mouse":`Trascina mouse`,"key.sticks":`Levette`,"cam.chase":`Camera dietro`,"cam.close":`Camera vicina`,"cam.helmet":`Camera casco`,"cam.tv":`Camera TV`,"cam.chair":`In seggiola`,"cam.back":`Vista valle`,"cam.side":`Vista laterale`,"tt.countdown":`Pronti`,"tt.results":`Risultati`,"tt.yourtime":`Il tuo tempo`,"tt.best":`Record personale`,"tt.penalty":`Penalità porte`,"tt.gates":`Porte`,"tt.medal.record":`Record della pista!`,"tt.medal.gold":`Oro`,"tt.medal.silver":`Argento`,"tt.medal.bronze":`Bronzo`,"tt.medal.none":`Niente medaglia, per ora`,"tt.targets":`Obiettivi`,"tt.ghost":`Fantasma`,"tt.ghost.none":`La tua discesa migliore ti sfiderà come fantasma`,"tt.splits":`Intermedi`,"tt.dnf":`DNF`,"daily.title":`Sfida del giorno`,"daily.date":`Sfida del {d}`,"daily.conditions":`Condizioni`,"daily.start":`Partenza`,"daily.run":`Pista`,"daily.time":`Ora del giorno`,"daily.board":`Classifica di oggi (questo dispositivo)`,"daily.empty":`Nessuna discesa oggi. Sii il primo!`,"daily.attempts":`Tentativi`,"daily.you":`Tu`,"daily.gate.top":`Partenza in cima`,"daily.gate.schuss":`Inizio del muro`,"daily.gate.duca":`Stazione intermedia`,"weather.bluebird":`Sereno`,"weather.snow":`Neve leggera`,"weather.fog":`Nebbia a valle`,"summary.title":`Riepilogo della giornata`,"summary.sub":`Impianti chiusi. Che giornata in montagna.`,"summary.runs":`Discese`,"summary.vertical":`Dislivello`,"summary.distance":`Distanza`,"summary.topspeed":`Velocità max`,"summary.skitime":`Sugli sci`,"summary.lifttime":`In seggiovia`,"summary.crashes":`Cadute`,"summary.bestrun":`Miglior discesa`,"summary.air":`Tempo in volo`,"stats.title":`Diario`,"stats.lifetime":`Totale`,"stats.days":`Giornate`,"stats.besttimes":`Tempi migliori`,"stats.lastrun":`Ultima discesa: quota e velocità`,"stats.norun":`Fai una discesa per vederne il profilo.`,"stats.slow":`lento`,"stats.fast":`veloce`,"stats.reset":`Azzera i progressi`,"stats.reset.confirm":`Cancellare tempi, fantasmi e statistiche da questo dispositivo?`,"settings.title":`Impostazioni`,"settings.graphics":`Grafica`,"settings.quality":`Qualità`,"settings.auto":`Auto`,"settings.low":`Bassa`,"settings.medium":`Media`,"settings.high":`Alta`,"settings.ultra":`Ultra`,"settings.fov":`Campo visivo`,"settings.units":`Unità`,"settings.audio":`Audio`,"settings.master":`Generale`,"settings.sfx":`Effetti`,"settings.ambience":`Ambiente`,"settings.music":`Musica`,"settings.musicOn":`Colonna sonora ambient`,"settings.gameplay":`Gioco`,"settings.reduceMotion":`Riduci movimento (niente scosse / scie)`,"settings.autoSkip":`Salta impianti automaticamente`,"settings.dayPace":`Ritmo della giornata`,"settings.pace.1":`Tempo reale`,"settings.pace.3":`Svelto (3×)`,"settings.pace.6":`Veloce (6×)`,"settings.language":`Lingua`,"settings.controls":`Comandi`,"settings.rebind":`Clicca un tasto e premi il nuovo (Esc annulla).`,"settings.press":`Premi un tasto…`,"settings.resetKeys":`Tasti predefiniti`,"settings.on":`Sì`,"settings.off":`No`,"settings.name":`Nome in classifica`,"settings.weather":`Meteo (giornata / cronometro)`,"weather.random":`Sorprendimi`,"school.title":`Scuola sci`,"school.skip":`Salta la scuola`,"school.intro":`Benvenuto a Cortina! Cinque lezioni veloci, poi la seggiovia.`,"school.carve":`Curva: tieni {left} o {right}. Più a lungo = più stretta.`,"school.tuck":`Uovo: tieni {tuck} per andare più forte. Curve più larghe.`,"school.jump":`Salto: tieni {jump} prima del trampolino, rilascia sul dente.`,"school.brake":`Frena: tieni {brake}. Ad alta velocità è una derapata.`,"school.skate":`Pattina: premi {push} per spingerti in piano.`,"school.lift":`Scivola nella zona blu d’imbarco per salire.`,"school.done":`Bravo! Sei pronto per l’Olimpia.`,"school.good":`Ottimo!`,"photo.title":`Modalità foto`,"photo.time":`Ora del giorno`,"photo.weather":`Meteo`,"photo.focus":`Messa a fuoco`,"photo.aperture":`Profondità di campo`,"photo.save":`Salva PNG`,"photo.exit":`Esci`,"photo.saved":`Salvata!`,"map.title":`Mappa piste`,"map.you":`Tu`,"map.legend":`Legenda`,"map.lift":`Seggiovia`,"map.close":`Chiudi mappa`,"toast.music.on":`Musica attiva`,"toast.music.off":`Musica spenta`,"toast.speed":`Velocità impianto {x}×`,"toast.welcome":`{place}, {t}. Prime tracce!`,"toast.checkpoint":`Checkpoint`,"toast.closing":`Impianti fino alle 16:30`,"toast.gamepad":`Gamepad collegato`,"clock.label":`Impianti 08:30–16:30`,"menu.park":`Snow Park`,"menu.park.desc":`Trampolini, rotazioni, salti mortali e grab`,"menu.resort":`Località`,"menu.skier":`Sciatore`,"build.slim":`Atleta snello`,"build.classic":`Classico`,"build.big":`Piumino gigante`,"run.park":`Snow Park`,"diff.park":`Park · trick`,"park.title":`Snow Park`,"park.hint":`In volo: A/D rotazione, W/S salto mortale, Shift grab. Atterra pulito!`,"park.score":`Punti`,"park.best":`Record`,"park.again":`Di nuovo in cima al park`,"hud.jump":`Salto`,"judge.1":`Salto discreto`,"judge.2":`Gran salto!`,"judge.3":`Salto pazzesco!`,"judge.wipeout":`Caduta`,"trick.frontflip":`Front flip`,"trick.backflip":`Backflip`,"trick.grab":`Grab`,"trick.switch":`Switch`,"fox.greet":`Una volpe bianca arriva a salutarti 🦊`,"wolf.greet":`Il lupo bianco ti saluta. Auuu! 🐺`,"wolf.chase":`Lupo bianco!`,"wolf.chase.sub":`Torna in pista: salta la rete per scappare!`,"wolf.prompt":`Il lupo ti insegue! In pista: tieni Spazio e salta la rete`,"wolf.escaped":`Sei scappato dal lupo!`,"wolf.caught":`Il lupo ti ha preso!`,"key.tricks":`In volo: rotazione / flip / grab (park, mega salti)`,"hud.balance":`Equilibrio`,"key.flips":`In volo: backflip / front flip, poi W/S per l'equilibrio`};Object.assign(mm,dm),Object.assign(hm,fm),Object.assign(gm,pm);var _m={en:mm,pl:hm,it:gm},vm=`en`,ym=[];function bm(e){vm=e,document.documentElement.lang=e,ym.forEach(e=>e())}function $(e,t){let n=_m[vm][e]??mm[e]??e;if(t)for(let[e,r]of Object.entries(t))n=n.split(`{${e}}`).join(String(r));return n}var xm=class{el;speedV;speedU;altV;timerChip;timerV;clockChip;clockV;runBox;profileBox;profileSvg;marker;ghostMarker;profileRoute=null;splits;centerEl=null;centerTimer=0;promptEl;promptKey=``;toasts;speedBox;boostBox;jumpBox;jumpFill;scoreChip;scoreV;scoreBest;starsEl;balanceEl;balanceDot;starsTimer=0;boostFill;lastBoost=-1;imperial=!1;lastSpeed=-1;lastAlt=-1;constructor(){this.speedV=Q(`div`,{class:`v`},`0`),this.speedU=Q(`div`,{class:`u`},$(`hud.speed`)),this.altV=Q(`div`,{class:`alt num`},``),this.boostFill=Q(`i`),this.boostBox=Q(`div`,{class:`hud-boost hidden`},Q(`span`,null,$(`hud.boost`)),Q(`div`,{class:`bar`},this.boostFill)),this.jumpFill=Q(`i`),this.jumpBox=Q(`div`,{class:`hud-jump hidden`},Q(`span`,null,$(`hud.jump`)),Q(`div`,{class:`bar`},this.jumpFill)),this.speedBox=Q(`div`,{class:`hud-speed`},this.speedV,this.speedU,this.altV,this.boostBox,this.jumpBox),this.scoreV=Q(`div`,{class:`v`},`0`),this.scoreBest=Q(`div`,{class:`k`}),this.scoreChip=Q(`div`,{class:`hud-chip glass hidden`},Q(`div`,{class:`k`},$(`park.score`)),this.scoreV,this.scoreBest),this.starsEl=Q(`div`,{class:`judge hidden`}),this.balanceDot=Q(`i`,{class:`dot`}),this.balanceEl=Q(`div`,{class:`balance hidden`},Q(`div`,{class:`bl`},Q(`span`,{class:`kc`},`W`),Q(`b`,null,$(`hud.balance`)),Q(`span`,{class:`kc`},`S`)),Q(`div`,{class:`track`},Q(`i`,{class:`safe`}),this.balanceDot)),this.timerV=Q(`div`,{class:`v`},`0.00`),this.timerChip=Q(`div`,{class:`hud-chip glass hidden`},Q(`div`,{class:`k`},$(`hud.time`)),this.timerV),this.clockV=Q(`div`,{class:`v`},`08:30`),this.clockChip=Q(`div`,{class:`hud-chip glass hidden`},Q(`div`,{class:`k`},$(`hud.clock`)),this.clockV),this.runBox=Q(`div`,{class:`hud-run glass hidden`}),this.profileSvg=lm(`svg`,{viewBox:`0 0 200 50`,preserveAspectRatio:`none`}),this.marker=lm(`circle`,{r:3.4,fill:`#E63B2E`,stroke:`#fff`,"stroke-width":1.2}),this.ghostMarker=lm(`circle`,{r:2.6,fill:`#9fd0ff`,stroke:`#fff`,"stroke-width":.8,opacity:0}),this.profileBox=Q(`div`,{class:`hud-profile glass hidden`},this.profileSvg),this.splits=Q(`div`,{class:`splits`}),this.promptEl=Q(`div`,{class:`prompt glass hidden`}),this.toasts=Q(`div`,{class:`toasts`}),this.el=Q(`div`,{id:`hud`},this.speedBox,Q(`div`,{class:`hud-top`},this.timerChip,this.clockChip,this.scoreChip),this.starsEl,this.balanceEl,this.runBox,this.profileBox,this.splits,this.promptEl,this.toasts)}showSkiing(e){this.speedBox.classList.toggle(`hidden`,!e),this.profileBox.classList.toggle(`hidden`,!e||!this.profileRoute),this.runBox.classList.toggle(`hidden`,!e||!this.profileRoute)}setSpeed(e){let t=Math.round(this.imperial?e*2.23694:e*3.6);t!==this.lastSpeed&&(this.lastSpeed=t,this.speedV.textContent=String(t),this.speedU.textContent=this.imperial?$(`hud.speed.mph`):$(`hud.speed`))}setJumpCharge(e){this.jumpBox.classList.toggle(`hidden`,e===null),e!==null&&(this.jumpFill.style.width=`${Math.round(e*100)}%`,this.jumpBox.classList.toggle(`full`,e>=1))}setBalance(e){if(this.balanceEl.classList.toggle(`hidden`,e===null),e===null)return;let t=Math.max(0,Math.min(1,(e+1.5)/3));this.balanceDot.style.left=`${(t*100).toFixed(1)}%`,this.balanceEl.classList.toggle(`danger`,Math.abs(e)>.65)}setScore(e,t){this.scoreChip.classList.toggle(`hidden`,e===null),e!==null&&(this.scoreV.textContent=e.toLocaleString(`en-US`),this.scoreBest.textContent=`${$(`park.best`)} ${t.toLocaleString(`en-US`)}`)}showStars(e,t,n,r=0){let i=e===0?[Q(`span`,{class:`star red`},`★`)]:[1,2,3].map(t=>Q(`span`,{class:`star ${t<=e?`on`:``}`},`★`));this.starsEl.replaceChildren(Q(`div`,{class:`stars`},i),Q(`div`,{class:`jl`},t),n?Q(`div`,{class:`jt`},n):``,r>0?Q(`div`,{class:`jp`},`+${r.toLocaleString(`en-US`)}`):``),this.starsEl.classList.remove(`hidden`,`pop`),this.starsEl.offsetWidth,this.starsEl.classList.add(`pop`),clearTimeout(this.starsTimer),this.starsTimer=window.setTimeout(()=>this.starsEl.classList.add(`hidden`),2600)}setBoost(e,t){if(this.boostBox.classList.toggle(`hidden`,e===null),e===null)return;let n=Math.round(e*100);n!==this.lastBoost&&(this.lastBoost=n,this.boostFill.style.width=`${n}%`),this.boostBox.classList.toggle(`on`,t),this.boostBox.classList.toggle(`low`,e<.2)}setAlt(e){let t=Math.round(this.imperial?e*3.28084:e);t!==this.lastAlt&&(this.lastAlt=t,this.altV.textContent=`${t.toLocaleString(`en-US`)} ${this.imperial?$(`hud.alt.ft`):$(`hud.alt`)}`)}setTimer(e){this.timerChip.classList.toggle(`hidden`,e===null),e!==null&&(this.timerV.textContent=zp(e))}setClock(e,t=!1){this.clockChip.classList.toggle(`hidden`,e===null),this.clockChip.classList.toggle(`warn`,t),e!==null&&(this.clockV.textContent=e)}setRoute(e){if(e===this.profileRoute)return;if(this.profileRoute=e,this.profileSvg.replaceChildren(),!e){this.profileBox.classList.add(`hidden`),this.runBox.classList.add(`hidden`);return}let t=e.def,n=Math.round(e.length),r=Math.round(e.hs[0]-e.hs[e.n-1]);this.runBox.replaceChildren(Q(`div`,{class:`name`},Q(`span`,{class:`diff-dot ${t.difficulty}`}),$(t.nameKey)),Q(`div`,{class:`meta`},`${$(`diff.`+t.difficulty)} · ${Sm(n,this.imperial)} · ${Cm(r,this.imperial)}`));let i=1/0,a=-1/0;for(let t=0;t<e.n;t++)i=Math.min(i,e.hs[t]),a=Math.max(a,e.hs[t]);let o=[];for(let t=0;t<e.n;t+=4)o.push(`${(t/(e.n-1)*200).toFixed(1)},${(46-(e.hs[t]-i)/(a-i)*42).toFixed(1)}`);let s=lm(`path`,{d:`M0,50 L${o.join(` L`)} L200,50 Z`,fill:`rgba(255,255,255,0.12)`}),c=lm(`polyline`,{points:o.join(` `),fill:`none`,stroke:`#fff`,"stroke-width":1.4,"vector-effect":`non-scaling-stroke`});this.profileSvg.append(s,c,this.ghostMarker,this.marker),this.profileSvg._min=i,this.profileSvg._max=a}setProgress(e,t=null){let n=this.profileRoute;if(!n)return;let r=this.profileSvg,i=(e,t)=>{let i=Math.max(0,Math.min(1,t/n.length)),a=n.pointAt(t).h;e.setAttribute(`cx`,(i*200).toFixed(1)),e.setAttribute(`cy`,(46-(a-r._min)/(r._max-r._min)*42).toFixed(1))};i(this.marker,e),t===null?this.ghostMarker.setAttribute(`opacity`,`0`):(this.ghostMarker.setAttribute(`opacity`,`1`),i(this.ghostMarker,t))}showSplit(e,t,n){let r=n===null?null:Q(`span`,{class:`d ${n<=0?`good`:`bad`}`},zp(n,!0)),i=Q(`div`,{class:`split-pop glass`},Q(`span`,{class:`l`},e),Q(`span`,{class:`t`},zp(t)),r);this.splits.replaceChildren(i),setTimeout(()=>i.remove(),3200)}center(e,t=``,n=1600){this.centerEl?.remove(),clearTimeout(this.centerTimer);let r=Q(`div`,{class:`center-msg`},e,t?Q(`small`,null,t):null);this.el.appendChild(r),this.centerEl=r,n>0&&(this.centerTimer=window.setTimeout(()=>r.remove(),n))}clearCenter(){this.centerEl?.remove(),this.centerEl=null}prompt(e,t=``){let n=(e??``)+t;n!==this.promptKey&&(this.promptKey=n,this.promptEl.classList.toggle(`hidden`,!e),e&&this.promptEl.replaceChildren(t?Q(`span`,{class:`kc`},t):``,e))}toast(e,t=2200){let n=Q(`div`,{class:`toast glass`},e);for(this.toasts.appendChild(n);this.toasts.children.length>3;)this.toasts.firstChild?.remove();setTimeout(()=>n.remove(),t)}clearTransient(){this.splits.replaceChildren(),this.clearCenter(),this.prompt(null)}};function Sm(e,t){return t?`${(e/1609.34).toFixed(2)} mi`:e>=1e3?`${(e/1e3).toFixed(2)} km`:`${Math.round(e)} m`}function Cm(e,t){return t?`${Math.round(e*3.28084).toLocaleString(`en-US`)} ft`:`${Math.round(e)} m`}var wm=class{el;badge;nameEl;typeEl;fill;chair;stations;etaV;clockV;speedBtn;offBtn;skipBtn;lastMult=1;midName=``;constructor(e){this.nameEl=Q(`div`,{class:`name`}),this.typeEl=Q(`div`,{class:`type`}),this.fill=Q(`div`,{class:`fill`}),this.chair=Q(`div`,{class:`chair`}),this.stations=Q(`div`),this.etaV=Q(`div`,{class:`v`},`0:00`),this.clockV=Q(`div`,{class:`type num`,style:{fontSize:`15px`}}),this.speedBtn=Q(`button`,{class:`btn`,onclick:e.speed}),this.skipBtn=Q(`button`,{class:`btn primary`,onclick:e.skip}),this.offBtn=Q(`button`,{class:`btn`,onclick:e.getOff}),this.el=Q(`div`,{class:`lift-hud glass hidden`},Q(`div`,null,this.nameEl,this.typeEl,this.clockV),Q(`div`,{class:`eta`},Q(`div`,{class:`k`},$(`lift.eta`)),this.etaV),Q(`div`,{class:`track`},Q(`div`,{class:`rail`}),this.fill,this.stations,this.chair),Q(`div`,{class:`actions`},this.skipBtn,this.speedBtn,this.offBtn)),this.badge=Q(`div`,{class:`speed-badge hidden`},`1×`)}show(e){this.el.classList.toggle(`hidden`,!e),e||this.badge.classList.add(`hidden`)}setLift(e,t,n){this.nameEl.textContent=e,this.typeEl.textContent=t,this.stations.replaceChildren(...n.flatMap(e=>[Q(`div`,{class:`st`,style:{left:`calc(8px + (100% - 16px) * ${e.f})`}}),Q(`div`,{class:`stl`,style:{left:`calc(8px + (100% - 16px) * ${e.f})`}},e.label)]))}update(e,t,n,r,i,a,o){let s=Math.max(0,Math.min(1,e));this.fill.style.width=`calc((100% - 16px) * ${s})`,this.chair.style.left=`calc(8px + (100% - 16px) * ${s})`,this.etaV.textContent=Op(t),this.clockV.textContent=r,this.speedBtn.textContent=`${n}× (${o.speed})`,this.skipBtn.textContent=`${$(`lift.skip`)} (${o.skip})`,this.offBtn.classList.toggle(`hidden`,!i),this.offBtn.classList.toggle(`on`,a),this.offBtn.textContent=`${a?`✓ `+$(`lift.willgetoff`,{mid:this.midName}):$(`lift.getoff`,{mid:this.midName})} (${o.off})`,n!==this.lastMult&&(this.lastMult=n,this.badge.textContent=`${n}×`,this.badge.classList.toggle(`hidden`,n===1),this.badge.classList.remove(`bump`),this.badge.offsetWidth,this.badge.classList.add(`bump`))}},Tm=class{el;chip;input;ctx=`menu`;collapsed=!1;items;canGetOff=()=>!1;canBoost=()=>!0;canEmote=()=>!1;onToggle=()=>{};constructor(e){this.input=e,this.el=Q(`div`,{id:`board`,class:`glass ctx-menu`}),this.chip=Q(`button`,{id:`boardChip`,class:`glass hidden ctx-menu`,onclick:()=>this.toggle()},$(`board.chip`)),this.items={skiing:[{actions:[`left`,`right`],label:`key.carve`},{actions:[`push`],label:`key.push`},{actions:[`brake`],label:`key.brake`},{actions:[`tuck`],label:`key.tuck`},{actions:[`jump`],label:`key.jump`},{actions:[`boost`],label:`key.boost`},{actions:[],label:`key.flips`,special:`flips`},{actions:[],label:`key.tricks`,special:`tricks`},{actions:[],label:`key.emotes`,special:`emotes`,dim:()=>!this.canEmote()},{actions:[`respawn`],label:`key.respawn`},{actions:[`restart`],label:`key.restart`},{actions:[`camera`],label:`key.camera`},{actions:[`map`],label:`key.map`},{actions:[`photo`],label:`key.photo`},{actions:[`pause`],label:`key.pause`},{actions:[`music`],label:`key.music`},{actions:[`debug`],label:`key.debug`},{actions:[`board`],label:`key.board`}],lift:[{actions:[`liftSpeed`],label:`key.liftSpeed`},{actions:[`skip`],label:`key.skip`},{actions:[`getOff`],label:`key.getOff`,dim:()=>!this.canGetOff()},{actions:[`camera`],label:`key.camera`},{actions:[],label:`key.look`,special:`drag`},{actions:[`map`],label:`key.map`},{actions:[`photo`],label:`key.photo`},{actions:[`pause`],label:`key.pause`},{actions:[`music`],label:`key.music`},{actions:[`debug`],label:`key.debug`},{actions:[`board`],label:`key.board`}],menu:[{actions:[`up`,`down`],label:`key.navigate`},{actions:[`confirm`],label:`key.confirm`},{actions:[`back`],label:`key.back`},{actions:[`music`],label:`key.music`},{actions:[`debug`],label:`key.debug`},{actions:[`board`],label:`key.board`}],photo:[{actions:[],label:`key.photoMove`,special:`photoMove`},{actions:[`photoUp`,`photoDown`],label:`key.photoUpDown`},{actions:[`tuck`],label:`key.photoFast`},{actions:[],label:`key.look`,special:`drag`},{actions:[`photoSave`],label:`key.photoSave`},{actions:[`photo`,`back`],label:`key.photoExit`},{actions:[`board`],label:`key.board`}]},e.onAction(e=>this.flash(e)),e.onDeviceChange(()=>this.render())}setContext(e){e!==this.ctx&&(this.ctx=e,this.el.classList.toggle(`ctx-menu`,e===`menu`),this.chip.classList.toggle(`ctx-menu`,e===`menu`),this.render())}setCollapsed(e){this.collapsed=e,this.el.classList.toggle(`hidden`,e),this.chip.classList.toggle(`hidden`,!e)}toggle(){this.setCollapsed(!this.collapsed),this.onToggle(this.collapsed)}caps(e){let t=this.input.lastDevice===`pad`;if(e.special===`drag`)return[Q(`span`,{class:`kc`},t?`RS`:`🖱 drag`)];if(e.special===`flips`)return t?[Q(`span`,{class:`kc pad`},`RS ↓↑`),Q(`span`,{class:`kc pad`},`RS ↑↓`)]:[Q(`span`,{class:`kc`},`↓ ↑`),Q(`span`,{class:`kc`},`↑ ↓`)];if(e.special===`emotes`)return[`1`,`2`,`3`,`4`].map(e=>Q(`span`,{class:`kc`},e));if(e.special===`tricks`){if(t)return[Q(`span`,{class:`kc pad`},`LS`),Q(`span`,{class:`kc pad X`},`X`),Q(`span`,{class:`kc pad B`},`B`),Q(`span`,{class:`kc pad`},`RT`)];let e=this.input.bindings;return[e.left[0],e.right[0],e.push[0],e.brake[0],e.tuck[0]].map(e=>Q(`span`,{class:`kc`},qp(e)))}if(e.special===`photoMove`)return t?[Q(`span`,{class:`kc pad`},`LS`)]:[`push`,`left`,`brake`,`right`].map(e=>Q(`span`,{class:`kc`,"data-action":e},qp(this.input.bindings[e][0])));let n=[];if(t){if(e.actions.includes(`left`))return[Q(`span`,{class:`kc pad`},`LS ←→`)];if(e.actions.includes(`up`))return[Q(`span`,{class:`kc pad`},`D↑↓ / LS`)];for(let t of e.actions){let e=Kp[t]??[];if(e.length){let r=Gp[e[0]];n.push(Q(`span`,{class:`kc pad ${r}`,"data-action":t},r))}else t===`debug`&&n.push(Q(`span`,{class:`kc`,"data-action":t},`F3`))}return n}for(let t of e.actions){let e=this.input.bindings[t],r=[`left`,`right`,`push`,`brake`].includes(t)?2:1;for(let i=0;i<Math.min(r,e.length);i++)n.push(Q(`span`,{class:`kc`,"data-action":t,"data-code":e[i]},qp(e[i])))}return e.actions[0]===`pause`&&this.input.bindings.pause[1]&&n.push(Q(`span`,{class:`kc`,"data-action":`pause`},qp(this.input.bindings.pause[1]))),n}render(){let e=Q(`ul`,null,this.items[this.ctx].map(e=>Q(`li`,{style:e.dim&&e.dim()?{opacity:`0.4`}:void 0},Q(`span`,{class:`keys`},this.caps(e)),Q(`span`,{class:`lbl`},$(e.label)))));this.el.replaceChildren(Q(`div`,{class:`hd`},Q(`span`,null,Q(`b`,null,$(`board.title`)),` · `,Q(`span`,{class:`ctx`},$(`board.ctx.`+this.ctx))),Q(`button`,{onclick:()=>this.toggle(),title:`H`},$(`board.collapse`)+` (H)`)),e),this.chip.textContent=$(`board.chip`)}refreshDim(){this.ctx===`lift`&&this.render()}flash(e){this.el.querySelectorAll(`[data-action="${e}"]`).forEach(e=>{e.classList.add(`lit`),e.dataset.flash=`1`,setTimeout(()=>{delete e.dataset.flash,e.classList.remove(`lit`)},220)})}syncHeld(){this.collapsed||this.el.querySelectorAll(`[data-action]`).forEach(e=>{let t=e.dataset.action,n=e.dataset.code;(n&&!n.includes(`+`)?this.input.isKeyDown(n):this.input.held(t))?e.classList.add(`lit`):e.dataset.flash||e.classList.remove(`lit`)})}},Em={black:`#101214`,red:`#E63B2E`,blue:`#2A6FF0`,practice:`#7fb069`,park:`#2ecc71`},Dm=class{el;tilt;svgEl;player;runEls=new Map;x0=-760;z0=-1420;w=1600;d=2340;k;onHover=()=>{};onClick=()=>{};constructor(e,t,n=520){this.k=n/this.w;let r=Math.round(this.w*this.k),i=Math.round(this.d*this.k),a=Q(`canvas`,{width:r,height:i,style:{width:r+`px`,height:i+`px`}});this.paintRelief(a,e),this.svgEl=lm(`svg`,{viewBox:`0 0 ${r} ${i}`});let o=(e,t)=>`${((e-this.x0)*this.k).toFixed(1)},${((t-this.z0)*this.k).toFixed(1)}`;for(let e of t){let t=o(e.def.bottom[0],e.def.bottom[1]),n=o(e.def.top[0],e.def.top[1]);this.svgEl.append(lm(`polyline`,{points:`${t} ${n}`,stroke:`#15191b`,"stroke-width":2.2,"stroke-dasharray":`1 0`})),this.svgEl.append(lm(`polyline`,{points:`${t} ${n}`,stroke:`#fff`,"stroke-width":.8,"stroke-dasharray":`4 3`}))}for(let t of e.routes){if(!t.def.showOnMap)continue;let e=[];for(let n=0;n<t.n;n+=6)e.push(o(t.xs[n],t.zs[n]));e.push(o(t.xs[t.n-1],t.zs[t.n-1]));let n=Em[t.def.difficulty],r=lm(`polyline`,{points:e.join(` `),fill:`none`,stroke:`rgba(255,255,255,0.85)`,"stroke-width":8,"stroke-linecap":`round`,"stroke-linejoin":`round`}),i=lm(`polyline`,{points:e.join(` `),fill:`none`,stroke:n,"stroke-width":5,"stroke-linecap":`round`,"stroke-linejoin":`round`,class:`map-run`});t.def.difficulty===`blue`&&i.setAttribute(`stroke-dasharray`,`7 4`),i.addEventListener(`mouseenter`,()=>this.onHover(t.def.id)),i.addEventListener(`mouseleave`,()=>this.onHover(null)),i.addEventListener(`click`,()=>this.onClick(t.def.id));let a=lm(`polyline`,{points:e.join(` `),fill:`none`,stroke:`transparent`,"stroke-width":18,style:`cursor:pointer`});a.addEventListener(`mouseenter`,()=>this.onHover(t.def.id)),a.addEventListener(`mouseleave`,()=>this.onHover(null)),a.addEventListener(`click`,()=>this.onClick(t.def.id)),this.svgEl.append(r,i,a),this.runEls.set(t.def.id,i)}for(let e of t)for(let t of[e.def.bottom,e.def.top]){let[e,n]=o(t[0],t[1]).split(`,`).map(Number);this.svgEl.append(lm(`circle`,{cx:e,cy:n,r:4,fill:`#fff`,stroke:`#15191b`,"stroke-width":2}))}for(let t of g){let[n,i]=o(t.pos[0],t.pos[1]).split(`,`).map(Number);this.svgEl.append(lm(`rect`,{x:n-4,y:i-4,width:8,height:8,fill:`#E63B2E`,stroke:`#fff`,"stroke-width":1.5,rx:2}));let a=n>r*.62,s=lm(`text`,{x:a?n-9:n+9,y:i+4,class:`map-label`,"text-anchor":a?`end`:`start`});s.textContent=`${$(t.nameKey)} ${Math.round(e.hf.height(t.pos[0],t.pos[1]))} m`,this.svgEl.append(s)}for(let e of _){let[t,n]=o(e.pos[0],e.pos[1]).split(`,`).map(Number);if(n<0||n>i)continue;let r=lm(`text`,{x:t+10,y:n,class:`map-label`,"font-style":`italic`});r.textContent=$(e.key),this.svgEl.append(r)}this.player=lm(`g`,{}),this.player.append(lm(`circle`,{r:9,fill:`rgba(230,59,46,0.25)`}),lm(`path`,{d:`M0,-7 L5,5 L0,2 L-5,5 Z`,fill:`#E63B2E`,stroke:`#fff`,"stroke-width":1.5})),this.svgEl.append(this.player),this.tilt=Q(`div`,{class:`map-tilt`},a,this.svgEl),this.tilt.style.position=`relative`,this.tilt.style.width=r+`px`,this.tilt.style.height=i+`px`,this.el=Q(`div`,{class:`map-wrap`},this.tilt)}paintRelief(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height,a=n.createImageData(r,i),o=t.hf,s=this.w/r;for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=this.x0+t*s,i=this.z0+e*s,c=o.height(n,i),[l,u]=o.gradient(n,i,4),d=Math.sqrt(l*l+1+u*u),f=Math.max(0,(-l*-.6+.55-u*-.58)/d),m=o.pisteAt(n,i),h=o.surfaceAt(n,i)===3,g=236,_=241,v=250;if(h)g=196,_=186,v=172;else if(c<p.terrain.treeline-20&&m<.2){let e=Math.min(1,(p.terrain.treeline-20-c)/120);g=236-120*e,_=241-95*e,v=250-120*e}m>.3&&(g=250,_=252,v=255);let y=.55+f*.6,b=(e*r+t)*4;a.data[b]=Math.min(255,g*y),a.data[b+1]=Math.min(255,_*y),a.data[b+2]=Math.min(255,v*y*1.04),a.data[b+3]=255}n.putImageData(a,0,0),n.globalAlpha=.14,n.fillStyle=`#2b3a4a`;for(let e=0;e<i;e+=1)for(let t=0;t<r;t+=1){let r=this.x0+t*s,i=this.z0+e*s,a=Math.floor(o.height(r,i)/50),c=Math.floor(o.height(r+s,i)/50),l=Math.floor(o.height(r,i+s)/50);(a!==c||a!==l)&&n.fillRect(t,e,1,1)}n.globalAlpha=1}setPlayer(e,t,n,r=!0){this.player.style.display=r?``:`none`;let i=(e-this.x0)*this.k,a=(t-this.z0)*this.k,o=180-n*180/Math.PI;this.player.setAttribute(`transform`,`translate(${i.toFixed(1)},${a.toFixed(1)}) rotate(${o.toFixed(0)})`)}highlight(e){for(let[t,n]of this.runEls)n.classList.toggle(`hot`,t===e)}setFlat(e){this.tilt.classList.toggle(`flat`,e)}},Om=`button:not([disabled]):not(.hidden), .run-item, input[type=range]`,km=class{root;api;current=null;back=null;focusIdx=-1;mapCache=null;routeLengths={};isOpen=!1;constructor(e){this.api=e,this.root=Q(`div`,{style:{position:`absolute`,inset:`0`,pointerEvents:`none`}});for(let t of e.world.routes){let e=0;for(let n=15;n<t.n;n++)e=Math.max(e,Math.atan((t.hs[n-15]-t.hs[n])/30));this.routeLengths[t.def.id]={len:t.length,vert:t.hs[0]-t.hs[t.n-1],steep:e*180/Math.PI}}}show(e,t){this.close(),e.style.pointerEvents=`auto`,this.root.appendChild(e),this.current=e,this.back=t,this.focusIdx=-1,this.isOpen=!0}custom(e,t){this.show(e,t)}close(){this.current?.remove(),this.current=null,this.back=null,this.isOpen=!1}nav(e){if(!this.current)return!1;let t=Array.from(this.current.querySelectorAll(Om)).filter(e=>e.offsetParent!==null);if(e===`back`)return this.back?(this.api.click(),this.back(),!0):!1;if(!t.length)return!1;if(e===`confirm`)return this.focusIdx<0?!1:(t[this.focusIdx]?.click(),!0);t.forEach(e=>e.classList.remove(`focus`)),this.focusIdx=e===`down`?(this.focusIdx+1)%t.length:(this.focusIdx-1+t.length)%t.length;let n=t[this.focusIdx];return n.classList.add(`focus`),n.focus({preventScroll:!1}),n.dispatchEvent(new Event(`mouseenter`)),this.api.click(),!0}title(e,t){let n=this.api,r=(e,t,r)=>Q(`button`,{class:`mode-btn`,onclick:()=>{n.click(),r()}},Q(`span`,{class:`t`},$(e)),Q(`span`,{class:`d`},$(t)),Q(`span`,{class:`arrow`},`›`)),i=Q(`div`,{id:`title`},Q(`div`,{class:`hero`},Q(`div`,{class:`logo`},Q(`span`,{class:`big`},`SCH`,Q(`span`,null,`U`),`SS`),Q(`span`,{class:`small`},p.name.replace(`Madonna di `,``))),Q(`div`,{class:`tag`},`${p.flag} ${p.region}`),Q(`div`,{class:`modes`},r(`menu.freeride`,`menu.freeride.desc`,n.startFreeRide),r(`menu.timetrial`,`menu.timetrial.desc`,()=>this.runSelect(()=>this.title(e,t))),r(`menu.daily`,`menu.daily.desc`,()=>this.daily(()=>this.title(e,t))),r(`menu.park`,`menu.park.desc`,n.startPark),r(`menu.mp`,`menu.mp.desc`,n.startMultiplayer)),Q(`div`,{class:`pickers`},Q(`div`,{class:`picker`},Q(`span`,{class:`pk`},$(`menu.resort`)),f.map(e=>Q(`button`,{class:`chip ${e.id===p.id?`on`:``}`,title:`${e.name}, ${e.country}`,onclick:()=>{n.click(),e.id!==p.id&&n.setResort(e.id)}},`${e.flag} ${e.name}`))),Q(`div`,{class:`picker`},Q(`span`,{class:`pk`},$(`menu.skier`)),[`slim`,`classic`,`big`].map(r=>Q(`button`,{class:`chip ${n.settings.build===r?`on`:``}`,onclick:()=>{n.click(),n.setBuild(r),this.title(e,t)}},$(`build.`+r))))),Q(`div`,null,Q(`button`,{class:`btn ghost`,style:{fontSize:`13px`},onclick:()=>{n.click(),n.startSchool()}},`⛷ `+$(`menu.school`)))),Q(`div`,{class:`corner`},Q(`button`,{class:`icon-btn`,title:$(`menu.stats`),"aria-label":$(`menu.stats`),html:um.stats,onclick:()=>{n.click(),t()}}),Q(`button`,{class:`icon-btn`,title:$(`menu.settings`),"aria-label":$(`menu.settings`),html:um.settings,onclick:()=>{n.click(),e()}})),Q(`div`,{class:`foot`},Q(`span`,null,$(`app.disclaimer`))));this.show(i,null)}runSelect(e){let t=this.api,n=this.map();n.setFlat(!1),n.setPlayer(0,0,0,!1);let r=Q(`div`,{class:`run-card glass`}),i=tm.bests(),a=e=>{let a=m.find(t=>t.id===(e??`olimpia`)),o=this.routeLengths[a.id],s=i[S(a.id)],c=t.settings.units===`imperial`;r.replaceChildren(Q(`div`,{class:`diff`},Q(`span`,{class:`diff-dot ${a.difficulty}`}),$(`diff.`+a.difficulty)),Q(`h3`,null,$(a.nameKey)),Q(`div`,{class:`stat-grid`},Am($(`run.length`),Sm(o.len,c)),Am($(`run.vertical`),Cm(o.vert,c)),Am($(`run.steep`),`${Math.round(o.steep)}°`),Am($(`run.best`),s?zp(s.time):`—`)),a.timing?Q(`div`,{class:`diff`,style:{marginBottom:`12px`}},`${$(`tt.targets`)}: 🥇 ${zp(a.timing.medals.gold)} · 🥈 ${zp(a.timing.medals.silver)} · 🥉 ${zp(a.timing.medals.bronze)}`):``,Q(`button`,{class:`btn primary`,style:{width:`100%`},onclick:()=>{t.click(),t.startTimeTrial(a.id)}},$(`menu.start`))),n.highlight(a.id)},o=Q(`div`,{class:`run-list`},m.filter(e=>e.showOnMap&&e.timing).map(e=>Q(`button`,{class:`run-item`,onmouseenter:()=>a(e.id),onclick:()=>{t.click(),t.startTimeTrial(e.id)}},Q(`span`,null,Q(`span`,{class:`diff-dot ${e.difficulty}`}),$(e.nameKey)),Q(`small`,null,i[S(e.id)]?zp(i[S(e.id)].time):$(`run.none`)))));n.onHover=e=>e&&a(e),n.onClick=e=>{t.click(),t.startTimeTrial(e)},a(`olimpia`);let s=Q(`div`,{class:`screen dim`},Q(`div`,{class:`row map-overlay`,style:{alignItems:`center`,justifyContent:`center`}},n.el,Q(`div`,{class:`col`},Q(`div`,{class:`panel glass`,style:{minWidth:`300px`,padding:`20px 22px`}},Q(`h2`,null,$(`run.select`)),Q(`p`,{class:`sub`},$(`run.select.hint`)),o,Q(`button`,{class:`btn ghost`,style:{marginTop:`14px`},onclick:()=>{t.click(),e()}},`‹ `+$(`menu.back`))),r)));this.show(s,e)}map(){return this.mapCache||=new Dm(this.api.world,this.api.lifts,Math.max(260,Math.min(520,Math.round(window.innerHeight*.8/1.46),Math.round(window.innerWidth*.5)))),this.mapCache}mapOverlay(e,t,n,r){let i=this.map();i.setFlat(!0),i.highlight(null),i.onHover=()=>{},i.onClick=()=>{},i.setPlayer(e,t,n,!0);let a=Q(`div`,{class:`panel glass`,style:{minWidth:`240px`}},Q(`h2`,null,$(`map.title`)),Q(`div`,{class:`col`,style:{fontSize:`14px`,gap:`8px`,marginTop:`10px`}},m.filter(e=>e.showOnMap).map(e=>Q(`div`,null,Q(`span`,{class:`diff-dot ${e.difficulty}`}),$(e.nameKey),Q(`div`,{style:{color:`var(--muted)`,fontSize:`12px`,marginLeft:`18px`}},$(`diff.`+e.difficulty)))),Q(`div`,null,`┄ `,$(`map.lift`)),this.api.lifts.map(e=>Q(`div`,{style:{color:`var(--muted)`,fontSize:`12px`}},`${$(e.def.nameKey)} · ${$(e.def.typeKey)}`)),Q(`div`,null,Q(`span`,{style:{color:`var(--accent)`}},`▲ `),$(`map.you`))),Q(`button`,{class:`btn`,style:{marginTop:`16px`},onclick:()=>{this.api.click(),r()}},`${$(`map.close`)} (M)`)),o=Q(`div`,{class:`screen dim`},Q(`div`,{class:`row map-overlay`,style:{alignItems:`center`,justifyContent:`center`}},i.el,a));this.show(o,r)}daily(e){let t=this.api,n=t.dailySpec(),r=tm.daily(S(n.date)),i=Math.floor(n.minutes/60),o=String(n.minutes%60).padStart(2,`0`),s=m.find(e=>e.id===n.route),c=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass`,style:{width:`min(560px, 94vw)`}},Q(`h2`,null,$(`daily.title`)),Q(`p`,{class:`sub`},$(`daily.date`,{d:n.date})),Q(`div`,{class:`stat-grid`},Am($(`daily.conditions`),$(a[n.weather].nameKey)),Am($(`daily.time`),`${i}:${o}`),Am($(`daily.run`),$(s.nameKey)),Am($(`daily.start`),$(`daily.gate.`+n.gate))),Q(`h3`,{style:{margin:`10px 0 6px`,fontSize:`14px`,color:`var(--muted)`}},$(`daily.board`)),Nm(r),Q(`div`,{class:`row`,style:{marginTop:`18px`}},Q(`button`,{class:`btn primary`,onclick:()=>{t.click(),t.startDaily()}},$(`menu.start`)),Q(`button`,{class:`btn ghost`,onclick:()=>{t.click(),e()}},$(`menu.back`)))));this.show(c,e)}pause(e){let t=this.api,n=(e,n,r=!1)=>Q(`button`,{class:`btn ${r?`primary`:``}`,onclick:()=>{t.click(),n()}},e),r=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass`,style:{width:`360px`}},Q(`h2`,null,$(`menu.paused`)),e.online?Q(`p`,{class:`sub`},$(`mp.pauseNote`)):null,Q(`div`,{class:`col`,style:{marginTop:`16px`}},n($(`menu.resume`),e.resume,!0),e.restart?n($(`menu.restart`),e.restart):null,e.map?n($(`menu.map`),e.map):null,e.giveUp?n($(`mp.giveUp`),e.giveUp):null,n($(`menu.settings`),e.settings),e.endDay?n($(`menu.endday`),e.endDay):null,n($(`menu.quit`),e.quit))));this.show(r,e.resume)}settings(e,t=`graphics`){let n=this.api,r=n.settings,i=()=>{n.applySettings(),this.settings(e,t)},a=(e,t,r)=>Q(`div`,{class:`seg`},e.map(([e,a])=>Q(`button`,{class:e===t?`on`:``,onclick:()=>{n.click(),r(e),i()}},a))),o=(e,t,r,i,a)=>{let o=Q(`input`,{type:`range`,min:t,max:r,step:i,value:e});return o.addEventListener(`input`,()=>{a(Number(o.value)),n.applySettings()}),o.addEventListener(`keydown`,e=>e.stopPropagation()),o},s=(e,t)=>Q(`div`,{class:`set-row`},Q(`span`,null,e),t),c=(e,t)=>a([[!0,$(`settings.on`)],[!1,$(`settings.off`)]],e,t),l;if(t===`graphics`){let e=r.qualityAuto?`auto`:r.quality;l=Q(`div`,null,s($(`settings.quality`),a([[`auto`,$(`settings.auto`)],[`low`,$(`settings.low`)],[`medium`,$(`settings.medium`)],[`high`,$(`settings.high`)],[`ultra`,$(`settings.ultra`)]],e,e=>{e===`auto`?r.qualityAuto=!0:(r.qualityAuto=!1,r.quality=e)})),s(`${$(`settings.fov`)} (${r.fov}°)`,o(r.fov,55,95,1,e=>{r.fov=e})),s($(`settings.units`),a([[`metric`,$(`settings.metric`)],[`imperial`,$(`settings.imperial`)]],r.units,e=>{r.units=e})),s($(`settings.reduceMotion`),c(r.reduceMotion,e=>{r.reduceMotion=e})))}else if(t===`audio`)l=Q(`div`,null,s($(`settings.master`),o(r.master,0,1,.05,e=>{r.master=e})),s($(`settings.sfx`),o(r.sfx,0,1,.05,e=>{r.sfx=e})),s($(`settings.ambience`),o(r.ambience,0,1,.05,e=>{r.ambience=e})),s($(`settings.music`),o(r.music,0,1,.05,e=>{r.music=e})),s($(`settings.musicOn`)+` (N)`,c(r.musicOn,e=>{r.musicOn=e})));else if(t===`gameplay`){let e=Q(`input`,{type:`text`,value:r.playerName,maxlength:16,placeholder:$(`daily.you`)});e.addEventListener(`change`,()=>{r.playerName=e.value.trim().slice(0,16),n.applySettings()}),l=Q(`div`,null,s($(`settings.autoSkip`),c(r.autoSkipLifts,e=>{r.autoSkipLifts=e})),s($(`settings.dayPace`),a([[1,$(`settings.pace.1`)],[3,$(`settings.pace.3`)],[6,$(`settings.pace.6`)]],r.dayPace,e=>{r.dayPace=e})),s($(`settings.weather`),a([[`bluebird`,$(`weather.bluebird`)],[`snow`,$(`weather.snow`)],[`fog`,$(`weather.fog`)],[`random`,$(`weather.random`)]],r.weather,e=>{r.weather=e})),s($(`settings.name`),e))}else if(t===`controls`){let t=n.input;l=Q(`div`,null,Q(`p`,{class:`sub`},$(`settings.rebind`)),Up.map(i=>{let a=Q(`button`,{class:`bind-btn`},t.bindings[i].map(qp).join(` / `));return a.addEventListener(`click`,()=>{n.click(),a.classList.add(`wait`),a.textContent=$(`settings.press`),t.captureNextKey(a=>{if(a){let e=t.bindings[i].filter(e=>e!==a).slice(0,1);t.setBinding(i,[a,...e]),r.bindings[i]=t.bindings[i],n.applySettings()}this.settings(e,`controls`)})}),s($(`key.`+(i===`left`||i===`right`?`carve`:i))+(i===`left`?` ←`:i===`right`?` →`:``),a)}),Q(`div`,{class:`row`,style:{marginTop:`14px`}},Q(`button`,{class:`btn`,onclick:()=>{n.click();for(let e of Object.keys(Hp))t.setBinding(e,[...Hp[e]]);r.bindings={},i()}},$(`settings.resetKeys`))))}else l=Q(`div`,null,s($(`settings.language`),a([[`en`,`English`],[`pl`,`Polski`],[`it`,`Italiano`]],r.lang,e=>{r.lang=e,bm(e)})));let u=[`graphics`,`audio`,`gameplay`,`controls`,`language`],d={graphics:`settings.graphics`,audio:`settings.audio`,gameplay:`settings.gameplay`,controls:`settings.controls`,language:`settings.language`},f=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass settings`},Q(`h2`,null,$(`settings.title`)),Q(`div`,{class:`tabs`},u.map(r=>Q(`button`,{class:r===t?`on`:``,onclick:()=>{n.click(),this.settings(e,r)}},$(d[r])))),l,Q(`div`,{class:`row`,style:{marginTop:`18px`}},Q(`button`,{class:`btn primary`,onclick:()=>{n.click(),e()}},$(`menu.back`)))));this.show(f,e)}stats(e){let t=this.api,n=tm.stats(),r=tm.bests(),i=t.settings.units===`imperial`,a=tm.lastProfile(),o=Q(`canvas`,{class:`profile-chart`,width:1200,height:400}),s=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass summary-card`},Q(`h2`,null,$(`stats.title`)),Q(`p`,{class:`sub`},$(`stats.lifetime`)),Q(`div`,{class:`summary-grid`},Am($(`stats.days`),String(n.days)),Am($(`summary.runs`),String(n.runs)),Am($(`summary.vertical`),Cm(n.vertical,i)),Am($(`summary.distance`),Sm(n.distance,i)),Am($(`summary.topspeed`),i?`${Math.round(n.topSpeed*2.237)} mph`:`${Math.round(n.topSpeed*3.6)} km/h`),Am($(`summary.crashes`),String(n.crashes)),Am($(`summary.skitime`),jm(n.skiTime)),Am($(`summary.lifttime`),jm(n.liftTime)),Am($(`summary.air`),`${n.airTime.toFixed(1)} s`),Am(`${$(`menu.park`)} · ${$(`park.best`)}`,(r[S(`park.score`)]?.time??0).toLocaleString(`en-US`))),Q(`h3`,{style:{fontSize:`14px`,color:`var(--muted)`,margin:`0 0 8px`}},$(`stats.besttimes`)),Q(`table`,{class:`table`},m.filter(e=>e.showOnMap&&e.timing).map(e=>{let t=r[S(e.id)],n=t&&e.timing?Rp(t.time,e.timing.medals):null;return Q(`tr`,null,Q(`td`,null,Q(`span`,{class:`diff-dot ${e.difficulty}`}),$(e.nameKey)),Q(`td`,null,n?Mm(n):``),Q(`td`,{class:`r`},t?zp(t.time):`—`))})),Q(`h3`,{style:{fontSize:`14px`,color:`var(--muted)`,margin:`18px 0 8px`}},$(`stats.lastrun`)),a.length>2?o:Q(`p`,{class:`sub`},$(`stats.norun`)),a.length>2?Q(`div`,{class:`row`,style:{alignItems:`center`,fontSize:`12px`,color:`var(--muted)`,marginTop:`6px`}},$(`stats.slow`),Q(`span`,{class:`legend-grad`}),$(`stats.fast`)):null,Q(`div`,{class:`row`,style:{marginTop:`18px`,justifyContent:`space-between`}},Q(`button`,{class:`btn primary`,onclick:()=>{t.click(),e()}},$(`menu.back`)),Q(`button`,{class:`btn ghost`,style:{fontSize:`12px`},onclick:()=>{if(confirm($(`stats.reset.confirm`))){try{Object.keys(localStorage).filter(e=>e.startsWith(`schuss.cortina.`)&&!e.endsWith(`settings`)).forEach(e=>localStorage.removeItem(e))}catch{}this.stats(e)}}},$(`stats.reset`)))));this.show(s,e),a.length>2&&requestAnimationFrame(()=>Pm(o,a,i))}summary(e,t,n){let r=this.api,i=r.settings.units===`imperial`,a=e.skiTime+e.liftTime||1,o=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass summary-card`},Q(`h2`,null,$(`summary.title`)),Q(`p`,{class:`sub`},$(`summary.sub`)),Q(`div`,{class:`summary-grid`},Am($(`summary.runs`),String(e.runs)),Am($(`summary.vertical`),Cm(e.vertical,i)),Am($(`summary.distance`),Sm(e.distance,i)),Am($(`summary.topspeed`),i?`${Math.round(e.topSpeed*2.237)} mph`:`${Math.round(e.topSpeed*3.6)} km/h`),Am($(`summary.crashes`),String(e.crashes)),Am($(`summary.bestrun`),isFinite(e.bestOlimpia)?zp(e.bestOlimpia):`—`)),Q(`div`,{style:{fontSize:`13px`,fontWeight:`700`}},Q(`div`,{class:`row`,style:{justifyContent:`space-between`}},Q(`span`,null,`⛷ ${$(`summary.skitime`)} ${jm(e.skiTime)}`),Q(`span`,null,`🚡 ${$(`summary.lifttime`)} ${jm(e.liftTime)}`)),Q(`div`,{class:`splitbar`},Q(`i`,{style:{width:`${e.skiTime/a*100}%`,background:`var(--accent)`}}),Q(`i`,{style:{width:`${e.liftTime/a*100}%`,background:`var(--blue)`}}))),Q(`div`,{class:`row`,style:{marginTop:`20px`}},Q(`button`,{class:`btn primary`,onclick:()=>{r.click(),t()}},$(`menu.newday`)),Q(`button`,{class:`btn`,onclick:()=>{r.click(),n()}},$(`menu.title`)))));this.show(o,n)}results(e,t,n,r){let i=this.api,a=Rp(e.time,e.medals),o=e.bestBefore,s=m.find(t=>t.id===e.route),c=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass`,style:{width:`min(620px, 94vw)`}},Q(`h2`,null,e.daily?$(`daily.title`):$(`tt.results`)),Q(`p`,{class:`sub`},`${$(s.nameKey)} · ${e.isBest?$(`hud.newbest`):$(`hud.improve`)}`),Q(`div`,{class:`row`,style:{alignItems:`center`,gap:`22px`}},Q(`div`,{class:`medal ${a??`none`}`},a===`record`?`🏆`:a?$(`tt.medal.`+a):`—`),Q(`div`,null,Q(`div`,{class:`k`,style:{fontSize:`11px`,color:`var(--muted)`,letterSpacing:`0.15em`,textTransform:`uppercase`,fontWeight:`700`}},$(`tt.yourtime`)),Q(`div`,{class:`big-time`},zp(e.time)),Q(`div`,{style:{fontSize:`14px`,color:`var(--muted)`}},$(a?`tt.medal.`+a:`tt.medal.none`),e.penalty>0?` · ${$(`tt.penalty`)} +${e.penalty.toFixed(0)} s (${e.missed})`:``,o?` · ${$(`tt.best`)} ${zp(o.time)}`:``))),e.splits.length?Q(`table`,{class:`table`,style:{marginTop:`16px`}},Q(`tr`,null,Q(`th`,null,$(`tt.splits`)),Q(`th`,{class:`r`},$(`hud.time`)),Q(`th`,{class:`r`},`Δ`)),e.splits.map((e,t)=>{let n=o?.splits?.[t],r=n!==void 0&&isFinite(n)&&isFinite(e)?e-n:null;return Q(`tr`,null,Q(`td`,null,`${$(`hud.split`)} ${t+1}`),Q(`td`,{class:`r`},zp(e)),Q(`td`,{class:`r ${r===null?``:r<=0?`good`:`bad`}`},r===null?`—`:zp(r,!0)))})):null,Q(`div`,{class:`diff`,style:{marginTop:`12px`,fontSize:`13px`,color:`var(--muted)`}},`${$(`tt.targets`)}: ${$(`tt.medal.record`)} ${zp(e.medals.record)} · 🥇 ${zp(e.medals.gold)} · 🥈 ${zp(e.medals.silver)} · 🥉 ${zp(e.medals.bronze)}`),e.daily?Q(`div`,null,Q(`h3`,{style:{fontSize:`14px`,color:`var(--muted)`,margin:`16px 0 6px`}},$(`daily.board`)),Nm(e.daily.board,e.daily.myAt)):null,Q(`div`,{class:`row`,style:{marginTop:`20px`}},Q(`button`,{class:`btn primary`,onclick:()=>{i.click(),t()}},`${$(`menu.retry`)} (Enter)`),e.daily?null:Q(`button`,{class:`btn`,onclick:()=>{i.click(),n()}},$(`run.select`)),Q(`button`,{class:`btn ghost`,onclick:()=>{i.click(),r()}},$(`menu.title`)))));this.show(c,r)}photo(e,t){let n=this.api,r=(e,t,n,r,i,a,o)=>{let s=Q(`span`,{class:`num`,style:{color:`#fff`}},o(i)),c=Q(`input`,{type:`range`,min:t,max:n,step:r,value:i});return c.addEventListener(`input`,()=>{a(Number(c.value)),s.textContent=o(Number(c.value))}),c.addEventListener(`keydown`,e=>e.stopPropagation()),Q(`label`,null,Q(`span`,{class:`row`,style:{justifyContent:`space-between`}},e,s),c)},i=Q(`div`,{class:`photo-panel glass`},Q(`b`,{style:{fontFamily:`var(--cond)`,fontSize:`22px`,textTransform:`uppercase`}},$(`photo.title`)),r($(`photo.time`),420,1080,5,e.minutes,t.time,e=>`${Math.floor(e/60)}:${String(Math.round(e%60)).padStart(2,`0`)}`),Q(`label`,null,$(`photo.weather`),Q(`div`,{class:`seg`},[`bluebird`,`snow`,`fog`].map(r=>Q(`button`,{class:e.weather===r?`on`:``,onclick:i=>{n.click(),e.weather=r,t.weather(r),i.currentTarget.parentElement.querySelectorAll(`button`).forEach(e=>e.classList.remove(`on`)),i.currentTarget.classList.add(`on`)}},$(`weather.`+r))))),r($(`photo.focus`),2,200,1,e.focus,t.focus,e=>`${e} m`),r($(`photo.aperture`),0,10,.5,e.aperture,t.aperture,e=>e.toFixed(1)),Q(`div`,{class:`row`},Q(`button`,{class:`btn primary`,onclick:()=>{n.click(),t.save()}},`${$(`photo.save`)} (Enter)`),Q(`button`,{class:`btn`,onclick:()=>{n.click(),t.exit()}},`${$(`photo.exit`)} (V)`)));this.show(i,t.exit)}};function Am(e,t){return Q(`div`,{class:`stat`},Q(`div`,{class:`k`},e),Q(`div`,{class:`v`},t))}function jm(e){let t=Math.round(e/60);return t>=60?`${Math.floor(t/60)} h ${t%60} min`:`${t} min`}function Mm(e){return e===`record`?`🏆`:e===`gold`?`🥇`:e===`silver`?`🥈`:e===`bronze`?`🥉`:``}function Nm(e,t=-1){return e.length?Q(`table`,{class:`table`},[...e].sort((e,t)=>e.time-t.time).slice(0,10).map((e,n)=>Q(`tr`,{style:e.at===t?{background:`rgba(230,59,46,0.18)`}:void 0},Q(`td`,null,`${n+1}.`),Q(`td`,null,e.name||$(`daily.you`)),Q(`td`,{style:{color:`var(--muted)`,fontSize:`12px`}},new Date(e.at).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})),Q(`td`,{class:`r`},zp(e.time))))):Q(`p`,{class:`sub`},$(`daily.empty`))}function Pm(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height;r.clearRect(0,0,i,a);let o=t[t.length-1].d||1,s=1/0,c=-1/0,l=1;for(let e of t)s=Math.min(s,e.alt),c=Math.max(c,e.alt),l=Math.max(l,e.speed);let u=e=>46+e/o*(i-92),d=e=>a-46-(e-s)/(c-s||1)*(a-92);r.beginPath(),r.moveTo(u(0),a-46);for(let e of t)r.lineTo(u(e.d),d(e.alt));r.lineTo(u(o),a-46),r.closePath(),r.fillStyle=`rgba(255,255,255,0.06)`,r.fill();let f=e=>{let t=Math.min(1,e/l),n=[[42,111,240],[46,204,113],[242,201,76],[230,59,46]],r=t*(n.length-1),i=Math.min(n.length-2,Math.floor(r)),a=r-i,o=n[i],s=n[i+1];return`rgb(${o.map((e,t)=>Math.round(e+(s[t]-e)*a)).join(`,`)})`};r.lineWidth=5,r.lineCap=`round`;for(let e=1;e<t.length;e++)r.strokeStyle=f(t[e].speed),r.beginPath(),r.moveTo(u(t[e-1].d),d(t[e-1].alt)),r.lineTo(u(t[e].d),d(t[e].alt)),r.stroke();r.fillStyle=`rgba(255,255,255,0.65)`,r.font=`22px Manrope, sans-serif`;let p=n?3.28084:1;r.fillText(`${Math.round(c*p)} ${n?`ft`:`m`}`,6,d(c)+8),r.fillText(`${Math.round(s*p)} ${n?`ft`:`m`}`,6,d(s)),r.fillText(n?`${(o/1609).toFixed(2)} mi`:`${(o/1e3).toFixed(2)} km`,i-46-70,a-12);let m=t.reduce((e,t)=>t.speed>e.speed?t:e);r.fillStyle=`#fff`,r.beginPath(),r.arc(u(m.d),d(m.alt),7,0,Math.PI*2),r.fill(),r.fillText(n?`${Math.round(m.speed*2.237)} mph`:`${Math.round(m.speed*3.6)} km/h`,u(m.d)+12,d(m.alt)-10)}var Fm=`modulepreload`,Im=function(e,t){return new URL(e,t).href},Lm={},Rm={},zm=function(e){return e.pathname.endsWith(`.css`)},Bm=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Vm=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Im(t,n);let r=s(t),i=zm(r);return Bm(Lm,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Rm[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Fm,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Rm[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Rm[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Hm=`schuss-mp-v1-`,Um=null;function Wm(){return Um??=Vm(()=>import(`./bundler-AcdUAajb.js`).then(e=>e.Peer),[],import.meta.url),Um}var Gm=class{code;isHost;ev;peer=null;conns=new Map;closed=!1;retry=0;timer=0;constructor(e,t,n){this.code=e,this.isHost=t,this.ev=n,this.boot()}async boot(){let e;try{e=await Wm()}catch{this.ev.onProblem(`network`,`peerjs`);return}if(this.closed)return;let t=this.isHost?new e(Hm+this.code,{debug:0}):new e({debug:0});this.peer=t,t.on(`open`,()=>{this.retry=0,this.isHost||this.dial()}),t.on(`connection`,e=>{if(!this.isHost)return e.close();this.adopt(e)}),t.on(`disconnected`,()=>{!this.closed&&!t.destroyed&&setTimeout(()=>!this.closed&&!t.destroyed&&t.reconnect(),1500)}),t.on(`error`,e=>{let n=e.type??``;this.closed||(n===`unavailable-id`?(t.destroy(),this.retry++,this.retry>12?this.ev.onProblem(`taken`):this.timer=window.setTimeout(()=>void this.boot(),1500)):n===`peer-unavailable`?(this.retry++,this.retry===6&&this.ev.onProblem(`no-room`),this.timer=window.setTimeout(()=>this.dial(),1500)):n===`browser-incompatible`?this.ev.onProblem(`unsupported`):(n===`network`||n===`server-error`||n===`socket-error`||n===`socket-closed`)&&(this.ev.onProblem(`network`,n),t.destroy(),this.timer=window.setTimeout(()=>void this.boot(),3e3)))})}dial(){if(this.closed||!this.peer||this.peer.destroyed||this.peer.disconnected||this.conns.size)return;let e=this.peer.connect(Hm+this.code,{serialization:`json`,reliable:!0});this.adopt(e,`host`),window.setTimeout(()=>{!this.closed&&!e.open&&this.conns.get(`host`)===e&&(this.conns.delete(`host`),e.close(),this.dial())},6e3)}adopt(e,t){let n=t??e.peer,r=this.conns.get(n);r&&r!==e&&r.close(),this.conns.set(n,e),e.on(`open`,()=>this.ev.onLink(n)),e.on(`data`,e=>{e&&typeof e==`object`&&typeof e.k==`string`&&this.ev.onMessage(n,e)});let i=()=>{this.conns.get(n)===e&&(this.conns.delete(n),this.ev.onLinkClosed(n),!this.isHost&&!this.closed&&(this.timer=window.setTimeout(()=>this.dial(),1e3)))};e.on(`close`,i),e.on(`error`,i)}drop(e){let t=this.conns.get(e);t&&t.close()}send(e,t){let n=this.conns.get(e);if(n?.open)try{n.send(t)}catch{}}links(){return[...this.conns.entries()].filter(([,e])=>e.open).map(([e])=>e)}close(){this.closed=!0,clearTimeout(this.timer);for(let e of this.conns.values())e.close();this.conns.clear(),this.peer?.destroy()}},Km=class{isHost;ev;ch;me=Math.random().toString(36).slice(2,10);open=new Map;hostLink=``;timer=0;closed=!1;constructor(e,t,n){if(this.isHost=t,this.ev=n,this.ch=new BroadcastChannel(Hm+e),this.ch.onmessage=e=>this.recv(e.data),t){let e=!1;this.post({from:this.me,t:`probe`});let t=t=>{t.data.t===`here`&&(e=!0)};this.ch.addEventListener(`message`,t),setTimeout(()=>{this.ch.removeEventListener(`message`,t),e&&this.ev.onProblem(`taken`)},250)}else{let e=()=>{this.closed||(this.hostLink||this.post({from:this.me,t:`knock`}),this.timer=window.setTimeout(e,800))};e()}}post(e){this.closed||this.ch.postMessage(e)}recv(e){this.closed||e.from===this.me||e.to&&e.to!==this.me||(this.isHost?e.t===`probe`?this.post({from:this.me,t:`here`}):e.t===`knock`?(this.post({from:this.me,to:e.from,t:`welcome`}),this.open.has(e.from)||(this.open.set(e.from,1),this.ev.onLink(e.from))):e.t===`msg`&&e.m?this.open.has(e.from)?this.ev.onMessage(e.from,e.m):this.post({from:this.me,to:e.from,t:`bye`}):e.t===`bye`&&this.open.delete(e.from)&&this.ev.onLinkClosed(e.from):e.t===`welcome`&&!this.hostLink?(this.hostLink=e.from,this.ev.onLink(`host`)):e.t===`msg`&&e.m&&e.from===this.hostLink?this.ev.onMessage(`host`,e.m):e.t===`bye`&&e.from===this.hostLink&&(this.hostLink=``,this.ev.onLinkClosed(`host`)))}drop(e){this.isHost?this.open.delete(e)&&this.ev.onLinkClosed(e):this.hostLink&&(this.hostLink=``,this.ev.onLinkClosed(`host`))}send(e,t){let n=this.isHost?e:this.hostLink;n&&this.post({from:this.me,to:n,t:`msg`,m:t})}links(){return this.isHost?[...this.open.keys()]:this.hostLink?[`host`]:[]}close(){this.post({from:this.me,t:`bye`}),this.closed=!0,clearTimeout(this.timer),this.ch.close()}};function qm(){return new URLSearchParams(location.search).get(`net`)===`local`||sessionStorage.getItem(`schuss.net`)===`local`}function Jm(e,t,n){return qm()?(sessionStorage.setItem(`schuss.net`,`local`),new Km(e,t,n)):new Gm(e,t,n)}var Ym=[`easy`,`normal`,`hard`,`boss`],Xm={easy:2,normal:3,hard:0,boss:7},Zm={easy:[`Bruno`,`Lotte`,`Pepe`,`Mila`],normal:[`Anja`,`Tomek`,`Giulia`,`Felix`],hard:[`Marco`,`Kasia`,`Lukas`,`Elsa`],boss:[`The Boss`]},Qm=e=>e===`pack`,$m={morning:570,noon:720,afternoon:900,sunset:1005},eh=[1,0],th=1.5,nh=`schuss.mp`,rh=`schuss.mp.room`,ih=`ABCDEFGHJKLMNPQRSTUVWXYZ`;function ah(){let e=``;for(let t=0;t<4;t++)e+=ih[Math.floor(Math.random()*24)];return e}function oh(e){return e.toUpperCase().replace(/[^A-Z]/g,``).slice(0,4)}function sh(){let e=sessionStorage.getItem(`schuss.mp.id`);return e||(e=Math.random().toString(36).slice(2,10),sessionStorage.setItem(`schuss.mp.id`,e)),e}function ch(){try{let e=JSON.parse(sessionStorage.getItem(nh)??`null`);return e&&typeof e.code==`string`?e:null}catch{return null}}function lh(){sessionStorage.removeItem(nh),sessionStorage.removeItem(rh)}var uh=e=>({resort:e,route:`olimpia`,kind:`race`,weather:`bluebird`,time:`noon`,collisions:!0,boost:-1,ghosts:!1,series:1,wolves:50}),dh=class{code;isHost;me;state;connected;problem=``;rtt=0;offset=0;syncSamples=[];net;linkPlayer=new Map;heard=new Map;offlineSince=new Map;lastPing=0;lastBeat=0;profile;iv=0;start=null;results=new Map;scores=new Map;splits=new Map;standings=[];firstResultAt=0;kicked=new Set;teams=[];onState=()=>{};onStart=()=>{};onSnap=()=>{};onPack=()=>{};onEvent=()=>{};onOver=()=>{};onStatus=()=>{};constructor(e,t,n){this.code=e,this.isHost=t,this.me=n.id,this.profile=n,this.connected=t;let r=null;if(t)try{let t=JSON.parse(sessionStorage.getItem(rh)??`null`);t&&t.code===e&&(r=t)}catch{}let i={...n,ready:!1,ping:0,online:!0,wins:0,team:0};if(this.state={code:e,hostId:t?n.id:``,phase:`lobby`,settings:{...uh(n.resort),...r?.settings??{}},players:[i],round:r?.round??0,wolfId:``,seriesWinner:r?.seriesWinner??``},r?.players){let e=r.players.find(e=>e.id===n.id);e&&(i.wins=e.wins,i.team=e.team??0);for(let e of r.players)e.id!==n.id&&(e.bot?this.state.players.push({...e,online:!0,ready:!0,resort:this.state.settings.resort}):(this.state.players.push({...e,online:!1,ready:!1}),this.offlineSince.set(e.id,performance.now())))}sessionStorage.setItem(nh,JSON.stringify({code:e,host:t})),this.net=Jm(e,t,{onLink:e=>this.linkUp(e),onLinkClosed:e=>this.linkDown(e),onMessage:(e,t)=>this.recv(e,t),onProblem:e=>{this.problem=e,this.onStatus()}}),this.persist(),this.iv=window.setInterval(()=>this.tick(),200)}now(){return performance.now()+this.offset}get host(){return this.state.players.find(e=>e.id===this.state.hostId)}player(e){return this.state.players.find(t=>t.id===e)}get mePlayer(){return this.player(this.me)??this.state.players[0]}linkUp(e){this.heard.set(e,performance.now()),this.isHost||(this.connected=!0,this.problem=``,this.send(`host`,{k:`hello`,p:this.profile}),this.ping(),this.onStatus())}linkDown(e){if(this.heard.delete(e),this.isHost){let t=this.linkPlayer.get(e);this.linkPlayer.delete(e);let n=t?this.player(t):void 0;n&&![...this.linkPlayer.values()].includes(n.id)&&(n.online=!1,n.ready=!1,this.offlineSince.set(n.id,performance.now()),this.broadcastState())}else this.connected=!1,this.onStatus()}send(e,t){this.net.send(e,t)}broadcast(e,t){for(let n of this.net.links())n!==t&&this.net.send(n,e)}recv(e,t){this.heard.set(e,performance.now()),this.isHost?this.hostRecv(e,t):this.guestRecv(t)}hostRecv(e,t){let n=this.linkPlayer.get(e);switch(t.k){case`hello`:{let n=t.p;if(this.kicked.has(n.id)){this.send(e,{k:`kicked`}),setTimeout(()=>this.net.drop(e),300);return}let r=this.player(n.id);if(!r){if(this.state.players.length>=8){let e=[...this.state.players].reverse().find(e=>e.bot);e&&this.state.players.splice(this.state.players.indexOf(e),1)}if(this.state.players.length>=8){this.send(e,{k:`full`}),setTimeout(()=>this.net.drop(e),300);return}r={...n,ready:!1,ping:0,online:!0,wins:0,team:this.openTeam()},this.state.players.push(r)}Object.assign(r,{name:n.name,build:n.build,jacket:n.jacket,resort:n.resort,online:!0}),this.offlineSince.delete(r.id),this.linkPlayer.set(e,r.id),this.broadcastState(),this.state.phase===`race`&&this.start&&this.send(e,{k:`start`,s:this.start});return}case`ping`:if(this.send(e,{k:`pong`,t:t.t,h:performance.now()}),n){let e=this.player(n);e&&(e.ping=Math.round(Number(t.rtt)||0))}return;case`bye`:n&&this.removePlayer(n),this.net.drop(e);return}if(!n)return;let r=this.player(n);if(r)switch(t.k){case`profile`:Object.assign(r,fh(t.p)),this.broadcastState();break;case`ready`:r.ready=!!t.v,this.broadcastState();break;case`snap`:this.broadcast({k:`snap`,id:n,d:t.d},e),this.onSnap(n,t.d);break;case`ev`:this.broadcast({k:`ev`,id:n,e:t.e},e),this.handleEvent(n,t.e)}}guestRecv(e){switch(e.k){case`room`:{let t=this.state.phase;this.state=e.s,t!==`lobby`&&this.state.phase===`lobby`&&(this.start=null),this.onState();break}case`pong`:{let t=performance.now(),n=t-Number(e.t);this.rtt=n,this.syncSamples.push({rtt:n,off:Number(e.h)+n/2-t}),this.syncSamples.length>12&&this.syncSamples.shift();let r=this.syncSamples[0];for(let e of this.syncSamples)e.rtt<r.rtt&&(r=e);this.offset=r.off;break}case`start`:this.beginRace(e.s);break;case`pk`:this.onPack(e.d);break;case`snap`:e.id!==this.me&&this.onSnap(String(e.id),e.d);break;case`ev`:e.id!==this.me&&this.handleEvent(String(e.id),e.e);break;case`over`:this.standings=e.st,this.teams=e.tm??[],this.onOver(this.standings,this.teams);break;case`kicked`:this.problem=`kicked`,this.onStatus();break;case`full`:this.problem=`full`,this.onStatus();break;case`closed`:this.problem=`closed`,this.onStatus()}}ping(){this.lastPing=performance.now(),this.send(`host`,{k:`ping`,t:performance.now(),rtt:this.rtt})}tick(){let e=performance.now();if(!this.isHost&&this.connected&&e-this.lastPing>(this.syncSamples.length<5?250:1e3)&&this.ping(),this.isHost&&e-this.lastBeat>1e3){this.lastBeat=e;for(let e of this.net.links())this.send(e,{k:`beat`})}for(let[t,n]of this.heard)e-n>7e3&&this.net.drop(t);if(this.isHost){for(let e of this.state.players)e.bot&&(e.online=!0,e.ready=!0,e.resort=this.state.settings.resort);for(let[t,n]of this.offlineSince)e-n>(this.state.phase===`lobby`?45e3:2e4)&&this.removePlayer(t);this.hostAutoStart(),this.hostCheckOver()}}removePlayer(e){this.offlineSince.delete(e);let t=this.state.players.findIndex(t=>t.id===e);(t>0||t===0&&e!==this.me)&&(this.state.players.splice(t,1),this.broadcastState())}openTeam(){let e=[0,0];for(let t of this.state.players)e[t.team??0]++;return+(e[1]<e[0])}teamCount(e){return this.state.players.filter(t=>(t.team??0)===e).length}addBot(e,t){if(!this.isHost||this.state.players.length>=8)return;let n=t??this.openTeam();if(Qm(this.state.settings.kind)&&this.teamCount(n)>=4)return;let r=new Set(this.state.players.map(e=>e.name)),i=Zm[e].find(e=>!r.has(e))??`${Zm[e][0]} ${this.state.players.length+1}`;this.state.players.push({id:`bot-`+Math.random().toString(36).slice(2,8),name:i,build:`classic`,jacket:Xm[e],ready:!0,resort:this.state.settings.resort,ping:0,online:!0,wins:0,bot:e,team:n}),this.broadcastState()}kick(e){if(!this.isHost||e===this.me)return;let t=this.player(e);if(t){if(!t.bot){this.kicked.add(e);for(let[t,n]of this.linkPlayer)n===e&&(this.send(t,{k:`kicked`}),setTimeout(()=>this.net.drop(t),300))}this.offlineSince.delete(e),this.state.players.splice(this.state.players.indexOf(t),1),this.broadcastState()}}setTeam(e,t){if(!this.isHost)return;let n=this.player(e);!n||n.team===t||this.teamCount(t)>=4||(n.team=t,n.bot||(n.ready=!1),this.broadcastState())}setProfile(e){Object.assign(this.profile,fh(e));let t=this.mePlayer;Object.assign(t,fh(e)),this.isHost?this.broadcastState():(this.send(`host`,{k:`profile`,p:fh(e)}),this.onState())}setReady(e){this.mePlayer.ready=e,this.isHost?this.broadcastState():(this.send(`host`,{k:`ready`,v:e}),this.onState())}setSettings(e){if(this.isHost){Object.assign(this.state.settings,e);for(let e of this.state.players)e.ready=!!e.bot,e.bot&&(e.resort=this.state.settings.resort);if(e.kind&&Qm(e.kind)){let e=[0,0];for(let t of this.state.players){let n=t.team??0;e[n]>=4&&(n=+(n===0)),t.team=n,e[n]++}}this.broadcastState()}}toLobby(){if(this.isHost){this.state.phase=`lobby`,this.start=null;for(let e of this.state.players)e.ready=!!e.bot;this.broadcastState()}}broadcastState(){this.isHost&&(this.broadcast({k:`room`,s:this.state}),this.persist(),this.onState())}persist(){this.isHost&&sessionStorage.setItem(rh,JSON.stringify(this.state))}allReady(){let e=this.state.players;return e.length<2||!e.some(e=>!e.bot)||Qm(this.state.settings.kind)&&(this.teamCount(0)<1||this.teamCount(1)<1)?!1:e.every(e=>e.bot||e.online&&e.ready&&e.resort===this.state.settings.resort)}hostAutoStart(){if(this.state.phase===`race`||!this.allReady())return;let e=this.state;if(e.seriesWinner){for(let t of e.players)t.wins=0;e.seriesWinner=``}e.round++;let t=e.players.map(e=>e.id);e.wolfId=e.settings.kind===`tag`?t[(e.round-1)%t.length]:``,e.phase=`race`;for(let t of e.players)t.ready=!!t.bot;let n={round:e.round,at:this.now()+5200,wolfId:e.wolfId,order:t,settings:{...e.settings}};this.broadcastState(),this.broadcast({k:`start`,s:n}),this.beginRace(n)}beginRace(e){this.start=e,this.results.clear(),this.scores.clear(),this.splits.clear(),this.standings=[],this.firstResultAt=0,this.onStart(e)}sendSnap(e){this.isHost?this.broadcast({k:`snap`,id:this.me,d:e}):this.send(`host`,{k:`snap`,d:e})}sendEvent(e){this.isHost?this.broadcast({k:`ev`,id:this.me,e}):this.send(`host`,{k:`ev`,e}),this.handleEvent(this.me,e)}sendPack(e){this.isHost&&this.broadcast({k:`pk`,d:e})}sendSnapAs(e,t){this.isHost&&this.broadcast({k:`snap`,id:e,d:t})}sendEventAs(e,t){this.isHost&&(this.broadcast({k:`ev`,id:e,e:t}),this.handleEvent(e,t))}handleEvent(e,t){if(t.e===`finish`)this.results.has(e)||(this.results.set(e,t.r),!this.firstResultAt&&t.r.status===`ok`&&(this.firstResultAt=performance.now()));else if(t.e===`score`)this.scores.set(e,t.score);else if(t.e===`split`){let n=this.splits.get(e)??[];n[t.i]=t.time,this.splits.set(e,n)}this.onEvent(e,t)}hostCheckOver(){let e=this.state,t=this.start;if(e.phase!==`race`||!t)return;let n=this.now(),r=e.players.filter(e=>t.order.includes(e.id)),i=r.filter(e=>e.online),a=!1;if(t.settings.kind===`park`)a=n>t.at+9e4+2500||i.every(e=>this.results.has(e.id));else{let e=i.filter(e=>e.id!==t.wolfId);a=(t.settings.kind===`tag`?e:i).every(e=>this.results.has(e.id));let n=t.settings.kind===`pack`?90:45;this.firstResultAt&&performance.now()-this.firstResultAt>n*1e3&&(a=!0)}if((i.length<1||n>t.at+48e4)&&(a=!0),!a)return;let o=new Map(r.map(e=>[e.id,e.team??0])),s=this.computeStandings(t,r.map(e=>e.id),o),c=Qm(t.settings.kind)?mh(s):[];this.standings=s,this.teams=c;let l=Math.ceil(e.settings.series/2),u=t=>{let n=this.player(t);n&&(n.wins++,e.settings.series>1&&n.wins>=l&&(e.seriesWinner=n.id))};if(c.length){if(c[0]&&c[1]&&c[0].place!==c[1].place)for(let e of s)e.team===c[0].team&&u(e.id)}else{let e=s[0];e&&(e.status===`ok`||t.settings.kind===`park`||e.wolf)&&u(e.id)}e.phase=`results`;for(let t of e.players)t.ready=!!t.bot;this.broadcastState(),this.broadcast({k:`over`,st:s,tm:c}),this.onOver(s,c)}computeStandings(e,t,n=new Map){return ph(e,t,this.results,this.scores,n)}leave(){this.isHost?this.broadcast({k:`closed`}):this.send(`host`,{k:`bye`}),clearInterval(this.iv),lh(),setTimeout(()=>this.net.close(),150)}suspend(){clearInterval(this.iv),this.persist(),this.net.close()}};function fh(e){let t={};return typeof e.name==`string`&&(t.name=e.name.slice(0,16)),(e.build===`slim`||e.build===`classic`||e.build===`big`)&&(t.build=e.build),typeof e.jacket==`number`&&(t.jacket=e.jacket|0),typeof e.resort==`string`&&(t.resort=e.resort),t}function ph(e,t,n,r,i=new Map){let a={status:`dnf`,time:1/0,raw:1/0,penalty:0,score:0,topSpeed:0,stars:0,caught:0},o=t.map(t=>({...n.get(t)??{...a,score:r.get(t)??0},id:t,place:0,wolf:t===e.wolfId,team:i.get(t)??0})),s=e.settings.kind;if(s===`pack`){let e=e=>e.status===`ok`?e.time:e.status===`caught`?1e6-(e.dist??0):2e6;o.sort((t,n)=>e(t)-e(n))}else if(s===`park`)o.sort((e,t)=>t.score-e.score);else if(s===`tag`){let e=o.find(e=>e.wolf),t=o.filter(e=>!e.wolf),n=t.filter(e=>e.status===`caught`).length;e&&(e.caught=n);let r=t.filter(e=>e.status===`ok`).sort((e,t)=>e.time-t.time),i=t.filter(e=>e.status!==`ok`),a=n===t.length&&t.length>0&&e?[e,...i,...r]:[...r,...e?[e]:[],...i];o.splice(0,o.length,...a)}else o.sort((e,t)=>(e.status===`ok`?e.time:1e9)-(t.status===`ok`?t.time:1e9));return o.forEach((e,t)=>e.place=t+1),o}function mh(e){let t=[0,1].map(t=>{let n=e.filter(e=>e.team===t),r=n.filter(e=>e.status===`ok`);return{team:t,place:0,members:n.length,finished:r.length,caught:n.filter(e=>e.status===`caught`).length,best:r.length?Math.min(...r.map(e=>e.time)):1/0,dist:n.reduce((e,t)=>e+(t.status===`ok`?1e5:t.dist??0),0)}}),n=(e,t)=>t.finished-e.finished||e.best-t.best||t.dist-e.dist;return t.sort(n),t[0].place=1,t[1].place=n(t[0],t[1])===0?1:2,t}var hh=[0xe63b2e,3108836,3122010,0xf2c230,9064408,0xf07a22,0xe8579c,2237998],gh=0xeef2f6;function _h(e,t=!1){if(t)return{suit:gh,accent:9080985,helmet:0xdfe5ea,skis:3817544};let n=hh[(e%hh.length+hh.length)%hh.length];return{...Yf,suit:n,accent:n===2237998?5989488:Yf.accent}}function vh(e,t=!1){return`#`+_h(e,t).suit.toString(16).padStart(6,`0`)}var yh={t:0,x:1,y:2,z:3,vx:4,vy:5,vz:6,yaw:7,crouch:8,lean:9,edge:10,plow:11,hockey:12,push:13,air:14,airPitch:15,tumble:16,tumbleT:17,getUp:18,compress:19,flip:20,grab:21,tumbleSide:22,tumbleTurns:23,flags:24,s:25,score:26,speed:27},bh={crashed:1,grounded:2,immune:4,finished:8,boosting:16,caught:32,out:64,tuck:128},xh=e=>Math.round(e*100)/100,Sh=e=>Math.round(e*1e3)/1e3;function Ch(e,t,n,r,i,a,o,s,c){return[Math.round(e),xh(t.x),xh(t.y),xh(t.z),xh(n.x),xh(n.y),xh(n.z),Sh(r),xh(i.crouch),xh(i.lean),xh(i.edge),xh(i.plow),xh(i.hockey),xh(i.push),xh(i.air),xh(i.airPitch),i.tumble,xh(i.tumbleT),xh(i.getUp),xh(i.compress),Sh(i.flip),xh(i.grab),i.tumbleSide,i.tumbleTurns,a,Math.round(o*10)/10,s,xh(c)]}var wh=[`crouch`,`lean`,`edge`,`plow`,`hockey`,`push`,`air`,`airPitch`,`getUp`,`compress`,`grab`],Th=class{scale;id;model;scene;build;jacket;wolf;snap=null;heardAt=0;pos=new U;predicted=new U;vel=new U;err=new U;placed=!1;yaw=0;pose={...Zf};flags=0;s=0;score=0;speed=0;t=0;n=new U;tmp=new U;constructor(e,t,n,r,i,a){this.scale=a,this.id=e,this.scene=t,this.build=n,this.jacket=r,this.wolf=i,this.model=this.make()}make(){let e=new pp(_h(this.jacket,this.wolf),{build:this.build});return e.root.visible=!1,e.root.scale.setScalar(this.scale),this.scene.add(e.root),e}setLook(e,t,n){if(e===this.build&&t===this.jacket&&n===this.wolf)return;this.build=e,this.jacket=t,this.wolf=n;let r=this.model.root.visible;this.dispose(),this.model=this.make(),this.model.root.visible=r}dispose(){this.scene.remove(this.model.root),this.model.root.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()});for(let e of this.model.materials)e.dispose()}get crashed(){return(this.flags&bh.crashed)!==0}get grounded(){return(this.flags&bh.grounded)!==0}get immune(){return(this.flags&bh.immune)!==0}get finished(){return(this.flags&bh.finished)!==0}get out(){return(this.flags&(bh.out|bh.caught))!==0}push(e,t,n){if(this.snap&&e[yh.t]<this.snap[yh.t])return;let r=this.placed,i=this.tmp.copy(this.pos);this.snap=e,this.heardAt=performance.now(),this.t=e[yh.t],this.flags=e[yh.flags],this.s=e[yh.s],this.score=e[yh.score],this.speed=e[yh.speed],this.extrapolate(t,n,this.predicted),r?(this.err.subVectors(i,this.predicted),this.err.lengthSq()>36&&this.err.set(0,0,0)):(this.pos.copy(this.predicted),this.yaw=e[yh.yaw],this.placed=!0)}extrapolate(e,t,n){let r=this.snap,i=Math.min(.25,Math.max(0,(e-r[yh.t])/1e3));n.set(r[yh.x]+r[yh.vx]*i,r[yh.y],r[yh.z]+r[yh.vz]*i);let a=t.height(n.x,n.z);return n.y=(r[yh.flags]&bh.grounded)===0?Math.max(a,r[yh.y]+r[yh.vy]*i-4.9*i*i):a,this.vel.set(r[yh.vx],r[yh.vy],r[yh.vz]),n}silence(){return(performance.now()-this.heardAt)/1e3}update(e,t,n,r){let i=this.snap;if(!i){this.model.root.visible=!1;return}this.extrapolate(t,n,this.predicted),this.err.multiplyScalar(Math.exp(-e*8)),this.pos.copy(this.predicted).add(this.err);let a=n.height(this.pos.x,this.pos.z);this.grounded||this.crashed?this.pos.y=a:this.pos.y=Math.max(a,this.pos.y);let o=i[yh.yaw]-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,e*16);let s=Math.min(1,e*14),c=this.pose;for(let e of wh)c[e]+=(i[yh[e]]-c[e])*s;let l=i[yh.flip];c.flip=Math.abs(l-c.flip)>2.5?l:c.flip+(l-c.flip)*Math.min(1,e*20),c.tumble=i[yh.tumble],c.tumbleT=i[yh.tumbleT]+Math.min(.25,Math.max(0,(t-i[yh.t])/1e3)),c.tumbleSide=i[yh.tumbleSide],c.tumbleTurns=i[yh.tumbleTurns],c.push>.1&&(c.pushPhase+=e*7.2);let u=this.model;u.root.visible=r&&this.silence()<12&&(this.flags&bh.out)===0,u.root.visible&&(n.normal(this.pos.x,this.pos.z,this.n),u.place(this.pos,this.yaw,this.n,this.crashed?.9:this.grounded?.65:.2),u.root.scale.setScalar(this.scale),u.pose(c))}},Eh=1/120,Dh={easy:{corner:4,cap:17,tuck:.6,burstEvery:0,wander:3.2,lag:.3,hopErr:.35,hopMiss:.45,tricks:0,sloppy:.3},normal:{corner:5.4,cap:24,tuck:.5,burstEvery:4.5,wander:1.8,lag:.18,hopErr:.2,hopMiss:.22,tricks:1,sloppy:.14},hard:{corner:6.6,cap:36,tuck:.8,burstEvery:1.9,wander:1,lag:.1,hopErr:.1,hopMiss:.08,tricks:1,sloppy:.06},boss:{corner:7.6,cap:50,tuck:.97,burstEvery:.8,wander:.4,lag:.05,hopErr:.05,hopMiss:.02,tricks:2,sloppy:.02}},Oh={easy:17,normal:22,hard:26,boss:28};function kh(e,t){let n=Math.floor(e/4),r=Math.min(4,t-n*4);return{lateral:(e%4-(r-1)/2)*3.6,back:n*6}}var Ah=e=>Math.atan2(Math.sin(e),Math.cos(e)),jh=(e,t,n)=>Math.max(t,Math.min(n,e)),Mh=class{id;tier;skill;body=new Kf;pose={...Zf};env;route;kind;isWolf;s=0;d=0;went=!1;done=!1;finished=!1;caught=!1;score=0;topSpeed=0;stars=0;clock=0;immuneUntil=0;events=[];hint=-1;input={steer:0,push:!1,brake:!1,tuck:!1,jumpHeld:!1};queue=[];think=0;timer;rnd;lane;startLane;wanderPhase;avoid=0;burstCool=1;boostsLeft;stuck=0;crashHandled=!1;air=null;hopPress=-1;hopRelease=-1;hopLook=new Map;airSmooth=0;pushPhase=0;pushTap=0;buf=[];startS;constructor(e){this.id=e.id,this.tier=e.tier,this.skill=Dh[e.tier],this.route=e.route,this.kind=e.kind,this.isWolf=e.isWolf,this.rnd=C(e.seed),this.boostsLeft=e.isWolf?-1:e.boosts,this.timer=e.timing?new Ip(e.timing):null,this.startS=e.startS;let t=kh(e.slot,e.players);this.startLane=t.lateral,this.lane=(this.rnd()-.5)*3,this.wanderPhase=this.rnd()*100;let n=e.hf,r=e.hash;this.env={height:(e,t)=>n.height(e,t),normal:(e,t,r)=>n.normal(e,t,r),surface:(e,t)=>n.surfaceAt(e,t),collide:(e,t)=>this.collide(n,r,e,t)};let i=Math.max(2,e.startS-t.back-(e.isWolf?9:0)),a=e.route.pointAt(i),o=Math.atan2(a.tx,a.tz);this.body.place(a.x-a.tz*t.lateral,a.z+a.tx*t.lateral,o,this.env,0),this.project(!0)}collide(e,t,n,r){if(!e.inside(n,r,60)){let t=jh(n,e.x0+60,e.x1-60),i=jh(r,e.z0+60,e.z1-60),a=t-n,o=i-r,s=Math.hypot(a,o)||1;return{nx:a/s,nz:o/s,depth:s,hard:!1,kind:`bounds`}}if(!t)return null;for(let i of t.query(n,r,7,this.buf)){if(i.kind===`gate`)continue;let t=n-i.x,a=r-i.z,o=Math.hypot(t,a),s=i.r+.35;if(o>=s)continue;let c=this.body.pos.y-e.height(n,r);if(i.kind===`rock`&&c>i.r*.9||i.kind===`tree`&&c>14)continue;let l=o||1;return{nx:t/l,nz:a/l,depth:s-o,hard:!0,kind:i.kind}}return null}get immune(){return this.clock<this.immuneUntil||!this.went}get out(){return this.caught}height(){return this.body.pos.y-this.env.height(this.body.pos.x,this.body.pos.z)}project(e=!1){let t=this.route.project(this.body.pos.x,this.body.pos.z,e?-1:this.hint,40);return this.hint=t.idx,this.s=t.s,this.d=t.d,t}lineOffset(e){let t=this.route,n=t.widthAt(e).width/2,r,i=this.kind===`race`||this.kind===`tag`?t.gates:[];if(i.length&&e>i[0].s-80&&e<i[i.length-1].s+40){let t=i.findIndex(t=>t.s>=e);t<0&&(t=i.length-1);let n=i[t],a=i[Math.max(0,t-1)],o=n.s===a.s?1:jh((e-a.s)/(n.s-a.s),0,1);r=a.offset+(n.offset-a.offset)*o}else{let i=t.idxAt(e),a=0;for(let e=0;e<8;e++)a+=t.curv[Math.min(t.n-1,i+e*2)];r=jh(a/8*300,-(n-5),n-5)}let a=Math.sin(e*.011+this.wanderPhase)*this.skill.wander,o=r+this.lane+a+this.avoid,s=jh((this.s-this.startS)/80,0,1);return o=this.startLane*(1-s)+o*s,jh(o,-(n-2.5),n-2.5)}safeSpeed(e){let t=this.route,n=this.body.surface===2?.75:1,r=this.skill.corner*n,i=this.skill.cap,a=Math.max(30,e*2.6);for(let e=0;e<=a;e+=4){let n=Math.max(Math.abs(t.curv[t.idxAt(this.s+e)]),1e-4),a=Math.sqrt(r/n),o=Math.sqrt(a*a+10*Math.max(0,e-8));o<i&&(i=o)}return this.kind===`park`&&(i=Math.min(i,15.5)),this.kind===`pack`&&(i=Math.min(i,Oh[this.tier])),i}tuckDuty(){let e=this.skill.tuck;return e>=.999||((this.clock/9+this.wanderPhase)%1+1)%1<e}decide(e){let t=this.body,n=this.route,r=Math.hypot(t.vel.x,t.vel.z),i={steer:0,push:!1,brake:!1,tuck:!1,jumpHeld:!1};this.avoid*=.93;let a,o,s=!1;if(this.isWolf&&this.kind===`tag`){let n=null,r=140;for(let i of e.others){if(i.out)continue;let e=Math.hypot(i.x-t.pos.x,i.z-t.pos.z);e<r&&(r=e,n=i)}if(n){let e=Math.min(.8,r/30);a=n.x+n.vx*e,o=n.z+n.vz*e,s=!0}}if(!s){let i=r>1?t.vel.x/r:Math.sin(t.yaw),s=r>1?t.vel.z/r:Math.cos(t.yaw),[c,l]=n.rightAt(n.idxAt(this.s));for(let n of e.others){if(n.out)continue;let e=n.x-t.pos.x,a=n.z-t.pos.z,o=e*i+a*s,u=e*c+a*l,d=n.vx*i+n.vz*s;o>0&&o<4+r*.4&&Math.abs(u)<2.4&&d<r+1&&(this.avoid=u>=0?-3:3)}if(e.wolf&&!e.wolf.out){let n=e.wolf.x-t.pos.x,r=e.wolf.z-t.pos.z;Math.hypot(n,r)<12&&(this.avoid=n*c+r*l>=0?-4:4)}let u=9+r*.55,d=Math.min(n.length-1,this.s+u),f=n.pointAt(d),[p,m]=n.rightAt(f.idx),h=this.lineOffset(d);a=f.x+p*h,o=f.z+m*h}let c=Math.atan2(a-t.pos.x,o-t.pos.z),l=r>6?Math.atan2(t.vel.x,t.vel.z):t.yaw,u=Ah(c-t.yaw)*.6+Ah(c-l)*.4;i.steer=jh(-u*2.8,-1,1);let d=s?this.skill.cap:this.safeSpeed(r),f=Math.abs(u)<.14;return r>d+1.5?i.brake=!0:r<d*.93&&f&&(this.isWolf||r<15||this.tuckDuty())&&(i.tuck=!0),r<5&&t.grounded&&!t.crashed&&(i.push=!0,this.pushTap-=1/30,this.pushTap<=0&&(t.pushImpulse=1.6,this.pushTap=.55)),i}bursts(e){let t=this.body,n=this.isWolf?Math.max(.5,this.skill.burstEvery||3):this.skill.burstEvery;if(!n||this.boostsLeft===0||!t.grounded||t.crashed||(this.burstCool-=1/30,this.burstCool>0))return;let r=Math.hypot(t.vel.x,t.vel.z);r>(this.isWolf&&this.kind===`tag`?this.skill.cap:this.safeSpeed(r))-(this.boostsLeft>0?8:3)||Math.abs(this.input.steer)>.35||this.kind!==`park`&&t.burst()&&(this.boostsLeft>0&&this.boostsLeft--,this.burstCool=n*(.8+this.rnd()*.4))}hops(e){let t=this.body;if(e.wolves){for(let t of this.hopLook.keys())e.wolves.some(e=>e.i===t)||this.hopLook.delete(t);if(!(!t.grounded||t.crashed||this.hopRelease>0))for(let n of e.wolves){if(!n.mine)continue;let e=n.x-t.pos.x,r=n.z-t.pos.z,i=Math.hypot(e,r)||1,a=(t.vel.x*e+t.vel.z*r)/i,o=((t.vel.x-n.vx)*e+(t.vel.z-n.vz)*r)/i;if(o<4||a<0&&o<8)continue;let s=i/o;if(s>2.2)continue;this.hopLook.has(n.i)||this.hopLook.set(n.i,this.rnd()<this.skill.hopMiss?NaN:(this.rnd()*2-1)*this.skill.hopErr);let c=this.hopLook.get(n.i);if(Number.isNaN(c)||s>.65+c)continue;this.hopPress=this.clock,this.hopRelease=this.clock+.4;let l=this.route,[u,d]=l.rightAt(l.idxAt(this.s));this.avoid=e*u+r*d>=0?-3.5:3.5;return}}}planAir(){let e=this.body,t=e.pos.x,n=e.pos.y,r=e.pos.z,i=e.vel.y,a=0;for(;a<4&&(i-=.1962,t+=e.vel.x*.02,r+=e.vel.z*.02,n+=i*.02,!(n<=this.env.height(t,r)));a+=.02);let o=this.skill,s={t0:this.clock+o.lag*.5,flipDir:0,flipDur:0,spinDir:0,spinDur:0,grabFrom:0,grabTo:0},c=a-o.lag*.5-.35,l=()=>1+(this.rnd()*2-1)*o.sloppy,u=Math.PI*2/4.6,d=Math.PI*2/5.2;if(o.tricks>=2&&c>u*1.05&&(s.flipDir=this.rnd()<.5?1:-1,s.flipDur=u*l()),o.tricks>=1&&c>.55){let e=[2,1.5,1,.5].find(e=>d*e<c*.95)??0;e&&(o.tricks>=2||e<=1)&&(s.spinDir=this.rnd()<.5?1:-1,s.spinDur=d*e*l())}c>.6&&(s.grabFrom=.15,s.grabTo=Math.max(.5,c*.8)),this.air=s}airInput(){let e=this.air,t=this.clock-e.t0,n=e=>t>=0&&t<e;return{steer:n(e.spinDur)?e.spinDir:0,push:e.flipDir>0&&n(e.flipDur),brake:e.flipDir<0&&n(e.flipDur),tuck:t>=e.grabFrom&&t<e.grabTo,jumpHeld:!1}}step(e){let t=this.body,n=Eh;if(this.done&&this.kind!==`park`){this.caught||t.step(n,{steer:0,push:!1,brake:!0,tuck:!1,jumpHeld:!1},this.env),this.project(),this.updatePose(n);return}let r=this.isWolf?1.5:0;if(!this.went){if(e.raceTime<r){this.updatePose(n);return}this.went=!0,this.clock=e.raceTime,this.immuneUntil=this.clock+1.2,this.timer?.start(0)}for(this.clock+=n,this.think-=n,this.think<=0&&(this.think+=1/30,this.queue.push({at:this.clock+this.skill.lag,inp:this.decide(e)}),this.bursts(e),this.hops(e));this.queue.length&&this.queue[0].at<=this.clock;)this.input=this.queue.shift().inp;let i=this.input;!t.grounded&&this.air&&this.kind===`park`?i=this.airInput():t.grounded||(i={...i,push:!1,brake:!1,tuck:!1,jumpHeld:!1}),this.hopRelease>0&&(i={...i,jumpHeld:this.clock>=this.hopPress&&this.clock<this.hopRelease,tuck:!1},this.clock>=this.hopRelease&&(this.hopRelease=-1)),t.tricksAlways=this.kind===`park`,t.softCap=this.kind===`park`?16:0;let a=this.s,o=this.d;t.step(n,i,this.env);let s=this.project();this.topSpeed=Math.max(this.topSpeed,t.speed);for(let e of t.events)if(e.type===`takeoff`&&this.kind===`park`&&this.planAir(),e.type===`land`&&!e.wipeout&&be(e.jump)){let t=Se(e.jump);this.stars=Math.max(this.stars,t),this.kind===`park`&&(this.score+=Ce(e.jump,t),this.events.push({e:`score`,score:this.score}))}t.events.length=0,t.grounded&&(this.air=null);let c=this.timer;if(c&&c.started&&!c.finished&&s.dist<150&&Math.abs(this.s-a)<30)for(let e of c.update(a,this.s,o,this.d,this.clock-n,this.clock))e.type===`split`?this.events.push({e:`split`,i:e.index,time:e.time}):e.type===`finish`&&(this.finished=!0,this.finish({status:`ok`,time:e.time,raw:e.raw,penalty:e.penalty,score:this.score}));this.kind===`park`&&(this.s>this.route.length-22&&!t.crashed&&this.placeAt(8,2),e.raceTime>=90&&!this.done&&this.finish({status:`ok`,time:90,raw:90,penalty:0,score:this.score})),this.recover(s.dist),this.updatePose(n)}recover(e){let t=this.body,n=this.route;if(t.crashed){if(t.crashTime>1.5&&(t.speed<2.5||t.crashTime>4)&&!this.crashHandled){if(this.crashHandled=!0,this.immuneUntil=this.clock+2.5,Math.abs(this.d)>n.widthAt(this.s).width/2+6)this.placeAt(this.s,0);else{let e=n.pointAt(this.s);t.standUp(Math.atan2(e.tx,e.tz))}this.queue.length=0}return}this.crashHandled=!1;let r=e>n.widthAt(this.s).width/2+25;t.speed<1.2&&t.gettingUp<=0||r?this.stuck+=Eh:this.stuck=Math.max(0,this.stuck-Eh*2),this.stuck>(r?2:5)&&(this.stuck=0,this.placeAt(this.s+(r?0:6),0))}placeAt(e,t){let n=this.route,r=n.pointAt(e),i=Math.atan2(r.tx,r.tz),[a,o]=n.rightAt(r.idx),s=jh(this.lane,-3,3);this.body.place(r.x+a*s,r.z+o*s,i,this.env,t),t<=0&&this.body.standUp(i),this.immuneUntil=this.clock+3,this.queue.length=0,this.air=null,this.hopRelease=-1,this.project(!0)}catchMe(e){this.done||(this.caught=!0,this.body.crash(`wolf`),this.body.events.length=0,this.events.push({e:`caught`,by:e}),this.finish({status:`caught`,time:1/0,raw:1/0,penalty:0,score:this.score}))}knock(){this.body.crash(`player`),this.body.events.length=0}finish(e){if(this.done)return;this.done=!0;let t={...e,time:isFinite(e.time)?e.time:1e9,raw:isFinite(e.raw)?e.raw:1e9,topSpeed:this.topSpeed,stars:this.stars,caught:0,dist:Math.max(0,this.s-this.startS)};this.events.push({e:`finish`,r:t})}updatePose(e){let t=this.body,n=this.pose;this.airSmooth+=(+!t.grounded-this.airSmooth)*Math.min(1,e*18),t.pushing>.1&&(this.pushPhase+=e*14),n.crouch=.22+t.tuckAmt*.78,n.lean=t.lean,n.edge=t.edgeDeg,n.plow=t.braking*(1-t.hockey),n.hockey=t.hockey,n.push=t.pushing,n.pushPhase=this.pushPhase,n.air=this.airSmooth,n.airPitch=t.grounded?0:t.airPitch,t.crashed&&n.tumble===0&&(n.tumbleSide=this.rnd()<.5?-1:1,n.tumbleTurns=+(t.crashSpeed>14)),n.tumble=+!!t.crashed,n.tumbleT=t.crashTime,n.getUp=Math.max(0,t.gettingUp/.9),n.compress=t.compress,n.flip=t.grounded?0:t.flipAngle+(t.flipActive?t.balance*.45:0),n.grab=t.grounded?0:t.grabbing}flags(){let e=this.body,t=0;return e.crashed&&(t|=bh.crashed),e.grounded&&(t|=bh.grounded),this.immune&&(t|=bh.immune),this.finished&&(t|=bh.finished),e.boosting&&(t|=bh.boosting),this.caught&&(t|=bh.caught),e.tuckAmt>.6&&(t|=bh.tuck),t}},Nh={chargeR:24,chargePerSpeed:.6,minSpacing:36,catchR:1.5,hopH:.6,lunge:17,run:14.5,giveUp:6.5,stun:1.6,rearm:2.5,homeSpeed:6,startGap:150,finishGap:60},Ph=e=>Math.atan2(Math.sin(e),Math.cos(e));function Fh(e,t,n,r,i){let a=n*n+r*r-i*i,o=2*(e*n+t*r),s=e*e+t*t,c=.6;if(Math.abs(a)<1e-6)c=o<0?-s/o:.6;else{let e=o*o-4*a*s;if(e>=0){let t=Math.sqrt(e),n=(-o-t)/(2*a),r=(-o+t)/(2*a),i=Math.min(n>0?n:1/0,r>0?r:1/0);isFinite(i)&&(c=i)}}return Math.max(0,Math.min(1.6,c))}function Ih(e,t,n,r,i,a){let o=C(r),s=i+Nh.startGap,c=Math.max(s+50,a-Nh.finishGap);n=Math.max(1,Math.min(n,Math.floor((c-s)/Nh.minSpacing)));let l=(c-s)/n,u=[],d=o()<.5?-1:1;for(let r=0;r<n;r++){let n=s+l*(r+.5)+(o()-.5)*l*.5;o()<.7&&(d=-d);let i=e.pointAt(n),[a,c]=e.rightAt(i.idx),f=e.widthAt(n).width/2,p=d*Math.min(24,Math.max(16+o()*4,f+2+o()*7)),m=i.x+a*p,h=i.z+c*p;t.inside(m,h,80)||(p=-p,m=i.x+a*p,h=i.z+c*p),u.push({x:m,z:h,yaw:Math.atan2(i.x-m,i.z-h),s:n})}return u}var Lh=class{wolves;constructor(e){this.wolves=e.map(e=>({hx:e.x,hz:e.z,hyaw:e.yaw,x:e.x,z:e.z,yaw:e.yaw,speed:0,mood:0,target:``,t:0,rearm:0}))}step(e,t){let n={caught:[],dodged:[],charged:[]};return this.wolves.forEach((r,i)=>{r.t+=e,r.rearm=Math.max(0,r.rearm-e);let a=r.yaw,o=0,s=5;if(r.mood===0){if(r.rearm<=0){let e=null,a=1/0;for(let n of t){if(n.out||n.immune)continue;let t=Math.hypot(n.x-r.x,n.z-r.z);(r.x-n.x)*n.vx+(r.z-n.z)*n.vz<0||t<Nh.chargeR+Math.hypot(n.vx,n.vz)*Nh.chargePerSpeed&&t<a&&(a=t,e=n)}e&&(r.mood=1,r.t=0,r.target=e.id,n.charged.push({id:e.id,wolf:i}))}a=r.hyaw}else if(r.mood===1){let e=t.find(e=>e.id===r.target);if(!e||e.out)r.mood=3,r.t=0;else{let t=e.x-r.x,c=e.z-r.z,l=Math.hypot(t,c);o=r.t<1.1?Nh.lunge:Nh.run;let u=Fh(t,c,e.vx,e.vz,Math.max(r.speed,o*.8));a=Math.atan2(t+e.vx*u,c+e.vz*u),s=6,l<(e.local?Nh.catchR:Nh.catchR*.5)?(e.h<Nh.hopH&&!e.immune?e.local&&n.caught.push({id:e.id,wolf:i}):e.h>=Nh.hopH&&n.dodged.push({id:e.id,wolf:i}),r.mood=2,r.t=0):(r.t>Nh.giveUp||l>75)&&(r.mood=3,r.t=0)}}else if(r.mood===2)o=0,s=1,r.t>Nh.stun&&(r.mood=3,r.t=0);else{let e=r.hx-r.x,t=r.hz-r.z,n=Math.hypot(e,t);a=Math.atan2(e,t),o=Math.min(Nh.homeSpeed,n*1.5),n<1.5&&(r.mood=0,r.t=0,r.rearm=Nh.rearm,r.target=``)}r.yaw+=Math.max(-s*e,Math.min(s*e,Ph(a-r.yaw)));let c=r.mood===2?30:16;r.speed+=Math.max(-c*e,Math.min(c*e,o-r.speed)),r.x+=Math.sin(r.yaw)*r.speed*e,r.z+=Math.cos(r.yaw)*r.speed*e}),n}release(e){for(let t of this.wolves)t.target===e&&t.mood===1&&(t.mood=2,t.t=0)}encode(e){let t=[];return this.wolves.forEach((n,r)=>{n.mood===0&&n.speed<.05||t.push(r,Math.round(n.x*10)/10,Math.round(n.z*10)/10,Math.round(n.yaw*100)/100,Math.round(n.speed*10)/10,n.mood,e.indexOf(n.target))}),t}};function Rh(e,t,n){let r=new Set;for(let i=0;i+6<e.length;i+=7){let a=t[e[i]];a&&(r.add(e[i]),a.x=e[i+1],a.z=e[i+2],a.yaw=e[i+3],a.speed=e[i+4],a.mood=e[i+5],a.target=n[e[i+6]]??``)}t.forEach((e,t)=>{r.has(t)||(e.x=e.hx,e.z=e.hz,e.yaw=e.hyaw,e.speed=0,e.mood=0,e.target=``)})}function zh(e,t){for(let n of e)n.speed<=0||(n.x+=Math.sin(n.yaw)*n.speed*t,n.z+=Math.cos(n.yaw)*n.speed*t)}function Bh(e,t,n,r){let i=-1;for(let a=0;a<e.length;a++){let o=e[a];if(o.mood===1&&!(Math.hypot(o.x-t,o.z-n)>=Nh.catchR)){if(r<Nh.hopH)return a;i=-2}}return i}var Vh={0:`greet`,1:`chase`,2:`leave`,3:`approach`},Hh=class{hf;group=new Nr;animals=[];shown;constructor(e,t){this.hf=t,this.shown=[];let n=[{fur:7302248,shade:4867908},{fur:5987681,shade:3816512},{fur:8747628,shade:6050376},{fur:4145220,shade:2763566}];for(let t=0;t<e;t++){let e=new gp(`wolf`,{...n[t%n.length],size:1.15});e.friendly=!1,this.animals.push(e),this.group.add(e.root),this.shown.push({x:0,z:0,yaw:0})}}update(e,t,n){let r=Math.min(1,e*12);t.forEach((t,i)=>{let a=this.animals[i],o=this.shown[i];if(!a)return;let s=(t.x-n.x)**2+(t.z-n.z)**2>52900;Math.hypot(t.x-o.x,t.z-o.z)>8?(o.x=t.x,o.z=t.z,o.yaw=t.yaw):(o.x+=(t.x-o.x)*r,o.z+=(t.z-o.z)*r,o.yaw+=Ph(t.yaw-o.yaw)*r),a.root.visible=!s,s||(a.mood=Vh[t.mood],a.pos.set(o.x,0,o.z),a.yaw=o.yaw,a.speed=t.speed,a.update(e,this.hf))})}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose(),t.material?.dispose?.()})}},Uh={record:`🏆`,gold:`🥇`,silver:`🥈`,bronze:`🥉`},Wh={easy:`🟢`,normal:`🟡`,hard:`🔴`,boss:`⚫`},Gh=e=>$(`mp.team.`+(e?`red`:`blue`));function Kh(e,t,n,r=!1,i=``){return Q(`button`,{class:`chip ${t?`on`:``}`,disabled:r||void 0,title:i||void 0,onclick:()=>!r&&n()},e)}function qh(e,...t){return Q(`div`,{class:`picker`},Q(`span`,{class:`pk`},e),...t)}function Jh(e){e.addEventListener(`keydown`,e=>{e.key!==`Escape`&&e.stopPropagation()})}var Yh=class{el;err;constructor(e){let t=Q(`input`,{class:`mp-input`,maxlength:16,placeholder:$(`mp.namePh`),value:e.name}),n=Q(`input`,{class:`mp-input code`,maxlength:4,placeholder:`ABCD`,value:e.code,autocapitalize:`characters`,spellcheck:`false`});Jh(t),Jh(n),this.err=Q(`div`,{class:`mp-err`});let r=()=>{let n=t.value.trim();return n?(e.onName(n),!0):(this.setError($(`mp.needName`)),t.focus(),!1)},i=()=>{let t=oh(n.value);t.length===4?r()&&(e.click(),e.onJoin(t)):(this.setError($(`mp.needCode`)),n.focus())};t.addEventListener(`input`,()=>e.onName(t.value.trim())),n.addEventListener(`input`,()=>{n.value=oh(n.value)}),n.addEventListener(`keydown`,e=>{e.key===`Enter`&&i()}),this.el=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass mp-entry`},Q(`h2`,null,$(`mp.title`)),Q(`p`,{class:`sub`},$(`mp.entrySub`)),Q(`label`,{class:`mp-label`},$(`mp.yourName`)),t,Q(`button`,{class:`btn primary wide`,onclick:()=>{r()&&(e.click(),e.onCreate())}},`＋ `+$(`mp.create`)),Q(`div`,{class:`mp-or`},Q(`span`,null,$(`mp.orJoin`))),Q(`div`,{class:`mp-join`},n,Q(`button`,{class:`btn`,onclick:i},$(`mp.join`))),this.err,Q(`p`,{class:`mp-note`},e.local?$(`mp.localNote`):$(`mp.netNote`)),Q(`button`,{class:`btn ghost`,onclick:()=>{e.click(),e.onBack()}},`‹ `+$(`menu.back`)))),setTimeout(()=>(e.name?n:t).focus(),50)}setError(e){this.err.textContent=e}},Xh=class{el;api;players;me;settingsBox;foot;status;conn;nameInput;forcedStatus=``;constructor(e){this.api=e;let t=e.room;this.players=Q(`div`,{class:`mp-players`}),this.me=Q(`div`,{class:`mp-me`}),this.settingsBox=Q(`div`,{class:`mp-settings`}),this.foot=Q(`div`,{class:`mp-foot`}),this.status=Q(`div`,{class:`mp-status`}),this.conn=Q(`div`,{class:`mp-conn`}),this.nameInput=Q(`input`,{class:`mp-input`,maxlength:16,value:t.mePlayer.name}),Jh(this.nameInput);let n=0;this.nameInput.addEventListener(`input`,()=>{clearTimeout(n),n=window.setTimeout(()=>{let t=this.nameInput.value.trim();t&&e.onProfile({name:t})},350)}),this.el=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass mp-lobby`},Q(`div`,{class:`mp-head`},Q(`div`,null,Q(`h2`,null,$(`mp.title`)),this.conn),Q(`div`,{class:`mp-code`},Q(`span`,{class:`k`},$(`mp.roomCode`)),Q(`b`,null,t.code),Q(`button`,{class:`btn`,onclick:()=>{e.click(),e.copyLink()}},`🔗 `+$(`mp.copyLink`)))),Q(`div`,{class:`mp-grid`},Q(`div`,{class:`mp-col`},Q(`h3`,null,$(`mp.players`)),this.players,Q(`h3`,null,$(`mp.you`)),Q(`div`,{class:`mp-me-name`},this.nameInput),this.me),Q(`div`,{class:`mp-col`},Q(`h3`,null,$(`mp.raceSettings`)),this.settingsBox)),this.status,this.foot))}setStatus(e){this.forcedStatus=e,this.render()}render(){let e=this.api,t=e.room,n=t.state,r=n.settings,i=t.isHost,a=e=>f.find(t=>t.id===e)?.name??e;this.conn.textContent=t.connected?i?`👑 ${$(`mp.youHost`)}`:`📶 ${Math.round(t.rtt)} ms · ${$(`mp.hostIs`,{name:t.host?.name??`…`})}`:`⚠ ${t.isHost?``:$(`mp.connecting`)}`,this.conn.classList.toggle(`bad`,!t.connected);let o=r.series>1,s=Qm(r.kind),c=a=>{let c=a.resort!==r.resort,l=a.bot?Q(`span`,{class:`badge bot`},`${Wh[a.bot]} ${$(`mp.bot.`+a.bot)}`):a.online?c?Q(`span`,{class:`badge wait`},$(`mp.loading`)):a.ready?Q(`span`,{class:`badge ok`},`✓ `+$(`mp.ready`)):Q(`span`,{class:`badge`},$(`mp.notReady`)):Q(`span`,{class:`badge off`},$(`mp.offline`)),u=a.bot?$(`mp.bot.`+a.bot+`.desc`):`${$(`build.`+a.build)}${a.id!==t.me&&a.online?` · ${a.ping} ms`:``}`,d=+((a.team??0)===0),f=i&&s&&t.teamCount(d)<4;return Q(`div`,{class:`mp-player ${a.id===t.me?`me`:``} ${a.bot?`is-bot`:``}`},Q(`i`,{class:`swatch`,style:{background:vh(s?eh[a.team??0]:a.jacket)}}),Q(`div`,{class:`who`},Q(`b`,null,(a.id===n.hostId?`👑 `:``)+(a.bot&&s?Wh[a.bot]+` `:``)+a.name+(a.id===t.me?` (${$(`mp.youShort`)})`:``)),Q(`small`,null,`${u}${o?` · ${`★`.repeat(a.wins)}${`☆`.repeat(Math.max(0,Math.ceil(r.series/2)-a.wins))}`:``}`)),l,f?Q(`button`,{class:`mp-x swap`,title:$(`mp.switchTeam`),"aria-label":$(`mp.switchTeam`),onclick:()=>e.onTeam(a.id,d)},`⇄`):``,i&&a.id!==t.me?Q(`button`,{class:`mp-x`,title:a.bot?$(`mp.removeBot`):$(`mp.kick`),"aria-label":a.bot?$(`mp.removeBot`):$(`mp.kick`),onclick:()=>e.onKick(a.id)},`✕`):``)},l=(t,n)=>Q(`div`,{class:`mp-player empty`},Q(`i`,{class:`swatch`}),Q(`div`,{class:`who`},Q(`small`,null,t)),i?Q(`div`,{class:`mp-bots`,title:$(`mp.addBot`)},Ym.map(t=>Q(`button`,{class:`mp-bot ${t}`,title:`${$(`mp.addBot`)}: ${$(`mp.bot.`+t)} — ${$(`mp.bot.`+t+`.desc`)}`,"aria-label":`${$(`mp.addBot`)}: ${$(`mp.bot.`+t)}`,onclick:()=>e.onAddBot(t,n)},Wh[t]))):``),u=8-n.players.length;if(s){let e=[0,1].map(e=>{let t=n.players.filter(t=>(t.team??0)===e),r=Math.min(4-t.length,u),a=t.map(c);for(let t=0;t<Math.max(0,r);t++)a.push(l($(i?`mp.openSlotBot`:`mp.openSlot`),e));return Q(`div`,{class:`mp-team t${e}`},Q(`div`,{class:`mp-team-head`},Q(`i`,{class:`swatch`,style:{background:vh(eh[e])}}),Q(`b`,null,Gh(e)),Q(`small`,null,` ${t.length}/4`)),...a)});this.players.className=`mp-players teams`,this.players.replaceChildren(...e)}else{let e=n.players.map(c);for(let r=0;r<u;r++)e.push(l(r===0&&n.players.length===1?$(`mp.waitingFriend`,{code:t.code}):$(i?`mp.openSlotBot`:`mp.openSlot`)));this.players.className=`mp-players`,this.players.replaceChildren(...e)}let d=t.mePlayer;this.me.replaceChildren(qh($(`menu.skier`),[`slim`,`classic`,`big`].map(t=>Kh($(`build.`+t),d.build===t,()=>{e.click(),e.onProfile({build:t})}))),qh($(`mp.jacket`),Q(`div`,{class:`swatches`},hh.map((t,n)=>Q(`button`,{class:`sw ${d.jacket===n?`on`:``}`,style:{background:vh(n)},"aria-label":`${$(`mp.jacket`)} ${n+1}`,onclick:()=>{e.click(),e.onProfile({jacket:n})}})))),s?Q(`div`,{class:`mp-hint`},$(`mp.teamJacket`)):``);let p=t=>{e.click(),e.onSetting(t)},m=f.find(e=>e.id===r.resort)??f[0],h=e=>$(m.routes.find(t=>t.id===e)?.nameKey??e),g=!i,_=(e,t,n)=>Q(`button`,{class:`mp-tab ${e?`on`:``}`,disabled:g||void 0,role:`tab`,"aria-selected":e?`true`:`false`,onclick:()=>!g&&!e&&n()},t);this.settingsBox.replaceChildren(Q(`div`,{class:`mp-tabs`,role:`tablist`},_(!s,`🏁 `+$(`mp.tab.ffa`),()=>p({kind:`race`})),_(s,`👥 `+$(`mp.tab.teams`),()=>p({kind:`pack`}))),s?qh($(`mp.mode`),Kh(`🐺 `+$(`mp.kind.pack`),r.kind===`pack`,()=>p({kind:`pack`}),g)):qh($(`mp.mode`),Kh(`🏁 `+$(`mp.kind.race`),r.kind===`race`,()=>p({kind:`race`}),g),Kh(`🛹 `+$(`mp.kind.park`),r.kind===`park`,()=>p({kind:`park`}),g),Kh(`🐺 `+$(`mp.kind.tag`),r.kind===`tag`,()=>p({kind:`tag`}),g)),Q(`div`,{class:`mp-kind-desc`},$(`mp.kind.`+r.kind+`.desc`)),r.kind===`pack`?qh($(`mp.wolves`),[25,50,80].map(e=>Kh(`🐺 ${e}`,r.wolves===e,()=>p({wolves:e}),g))):``,qh($(`menu.resort`),f.map(e=>Kh(`${e.flag} ${e.name}`,e.id===r.resort,()=>p({resort:e.id}),g))),r.kind===`park`?qh($(`mp.run`),Kh($(`menu.park`),!0,()=>{},!0)):qh($(`mp.run`),[`olimpia`,`red`,`blue`].map(e=>Q(`button`,{class:`chip run ${r.route===e?`on`:``}`,disabled:g||void 0,onclick:()=>!g&&p({route:e})},Q(`span`,{class:`diff-dot ${e===`olimpia`?`black`:e}`}),h(e)))),qh($(`mp.weather`),[`bluebird`,`snow`,`fog`].map(e=>Kh($(`weather.`+e),r.weather===e,()=>p({weather:e}),g))),qh($(`mp.time`),[`morning`,`noon`,`afternoon`,`sunset`].map(e=>Kh($(`mp.time.`+e),r.time===e,()=>p({time:e}),g))),qh($(`mp.collisions`),Kh($(`mp.on`),r.collisions,()=>p({collisions:!0}),g),Kh($(`mp.off`),!r.collisions,()=>p({collisions:!1}),g)),qh($(`mp.boosts`),[-1,3,5,10,0].map(e=>Kh(e===-1?`∞`:e===0?$(`mp.off`):`${e}×`,r.boost===e,()=>p({boost:e}),g))),r.kind===`race`?qh($(`mp.ghost`),Kh($(`mp.on`),r.ghosts,()=>p({ghosts:!0}),g),Kh($(`mp.off`),!r.ghosts,()=>p({ghosts:!1}),g)):``,qh($(`mp.series`),[1,3,5].map(e=>Kh(e===1?$(`mp.single`):$(`mp.bestOf`,{n:e}),r.series===e,()=>p({series:e}),g))),g?Q(`div`,{class:`mp-hint`},$(`mp.hostPicks`)):``);let v=n.players.filter(e=>e.id!==t.me),y=this.forcedStatus;if(!y){let e=n.players.filter(e=>!e.bot&&e.online&&e.resort!==r.resort),o=n.players.filter(e=>!e.bot&&e.online&&!e.ready);!t.connected&&!i?y=$(`mp.connecting`):v.length===0?y=$(i?`mp.shareCodeBots`:`mp.shareCode`,{code:t.code}):s&&(t.teamCount(0)===0||t.teamCount(1)===0)?y=$(`mp.needTeams`):e.length?y=$(`mp.isLoading`,{name:e.map(e=>e.name).join(`, `),resort:a(r.resort)}):t.allReady()?y=$(`mp.starting`):o.length&&(y=$(`mp.waitingFor`,{names:o.map(e=>e.name).join(`, `)}))}this.status.textContent=y;let b=d.ready;this.foot.replaceChildren(Q(`button`,{class:`btn ghost`,onclick:()=>{e.click(),e.onLeave()}},`‹ `+$(`mp.leave`)),Q(`button`,{class:`btn ${b?``:`primary`} mp-ready`,disabled:!t.connected&&!i||void 0,onclick:()=>e.onReady()},b?`✓ `+$(`mp.readyOn`):$(`mp.readyBtn`)))}},Zh=class{el;api;body;constructor(e){this.api=e,this.body=Q(`div`),this.el=Q(`div`,{class:`screen dim`},Q(`div`,{class:`panel glass mp-results`},this.body))}render(){let{room:e,standings:t,info:n}=this.api,r=this.api,i=e.state,a=n.settings.kind,o=Qm(a)&&r.teams.length===2,s=t=>{let n=e.player(t);return n?(n.bot?Wh[n.bot]+` `:``)+n.name:$(`mp.player`)},c=n=>t.find(e=>e.id===n)?.team??e.player(n)?.team??0,l=t=>o?eh[c(t)]:e.player(t)?.jacket??0,u=f.find(e=>e.id===n.settings.resort)??f[0],d=u.routes.find(e=>e.id===n.settings.route),p=d?.timing?.medals,m=t[0],h=m?.id===e.me,g;g=m?a===`tag`&&m.wolf?h?$(`mp.wolfWinsYou`):$(`mp.wolfWins`,{name:s(m.id)}):a!==`park`&&m.status!==`ok`&&!o?$(`mp.nobody`):h?$(`mp.youWin`):$(`mp.wins`,{name:s(m.id)}):$(`mp.over`);let _=``;if(o){let[t,n]=r.teams,i=c(e.me);g=t.place===n.place?$(`mp.teamDraw`):t.team===i?$(`mp.teamWinsYou`):$(`mp.teamWins`,{team:Gh(t.team)}),_=Q(`div`,{class:`mp-teams-res`},r.teams.map(e=>Q(`div`,{class:`mp-team-res ${e.place===1&&t.place!==n.place?`win`:``}`},Q(`i`,{class:`swatch`,style:{background:vh(eh[e.team])}}),Q(`b`,null,Gh(e.team)),Q(`span`,null,$(`mp.teamLine`,{n:e.finished,m:e.members,c:e.caught})),isFinite(e.best)?Q(`small`,null,` · ${zp(e.best)}`):``)))}let v=e=>`${Math.round(e*3.6)} km/h`,y=t.map(t=>{let n;n=a===`park`?`${t.score.toLocaleString(`en-US`)} ${$(`mp.pts`)}`:t.wolf&&a===`tag`?`🐺 ${$(`mp.caughtN`,{n:t.caught})}`:t.status===`ok`?zp(t.time):t.status===`caught`?a===`pack`&&t.dist?`🐺 ${$(`mp.caught`)} · ${Math.round(t.dist)} m`:`🐺 ${$(`mp.caught`)}`:`DNF`;let r=a!==`park`&&t.status===`ok`&&p&&!t.wolf?Rp(t.time,p):null,i=a!==`park`&&t.status===`ok`&&m&&m.status===`ok`&&t.place>1&&!m.wolf?`+${(t.time-m.time).toFixed(2)}`:``;return Q(`tr`,{class:t.id===e.me?`me`:``},Q(`td`,{class:`pl`},t.place===1&&!o?`🏆`:String(t.place)),Q(`td`,null,Q(`i`,{class:`swatch`,style:{background:vh(l(t.id),t.wolf)}}),Q(`b`,null,s(t.id))),Q(`td`,{class:`num`},n,i?Q(`small`,null,` ${i}`):``),Q(`td`,null,r?Uh[r]:t.penalty>0?Q(`small`,null,`+${t.penalty}s ${$(`mp.pen`)}`):``),Q(`td`,{class:`num`},t.topSpeed?v(t.topSpeed):`—`),Q(`td`,{class:`stars`},t.stars?`★`.repeat(t.stars):`—`))}),b=i.settings.series>1,x=Math.ceil(i.settings.series/2),S=i.players.filter(e=>e.ready&&e.online).length,C=i.players.filter(e=>e.online).length,w=e.mePlayer;this.body.replaceChildren(Q(`div`,{class:`mp-res-head`},Q(`span`,{class:`k`},`${$(`mp.kind.`+a)} · ${$(`mp.round`,{n:n.round})} · ${u.flag} ${$(a===`park`?`menu.park`:d?.nameKey??``)}`),Q(`h2`,null,g)),_,Q(`table`,{class:`mp-table`},Q(`thead`,null,Q(`tr`,null,Q(`th`,null,`#`),Q(`th`,null,$(`mp.player`)),Q(`th`,null,$(a===`park`?`park.score`:`hud.time`)),Q(`th`,null,``),Q(`th`,null,$(`mp.top`)),Q(`th`,null,$(`mp.jumps`)))),Q(`tbody`,null,y)),b?Q(`div`,{class:`mp-series`},i.seriesWinner?Q(`b`,null,`🏆 ${o?$(`mp.seriesWonTeam`,{team:Gh(c(i.seriesWinner))}):$(`mp.seriesWon`,{name:s(i.seriesWinner)})}`):Q(`span`,null,$(`mp.seriesTo`,{n:x})),Q(`div`,{class:`mp-series-row`},i.players.map(e=>Q(`span`,null,Q(`i`,{class:`swatch`,style:{background:vh(o?eh[e.team??0]:e.jacket)}}),`${e.name} `,Q(`b`,null,`${e.wins}`))))):``,Q(`div`,{class:`mp-foot`},Q(`button`,{class:`btn ghost`,onclick:()=>{r.click(),r.onLeave()}},`‹ `+$(`mp.leave`)),e.isHost?Q(`button`,{class:`btn`,onclick:()=>{r.click(),r.onLobby()}},$(`mp.toLobby`)):Q(`span`,{class:`mp-hint`},$(`mp.hostLobby`)),Q(`button`,{class:`btn ${w.ready?``:`primary`} mp-ready`,onclick:()=>{r.click(),r.onRematch()}},`${w.ready?`✓ `:`↻ `}${i.seriesWinner?$(`mp.newSeries`):$(`mp.rematch`)} (${S}/${C})`)))}},Qh=30,$h=1.3,eg=[`GG`,`😂`,`mp.emote.catch`,`👋`];function tg(e,t,n){let r=e.pos.x-t.x,i=e.pos.z-t.z,a=e.pos.y-t.y,o=Math.hypot(r,i);if(o>$h||Math.abs(a)>1.9)return`none`;let s=o>.01?r/o:Math.sin(e.yaw+Math.PI/2),c=o>.01?i/o:Math.cos(e.yaw+Math.PI/2),l=$h-o;e.pos.x+=s*l*.55,e.pos.z+=c*l*.55;let u=-(e.vel.x*s+e.vel.z*c),d=t.vx*s+t.vz*c,f=u+d;if(f<=.2||n>0)return`touch`;let p=f*.55+1.2;e.vel.x+=s*p,e.vel.z+=c*p;let m=-a>.5&&t.vy<-3;return f>9&&d>u+2||f>17||m&&f>3?`hard`:`bump`}var ng=class{g;room=null;remotes=new Map;info=null;went=!1;done=!1;finished=!1;caught=!1;sentResult=!1;boostsLeft=-1;immuneUntil=0;bestStars=0;topSpeed=0;doneAt=0;lastCount=0;myHist=[];hist=new Map;lastSnap=0;lastScore=-1;contactCool=new Map;spectateId=``;standings=null;resultsTimer=0;graceToast=!1;draftOn=!1;layer;tagLayer;tags=new Map;selfBubble;panel;netBadge;screen=`none`;entry=null;lobby=null;results=null;reloading=!1;v=new U;v2=new U;panelAt=0;panelKey=``;bots=new Map;botAcc=0;botSnapAt=0;botCool=new Map;packSim=null;packView=null;wolves=[];packSentAt=0;dodgeCool=0;teams=[];constructor(e,t){this.g=e,this.tagLayer=Q(`div`,{class:`mp-tags`}),this.panel=Q(`div`,{class:`mp-panel glass hidden`}),this.netBadge=Q(`div`,{class:`mp-net hidden`}),this.layer=Q(`div`,{id:`mp`},this.tagLayer,this.panel,this.netBadge),this.selfBubble=this.makeTag(!0),t.appendChild(this.layer),window.addEventListener(`keydown`,e=>{if(e.repeat||!this.room||!this.info)return;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`))return;let n=[`Digit1`,`Digit2`,`Digit3`,`Digit4`].indexOf(e.code);n>=0&&(this.g.state===`skiing`||this.g.state===`results`)&&this.emote(n)})}get active(){return!!this.room}get racing(){return!!this.room&&!!this.info&&this.g.mode===`mp`}get kind(){return this.info?.settings.kind??`race`}get isWolf(){return!!this.info&&this.info.wolfId===this.room?.me}profile(){let e=this.g.settings;return{id:sh(),name:(e.playerName||``).trim()||$(`mp.player`),build:e.build??`classic`,jacket:e.jacket??0,resort:p.id}}open(e=``){let t=ch();t&&!this.room?this.connect(t.code,t.host):this.room?this.showLobby():(this.screen=`entry`,this.g.showLobbyBackdrop(),this.entry=new Yh({name:this.g.settings.playerName,code:e,local:new URLSearchParams(location.search).get(`net`)===`local`,click:()=>this.g.audio.click(),onName:e=>{this.g.settings.playerName=e.slice(0,16),om(this.g.settings)},onCreate:()=>this.connect(ah(),!0),onJoin:e=>this.connect(e,!1),onBack:()=>this.backToTitle()}),this.g.menus.custom(this.entry.el,()=>this.backToTitle()),e.length===4&&this.g.settings.playerName&&this.connect(e,!1))}backToTitle(){this.screen=`none`,this.g.goTitle()}connect(e,t){let n=new URL(location.href);n.searchParams.has(`room`)&&(n.searchParams.delete(`room`),history.replaceState(null,``,n.toString()));let r=new dh(e,t,this.profile());this.room=r,r.onState=()=>this.onState(),r.onStatus=()=>this.onStatus(),r.onStart=e=>this.onStart(e),r.onSnap=(e,t)=>this.onSnap(e,t),r.onEvent=(e,t)=>this.onEvent(e,t),r.onOver=(e,t)=>this.onOver(e,t),r.onPack=e=>{if(!this.info||r.isHost||!this.wolves.length)return;let t=this.wolves.map(e=>e.target);Rh(e,this.wolves,this.info.order),this.wolves.some((e,n)=>e.target===r.me&&t[n]!==r.me)&&!this.done&&this.g.audio.growl()},this.showLobby()}showLobby(){let e=this.room;e&&(this.cleanupRace(),this.screen=`lobby`,this.g.showLobbyBackdrop(),this.lobby=new Xh({room:e,click:()=>this.g.audio.click(),onProfile:t=>{let n=this.g.settings;t.name!==void 0&&(n.playerName=t.name),t.build&&(n.build=t.build,this.g.setBuild(t.build)),t.jacket!==void 0&&(n.jacket=t.jacket,this.g.setBuild(n.build)),om(n),e.setProfile(t)},onReady:()=>{e.setReady(!e.mePlayer.ready),this.g.audio.click()},onSetting:t=>e.setSettings(t),onAddBot:(t,n)=>{e.addBot(t,n),this.g.audio.click()},onKick:t=>{e.kick(t),this.g.audio.click()},onTeam:(t,n)=>{e.setTeam(t,n),this.g.audio.click()},onLeave:()=>this.leave(),copyLink:()=>this.copyLink()}),this.g.menus.custom(this.lobby.el,()=>this.leave()),this.lobby.render(),this.checkResort())}copyLink(){if(!this.room)return;let e=new URL(location.href);e.search=``,e.searchParams.set(`room`,this.room.code),sessionStorage.getItem(`schuss.net`)===`local`&&e.searchParams.set(`net`,`local`),navigator.clipboard?.writeText(e.toString()).then(()=>this.g.hud.toast($(`mp.copied`)),()=>this.g.hud.toast(e.toString(),6e3))}leave(){this.room?.leave(),this.room=null,this.cleanupRace();for(let e of this.remotes.values())e.dispose();this.remotes.clear();for(let e of this.tags.values())e.el.remove();this.tags.clear(),this.screen=`none`,this.netBadge.classList.add(`hidden`),this.g.goTitle()}checkResort(){let e=this.room;if(!e||this.reloading)return;let t=e.state.settings.resort;if(!e.isHost&&!e.state.hostId||t===p.id||!f.some(e=>e.id===t))return;this.reloading=!0;let n=f.find(e=>e.id===t).name;this.lobby?.setStatus($(`mp.loadingResort`,{resort:n})),this.g.hud.toast($(`mp.loadingResort`,{resort:n}),4e3),setTimeout(()=>{this.g.settings.resort=t,om(this.g.settings),e.suspend(),location.reload()},700)}onStatus(){let e=this.room;if(e){if(e.problem===`closed`||e.problem===`full`||e.problem===`taken`||e.problem===`unsupported`||e.problem===`kicked`){let t=$(`mp.problem.`+e.problem),n=e.isHost;e.leave(),this.room=null,lh(),this.cleanupRace();for(let e of this.remotes.values())e.dispose();if(this.remotes.clear(),e.problem===`taken`&&n){this.connect(ah(),!0);return}this.g.goTitle(),this.open(),this.entry?.setError(t)}else this.lobby?.render()}}onState(){let e=this.room;if(e){this.checkResort();for(let[t,n]of this.remotes)e.player(t)||(n.dispose(),this.remotes.delete(t),this.tags.get(t)?.el.remove(),this.tags.delete(t));this.syncLooks(),this.screen===`lobby`?this.lobby?.render():this.screen===`results`?e.state.phase===`lobby`?this.showLobby():this.results?.render():e.state.phase===`lobby`&&(this.g.state===`results`||this.g.mode===`mp`)&&this.showLobby()}}jacketOf(e){return Qm(this.info?.settings.kind??this.room?.state.settings.kind??`race`)?eh[e.team??0]:e.jacket}syncLooks(){let e=this.room;if(e){for(let t of e.state.players){if(t.id===e.me)continue;let n=this.remotes.get(t.id);n&&n.setLook(t.build,this.jacketOf(t),this.info?.wolfId===t.id)}this.info?this.g.setBuild(this.g.settings.build,this.isWolf,Qm(this.kind)?this.jacketOf(e.mePlayer):void 0):this.g.setBuild(this.g.settings.build)}}onStart(e){let t=this.room;this.cleanupRace(),this.info=e,this.screen=`none`,this.boostsLeft=e.settings.boost,this.isWolf&&(this.boostsLeft=-1),this.immuneUntil=0;for(let n of e.order){if(n===t.me)continue;let r=t.player(n);if(!r)continue;let i=this.remotes.get(n);i||(i=new Th(n,this.g.scene,r.build,this.jacketOf(r),n===e.wolfId,1.3),this.remotes.set(n,i)),i.setLook(r.build,this.jacketOf(r),n===e.wolfId),this.hist.set(n,[]),this.ensureTag(n)}let n=Math.max(0,e.order.indexOf(t.me));this.g.startMpRace(e,n,this.isWolf),this.syncLooks();let r=this.g.mpCourse(e.settings);if(t.isHost&&e.order.forEach((n,i)=>{let a=t.player(n);a?.bot&&this.bots.set(n,new Mh({id:n,tier:a.bot,kind:e.settings.kind,route:r.route,hf:this.g.world.hf,hash:this.g.forest.hash,slot:i,players:e.order.length,startS:r.startS,timing:r.timing,boosts:e.settings.boost,isWolf:n===e.wolfId,seed:og(n)+e.round*7919}))}),e.settings.kind===`pack`&&r.timing){let n=Ih(r.route,this.g.world.hf,e.settings.wolves,og(t.code)+e.round*104729,r.startS,r.timing.finishS);t.isHost?(this.packSim=new Lh(n),this.wolves=this.packSim.wolves):this.wolves=new Lh(n).wolves,this.packView=new Hh(this.wolves.length,this.g.world.hf),this.g.scene.add(this.packView.group)}t.now()>e.at+1e3&&(this.went=!1);let i=$(`mp.kind.`+e.settings.kind),a=e.settings.kind===`tag`&&!this.isWolf?$(`mp.runFromWolf`):e.settings.kind===`pack`?$(`mp.pack.hint`,{team:$(`mp.team.`+(t.mePlayer.team?`red`:`blue`))}):$(`mp.round`,{n:e.round});this.g.hud.center(this.isWolf?$(`mp.youAreWolf`):i,a,e.settings.kind===`pack`?3600:2400),this.panel.classList.remove(`hidden`)}cleanupRace(){this.info=null,this.went=!1,this.done=!1,this.finished=!1,this.caught=!1,this.sentResult=!1,this.bestStars=0,this.topSpeed=0,this.doneAt=0,this.lastCount=0,this.myHist=[],this.hist.clear(),this.contactCool.clear(),this.spectateId=``,this.standings=null,this.graceToast=!1,this.draftOn=!1,this.lastScore=-1,clearTimeout(this.resultsTimer),this.panel.classList.add(`hidden`);for(let e of this.tags.values())e.el.classList.add(`hidden`);this.selfBubble.el.classList.add(`hidden`);for(let e of this.remotes.values())e.model.root.visible=!1;this.g.body&&(this.g.body.draft=0),this.bots.clear(),this.botAcc=0,this.botCool.clear(),this.packView?.dispose(),this.packView=null,this.packSim=null,this.wolves=[],this.teams=[]}toGo(){return!this.info||!this.room?0:(this.info.at+(this.isWolf?th*1e3:0)-this.room.now())/1e3}raceTime(){return!this.info||!this.room?0:(this.room.now()-this.info.at)/1e3}countdown(){if(this.went||!this.info)return!1;let e=this.toGo(),t=Math.ceil(e);return e>0?(t!==this.lastCount&&t>=1&&t<=3&&(this.g.audio.beep(!1),this.g.hud.center(String(t),this.isWolf?$(`mp.wolfReleased`):``,800)),this.lastCount=t,!0):(this.went=!0,this.g.audio.beep(!0),this.g.hud.center(this.isWolf?$(`mp.hunt`):$(`hud.go`),``,800),this.immuneUntil=this.g.simTime+1.2,!1)}frame(e){let t=this.room;if(!t)return;let n=this.g,r=!!this.info&&n.mode===`mp`&&(n.state===`skiing`||n.state===`results`),i=t.now();for(let[t,a]of this.remotes)a.update(e,i,n.world.hf,r&&this.info.order.includes(t));if(!r)return;t.isHost&&(this.bots.size||this.packSim)&&this.runBots(e,i),this.wolves.length&&(t.isHost||zh(this.wolves,e),this.packView?.update(e,this.wolves,n.rig.camera.position));let a=performance.now();a-this.lastSnap>1e3/Qh-2&&(this.lastSnap=a,t.sendSnap(this.snapshot(i)));let o=n.body,s=this.raceTime();if(this.went&&!this.done){this.topSpeed=Math.max(this.topSpeed,o.speed);let e=this.progress(),t=this.myHist[this.myHist.length-1];(!t||s-t.t>.1&&e>t.s)&&this.myHist.push({t:s,s:e})}for(let[e,t]of this.remotes){let n=this.hist.get(e);if(!n||!t.snap)continue;let r=n[n.length-1],i=(t.t-this.info.at)/1e3;(!r||i-r.t>.1&&t.s>r.s)&&n.push({t:i,s:t.s})}if(this.updateDraft(),this.kind===`park`&&this.went&&!this.done&&s>=90&&(this.g.hud.center($(`mp.timeUp`),`${n.parkScore.toLocaleString(`en-US`)} ${$(`mp.pts`)}`,2500),this.g.audio.bell(),this.finishWith({status:`ok`,time:90,raw:90,penalty:0,score:n.parkScore})),this.kind===`park`&&n.parkScore!==this.lastScore&&(this.lastScore=n.parkScore,t.sendEvent({e:`score`,score:n.parkScore})),this.done&&performance.now()-this.doneAt>2500){let e=this.remotes.get(this.spectateId);if(!e||e.finished||e.out||!e.snap){this.spectateId=``;for(let[e,t]of this.remotes)t.snap&&!t.finished&&!t.out&&t.silence()<3&&(this.spectateId=e)}}else this.spectateId=``}progress(){return this.g.mpProgress()}snapshot(e){let t=this.g,n=t.body,r=0;n.crashed&&(r|=bh.crashed),n.grounded&&(r|=bh.grounded),this.immune()&&(r|=bh.immune),this.finished&&(r|=bh.finished),n.boosting&&(r|=bh.boosting),this.caught&&(r|=bh.caught),n.tuckAmt>.6&&(r|=bh.tuck);let i=n.crashed?n.crashYaw:n.yaw;return Ch(e,n.pos,n.vel,i,t.pose,r,this.progress(),t.parkScore,n.speed)}immune(){return this.g.simTime<this.immuneUntil||!this.went}protect(e=3){this.immuneUntil=Math.max(this.immuneUntil,this.g.simTime+e)}contacts(e){let t=this.info,n=this.room;if(!t||!n||!this.went)return;let r=this.g.body;for(let[t,n]of this.contactCool)this.contactCool.set(t,n-e);let i=t.settings.kind,a=this.immune();if(i===`pack`&&!n.isHost&&!this.done&&this.wolves.length){let e=r.pos.y-this.g.world.hf.height(r.pos.x,r.pos.z),t=Bh(this.wolves,r.pos.x,r.pos.z,e);if(t>=0&&!a){this.caughtByPack();return}t===-2&&this.jumpedWolf()}if(!(r.crashed||this.done))for(let[e,o]of this.remotes){if(!o.snap||o.out||o.finished||o.silence()>1.5)continue;let s=o.predicted,c=r.pos.x-s.x,l=r.pos.z-s.z,u=r.pos.y-s.y;if(Math.hypot(c,l)>$h||Math.abs(u)>1.9)continue;if(i===`tag`&&e===t.wolfId&&!a&&!o.immune&&!o.crashed){this.caught=!0,r.crash(`wolf`),n.sendEvent({e:`caught`,by:e}),this.g.hud.center($(`mp.caughtBy`,{name:this.name(e)}),`🐺`,2400),this.g.audio.growl(),this.finishWith({status:`caught`,time:1/0,raw:1/0,penalty:0,score:0});return}if(i===`tag`&&(this.isWolf||e===t.wolfId)||!t.settings.collisions||a||o.immune)continue;let d=Math.hypot(r.vel.x,r.vel.z),f=tg(r,{x:s.x,y:s.y,z:s.z,vx:o.vel.x,vy:o.vel.y,vz:o.vel.z},this.contactCool.get(e)??0);f!==`none`&&f!==`touch`&&(this.contactCool.set(e,.45),f===`hard`?(r.crash(`player`),n.sendEvent({e:`hit`,by:e,hard:!0}),this.g.hud.center($(`mp.takenOut`),$(`mp.by`,{name:this.name(e)}),1800),this.g.rig.addShake(1)):(this.g.audio.bump(),this.g.rig.addShake(.25+Math.min(.5,Math.abs(Math.hypot(r.vel.x,r.vel.z)-d)*.08))))}}caughtByPack(){!this.done&&this.room&&(this.caught=!0,this.g.body.crash(`wolf`),this.room.sendEvent({e:`caught`,by:`wolf`}),this.g.hud.center($(`mp.pack.caught`),`🐺`,2600),this.g.audio.growl(),this.finishWith({status:`caught`,time:1/0,raw:1/0,penalty:0,score:0}))}jumpedWolf(){performance.now()<this.dodgeCool||(this.dodgeCool=performance.now()+1500,this.g.hud.toast($(`mp.pack.jumped`),1600),this.g.audio.whoosh())}skierList(){let e=this.room,t=this.g.world.hf,n=this.g.body,r=[{id:e.me,x:n.pos.x,y:n.pos.y,z:n.pos.z,vx:n.vel.x,vy:n.vel.y,vz:n.vel.z,out:this.done,immune:this.immune(),crashed:n.crashed,h:n.pos.y-t.height(n.pos.x,n.pos.z),bot:!1}];for(let[e,n]of this.remotes){if(this.bots.has(e)||!n.snap||!this.info?.order.includes(e))continue;let i=n.predicted;r.push({id:e,x:i.x,y:i.y,z:i.z,vx:n.vel.x,vy:n.vel.y,vz:n.vel.z,out:n.out||n.finished||n.silence()>3,immune:n.immune,crashed:n.crashed,h:i.y-t.height(i.x,i.z),bot:!1})}for(let[e,t]of this.bots){let n=t.body;r.push({id:e,x:n.pos.x,y:n.pos.y,z:n.pos.z,vx:n.vel.x,vy:n.vel.y,vz:n.vel.z,out:t.done,immune:t.immune,crashed:n.crashed,h:t.height(),bot:!0})}return r}runBots(e,t){let n=this.room,r=this.info;this.botAcc=Math.min(this.botAcc+e,.25);let i=this.raceTime()-this.botAcc,a=0;for(;this.botAcc>=Eh;){this.botAcc-=Eh,a++;let e=i+a*Eh;for(let[e,t]of this.botCool)this.botCool.set(e,t-Eh);let t=this.skierList();if(this.packSim&&e>0){let e=this.packSim.step(Eh,t.map(e=>({id:e.id,x:e.x,z:e.z,vx:e.vx,vz:e.vz,h:e.h,out:e.out,immune:e.immune,local:e.bot||e.id===n.me})));for(let t of e.caught)t.id===n.me?this.caughtByPack():this.bots.get(t.id)?.catchMe(`wolf`);for(let t of e.dodged)t.id===n.me&&this.jumpedWolf();for(let t of e.charged)t.id===n.me&&!this.done&&this.g.audio.growl()}let o=this.packSim?this.packSim.wolves.flatMap((e,t)=>e.mood===1?[{w:e,i:t}]:[]):null;for(let n of this.bots.values()){let i={raceTime:e,others:t.filter(e=>e.id!==n.id&&(!n.isWolf||e.id!==r.wolfId)),wolf:r.settings.kind===`tag`&&!n.isWolf?t.find(e=>e.id===r.wolfId)??null:null,wolves:o?.map(({w:e,i:t})=>({i:t,x:e.x,z:e.z,vx:Math.sin(e.yaw)*e.speed,vz:Math.cos(e.yaw)*e.speed,mine:e.target===n.id}))};n.step(i),this.botContacts(n,t)}}let o=this.g.world.hf,s=performance.now()-this.botSnapAt>1e3/Qh-2;s&&(this.botSnapAt=performance.now());for(let[e,r]of this.bots){for(let t of r.events)n.sendEventAs(e,t),t.e===`finish`&&t.r.status===`ok`&&Math.random()<.3&&window.setTimeout(()=>this.room?.sendEventAs(e,{e:`emote`,i:0}),1200+Math.random()*1500);r.events.length=0;let i=r.body,a=Ch(t,i.pos,i.vel,i.crashed?i.crashYaw:i.yaw,r.pose,r.flags(),r.s,r.score,i.speed);this.remotes.get(e)?.push(a,t,o),s&&n.sendSnapAs(e,a)}this.packSim&&performance.now()-this.packSentAt>66&&(this.packSentAt=performance.now(),n.sendPack(this.packSim.encode(r.order)))}botContacts(e,t){let n=this.info,r=e.body;if(!e.went||e.done||r.crashed)return;let i=n.settings.kind;for(let a of t){if(a.id===e.id||a.out)continue;let t=r.pos.x-a.x,o=r.pos.z-a.z;if(t*t+o*o>$h*$h||Math.abs(r.pos.y-a.y)>1.9)continue;if(i===`tag`&&a.id===n.wolfId&&!e.immune&&!a.immune&&!a.crashed){e.catchMe(a.id);return}if(i===`tag`&&(e.isWolf||a.id===n.wolfId)||!n.settings.collisions||e.immune||a.immune)continue;let s=e.id+`|`+a.id,c=tg(r,a,this.botCool.get(s)??0);if((c===`bump`||c===`hard`)&&this.botCool.set(s,.45),c===`hard`){e.knock(),this.room.sendEventAs(e.id,{e:`hit`,by:a.id,hard:!0});return}}}updateDraft(){let e=this.g.body,t=0;if(this.went&&!this.done&&e.grounded&&!e.crashed&&e.speed>12&&e.tuckAmt>.5){let n=e.speed,r=e.vel.x/n,i=e.vel.z/n;for(let n of this.remotes.values()){if(!n.snap||n.out||n.crashed||n.speed<9)continue;let a=n.predicted.x-e.pos.x,o=n.predicted.z-e.pos.z,s=a*r+o*i,c=Math.abs(a*i-o*r);if(s>1.5&&s<16&&c<2.2){let e=(1-c/2.2)*(s<10?1:1-(s-10)/6);t=Math.max(t,e)}}}e.draft+=(t-e.draft)*.2;let n=e.draft>.25;n&&!this.draftOn&&this.g.audio.whoosh(),this.draftOn=n}canBurst(){return!this.racing||!this.done&&this.boostsLeft!==0}usedBurst(){this.racing&&this.boostsLeft>0&&this.boostsLeft--}noteStars(e){this.racing&&!this.done&&(this.bestStars=Math.max(this.bestStars,e))}split(e,t){let n=this.room;if(!n||!this.racing)return null;n.sendEvent({e:`split`,i:e,time:t});let r=1/0,i=``;for(let[t,a]of n.splits)t!==n.me&&a[e]!==void 0&&a[e]<r&&(r=a[e],i=t);return i?{delta:t-r,vs:this.name(i)}:null}localFinish(e,t,n){this.finished=!0,this.finishWith({status:`ok`,time:e,raw:t,penalty:n,score:this.g.parkScore})}giveUp(){this.racing&&!this.done&&this.finishWith({status:`dnf`,time:1/0,raw:1/0,penalty:0,score:this.g.parkScore})}finishWith(e){if(this.sentResult||!this.room)return;this.sentResult=!0,this.done=!0,this.doneAt=performance.now();let t={...e,time:isFinite(e.time)?e.time:1e9,raw:isFinite(e.raw)?e.raw:1e9,topSpeed:this.topSpeed,stars:this.bestStars,caught:0};this.room.sendEvent({e:`finish`,r:t})}name(e){return this.room?.player(e)?.name??$(`mp.player`)}onSnap(e,t){let n=this.room;if(!n)return;let r=this.remotes.get(e);r&&r.push(t,n.now(),this.g.world.hf)}onEvent(e,t){let n=this.room;if(!n)return;let r=e===n.me;switch(t.e){case`emote`:{let n=r?this.selfBubble:this.tags.get(e);if(n){let e=eg[t.i]??``;n.bubble.textContent=e.startsWith(`mp.`)?$(e):e,n.bubbleUntil=performance.now()+2800}r||this.g.audio.click();break}case`finish`:if(r)break;t.r.status===`ok`&&this.kind!==`park`?(this.g.hud.toast(`🏁 ${this.name(e)} · ${zp(t.r.time)}`,3200),!this.done&&!this.graceToast&&this.kind===`race`&&(this.graceToast=!0,this.g.hud.toast($(`mp.grace`,{s:45}),3600))):t.r.status===`dnf`&&this.g.hud.toast($(`mp.gaveUp`,{name:this.name(e)}),2600);break;case`hit`:t.by===n.me?(this.g.hud.toast($(`mp.youTookOut`,{name:this.name(e)}),2600),this.g.audio.bump()):r||this.g.hud.toast($(`mp.tookOut`,{a:this.name(t.by),b:this.name(e)}),2600);break;case`caught`:if(this.packSim&&t.by===`wolf`&&this.packSim.release(e),r)break;if(t.by===`wolf`){this.g.hud.toast($(`mp.pack.wasCaught`,{name:this.name(e)}),2600);break}t.by===n.me?(this.g.hud.center($(`mp.youCaught`,{name:this.name(e)}),`🐺`,2200),this.g.audio.howl()):this.g.hud.toast($(`mp.wasCaught`,{name:this.name(e)}),2600)}}emote(e){this.room&&this.info&&this.room.sendEvent({e:`emote`,i:e})}onOver(e,t=[]){this.standings=e,this.teams=t,this.sentResult||(this.sentResult=!0,this.done=!0),clearTimeout(this.resultsTimer);let n=Math.max(600,2200-(performance.now()-this.doneAt));this.resultsTimer=window.setTimeout(()=>this.showResults(),n)}showResults(){let e=this.room;if(!e||!this.standings||!this.info)return;this.g.endMpRace(),this.screen=`results`,this.panel.classList.add(`hidden`),this.results=new Zh({room:e,standings:this.standings,teams:this.teams,info:this.info,click:()=>this.g.audio.click(),onRematch:()=>e.setReady(!e.mePlayer.ready),onLobby:()=>e.toLobby(),onLeave:()=>this.leave()}),this.g.menus.custom(this.results.el,()=>this.leave()),this.results.render();let t=this.standings.find(t=>t.id===e.me);(this.teams.length?this.teams[0].place===1&&this.teams[1]?.place!==1&&this.teams[0].team===t?.team:t?.place===1)&&this.g.audio.bell()}spectateView(){let e=this.spectateId?this.remotes.get(this.spectateId):null;return!e||!e.snap?null:{pos:e.pos,vel:e.vel,yaw:e.yaw,speed:e.speed,tuck:e.flags&bh.tuck?1:0,grounded:e.grounded,crashed:e.crashed}}get blocksPause(){return this.racing}lateUpdate(){let e=this.room,t=this.g;if(!e)return;let n=e.isHost?Math.max(0,...e.state.players.filter(t=>t.id!==e.me&&t.online).map(e=>e.ping)):Math.round(e.rtt),r=!e.isHost&&!e.connected;if(this.netBadge.classList.toggle(`hidden`,this.g.mode!==`mp`&&!r),this.netBadge.classList.toggle(`bad`,r),this.netBadge.textContent=r?`⚠ ${$(`mp.reconnecting`)}`:`📶 ${n} ms · ${e.code}`,!(this.info&&t.mode===`mp`&&t.state===`skiing`)){for(let e of this.tags.values())e.el.classList.add(`hidden`);this.selfBubble.el.classList.add(`hidden`);return}this.updateTags(),t.state===`skiing`&&performance.now()-this.panelAt>200&&(this.panelAt=performance.now(),this.updatePanel()),this.kind===`park`&&t.state===`skiing`&&t.hud.setTimer(Math.max(0,90-Math.max(0,this.raceTime())));let i=this.spectateId?this.remotes.get(this.spectateId):null;i&&t.state===`skiing`&&(t.hud.setSpeed(i.speed),t.hud.prompt($(`mp.spectating`,{name:this.name(i.id)})))}makeTag(e=!1){let t=Q(`b`),n=Q(`span`,{class:`sub`}),r=Q(`div`,{class:`bubble`}),i=Q(`div`,{class:`mp-tag hidden ${e?`self`:``}`},r,Q(`div`,{class:`plate`},t,n));return this.tagLayer.appendChild(i),{el:i,name:t,sub:n,bubble:r,bubbleUntil:0}}ensureTag(e){this.tags.has(e)||this.tags.set(e,this.makeTag())}gapTo(e){let t=this.remotes.get(e),n=this.hist.get(e);if(!t||!n||n.length<2||this.myHist.length<2)return null;let r=this.progress(),i=this.raceTime();if(t.s>r+.5){let e=ig(n,r);return e===null?null:i-e}if(t.s<r-.5){let e=(t.t-this.info.at)/1e3,n=ig(this.myHist,t.s);return n===null?null:-(e-n)}return 0}updateTags(){let e=this.g,t=e.rig.camera,n=window.innerWidth,r=window.innerHeight,i=this.room,a=performance.now(),o=this.info?.wolfId??``;for(let[e,s]of this.tags){let c=this.remotes.get(e),l=i.player(e);if(!c||!c.snap||!l||c.out){s.el.classList.add(`hidden`);continue}s.el.classList.remove(`hidden`),s.el.style.setProperty(`--jc`,vh(this.jacketOf(l),e===o));let u=c.silence()>3;rg(s.name,(e===o?`🐺 `:``)+(l.bot?sg[l.bot]+` `:``)+l.name),rg(s.sub,u?`⚠ ${$(`mp.connection`)}`:this.tagSub(e,c)),s.el.classList.toggle(`lost`,u),s.bubble.classList.toggle(`on`,s.bubbleUntil>a),this.v.copy(c.pos),this.v.y+=2.75,this.place(s.el,this.v,t,n,r)}let s=this.selfBubble;s.bubbleUntil>a?(s.el.classList.remove(`hidden`),s.bubble.classList.add(`on`),this.v.copy(e.renderPosition),this.v.y+=2.75,this.place(s.el,this.v,t,n,r)):s.el.classList.add(`hidden`)}place(e,t,n,r,i){let a=this.v2.copy(t).project(n),o=a.z>1,s=(a.x*.5+.5)*r,c=(-a.y*.5+.5)*i;o&&(s=r-s,c=i-40);let l=o||s<46||s>r-46||c<46||c>i-46;if(e.classList.toggle(`edge`,l),l){s=Math.max(46,Math.min(r-46,s)),c=Math.max(46,Math.min(i-46,c));let t=Math.atan2(c-i/2,s-r/2);e.style.setProperty(`--ang`,`${t}rad`)}e.style.transform=`translate(${s.toFixed(1)}px, ${c.toFixed(1)}px)`}tagSub(e,t){let n=this.kind;if(t.finished&&n!==`park`){let t=this.room?.results.get(e);return t&&t.status===`ok`?`🏁 ${zp(t.time)}`:`🏁`}if(t.crashed)return`💥`;if(n===`park`)return`${t.score.toLocaleString(`en-US`)} ${$(`mp.pts`)}`;let r=Math.round(this.g.renderPosition.distanceTo(t.pos));if(n===`tag`||this.done)return`${r} m`;let i=this.gapTo(e);return i===null||Math.abs(i)<.05?`${r} m`:i>0?$(`mp.ahead`,{s:i.toFixed(1)}):$(`mp.behind`,{s:(-i).toFixed(1)})}updatePanel(){let e=this.room,t=this.info,n=t.settings.kind,r=[];for(let i of t.order){let a=e.player(i);if(!a)continue;let o=i===e.me,s=o?null:this.remotes.get(i),c=e.results.get(i),l=o?this.progress():s?.s??0,u=o?this.g.parkScore:s?.score??0,d,f=``;n===`park`?(d=-u,f=u.toLocaleString(`en-US`)):c&&c.status===`ok`?(d=-1e6+c.time,f=zp(c.time)):c?(d=1e6,f=c.status===`caught`?`🐺`:`DNF`):(d=-l,f=o?``:s&&s.silence()>3?`⚠`:(()=>{let e=this.gapTo(i);return e===null?``:e>0?`+${e.toFixed(1)}`:`−${(-e).toFixed(1)}`})()),r.push({id:i,name:(i===t.wolfId?`🐺 `:``)+(a.bot?sg[a.bot]+` `:``)+a.name,jc:vh(this.jacketOf(a),i===t.wolfId),key:d,done:!!c,text:f,me:o})}r.sort((e,t)=>e.key-t.key);let i=r.findIndex(e=>e.me)+1,a=[];if(this.boostsLeft>=0&&t.settings.boost!==-1&&!this.isWolf&&a.push(Q(`div`,{class:`mp-e`},Q(`span`,{class:`kc`},`E`),` × ${this.boostsLeft}`)),this.g.body.draft>.25&&a.push(Q(`div`,{class:`mp-draft`},`≋ ${$(`mp.slipstream`)}`)),this.immune()&&this.went&&!this.done&&a.push(Q(`div`,{class:`mp-immune`},`🛡 ${$(`mp.protected`)}`)),n===`pack`)for(let n of[0,1]){let r=t.order.filter(t=>(e.player(t)?.team??0)===n),i=r.filter(t=>e.results.get(t)?.status===`caught`).length,o=r.filter(t=>e.results.get(t)?.status===`ok`).length;a.push(Q(`div`,{class:`mp-teamline`},Q(`i`,{style:{background:vh(eh[n])}}),Q(`b`,null,$(`mp.team.`+(n?`red`:`blue`))),Q(`span`,null,` ⛷ ${r.filter(t=>!e.results.has(t)).length} · 🏁 ${o} · 🐺 ${i}`)))}let o=JSON.stringify([i,r.map(e=>[e.name,e.jc,e.text]),a.map(e=>e.textContent)]);o!==this.panelKey&&(this.panelKey=o,this.panel.replaceChildren(Q(`div`,{class:`pos`},Q(`b`,null,ag(i)),Q(`span`,null,` / ${r.length}`)),Q(`ol`,null,r.map(e=>Q(`li`,{class:e.me?`me`:``},Q(`i`,{style:{background:e.jc}}),Q(`span`,{class:`n`},e.name),Q(`span`,{class:`g`},e.text)))),...a))}};function rg(e,t){e.textContent!==t&&(e.textContent=t)}function ig(e,t){if(!e.length||t<e[0].s||t>e[e.length-1].s)return null;let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i].s>t?r=i:n=i}let i=e[n],a=e[r],o=(t-i.s)/(a.s-i.s||1);return i.t+(a.t-i.t)*o}function ag(e){return $(`mp.ord.`+Math.min(8,Math.max(1,e)))}function og(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var sg={easy:`🟢`,normal:`🟡`,hard:`🔴`,boss:`⚫`},cg=1.3,lg=1/120,ug=[`low`,`medium`,`high`,`ultra`],dg=[`carve`,`tuck`,`jump`,`brake`,`skate`,`lift`];function fg(){return{runs:0,vertical:0,distance:0,topSpeed:0,skiTime:0,liftTime:0,crashes:0,airTime:0,bestOlimpia:1/0}}var pg=class{renderer;scene=new Hr;world;rig;day;terrain;forest;props;lifts=[];tracks;particles;snow;streaks;fogBank;ai;input;audio=new Yp;settings;hud;liftHud;board;menus;uiRoot;debugEl;veil;veilText;body=new Kf;model;wildlife;parkScore=0;parkBest=0;gateCooldown=0;arrowSeq=[];padFlipPrev=0;lastGate=null;ghostModel;pose={...Zf};mp=null;mpKind=`race`;prevPos=new U;curPos=new U;renderPos=new U;get renderPosition(){return this.renderPos}state=`title`;mode=`none`;paused=!1;mapOpen=!1;photo=!1;debug=!1;menuScreen=`none`;clock=720;weather=`bluebird`;simTime=0;acc=0;last=performance.now();fps=60;fpsAcc=0;fpsFrames=0;perfWatch=0;perfSamples=[];hints;proj;prevProj;curRoute=-1;checkpoint={x:0,z:0,yaw:0,s:0,route:0};lastCheckpointS;timer=null;timedRoute=null;runClock=0;bestRecord=null;ghostRec=new vp;ghostFrames=null;countdown=0;finishedAt=-1;ttRouteId=`olimpia`;daily=null;medals={bronze:150,silver:132,gold:118,record:108};freeTimerValid=!1;boarding=null;ride=null;liftMult=1;continueUp=!0;skipping=!1;dayStats=fg();lifetime;vertSinceLift=0;lastRunAnnounced=!1;closedToastShown=!1;profile=[];profileDist=0;lastProfilePos=new U;dayEnding=!1;school=null;schoolCard=null;pushPhase=0;airSmooth=0;crashHandled=!1;lastSurfaceSpray=0;boostSmooth=0;photoCam={pos:new U,yaw:0,pitch:0};photoState={minutes:720,focus:20,aperture:0,weather:`bluebird`};composer=null;bloom=null;bokeh=null;useBloom=!1;flyCurve;flyLook;env;obstacleBuf=[];constructor(e,t,n,r){this.world=n,this.settings=r,this.uiRoot=t,this.renderer=new qd({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=4,this.renderer.outputColorSpace=Ut,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.rig=new Fp(n.hf,window.innerWidth/window.innerHeight),this.scene.add(this.rig.camera),this.day=new Sf(this.renderer,this.scene),this.input=new Jp(e,r.bindings),this.lifetime=tm.stats(),this.hints=n.routes.map(()=>-1),this.proj=n.routes.map(()=>({idx:0,s:0,d:1e9,dist:1e9})),this.prevProj=this.proj.map(e=>({...e})),this.lastCheckpointS=n.routes.map(()=>-1);let i=n.hf;this.env={height:(e,t)=>i.height(e,t),normal:(e,t,n)=>i.normal(e,t,n),surface:(e,t)=>i.surfaceAt(e,t),collide:(e,t)=>this.collide(e,t)};let a=(e,t,n)=>new U(e*p.terrain.mirror,t+b(),n);this.flyCurve=new co([a(900,2420,300),a(520,2380,-380),a(150,2400,-860),a(-260,2430,-980),a(-330,2480,-560),a(-120,2240,-60),a(420,2050,420),a(1e3,2150,600)],!0,`centripetal`),this.flyLook=new co([a(-200,2500,-1700),a(-400,2600,-2100),a(-80,2200,-760),a(-60,2140,-700),a(400,1900,400),a(800,2200,3500),a(3e3,2600,5500),a(-800,2700,-2200)],!0,`centripetal`)}async build(e){let t=()=>new Promise(e=>setTimeout(e,0)),n=this.world,r=ff();this.terrain=new hf(n.hf,r),this.terrain.prebuild(),this.scene.add(this.terrain.group);let i=gf(r);this.scene.add(i),e(.88,`loading.forest`),await t(),this.forest=new kf(n),this.scene.add(this.forest.group),this.props=new Mf(n),this.scene.add(this.props.group),e(.93,`loading.lifts`),await t(),this.lifts=h.map(e=>new Ap(e,n.hf));for(let e of this.lifts)this.scene.add(e.group);this.tracks=new Nf(n.hf),this.scene.add(this.tracks.mesh),this.particles=new Pf,this.particles.setViewport(window.innerHeight),this.scene.add(this.particles.points),this.snow=new Ff,this.scene.add(this.snow.points),this.streaks=new If,this.rig.camera.add(this.streaks.lines),this.fogBank=new Lf,this.scene.add(this.fogBank.group),this.ai=new xp(n.hf,n.routes,9),this.scene.add(this.ai.group),this.setBuild(this.settings.build??`classic`);for(let e of this.props.obstacles)this.forest.hash.add(e);for(let e of this.lifts)for(let t of e.obstacles)this.forest.hash.add(t);this.wildlife=new _p(n.hf),this.scene.add(this.wildlife.group),df.uAltShift.value=b(),df.uRockTint.value.setRGB(...p.terrain.rockTint),this.ghostModel=new pp(Yf,{ghost:!0}),this.ghostModel.root.visible=!1,this.scene.add(this.ghostModel.root),e(.97,`loading.sky`),await t(),this.buildUi(),this.applySettings(!0),this.day.setWeather(`bluebird`),this.day.setTime(1012),this.terrain.warm(this.flyCurve.getPoint(0)),window.addEventListener(`resize`,()=>this.onResize()),window.addEventListener(`keydown`,e=>{e.repeat||(e.code===`ArrowUp`||e.code===`ArrowDown`)&&this.pushArrow(e.code===`ArrowUp`?`up`:`down`)});let a=()=>{this.audio.start(),this.applyAudio()};window.addEventListener(`pointerdown`,a),window.addEventListener(`keydown`,a),window.addEventListener(`gamepadconnected`,()=>this.hud.toast($(`toast.gamepad`))),this.renderer.domElement.addEventListener(`click`,()=>{this.photo&&!this.input.pointerLocked&&this.input.requestPointerLock()}),e(1,`loading.done`)}lookKey=``;setBuild(e,t=!1,n){let r=n??this.settings.jacket??0,i=`${e}|${r}|${t}`;if(i===this.lookKey&&this.model)return;this.lookKey=i;let a=this.model,o=new pp(r||t?_h(r,t):Yf,{build:e});if(a){o.root.position.copy(a.root.position),o.root.quaternion.copy(a.root.quaternion),o.root.visible=a.root.visible,o.root.scale.copy(a.root.scale),this.scene.remove(a.root),a.root.traverse(e=>e.geometry?.dispose());for(let e of a.materials)e.dispose()}else o.root.scale.setScalar(cg);this.model=o,this.scene.add(o.root)}buildUi(){this.hud=new xm,this.liftHud=new wm({skip:()=>this.skipLift(),speed:()=>this.cycleLiftSpeed(),getOff:()=>this.toggleGetOff()}),this.board=new Tm(this.input),this.board.canGetOff=()=>this.canGetOff(),this.board.canBoost=()=>this.canBoost(),this.board.canEmote=()=>this.mode===`mp`,this.board.onToggle=e=>{this.settings.boardCollapsed=e,om(this.settings)},this.menus=new km({input:this.input,settings:this.settings,world:this.world,lifts:this.lifts,applySettings:()=>this.applySettings(),startFreeRide:()=>this.startFreeRide(),startSchool:()=>this.startSchool(),startTimeTrial:e=>this.startTimeTrial(e),startDaily:()=>this.startDaily(),startPark:()=>this.startPark(),startMultiplayer:()=>this.mp?.open(),setResort:e=>{this.settings.resort=e,om(this.settings),location.reload()},setBuild:e=>{this.settings.build=e,om(this.settings),this.setBuild(e)},dailySpec:()=>Vp(Bp()),click:()=>this.audio.click()}),this.debugEl=Q(`div`,{id:`debug`,class:`glass hidden`}),this.veilText=Q(`div`,{class:`whoosh`}),this.veil=Q(`div`,{class:`fade-veil`},this.veilText),this.uiRoot.append(this.hud.el,this.liftHud.el,this.liftHud.badge,this.board.el,this.board.chip,this.menus.root,this.debugEl,this.veil),this.board.setCollapsed(this.settings.boardCollapsed),this.board.render(),this.mp=new ng(this,this.uiRoot)}applySettings(e=!1){let t=this.settings;e&&t.qualityAuto&&(t.quality=im()),bm(t.lang);let n=rm[t.quality];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pixelRatio)),this.day.setShadows(n.shadows,n.shadowSize,n.shadowRange),this.renderer.shadowMap.enabled=n.shadows,this.terrain.lodDistances=n.terrainLod,this.forest.hiDist=n.treeHiDist,this.forest.drawDist=n.treeDrawDist,this.forest.farTrees=n.farTrees,this.forest.forceRefresh(),this.particles.scale=n.particles,this.useBloom=n.bloom,this.rig.baseFov=t.fov,this.rig.reduceMotion=t.reduceMotion,this.hud.imperial=t.units===`imperial`,this.applyAudio(),om(t),this.board.render(),this.onResize()}applyAudio(){let e=this.settings;this.audio.setVolumes({master:e.master,sfx:e.sfx,ambience:e.ambience,music:e.music},e.musicOn)}onResize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.rig.camera.aspect=e/t,this.rig.camera.updateProjectionMatrix(),this.particles?.setViewport(t),this.composer?.setSize(e,t),this.composer?.setPixelRatio(this.renderer.getPixelRatio())}start(){this.goTitle();let e=()=>{requestAnimationFrame(e),this.frame()};requestAnimationFrame(e)}frame(){let e=performance.now(),t=(e-this.last)/1e3;this.last=e,t>.1&&(t=.1),this.fpsAcc+=t,this.fpsFrames++,this.fpsAcc>.5&&(this.fps=this.fpsFrames/this.fpsAcc,this.fpsAcc=0,this.fpsFrames=0,this.watchPerf()),this.input.poll(),this.handleGlobalKeys(),this.mp?.frame(t);let n=this.paused&&this.mode!==`mp`||this.mapOpen||this.photo||this.menuBlocks();if(this.photo)this.updatePhoto(t);else if(!n)switch(this.simTime+=t,this.state){case`title`:this.updateTitle(t);break;case`skiing`:this.updateSkiing(t);break;case`boarding`:this.updateBoarding(t);break;case`lift`:this.updateLift(t);break;default:this.updateIdle(t)}this.updateWorldVisuals(t,n),this.mp?.lateUpdate(),this.render(),this.board.syncHeld(),this.input.endFrame()}menuBlocks(){return!1}watchPerf(){if(this.settings.qualityAuto&&this.state===`skiing`&&!this.paused&&(this.perfWatch+=.5,!(this.perfWatch<3)&&(this.perfSamples.push(this.fps),this.perfSamples.length>=8))){let e=this.perfSamples.reduce((e,t)=>e+t,0)/this.perfSamples.length;this.perfSamples=[];let t=ug.indexOf(this.settings.quality);e<38&&t>0&&(this.settings.quality=ug[t-1],this.applySettings(),this.hud.toast(`${$(`settings.quality`)}: ${$(`settings.`+this.settings.quality)}`))}}boardCtx(){return this.photo?`photo`:this.paused||this.mapOpen||this.state===`title`||this.state===`summary`||this.state===`results`?`menu`:this.state===`lift`||this.state===`boarding`?`lift`:`skiing`}handleGlobalKeys(){let e=this.input,t=this.boardCtx();if(e.context=t,this.board.setContext(t),e.pressed(`board`)&&this.board.toggle(),e.pressed(`music`)&&(this.settings.musicOn=!this.settings.musicOn,this.applySettings(),this.hud.toast($(this.settings.musicOn?`toast.music.on`:`toast.music.off`))),e.pressed(`debug`)&&(this.debug=!this.debug,this.debugEl.classList.toggle(`hidden`,!this.debug)),this.photo)e.pressed(`photo`)||e.pressed(`back`)?this.exitPhoto():e.pressed(`photoSave`)&&this.savePhoto();else if(this.mapOpen)(e.pressed(`map`)||e.pressed(`back`))&&this.closeMap();else if(t===`menu`)e.pressed(`up`)&&this.menus.nav(`up`),e.pressed(`down`)&&this.menus.nav(`down`),e.pressed(`confirm`)&&!this.menus.nav(`confirm`)&&this.state===`results`&&this.retry(),e.pressed(`back`)?this.menus.nav(`back`):e.pressed(`pause`)&&this.paused&&this.resume(),this.state===`results`&&e.pressed(`restart`)&&this.retry();else if(e.pressed(`pause`))this.pause();else if(e.pressed(`map`)||e.pressed(`photo`)){if(this.mode===`mp`){this.hud.toast($(`mp.noPause`));return}e.pressed(`map`)?this.openMap():this.enterPhoto()}else e.pressed(`camera`)&&(t===`lift`?(this.rig.liftCam=Pp[(Pp.indexOf(this.rig.liftCam)+1)%Pp.length],this.rig.lookYaw=0,this.rig.lookPitch=0,this.hud.toast($(`cam.`+this.rig.liftCam))):(this.rig.skiCam=Np[(Np.indexOf(this.rig.skiCam)+1)%Np.length],this.rig.reset(),this.hud.toast($(`cam.`+this.rig.skiCam)))),t===`lift`?(e.pressed(`liftSpeed`)&&this.cycleLiftSpeed(),e.pressed(`skip`)&&this.skipLift(),e.pressed(`getOff`)&&this.toggleGetOff()):e.pressed(`restart`)?this.restartRun():e.pressed(`respawn`)&&this.respawn()}showLobbyBackdrop(){(this.state!==`title`||this.mode!==`none`)&&this.goTitle(!1),this.menuScreen=`sub`}goTitle(e=!0){e&&this.mp?.active&&this.mode===`mp`?this.mp.leave():(this.saveLifetime(),this.state=`title`,this.mode=`none`,this.paused=!1,this.mapOpen=!1,this.endSchoolUi(),this.clearRunState(),this.hud.clearTransient(),this.hud.showSkiing(!1),this.hud.setTimer(null),this.hud.setClock(null),this.hud.setRoute(null),this.liftHud.show(!1),this.model.root.visible=!1,this.ghostModel.root.visible=!1,this.ai.setVisible(!0),this.liftMult=1,this.weather=`bluebird`,this.day.setWeather(`bluebird`),this.applyWeatherFx(),this.clock=1012,this.day.setTime(this.clock),this.props.setWindowGlow(.8),this.body.draft=0,this.setBuild(this.settings.build??`classic`),this.model.root.visible=!1,e&&this.showTitleMenu(),this.audio.setPaused(!1))}showTitleMenu(){this.menuScreen=`title`,this.menus.title(()=>this.menus.settings(()=>this.showTitleMenu()),()=>this.menus.stats(()=>this.showTitleMenu()))}updateTitle(e){let t=this.simTime*.006%1,n=this.flyCurve.getPointAt(t),r=this.flyLook.getPointAt(t),i=this.world.hf.height(n.x,n.z);n.y<i+25&&(n.y=i+25),this.rig.set(n,r,58);for(let t of this.lifts)t.update(e);this.ai.update(e,n)}updateIdle(e){for(let t of this.lifts)t.update(e);if(this.ai.update(e,this.rig.camera.position),this.state===`results`||this.state===`summary`){let t={steer:0,push:!1,brake:!0,tuck:!1,jumpHeld:!1};for(this.acc+=e;this.acc>=lg;)this.prevPos.copy(this.curPos),this.body.step(lg,t,this.env),this.curPos.set(this.body.pos.x,this.body.pos.y,this.body.pos.z),this.acc-=lg;this.body.events.length=0,this.placeModel(this.acc/lg),this.rig.orbit(e,this.renderPos,this.body.yaw+Math.sin(this.simTime*.15)*.8,15,6)}}placeName(e){let t=g.find(t=>t.id===e);return t?$(t.nameKey).replace(/^Rifugio |^Schronisko /,``):e}updateWildlife(e){this.wildlife.enabled=this.mode!==`mp`||this.mpKind!==`pack`;let t=this.body,n=this.world.hf,r=this.curRoute>=0&&n.pisteAt(t.pos.x,t.pos.z)>.35,i=!r&&t.pos.y<p.terrain.treeline+60&&n.surfaceAt(t.pos.x,t.pos.z)!==3,a=this.wildlife.update(e,{pos:this.renderPos,vel:new U(t.vel.x,0,t.vel.z),inForest:i,safe:r,crashed:t.crashed,height:t.pos.y-n.height(t.pos.x,t.pos.z)});for(let e of a)e.type===`fox-greet`?(this.hud.toast($(`fox.greet`),3200),this.audio.yip()):e.type===`wolf-greet`?(this.hud.toast($(`wolf.greet`),3500),this.audio.howl()):e.type===`wolf-chase`?(this.hud.center($(`wolf.chase`),$(`wolf.chase.sub`),3200),this.audio.growl(),this.rig.addShake(.3)):e.type===`wolf-escaped`?(this.hud.toast($(`wolf.escaped`),3e3),this.audio.howl()):e.type===`wolf-caught`&&(t.crash(`wolf`),this.audio.growl());this.wildlife.chasing&&!t.crashed&&(this.hud.prompt($(`wolf.prompt`)),Math.random()<e*.4&&this.audio.growl())}parkish(){return this.mode===`park`||this.mode===`mp`&&this.mpKind===`park`}updateParkMode(){if(!this.parkish()){this.hud.setScore(null,0);return}if(this.parkScore>this.parkBest&&this.mode===`park`){this.parkBest=this.parkScore;let e=tm.bests();e[S(`park.score`)]={time:this.parkScore,splits:[],date:Bp()},tm.saveBests(e)}this.hud.setScore(this.parkScore,this.parkBest);let e=this.world.routes.findIndex(e=>e.def.id===`park`),t=this.world.routes[e],n=this.proj[e];n&&n.dist<60&&n.s>t.length-22&&!this.body.crashed&&!this.skipping&&(this.skipping=!0,this.fade($(`park.again`),()=>{this.skipping=!1,this.spawnParkTop()}))}beginMode(e){this.wildlife?.reset(),this.boostSmooth=0,this.body.boostTime=0,this.rig.boost=0,this.hud.setBoost(null,!1),this.menus.close(),this.menuScreen=`none`,this.mode=e,this.paused=!1,this.mapOpen=!1,this.clearRunState(),this.tracks.clear(),this.hud.clearTransient(),this.model.root.visible=!0,this.liftHud.show(!1),this.ghostModel.root.visible=!1,this.ai.setVisible(e===`free`||e===`school`),this.rig.reset(),this.audio.setPaused(!1)}clearRunState(){this.timer=null,this.timedRoute=null,this.freeTimerValid=!1,this.countdown=0,this.finishedAt=-1,this.boarding=null,this.ride&&(this.ride.lift.playerChair=-1),this.ride=null,this.ghostFrames=null,this.daily=null,this.school=null,this.endSchoolUi()}chosenWeather(){let e=this.settings.weather;if(e===`random`){let e=Math.random();return e<.5?`bluebird`:e<.75?`fog`:`snow`}return e}setConditions(e,t){this.weather=e,this.day.setWeather(e),this.clock=t,this.day.setTime(t),this.applyWeatherFx()}applyWeatherFx(){let e=this.day.weather;this.snow.intensity=e.snowfall,this.fogBank.amount=e.valleyFog,df.uSparkle.value=e.snowfall?.2:1,df.uSnowCover.value=+!!e.snowfall}startFreeRide(e=!1){!tm.flags().schoolDone&&!e?this.startSchool():(this.beginMode(`free`),this.dayStats=fg(),this.vertSinceLift=0,this.lastRunAnnounced=!1,this.closedToastShown=!1,this.dayEnding=!1,this.continueUp=!0,this.setConditions(this.chosenWeather(),i.freeRideStart),this.unloadAt(this.lifts[1],!0),this.hud.toast($(`toast.welcome`,{t:this.clockText(),place:this.placeName(`pomedes`)}),3200),this.hud.toast($(`toast.closing`),3200))}startSchool(){this.beginMode(`school`),this.dayStats=fg(),this.vertSinceLift=0,this.lastRunAnnounced=!1,this.closedToastShown=!1,this.dayEnding=!1,this.continueUp=!0,this.setConditions(`bluebird`,i.liftsOpen);let e=this.routeById(`practice`).pointAt(6);this.spawn(e.x,e.z,Math.atan2(e.tx,e.tz),0),this.setCheckpoint(e.x,e.z,Math.atan2(e.tx,e.tz),3,6),this.school={step:0,done:dg.map(()=>!1),left:0,right:0,tuck:0,wasFast:!1,pushes:0,good:0},this.renderSchoolCard()}startTimeTrial(e,t=null){this.beginMode(t?`daily`:`tt`),this.ttRouteId=e,this.daily=t;let n=this.routeById(e),r=n.def.timing;t?this.setConditions(t.weather,t.minutes):this.setConditions(this.chosenWeather(),690);let i=(t?t.startT:r.start)*n.length,a=r.finish*n.length,o={startS:i,finishS:a,splits:r.splits.map(e=>e*n.length).filter(e=>e>i+30&&e<a-20),gates:n.gates.filter(e=>e.s>i+20).map(e=>({s:e.s,offset:e.offset,width:e.width}))},s=(a-i)/(a-r.start*n.length);this.medals={bronze:r.medals.bronze*s,silver:r.medals.silver*s,gold:r.medals.gold*s,record:r.medals.record*s},this.timer=new Ip(o),this.timedRoute=n;let c=this.bestKey();this.bestRecord=tm.bests()[c]??null,this.ghostFrames=tm.ghost(c),this.ghostRec.reset();let l=n.pointAt(i+1.5),u=Math.atan2(l.tx,l.tz);this.spawn(l.x,l.z,u,0),this.setCheckpoint(l.x,l.z,u,this.world.routes.indexOf(n),i+1.5),this.countdown=3.6,this.runClock=0,this.hud.center($(`tt.countdown`),$(n.def.nameKey),900)}startDaily(){let e=Vp(Bp());this.startTimeTrial(e.route,e)}startPark(){this.beginMode(`park`),this.dayStats=fg(),this.setConditions(this.chosenWeather(),780),this.parkScore=0,this.parkBest=tm.bests()[S(`park.score`)]?.time??0,this.spawnParkTop(),this.hud.center($(`park.title`),$(`park.hint`),3200)}startMpRace(e,t,n){this.beginMode(`mp`);let r=e.settings;this.mpKind=r.kind,this.dayStats=fg(),this.setConditions(r.weather,$m[r.time]);let i=kh(t,Math.max(1,e.order.length)),a=i.lateral,o=(e,t)=>{let n=e.pointAt(t),r=Math.atan2(n.tx,n.tz),i=n.x-n.tz*a,o=n.z+n.tx*a;this.spawn(i,o,r,0),this.setCheckpoint(i,o,r,this.world.routes.indexOf(e),t)};if(this.parkScore=0,r.kind===`park`){this.parkBest=tm.bests()[S(`park.score`)]?.time??0,o(this.routeById(`park`),Math.max(2,8-i.back)),this.countdown=1;return}let s=this.mpCourse(r),c=s.route,l=c.def.timing;this.ttRouteId=r.route;let u=s.startS;this.timer=new Ip(s.timing),this.medals={...l.medals},this.timedRoute=c;let d=this.bestKey();this.bestRecord=tm.bests()[d]??null,this.ghostFrames=r.ghosts?tm.ghost(d):null,this.ghostRec.reset(),o(c,Math.max(2,u+1.5-i.back-(n?9:0))),this.countdown=1,this.runClock=0}mpCourse(e){if(e.kind===`park`)return{route:this.routeById(`park`),startS:8,timing:null};let t=this.routeById(e.route),n=t.def.timing,r=n.start*t.length,i=n.finish*t.length;return{route:t,startS:r,timing:{startS:r,finishS:i,splits:n.splits.map(e=>e*t.length).filter(e=>e>r+30&&e<i-20),gates:e.kind===`pack`?[]:t.gates.filter(e=>e.s>r+20).map(e=>({s:e.s,offset:e.offset,width:e.width}))}}}endMpRace(){this.state=`results`,this.paused=!1,this.mapOpen=!1,this.hud.clearTransient(),this.hud.showSkiing(!1),this.hud.setTimer(null),this.hud.setScore(null,0),this.hud.setBalance(null),this.hud.setJumpCharge(null),this.ghostModel.root.visible=!1,this.body.draft=0}mpProgress(){let e=this.timedRoute??(this.mpKind===`park`?this.routeById(`park`):null);return e?this.proj[this.world.routes.indexOf(e)]?.s??0:0}spawnParkTop(){let e=this.routeById(`park`),t=e.pointAt(8),n=Math.atan2(t.tx,t.tz);this.spawn(t.x,t.z,n,2),this.setCheckpoint(t.x,t.z,n,this.world.routes.indexOf(e),8)}bestKey(){return S(this.daily?`daily.${this.daily.date}`:this.ttRouteId)}retry(){this.mode===`daily`&&this.daily?this.startTimeTrial(this.daily.route,this.daily):this.startTimeTrial(this.ttRouteId)}routeById(e){return this.world.routes.find(t=>t.def.id===e)}spawn(e,t,n,r){this.state=`skiing`,this.body.place(e,t,n,this.env,r),this.curPos.set(this.body.pos.x,this.body.pos.y,this.body.pos.z),this.prevPos.copy(this.curPos),this.renderPos.copy(this.curPos),this.acc=0,this.crashHandled=!1,this.tracks.break(),this.hints.fill(-1),this.updateProjections(!0),this.profile=[],this.profileDist=0,this.lastProfilePos.copy(this.curPos),this.hud.showSkiing(!0),this.rig.reset(),this.terrain.warm(this.curPos),this.model.root.visible=!0}setCheckpoint(e,t,n,r,i){this.checkpoint={x:e,z:t,yaw:n,route:r,s:i}}respawn(){if(this.state!==`skiing`||this.countdown>0)return;let e=this.checkpoint;this.body.place(e.x,e.z,e.yaw,this.env,0),this.body.standUp(e.yaw),this.curPos.set(this.body.pos.x,this.body.pos.y,this.body.pos.z),this.prevPos.copy(this.curPos),this.tracks.break(),this.hints.fill(-1),this.updateProjections(!0),this.crashHandled=!1,this.hud.toast($(`hud.respawn`)),this.mode===`free`&&(this.freeTimerValid=!1),this.mode===`mp`&&this.mp?.protect(3),this.rig.reset()}restartRun(){if(this.state!==`skiing`)return;if(this.mode===`tt`||this.mode===`daily`){this.retry();return}if(this.mode===`school`){this.startSchool();return}if(this.mode===`mp`){if(this.mp?.done)return;this.mpKind===`park`?(this.spawnParkTop(),this.mp?.protect(3)):this.respawn();return}if(this.mode===`park`){this.parkScore=0,this.spawnParkTop(),this.hud.toast($(`key.restart`));return}let e=this.world.routes[0].pointAt(4),t=Math.atan2(e.tx,e.tz);this.spawn(e.x,e.z,t,0),this.setCheckpoint(e.x,e.z,t,0,4),this.freeTimerValid=!1,this.hud.toast($(`key.restart`))}readInput(){let e=this.input;return this.countdown>0||this.state!==`skiing`?{steer:0,push:!1,brake:!1,tuck:!1,jumpHeld:!1}:this.mode===`mp`&&(this.paused||this.mp?.done)?{steer:0,push:!1,brake:!!this.mp?.done,tuck:!1,jumpHeld:!1}:{steer:e.steer(),push:e.held(`push`),brake:e.held(`brake`),tuck:e.held(`tuck`),jumpHeld:e.held(`jump`)}}pushArrow(e){let t=performance.now();if(this.arrowSeq.push({k:e,t}),this.arrowSeq.length>3&&this.arrowSeq.shift(),this.state!==`skiing`||this.countdown>0||this.paused)return;let n=this.arrowSeq.length;if(n<2)return;let r=this.arrowSeq[n-2],i=this.arrowSeq[n-1];i.t-r.t>450||r.k===i.k||this.body.startFlip(r.k===`down`?-1:1,this.env)&&(this.audio.whoosh(),this.arrowSeq.length=0)}padFlip(){let e=this.input.padLookY,t=e>.7?1:e<-.7?-1:0;t!==0&&t!==this.padFlipPrev&&this.pushArrow(t>0?`down`:`up`),this.padFlipPrev=t}canBoost(){return!0}updateBoost(e){let t=this.body;this.input.pressed(`boost`)&&this.countdown<=0&&!this.paused&&(this.mp?.canBurst()??!0)&&t.burst()&&(this.mp?.usedBurst(),this.audio.whoosh(),this.rig.addShake(.12),this.boostSmooth=Math.max(this.boostSmooth,.6));let n=+!!t.boosting;this.boostSmooth+=(n-this.boostSmooth)*Math.min(1,e*(n?10:3)),this.rig.boost=this.settings.reduceMotion?0:this.boostSmooth}updateSkiing(e){if(this.mode===`mp`&&this.mp&&!this.mp.went){if(this.mp.countdown()){this.countdown=1,this.placeModel(1),this.rig.skiing(e,this.skierView(),this.timedRoute,this.proj[0]?.s??0),this.hud.setSpeed(0),this.hud.setAlt(this.body.pos.y),this.hud.setTimer(this.mpKind===`park`?null:0);for(let t of this.lifts)t.update(e);return}this.countdown=0,this.timer&&(this.timer.start(0),this.runClock=Math.max(0,this.mp.raceTime()))}if(this.countdown>0&&this.mode!==`mp`){let t=Math.ceil(this.countdown-.6);this.countdown-=e;let n=Math.ceil(this.countdown-.6);n!==t&&n>=1&&n<=3&&(this.audio.beep(!1),this.hud.center(String(n),``,700)),this.countdown<=.6&&t>=1&&(this.audio.beep(!0),this.hud.center($(`hud.go`),``,700),this.countdown=0,this.timer&&(this.timer.start(0),this.runClock=0)),this.placeModel(1),this.rig.skiing(e,this.skierView(),this.timedRoute,this.proj[0]?.s??0),this.hud.setSpeed(0),this.hud.setAlt(this.body.pos.y),this.hud.setTimer(0);return}this.updateBoost(e),this.padFlip(),this.body.tricksAlways=this.parkish();let t=this.curRoute>=0&&this.world.routes[this.curRoute].def.id===`park`;this.body.softCap=t?16:0;let n=this.readInput();this.input.pressed(`push`)&&this.countdown<=0&&(this.body.pushImpulse=1.6);let r=+(this.clock>840);this.body.slush=r&&this.body.pos.y<1720+b()?1:0,df.uSlush.value=Fn.smoothstep(this.clock,810,900),this.acc+=e;let a=0;for(;this.acc>=lg&&a<12;){this.prevPos.copy(this.curPos);let e=this.body.pos.y,t=this.body.pos.x,r=this.body.pos.z;if(this.body.step(lg,n,this.env),this.curPos.set(this.body.pos.x,this.body.pos.y,this.body.pos.z),this.runClock+=lg,this.afterStep(lg,e,t,r),this.acc-=lg,a++,this.state!==`skiing`)break}if(this.state!==`skiing`)return;let o=this.acc/lg;this.placeModel(o),this.processEvents(),this.handleCrash(),this.fxSkiing(e),this.rig.skiing(e,this.skierView(),this.curRoute>=0?this.world.routes[this.curRoute]:this.timedRoute,this.curRoute>=0?this.proj[this.curRoute].s:0);for(let t of this.lifts)t.update(e);this.ai.update(e,this.rig.camera.position),(this.mode===`free`||this.mode===`school`)&&this.advanceClock(e),this.hud.setSpeed(this.body.speed),this.hud.setAlt(this.body.pos.y);let s=this.timedRoute??(this.curRoute>=0?this.world.routes[this.curRoute]:null);if(this.hud.setRoute(s&&s.def.showOnMap?s:null),s){let e=this.world.routes.indexOf(s),t=null;if(this.ghostFrames&&this.timer?.started&&!this.timer.finished){let e=yp(this.ghostFrames,this.runClock);e&&(t=s.project(e.x,e.z,-1).s)}this.hud.setProgress(this.proj[e].s,t)}if(this.timer&&this.timer.started&&(this.mode!==`free`||this.freeTimerValid)?this.hud.setTimer(this.timer.elapsed(this.runClock)):this.hud.setTimer(null),this.mode===`free`||this.mode===`school`){let e=i.liftsClose-this.clock;this.hud.setClock(this.clockText(),e<30)}else this.hud.setClock(null);this.timer&&this.timedRoute===this.world.routes[0]&&this.timer.started&&this.props.setClock(zp(this.timer.elapsed(this.runClock))),this.updateGhost(),this.updateWildlife(e),this.updateParkMode(),this.hud.setJumpCharge(this.body.grounded&&this.body.jumpHold>.35?this.body.jumpCharge:null),this.hud.setBalance(this.body.flipActive&&!this.body.crashed?this.body.balance:null),this.gateCooldown=Math.max(0,this.gateCooldown-e),this.checkLiftZones(),this.updateFreeRide(),this.updateSchool(e),this.updateTTFinish(e),this.updatePrompts()}skierView(){let e=this.mode===`mp`?this.mp?.spectateView():null;if(e)return e;let t=this.body;return{pos:this.renderPos,vel:new U(t.vel.x,t.vel.y,t.vel.z),yaw:t.yaw,speed:t.speed,tuck:t.tuckAmt,grounded:t.grounded,crashed:t.crashed}}collide(e,t){let n=this.world.hf;if(!n.inside(e,t,60)){let r=Math.max(n.x0+60,Math.min(n.x1-60,e)),i=Math.max(n.z0+60,Math.min(n.z1-60,t)),a=r-e,o=i-t,s=Math.hypot(a,o)||1;return{nx:a/s,nz:o/s,depth:s,hard:!1,kind:`bounds`}}let r=this.forest.hash.query(e,t,7,this.obstacleBuf);for(let i of r){let r=e-i.x,a=t-i.z,o=Math.hypot(r,a),s=i.r+.35;if(o<s){let c=this.body.pos.y-n.height(e,t);if(i.kind===`gate`){if(c>1.6||this.lastGate===i&&this.gateCooldown>0)continue;return this.lastGate=i,this.gateCooldown=.6,{nx:0,nz:0,depth:0,hard:!1,kind:`gate`}}if(i.kind===`rock`&&c>i.r*.9||i.kind===`tree`&&c>14)continue;let l=o||1;return{nx:r/l,nz:a/l,depth:s-o,hard:!0,kind:i.kind}}}let i=this.world.routes[0],a=i.project(e,t,this.hints[0]>=0?this.hints[0]:-1,40),o=this.proj[0];if(i.inRanges(a.s,i.def.nets)&&a.dist<80){let r=jf(i,a.s),s=Math.abs(a.d),c=this.body.pos.y-n.height(e,t)>1.7,l=Math.abs(o.d)<=r;if(!c&&Math.abs(s-r)<3){let[e,t]=i.rightAt(a.idx);if(l&&s>r-.4){let n=a.d>0?-1:1;return{nx:e*n,nz:t*n,depth:s-(r-.4),hard:!1,kind:`net`}}if(!l&&Math.abs(o.d)<r+8&&s<r+.4){let n=a.d>0?1:-1;return{nx:e*n,nz:t*n,depth:r+.4-s,hard:!1,kind:`net`}}}}return null}updateProjections(e=!1){let t=this.body.pos.x,n=this.body.pos.z,r=-1,i=1/0;this.world.routes.forEach((a,o)=>{this.prevProj[o]={...this.proj[o]};let s=a.project(t,n,e?-1:this.hints[o],60),c=s.dist>120&&!e?a.project(t,n,-1):s;this.proj[o]=c,this.hints[o]=c.idx,e&&(this.prevProj[o]={...c});let l=a.widthAt(c.s).width/2,u=Math.abs(c.d)/(l+4);u<1.15&&c.dist<200&&u<i&&(i=u,r=o)}),this.curRoute=r}afterStep(e,t,n,r){this.updateProjections(),this.mode===`mp`&&this.mp?.contacts(e);let i=this.body,a=Math.hypot(i.pos.x-n,i.pos.z-r);i.crashed||(this.dayStats.distance+=a,this.lifetime.distance+=a);let o=t-i.pos.y;if(o>0&&(this.dayStats.vertical+=o,this.lifetime.vertical+=o,this.vertSinceLift+=o),this.dayStats.skiTime+=e,this.lifetime.skiTime+=e,i.grounded||(this.dayStats.airTime+=e,this.lifetime.airTime+=e),i.speed>this.dayStats.topSpeed&&(this.dayStats.topSpeed=i.speed),i.speed>this.lifetime.topSpeed&&(this.lifetime.topSpeed=i.speed),this.curRoute>=0&&i.grounded&&!i.crashed){let e=this.curRoute,t=this.world.routes[e],n=this.proj[e];if(Math.abs(n.d)<t.widthAt(n.s).width/2-2){let r=Math.floor(n.s/120);if(r!==this.lastCheckpointS[e]){this.lastCheckpointS[e]=r;let n=t.pointAt(r*120+2);this.setCheckpoint(n.x,n.z,Math.atan2(n.tx,n.tz),e,r*120+2)}}}if(this.mode!==`free`&&this.timer&&this.timedRoute&&this.timer.started&&!this.timer.finished){let t=this.world.routes.indexOf(this.timedRoute),n=this.prevProj[t],r=this.proj[t];if(r.dist<150&&Math.abs(r.s-n.s)<30){let t=this.timer.update(n.s,r.s,n.d,r.d,this.runClock-e,this.runClock);this.onTimingEvents(t)}this.ghostRec.sample(this.runClock,i.pos.x,i.pos.y,i.pos.z,i.yaw,i.tuckAmt,i.lean)}if(this.mode===`free`){let t=this.world.routes[0],n=this.prevProj[0],r=this.proj[0];if(n.s<150&&r.s>=150&&r.s-n.s<10&&Math.abs(r.d)<30&&(!this.timer||!this.freeTimerValid||this.timer.finished)){let i=t.def.timing;this.timer=new Ip({startS:150,finishS:i.finish*t.length,splits:i.splits.map(e=>e*t.length),gates:[]}),this.timer.update(n.s,r.s,n.d,r.d,this.runClock-e,this.runClock),this.timedRoute=t,this.freeTimerValid=!0}else if(this.timer&&this.freeTimerValid&&!this.timer.finished){if(r.dist>90)this.freeTimerValid=!1;else if(Math.abs(r.s-n.s)<30){let t=this.timer.update(n.s,r.s,n.d,r.d,this.runClock-e,this.runClock);this.onTimingEvents(t)}}}if(i.pos.x!==this.lastProfilePos.x||i.pos.z!==this.lastProfilePos.z){let e=Math.hypot(i.pos.x-this.lastProfilePos.x,i.pos.z-this.lastProfilePos.z);e>6&&(this.profileDist+=e,this.lastProfilePos.set(i.pos.x,i.pos.y,i.pos.z),this.profile.length<2e3&&this.profile.push({d:Math.round(this.profileDist),alt:Math.round(i.pos.y),speed:+i.speed.toFixed(1)}))}}onTimingEvents(e){let t=this.mode===`free`?this.freeBest():this.bestRecord;for(let n of e)if(n.type===`gate`)this.audio.gateClack();else if(n.type===`miss`)this.mode!==`free`&&(this.hud.toast($(`hud.missed`)),this.audio.splitChime(!1));else if(n.type===`split`){let e=t?.splits?.[n.index],r=Lp(n.time,e),i=`${$(`hud.split`)} ${n.index+1}`,a=this.mode===`mp`?this.mp?.split(n.index,n.time):null;a&&(r=a.delta,i+=` · ${$(`mp.vs`,{name:a.vs})}`),this.hud.showSplit(i,n.time,r),this.audio.splitChime(r===null||r<=0)}else n.type===`finish`&&this.onFinish(n.time,n.raw,n.penalty)}freeBest(){return tm.bests()[S(`free.olimpia`)]??null}onFinish(e,t,n){if(this.audio.beep(!0),this.props.setClock(zp(e)),this.mode===`free`){let t=this.freeBest(),n=!t||e<t.time;if(e<this.dayStats.bestOlimpia&&(this.dayStats.bestOlimpia=e),n){let t=tm.bests();t[S(`free.olimpia`)]={time:e,splits:[...this.timer?.splitTimes??[]],date:Bp()},tm.saveBests(t)}this.hud.center(zp(e),$(n?`hud.newbest`:`hud.improve`),3500),this.lifetime.runs++,this.saveProfile();return}if(this.mode===`mp`){let r=this.bestKey(),i=tm.bests()[r];if(this.mpKind===`race`&&(!i||e<i.time)){let t=tm.bests();t[r]={time:e,splits:[...this.timer?.splitTimes??[]],date:Bp()},tm.saveBests(t),tm.saveGhost(r,this.ghostRec.frames)}let a=Rp(e,this.medals);this.hud.center(zp(e),$(a?`tt.medal.`+a:`mp.finished`),2600),this.lifetime.runs++,this.mp?.localFinish(e,t,n);return}this.finishedAt=this.simTime;let r=this.bestKey(),i=this.bestRecord,a=!i||e<i.time,o=[...this.timer?.splitTimes??[]];if(a){let t=tm.bests();t[r]={time:e,splits:o,date:Bp()},tm.saveBests(t),tm.saveGhost(r,this.ghostRec.frames)}this.lifetime.runs++,this.saveProfile(),this.saveLifetime();let s=Rp(e,this.medals);if(this.hud.center(zp(e),$(a?`hud.newbest`:s?`tt.medal.`+s:`hud.improve`),2600),this.pendingResult={route:this.ttRouteId,time:e,raw:t,penalty:n,missed:this.timer?.missed.length??0,gates:this.timer?.course.gates.length??0,splits:o,bestBefore:i,isBest:a,medals:this.medals},this.daily){let t=tm.daily(S(this.daily.date)),n=Date.now();t.push({time:e,name:this.settings.playerName,at:n}),t.sort((e,t)=>e.time-t.time),tm.saveDaily(S(this.daily.date),t.slice(0,20)),this.pendingResult.daily={date:this.daily.date,board:t.slice(0,20),myAt:n}}}pendingResult=null;updateTTFinish(e){if(!(this.mode!==`tt`&&this.mode!==`daily`||this.finishedAt<0||!this.pendingResult)&&(this.simTime-this.finishedAt>2.8||this.body.speed<2&&this.simTime-this.finishedAt>1)){let e=this.pendingResult;this.pendingResult=null,this.state=`results`,this.hud.clearTransient(),this.hud.showSkiing(!1),this.hud.setTimer(null),this.ghostModel.root.visible=!1,this.menus.results(e,()=>this.retry(),()=>this.menus.runSelect(()=>this.goTitle()),()=>this.goTitle())}}updateGhost(){let e=this.ghostModel;if(!this.ghostFrames||!this.timer?.started||this.timer.finished||this.mode===`free`){e.root.visible=!1;return}let t=yp(this.ghostFrames,this.runClock);if(!t){e.root.visible=!1;return}e.root.visible=!0;let n=this.world.hf.normal(t.x,t.z,new U);e.place(new U(t.x,t.y,t.z),t.yaw,n),e.pose({...Zf,crouch:.25+t.tuck*.75,lean:t.lean})}processEvents(){let e=this.body;for(let t of e.events)if(t.type===`land`){if(t.wipeout||this.judgeJump(t.jump,!1),t.airTime>.25){this.audio.crunch(t.impact);let e=new U(0,1,0);this.particles.emit(this.curPos,e,3,18+t.impact*3,.5,.9),t.hard&&this.rig.addShake(.5+t.impact*.06)}}else t.type===`crash`?(this.audio.tumble(),t.jump&&this.judgeJump(t.jump,!0),t.reason!==`player`&&(this.mode!==`mp`||t.reason!==`wolf`||this.mpKind!==`tag`&&this.mpKind!==`pack`)&&this.hud.center(t.reason===`wolf`?$(`wolf.caught`):$(`hud.crash`),``,1600),this.dayStats.crashes++,this.lifetime.crashes++,this.rig.addShake(1),this.particles.emit(this.curPos,new U(e.vel.x*.3,2,e.vel.z*.3),4,40,.6,1.2),this.tracks.break()):t.type===`bounce`?t.kind===`gate`?this.audio.gateClack():(this.audio.bump(),this.rig.addShake(.15+t.strength*.03)):t.type===`getup`&&this.hud.center($(`hud.getup`),``,900);e.events.length=0}handleCrash(){let e=this.body;if(!e.crashed)this.crashHandled=!1;else if(e.crashTime>1.5&&(e.speed<2.5||e.crashTime>4)&&!this.crashHandled){this.crashHandled=!0,this.mode===`mp`&&this.mp?.protect(2.5);let t=this.world.hf,n=this.curRoute>=0;if(t.surfaceAt(e.pos.x,e.pos.z)===3||t.slopeDeg(e.pos.x,e.pos.z)>38||!t.inside(e.pos.x,e.pos.z,80)){let t=this.checkpoint;e.place(t.x,t.z,t.yaw,this.env,0),e.standUp(t.yaw),this.curPos.set(e.pos.x,e.pos.y,e.pos.z),this.prevPos.copy(this.curPos),this.hints.fill(-1),this.updateProjections(!0),this.mode===`free`&&(this.freeTimerValid=!1)}else if(n){let t=this.world.routes[this.curRoute].pointAt(this.proj[this.curRoute].s);e.standUp(Math.atan2(t.tx,t.tz))}else e.standUp(e.crashYaw)}}placeModel(e){this.renderPos.lerpVectors(this.prevPos,this.curPos,Math.min(1,e));let t=this.body,n=this.world.hf.normal(this.renderPos.x,this.renderPos.z,new U),r=t.crashed?t.crashYaw:t.yaw;this.model.place(this.renderPos,r,n,t.crashed?.9:t.grounded?.65:.2),this.model.root.scale.setScalar(cg),this.airSmooth+=(+!t.grounded-this.airSmooth)*.15,t.pushing>.1&&(this.pushPhase+=.12);let i=this.pose;i.crouch=.22+t.tuckAmt*.78,i.lean=t.lean,i.edge=t.edgeDeg,i.plow=t.braking*(1-t.hockey),i.hockey=t.hockey,i.push=t.pushing,i.pushPhase=this.pushPhase,i.air=this.airSmooth,i.airPitch=t.grounded?0:t.airPitch,i.tumble=+!!t.crashed,i.tumbleT=t.crashTime,i.getUp=Math.max(0,t.gettingUp/.9),i.seated=0,i.compress=t.compress,i.flip=t.grounded?0:t.flipAngle+(t.flipActive?t.balance*.45:0),i.grab=t.grounded?0:t.grabbing,t.crashed&&t.crashTime<.05&&(i.tumbleSide=Math.random()<.5?-1:1,i.tumbleTurns=+(t.crashSpeed>14)),this.model.pose(i)}judgeJump(e,t){if(e.airTime<.5&&!t||e.airTime<.3)return;let n=Math.abs(e.spin*180/Math.PI),r=n>=150?`${Math.round(n/180)*180}`:``,i=[e.flips>0?e.flips>1?`${e.flips}× ${$(`trick.frontflip`)}`:$(`trick.frontflip`):e.flips<0?e.flips<-1?`${-e.flips}× ${$(`trick.backflip`)}`:$(`trick.backflip`):``,r,e.grab>.25?$(`trick.grab`):``].filter(Boolean);e.switchLanding&&i.push($(`trick.switch`));let a=i.join(` · `);if(t){this.hud.showStars(0,$(`judge.wipeout`),a),this.audio.splitChime(!1);return}let o=Se(e),s=$(o===3?`judge.3`:o===2?`judge.2`:`judge.1`),c=0;this.mp?.noteStars(o),this.parkish()&&!(this.mode===`mp`&&this.mp?.done)&&(c=Ce(e,o),this.parkScore+=c),this.hud.showStars(o,s,a,c),this.audio.splitChime(o>=2)}fxSkiing(e){let t=this.body,n=this.renderPos;t.grounded&&!t.crashed&&t.speed>1?this.tracks.add(n,t.yaw,.08+t.skid*.22+t.hockey*.3,.55+t.skid*.45):this.tracks.break();let r=Hf[t.surface],i=t.grounded&&!t.crashed?t.skid*Math.min(1,t.speed/15):0;if(i>.25&&t.speed>4){let a=t.lean>=0?1:-1,o=Math.cos(t.yaw)*a,s=-Math.sin(t.yaw)*a,c=new U(t.vel.x*.35+o*3,1.6,t.vel.z*.35+s*3);this.particles.emit(n,c,2,i*60*e*(r.hardness<.3?1.6:1),.35,.7)}t.grounded&&t.surface===0&&t.speed>5&&this.simTime-this.lastSurfaceSpray>.03&&(this.lastSurfaceSpray=this.simTime,this.particles.emit(n,new U(t.vel.x*.2,1.2,t.vel.z*.2),1.5,2,.45,.9));let a=t.speed*3.6;if(this.streaks.amount=this.settings.reduceMotion?0:Math.max(t.tuckAmt*Fn.smoothstep(a,55,100),this.boostSmooth*Fn.smoothstep(a,15,50)),this.boostSmooth>.3&&t.grounded&&t.speed>3){let r=new U(-t.vel.x*.12,2.2,-t.vel.z*.12);this.particles.emit(n,r,1.8,90*e*this.boostSmooth,.4,.8)}this.streaks.update(e,t.speed)}updatePrompts(){let e=this.body;if(e.crashed)return this.hud.prompt(null);if(!e.grounded&&e.airTime>.45&&e.airPitch>.32)return this.hud.prompt($(`hud.leanfwd`),qp(this.input.bindings.push[0]));if(this.curRoute<0&&(this.mode===`tt`||this.mode===`daily`||this.mode===`mp`&&this.mpKind!==`park`&&!this.mp?.done)&&!this.wildlife.chasing)return this.hud.prompt($(`hud.offcourse`),qp(this.input.bindings.respawn[0]));if(this.mode===`free`||this.mode===`school`){for(let t of this.lifts)if(Math.hypot(e.pos.x-t.loadZone.x,e.pos.z-t.loadZone.z)<70)return this.mode===`free`&&this.clock>=i.liftsClose?this.hud.prompt($(`lift.closed`)):this.hud.prompt($(`lift.zone`))}this.hud.prompt(null)}checkLiftZones(){if(this.mode!==`free`&&this.mode!==`school`)return;let e=this.body;if(!e.crashed&&e.grounded){for(let t of this.lifts)if(Math.hypot(e.pos.x-t.loadZone.x,e.pos.z-t.loadZone.z)<t.loadZone.r&&e.speed<9){if(this.mode===`free`&&this.clock>=i.liftsClose){this.closedToastShown||(this.closedToastShown=!0,this.hud.toast($(`lift.closed`),3500)),t===this.lifts[0]&&this.endDay();return}if(this.mode===`school`&&this.school){if(t!==this.lifts[0])continue;this.completeSchool()}this.startBoarding(t);return}}}clockText(e=this.clock){let t=Math.floor(e/60),n=Math.floor(e%60);return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`}advanceClock(e){this.clock+=e*this.settings.dayPace/60}updateFreeRide(){if(!(this.mode!==`free`||this.dayEnding)){if(this.clock>=i.liftsClose&&!this.lastRunAnnounced&&(this.lastRunAnnounced=!0,this.hud.center($(`hud.lastrun`),$(`lift.closed`),3500),this.audio.bell()),this.clock>=i.liftsClose){let e=this.body,t=this.lifts[0].bottom,n=Math.hypot(e.pos.x-t.x,e.pos.z-t.z)<70,r=this.timer?.finished&&this.freeTimerValid;(n&&e.speed<6||r)&&this.endDay()}this.clock>=i.hardEnd&&this.endDay()}}endDay(){this.dayEnding||(this.dayEnding=!0,this.saveProfile(),this.vertSinceLift>80&&(this.dayStats.runs++,this.vertSinceLift=0),this.lifetime.days++,this.saveLifetime(),this.paused=!1,this.menus.close(),setTimeout(()=>{this.state=`summary`,this.hud.clearTransient(),this.hud.showSkiing(!1),this.hud.setClock(null),this.liftHud.show(!1),this.menus.summary(this.dayStats,()=>this.startFreeRide(!0),()=>this.goTitle())},this.state===`skiing`?1200:0))}saveLifetime(){tm.saveStats(this.lifetime)}saveProfile(){this.profile.length>15&&tm.saveLastProfile(this.profile)}renderSchoolCard(){if(!this.school)return;let e=this.school,t=e.done.indexOf(!1);if(this.schoolCard?.remove(),t<0)return;let n=dg[t],r=this.input.bindings,i=$(`school.`+n,{left:qp(r.left[0]),right:qp(r.right[0]),tuck:qp(r.tuck[0]),jump:qp(r.jump[0]),brake:qp(r.brake[0]),push:qp(r.push[0])});this.schoolCard=Q(`div`,{class:`school-card glass`},Q(`div`,{class:`step`},`${t+1}/${dg.length}`),Q(`div`,null,Q(`div`,{class:`txt`},i),Q(`div`,{class:`school-dots`},e.done.map((e,n)=>Q(`i`,{class:e||n===t?`on`:``})))),Q(`button`,{class:`btn`,onclick:()=>this.skipSchool()},$(`school.skip`))),this.hud.el.appendChild(this.schoolCard)}endSchoolUi(){this.schoolCard?.remove(),this.schoolCard=null}skipSchool(){let e=tm.flags();e.schoolDone=!0,tm.saveFlags(e),this.endSchoolUi(),this.startFreeRide(!0)}completeSchool(){let e=tm.flags();e.schoolDone=!0,tm.saveFlags(e),this.school=null,this.endSchoolUi(),this.mode=`free`,this.hud.center($(`school.done`),``,2600)}updateSchool(e){let t=this.school;if(this.mode!==`school`||!t)return;let n=this.body,r=this.input;t.done.indexOf(!1);let i=e=>{t.done[e]||(t.done[e]=!0,this.audio.splitChime(!0),this.hud.toast($(`school.good`)),this.renderSchoolCard())};n.speed>3&&n.grounded&&(r.steer()<-.3&&(t.left+=e),r.steer()>.3&&(t.right+=e),n.tuckAmt>.8&&(t.tuck+=e)),t.left>.5&&t.right>.5&&i(0),t.tuck>1.2&&i(1),!n.grounded&&n.airTime>.3&&i(2),n.speed>4&&(t.wasFast=!0),t.wasFast&&r.held(`brake`)&&n.speed<.6&&i(3),r.pressed(`push`)&&n.speed<7&&t.pushes++,t.pushes>=3&&i(4)}canGetOff(){return(this.state===`lift`||this.state===`boarding`)&&this.currentLift()===this.lifts[0]&&this.mode===`free`}currentLift(){return this.ride?.lift??this.boarding?.lift??null}toggleGetOff(){this.canGetOff()&&(this.continueUp=!this.continueUp,this.hud.toast(this.continueUp?$(`lift.continue`,{top:this.placeName(`pomedes`)}):$(`lift.willgetoff`,{mid:this.placeName(`duca`)})),this.board.refreshDim())}cycleLiftSpeed(){(this.state===`lift`||this.state===`boarding`)&&(this.liftMult=Cp(this.liftMult),this.hud.toast($(`toast.speed`,{x:this.liftMult})))}startBoarding(e){this.vertSinceLift>80&&(this.dayStats.runs++,this.mode===`free`&&!this.freeTimerValid&&this.lifetime.runs++,this.vertSinceLift=0),this.saveProfile(),this.saveLifetime(),this.state=`boarding`,this.body.boostTime=0,this.boostSmooth=0,this.rig.boost=0,this.tracks.break(),this.hud.clearTransient(),this.hud.showSkiing(!1),this.hud.setTimer(null),this.timer=null,this.freeTimerValid=!1,this.timedRoute=null,this.streaks.amount=0,this.streaks.update(0,0);let t=e.def.seats-1,n=new U,r=e.seatAtS(e.loadS,t,n);n.y=this.world.hf.height(n.x,n.z),this.boarding={lift:e,phase:`glide`,t:0,from:this.curPos.clone(),to:n,yaw:r,chair:-1,seat:t},e===this.lifts[0]&&(this.continueUp=!0),this.liftHud.show(!0),this.setLiftHudStatic(e),this.board.refreshDim(),this.settings.autoSkipLifts&&this.skipLift()}setLiftHudStatic(e){this.liftHud.midName=this.placeName(`duca`);let t=e=>$(g.find(t=>t.id===e).nameKey).replace(/^Rifugio |^Schronisko /,``);this.liftHud.setLift($(e.def.nameKey),$(e.def.typeKey),[{label:t(e.def.bottomStation),f:0},{label:t(e.def.topStation),f:1}])}updateBoarding(e){let t=this.boarding,n=t.lift,r=this.liftMult;for(let t of this.lifts)t.update(e*(t===n?r:1));if(this.ai.update(e,this.rig.camera.position),(this.mode===`free`||this.mode===`school`)&&(this.clock+=e*r*this.settings.dayPace/60),t.t+=e*r,t.phase===`glide`){let r=Math.min(1,t.t/2.2),i=r*r*(3-2*r);this.curPos.lerpVectors(t.from,t.to,i),this.curPos.y=this.world.hf.height(this.curPos.x,this.curPos.z);let a=t.yaw-this.body.yaw;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;this.body.yaw+=a*Math.min(1,e*4),r>=1&&(t.phase=`wait`,t.chair=n.nextChair(1.2).index),this.hud.prompt($(`lift.boarding`))}else{let e=(n.chairPhase(t.chair)%n.period+n.period)%n.period,r=n.timeAt(n.loadS)-e;if(this.hud.prompt(n.def.type===`fixed`&&r<4?$(`lift.boardMoving`):$(`lift.boarding`)),r<=0&&r>-n.period/2){this.attachChair(t);return}}this.body.pos.x=this.curPos.x,this.body.pos.y=this.curPos.y,this.body.pos.z=this.curPos.z,this.prevPos.copy(this.curPos),this.renderPos.copy(this.curPos);let i=this.world.hf.normal(this.curPos.x,this.curPos.z,new U);this.model.place(this.curPos,this.body.yaw,i),this.model.root.scale.setScalar(1),this.model.pose({...Zf,crouch:.15}),this.rig.orbit(e,this.curPos,this.body.yaw,7.5,2.8),this.updateLiftHud(n,0,t.phase===`wait`?Math.max(0,n.timeAt(n.loadS)-(n.chairPhase(t.chair)%n.period+n.period)%n.period)+n.rideTotal():n.rideTotal()+3)}attachChair(e){let t=e.lift;this.boarding=null,this.ride={lift:t,chair:e.chair,seat:e.seat,lastS:t.chairS(e.chair),lastClunk:0},t.playerChair=e.chair,this.state=`lift`,this.hud.prompt(null),this.rig.liftCam=`chair`,this.rig.lookYaw=0,this.rig.lookPitch=0,t.def.type===`fixed`?(this.audio.clunk(),this.rig.bump=1):this.audio.bump()}updateLift(e){let t=this.ride,n=t.lift,r=e*this.liftMult;for(let e of this.lifts)e.update(r);this.ai.update(r,this.rig.camera.position),(this.mode===`free`||this.mode===`school`)&&(this.clock+=r*this.settings.dayPace/60),this.dayStats.liftTime+=r,this.lifetime.liftTime+=r;let i=new U,a=new In;n.seatTransform(t.chair,t.seat,i,a);let o=new hr().setFromQuaternion(a,`YXZ`);this.model.root.position.copy(i),this.model.root.scale.setScalar(1),this.model.root.quaternion.copy(a),this.model.pose({...Zf,seated:1}),this.curPos.copy(i),this.renderPos.copy(i),this.body.pos.x=i.x,this.body.pos.y=i.y,this.body.pos.z=i.z;let s=n.chairS(t.chair);for(let e of n.towerS)t.lastS<e&&s>=e&&(this.rig.bump=1,this.simTime-t.lastClunk>.25&&(t.lastClunk=this.simTime,this.audio.clunk()));t.lastS=s,this.rig.lift(e,i,o.y,n.u,this.input.dragX+this.input.padLookX*12,this.input.dragY+this.input.padLookY*12);let c=n.remaining(t.chair),l=n.rideTotal(),u=n===this.lifts[0]&&this.continueUp&&this.mode===`free`?90+this.lifts[1].rideTotal()+this.lifts[1].interval/2:0;this.updateLiftHud(n,1-c/l,c+u),c<=.01&&this.arrive()}updateLiftHud(e,t,n){let r=this.input.bindings;this.hud.setClock(this.mode===`free`||this.mode===`school`?this.clockText():null,i.liftsClose-this.clock<30),this.liftHud.update(t,n/this.liftMult,this.liftMult,this.mode===`free`||this.mode===`school`?`🕒 ${this.clockText()}`:``,this.canGetOff(),!this.continueUp,{skip:qp(r.skip[0]),speed:qp(r.liftSpeed[0]),off:qp(r.getOff[0])})}arrive(){let e=this.ride.lift;if(e.playerChair=-1,this.ride=null,this.audio.bell(),e===this.lifts[0]&&this.continueUp&&this.mode===`free`){if(this.clock>=i.liftsClose){this.hud.toast($(`lift.closed`),3500),this.unloadAt(e,!1);return}this.transfer()}else this.unloadAt(e,!1)}transfer(){this.fade($(`lift.transfer`,{top:this.placeName(`pomedes`)}),()=>{this.clock+=90*this.settings.dayPace/60;let e=this.lifts[1],t=e.loadZone;this.curPos.set(t.x,this.world.hf.height(t.x,t.z),t.z),this.body.yaw=e.yawUp,this.startBoarding(e)})}unloadAt(e,t){let n=e.pointAt(e.unloadS),r=e.u.x,i=e.u.y,a=n.x-r*3+e.right.x*3.5,o=n.z-i*3+e.right.y*3.5,s;if(e===this.lifts[1]){let e=this.world.routes[0].pointAt(4);s=[e.x,e.z]}else{let e=this.routeById(`red`).pointAt(10);s=[e.x,e.z]}let c=Math.atan2(s[0]-a,s[1]-o);this.state=`skiing`,this.liftHud.show(!1),this.liftMult=1,this.spawn(a,o,c,5),this.setCheckpoint(a,o,c,-1,0),this.lastCheckpointS.fill(-1),t||this.hud.toast($(`lift.arrive`)),this.vertSinceLift=0}skipLift(){if(this.state!==`lift`&&this.state!==`boarding`||this.skipping)return;let e=this.currentLift(),t;t=this.ride?e.remaining(this.ride.chair):e.interval/2+e.rideTotal();let n=e===this.lifts[0]&&this.continueUp&&this.mode===`free`&&this.clock<i.liftsClose;n&&(t+=90+this.lifts[1].interval/2+this.lifts[1].rideTotal()),this.skipping=!0,this.audio.whoosh(),this.fade(``,()=>{this.skipping=!1,(this.mode===`free`||this.mode===`school`)&&(this.clock+=Dp(t,this.settings.dayPace));for(let e of this.lifts)e.update(t);this.dayStats.liftTime+=t,this.lifetime.liftTime+=t,this.ride&&(this.ride.lift.playerChair=-1),this.ride=null,this.boarding=null;let r=n?this.lifts[1]:e;this.audio.bell(),this.unloadAt(r,!1)})}fade(e,t){this.veilText.textContent=e,this.veil.classList.add(`on`),setTimeout(()=>{t(),setTimeout(()=>this.veil.classList.remove(`on`),250)},480)}pause(){this.state!==`title`&&this.state!==`summary`&&this.state!==`results`&&(this.mode===`mp`?(this.paused=!0,this.hud.clearCenter(),this.menus.pause({resume:()=>this.resume(),restart:null,map:null,settings:()=>this.menus.settings(()=>this.pause()),endDay:null,giveUp:this.mp?.done?null:()=>{this.resume(),this.mp?.giveUp()},quit:()=>this.mp?.leave(),online:!0})):(this.paused=!0,this.audio.setPaused(!0),this.hud.clearCenter(),this.menus.pause({resume:()=>this.resume(),restart:this.state===`skiing`?()=>{this.resume(),this.restartRun()}:null,map:()=>{this.resume(),this.openMap()},settings:()=>this.menus.settings(()=>this.pause()),endDay:this.mode===`free`?()=>this.endDay():null,quit:()=>this.goTitle()})))}resume(){this.paused=!1,this.menus.close(),this.audio.setPaused(!1),this.last=performance.now()}openMap(){this.mapOpen=!0,this.audio.setPaused(!0),this.menus.mapOverlay(this.body.pos.x,this.body.pos.z,this.body.yaw,()=>this.closeMap())}closeMap(){this.mapOpen=!1,this.menus.close(),this.audio.setPaused(!1),this.last=performance.now()}enterPhoto(){this.photo=!0,this.audio.setPaused(!0);let e=this.rig.camera;this.photoCam.pos.copy(e.position);let t=new hr().setFromQuaternion(e.quaternion,`YXZ`);this.photoCam.yaw=t.y,this.photoCam.pitch=t.x,this.photoState.minutes=this.clock,this.photoState.weather=this.weather,this.hud.el.classList.add(`hidden`),this.liftHud.el.classList.add(`hidden`),this.liftHud.badge.classList.add(`hidden`),this.menus.photo(this.photoState,{time:e=>{this.photoState.minutes=e,this.day.setTime(e),this.props.setWindowGlow(this.windowGlow(e))},focus:e=>{this.photoState.focus=e},aperture:e=>{this.photoState.aperture=e},weather:e=>{this.day.setWeather(e),this.day.setTime(this.photoState.minutes),this.applyWeatherFx()},save:()=>this.savePhoto(),exit:()=>this.exitPhoto()})}exitPhoto(){this.photo=!1,this.input.exitPointerLock(),this.menus.close(),this.audio.setPaused(!1),this.hud.el.classList.remove(`hidden`),(this.state===`lift`||this.state===`boarding`)&&this.liftHud.el.classList.remove(`hidden`),this.day.setWeather(this.weather),this.day.setTime(this.clock),this.applyWeatherFx(),this.last=performance.now()}updatePhoto(e){let t=this.input,n=this.photoCam;n.yaw-=(t.dragX+t.padLookX*10)*.003,n.pitch=Fn.clamp(n.pitch-(t.dragY+t.padLookY*10)*.003,-1.4,1.4);let r=(t.held(`tuck`)?60:12)*e,i=new U(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch)),a=new U(Math.cos(n.yaw),0,-Math.sin(n.yaw)),o=new U;t.held(`push`)&&o.add(i),t.held(`brake`)&&o.sub(i),t.held(`right`)&&o.add(a),t.held(`left`)&&o.sub(a),(Math.abs(t.padStickX)>0||Math.abs(t.padStickY)>0)&&o.addScaledVector(a,t.padStickX).addScaledVector(i,-t.padStickY),t.held(`photoUp`)&&(o.y+=1),t.held(`photoDown`)&&--o.y,n.pos.addScaledVector(o,r);let s=this.world.hf.height(n.pos.x,n.pos.z);n.pos.y<s+.5&&(n.pos.y=s+.5),this.rig.set(n.pos,n.pos.clone().add(i))}savePhoto(){this.render(!0),this.renderer.domElement.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`schuss-cortina-${new Date().toISOString().replace(/[:.]/g,`-`).slice(0,19)}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3),this.hud.toast($(`photo.saved`))},`image/png`)}windowGlow(e){return Fn.smoothstep(e,948,1032)}updateWorldVisuals(e,t){let n=this.rig.camera.position;if(!this.photo&&this.state!==`title`&&(this.day.setTime(this.clock),this.props.setWindowGlow(this.windowGlow(this.clock))),this.day.follow(this.state===`title`?this.rig.camera.position.clone().add(new U(0,-40,0)):this.renderPos),this.terrain.update(n,3),this.forest.update(n),t||(this.particles.update(e),df.uTime.value+=e),this.particles.setColor(this.day.hemi.groundColor.clone().lerp(new G(1,1,1),.6)),this.tracks.mesh.material.uniforms.uColor.value.copy(this.day.fog.color).multiplyScalar(this.day.weather.snowfall?.78:.62),this.snow.update(t?0:e,n,new U(2,0,1),this.simTime),this.fogBank.update(this.simTime,this.day.sun.color),this.day.weather.valleyFog>0){let e=1-Fn.smoothstep(n.y-b(),1640,1780);this.day.fog.density=this.day.weather.fogDensity+e*.012}this.state!==`skiing`&&(this.streaks.amount=0),this.streaks.update(e,this.body.speed);let r=this.body,i=0;for(let e of g){let t=Math.hypot(n.x-e.pos[0],n.z-e.pos[1]);i=Math.max(i,1-Fn.smoothstep(t,40,160))}let a=this.props.finishPos,o=this.state===`skiing`?1-Fn.smoothstep(Math.hypot(n.x-a.x,n.z-a.z),30,220):0,s=this.state===`title`?.3:1-Fn.smoothstep(n.y,p.terrain.treeline-200,p.terrain.treeline);if(this.audio.update(e,{speed:r.speed,skid:r.skid+r.hockey,hardness:Hf[r.surface]?.hardness??.5,powder:r.surface===0,airborne:!r.grounded,skiing:this.state===`skiing`&&!t&&this.countdown<=0,onLift:this.state===`lift`&&!t,forest:s,rifugio:i,crowd:o}),this.debug){let e=this.curRoute>=0?this.world.routes[this.curRoute]:null;this.debugEl.textContent=`fps        ${this.fps.toFixed(0)}\nspeed      ${(r.speed*3.6).toFixed(1)} km/h\nslope      ${r.slopeDeg.toFixed(1)}°\nedge       ${r.edgeDeg.toFixed(1)}°\nsurface    ${ee[r.surface]??`?`}\ngrip       ${r.grip.toFixed(2)}\nskid       ${r.skid.toFixed(2)}\nair        ${r.grounded?`-`:r.airTime.toFixed(2)+` s`}\nalt        ${r.pos.y.toFixed(0)} m\npos        ${r.pos.x.toFixed(0)}, ${r.pos.z.toFixed(0)}\nroute      ${e?e.def.id+` s=`+this.proj[this.curRoute].s.toFixed(0)+` d=`+this.proj[this.curRoute].d.toFixed(1):`-`}\nstate      ${this.state}/${this.mode}\nquality    ${this.settings.quality}\ndraws      ${this.renderer.info.render.calls}  tris ${(this.renderer.info.render.triangles/1e3).toFixed(0)}k`}}ensureComposer(){if(this.composer)return;let e=this.renderer,t=new nf(e);t.addPass(new rf(this.scene,this.rig.camera)),this.bloom=new of(new H(window.innerWidth,window.innerHeight),.28,.45,3.2),t.addPass(this.bloom),this.bokeh=new cf(this.scene,this.rig.camera,{focus:20,aperture:2e-4,maxblur:.012}),t.addPass(this.bokeh),t.addPass(new uf),t.setPixelRatio(e.getPixelRatio()),t.setSize(window.innerWidth,window.innerHeight),this.composer=t}render(e=!1){let t=this.photo&&this.photoState.aperture>0;if(this.useBloom||t){if(this.ensureComposer(),this.bloom.enabled=this.useBloom,this.bokeh.enabled=t,t){let e=this.bokeh.uniforms;e.focus.value=this.photoState.focus,e.aperture.value=this.photoState.aperture*4e-5,e.maxblur.value=.014}this.composer.render()}else this.renderer.render(this.scene,this.rig.camera)}};async function mg(){let e=am();if(!Qp(`launched`,!1)){e.lang=sm(),om(e);try{localStorage.setItem(`schuss.cortina.launched`,JSON.stringify({v:1,data:!0}))}catch{}}bm(e.lang);let t=y(e.resort);document.title=`SCHUSS: ${t.name}`;let n=document.querySelector(`#loading .logo .small`);n&&(n.textContent=t.name);let r=document.getElementById(`loadBar`),i=document.getElementById(`loadLabel`),a=document.getElementById(`factText`),o=document.getElementById(`factHead`);o.textContent=$(`loading.didyouknow`);let c=Math.floor(Math.random()*s.length),l=()=>{a.style.opacity=`0`,setTimeout(()=>{a.textContent=$(s[c%s.length]),a.style.opacity=`1`,c++},300)};l();let u=setInterval(l,4500),d=(e,t)=>{r.style.width=`${Math.round(e*100)}%`,i.textContent=$(t)};d(.02,`loading.title`);try{let t=await ye(d),n=new pg(document.getElementById(`game`),document.getElementById(`ui`),t,e);await n.build(d),n.start();let r=new URLSearchParams(location.search).get(`room`);(r||ch())&&n.mp?.open(oh(r??``)),setTimeout(()=>{document.getElementById(`loading`).classList.add(`done`),clearInterval(u),setTimeout(()=>document.getElementById(`loading`)?.remove(),900)},350)}catch(e){console.error(e),i.textContent=`Something went wrong while building the mountain. Please reload. (WebGL 2 required)`,clearInterval(u)}}mg();