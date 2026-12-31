(() => {
const $ = s => document.querySelector(s), body = document.body, al = (a, b) => a + Math.random() * (b - a);
const fotos = [...document.querySelectorAll('.foto')];
$('.avance')?.remove();

document.head.insertAdjacentHTML('beforeend', `<style>
#constelacion{position:fixed;z-index:2;left:50%;top:calc(90px + env(safe-area-inset-top));width:130px;translate:-50% -50%;overflow:visible;pointer-events:none;opacity:0;transition:top 2s cubic-bezier(.6,0,.2,1),width 2s cubic-bezier(.6,0,.2,1),opacity 1s}
body[data-fase=recuerdos] #constelacion{opacity:1}
body[data-fase=sobre] #constelacion{opacity:1;top:54%;width:min(86vw,460px,80vh);animation:apagar 1.6s 3.6s forwards}
@keyframes apagar{to{opacity:0}}
#constelacion>path{fill:none;stroke:#ffe3a0;stroke-width:.7;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 3px #ffbd55)}
body[data-fase=sobre] #constelacion>path{animation:trazar 2.2s 1.2s ease-in-out forwards}
@keyframes trazar{to{stroke-dashoffset:0}}
#constelacion g path{fill:#8793c2;transform:scale(.35);transition:.9s cubic-bezier(.2,2,.4,1)}
#constelacion g.on path{fill:#fff1c4;transform:scale(1);filter:drop-shadow(0 0 4px #ffbd55)}
body[data-fase=recuerdos] #sobre{translate:-50% -50%}
body[data-fase=sobre] #sobre{animation:aparecer 2.2s 2.8s both,flota 4s 5s ease-in-out infinite alternate}
@keyframes aparecer{from{opacity:0;scale:.92}}
body[data-fase=sobre] .pista{transition-delay:5s}
.esfera,.ramo,#paisaje,.aurora{transition:opacity 2.5s}
body[data-fase=recuerdos] :is(.esfera,.ramo){opacity:.3}
body[data-fase=recuerdos] :is(#paisaje,.aurora){opacity:.55}
.frente .imagen{animation:revelar 2.8s ease-out}
@keyframes revelar{25%{filter:sepia(.9) brightness(1.5) blur(2px)}}
.frase{display:block;padding:7px 4px 3px;text-align:center;color:#3d2410;font:clamp(1rem,3.6vw,1.4rem) "Snell Roundhand","Segoe Script","Dancing Script",cursive}
#escarcha{position:fixed;inset:0;width:100%;height:100%;z-index:6;touch-action:none;cursor:crosshair;opacity:0;transition:opacity 1.6s}
#aviso{position:fixed;z-index:7;left:50%;top:50%;translate:-50% -50%;width:max-content;max-width:86vw;padding:12px 24px;border-radius:30px;background:#0b1336d9;font-style:italic;font-size:1.15rem;text-align:center;pointer-events:none}
#mando{z-index:8}
body[data-fase=fin] :is(.flor,.frase){display:none}
body[data-fase=fin] .marco{animation:none}
@media(min-width:900px) and (min-height:700px){body[data-fase=sobre] #constelacion{width:min(560px,80vh)}}
@media(prefers-reduced-motion:reduce){.frente .imagen{animation:none}}
</style>`);

/* Campanillas */
function tin(nota, cuando = 0, fuerza = .09) {
  const ctx = window.audioCtx, v = +$('#volumen').value;
  if (!ctx || !v || $('#pausa').classList.contains('parada')) return;
  const t = ctx.currentTime + cuando;
  for (const [a, p] of [[1, 1], [2.76, .25], [5.4, .08]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 440 * 2 ** ((nota - 69) / 12) * a;
    g.gain.setValueAtTime(fuerza * p * v, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + 2.2 / a);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 2.3);
  }
}

/* Cada recuerdo enciende una estrella; juntas dibujan el sobre */
body.insertAdjacentHTML('beforeend', `<svg id="constelacion" viewBox="0 0 150 100" aria-hidden="true"><path pathLength="1" d="M4 4H146V96H4ZL75 57L146 4M4 96L56 43M146 96L94 43"/></svg>`);
const cielo = $('#constelacion'), trazo = cielo.querySelector('path'), largo = trazo.getTotalLength();
cielo.insertAdjacentHTML('beforeend', fotos.map((_, i) => {
  const { x, y } = trazo.getPointAtLength(i / fotos.length * largo);
  return `<g transform="translate(${x} ${y})"><path d="M0-5Q.7-.7 5 0Q.7 .7 0 5Q-.7 .7-5 0Q-.7-.7 0-5Z"/></g>`;
}).join(''));
const estrellas = [...document.querySelectorAll('#constelacion g')];
let encendidas = 0;
function encender(total) {
  estrellas.forEach((e, j) => e.classList.toggle('on', j < total));
  if (total > encendidas) tin([72, 74, 76, 79, 81, 84, 86][(total - 1) % 7]);
  encendidas = total;
}
new MutationObserver(() => {
  const k = fotos.findIndex(f => f.classList.contains('frente'));
  if (k >= 0 && body.dataset.fase === 'recuerdos') encender(k + 1);
}).observe($('#fotos'), { subtree: true, attributeFilter: ['class'] });
new MutationObserver(() => {
  if (body.dataset.fase !== 'sobre') return;
  encender(fotos.length);
  [72, 76, 79, 84].forEach((n, i) => tin(n, 2.8 + i * .18, .12));
}).observe(body, { attributeFilter: ['data-fase'] });

/* Frase opcional bajo cada fotografía */
window.RECUERDO.fotos.forEach((f, k) => {
  if (!f.frase) return;
  const s = document.createElement('span');
  s.className = 'frase'; s.textContent = f.frase;
  fotos[k].querySelector('.marco').append(s);
});

/* La escarcha sobre el cristal: se limpia para ver el primer recuerdo */
let hecha = false;
window.escarcha = seguir => {
  if (hecha) return seguir();
  hecha = true;
  setTimeout(() => {
    body.insertAdjacentHTML('beforeend', `<canvas id="escarcha" tabindex="0" aria-label="Limpiar la escarcha"></canvas><p id="aviso">Limpia la escarcha ${matchMedia('(pointer:coarse)').matches ? 'con el dedo' : 'con el cursor'}</p>`);
    const c = $('#escarcha'), g = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight;
    const fondo = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) / 2);
    fondo.addColorStop(0, 'rgba(150,172,218,.86)'); fondo.addColorStop(1, 'rgba(232,241,255,.97)');
    g.fillStyle = fondo; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    for (let i = 0; i < 420; i++) {
      const x = al(0, W), y = al(0, H), r = al(5, 28), giro = al(0, 1);
      g.strokeStyle = `rgba(255,255,255,${al(.25, .75)})`; g.lineWidth = al(.5, 1.4); g.beginPath();
      for (let j = 0; j < 6; j++) {
        const a = giro + j * 1.047, mx = x + Math.cos(a) * r * .55, my = y + Math.sin(a) * r * .55;
        g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        for (const d of [-.8, .8]) { g.moveTo(mx, my); g.lineTo(mx + Math.cos(a + d) * r * .3, my + Math.sin(a + d) * r * .3); }
      }
      g.stroke();
    }
    const R = Math.max(36, Math.min(W, H) * .09);
    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = R * 2; g.strokeStyle = '#000'; g.shadowColor = '#000'; g.shadowBlur = R * .7;
    let antes = null, recorrido = 0, listo = false, puntero = null;
    const columnas = 12, filas = 18, celdas = new Set();
    const derretir = () => {
      if (listo) return;
      listo = true; c.style.opacity = 0; c.style.pointerEvents = 'none'; $('#aviso')?.remove();
      tin(84); tin(88, .2);
      setTimeout(() => { c.remove(); if (body.dataset.fase === 'recuerdos') seguir(); }, 1700);
    };
    const frotar = e => {
      const p = [e.clientX, e.clientY];
      g.beginPath(); g.moveTo(...antes || p); g.lineTo(p[0] + .1, p[1]); g.stroke();
      if (antes) recorrido += Math.min(120, Math.hypot(p[0] - antes[0], p[1] - antes[1]));
      if (p[0] >= 0 && p[0] < W && p[1] >= 0 && p[1] < H) celdas.add(Math.floor(p[1] / H * filas) * columnas + Math.floor(p[0] / W * columnas));
      antes = p;
      if (recorrido > 200) $('#aviso')?.remove();
      if (recorrido > (W + H) * 1.4 && celdas.size >= columnas * filas * .42) derretir();
    };
    c.onpointerdown = e => { if (puntero !== null) return; puntero = e.pointerId; antes = null; c.setPointerCapture(e.pointerId); frotar(e); };
    c.onpointermove = e => { if (puntero === e.pointerId && antes && e.buttons) frotar(e); };
    c.onpointerup = c.onpointercancel = c.onlostpointercapture = e => { if (e.pointerId === puntero) { antes = null; puntero = null; } };
    // La escarcha solo desaparece al limpiarla; sin temporizador automático.
    requestAnimationFrame(() => requestAnimationFrame(() => c.style.opacity = 1));
  }, 1400);
};
})();
