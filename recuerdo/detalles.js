(() => {
const $ = s => document.querySelector(s), body = document.body, escena = $('#escena');
document.head.insertAdjacentHTML('beforeend', `<meta name="theme-color" content="#050a24"><style>
body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;overscroll-behavior:none}
#escena{touch-action:none}
#carta{touch-action:pan-y;overscroll-behavior:contain;max-height:calc(100% - 32px - env(safe-area-inset-top) - env(safe-area-inset-bottom))}
.luces{top:env(safe-area-inset-top)}
.luna::before{-webkit-mask:radial-gradient(transparent 62%,#000 63%)}
.marco{transition:filter 2s,scale 2.8s ease}
.frente .marco{scale:1.07;transition:filter 2s,scale 8s linear}
.abre .tapa{animation:volar 1.7s forwards}
@keyframes volar{12%{translate:0 14%;scale:1.05 .9;opacity:1}30%{translate:-3% -35%;rotate:-6deg;scale:.96 1.08;opacity:1}100%{translate:32% -230%;rotate:38deg;opacity:0}}
.abre .base{animation:rebote .9s}
@keyframes rebote{14%{scale:1.08 .91}35%{scale:.95 1.06}60%{scale:1.02 .98}}
.abre .rayo{transition-delay:.3s}
#sobre::after{content:"";position:absolute;inset:-55% -5% 35%;z-index:1;background:radial-gradient(ellipse at 50% 85%,#ffe7a8dd,transparent 65%);opacity:0;transition:opacity 1.6s 1.4s;pointer-events:none}
#sobre.abierto::after{opacity:1}
body[data-fase=sobre] #sobre .sello{animation:pulso 1.4s ease-in-out infinite alternate}
@keyframes pulso{to{filter:brightness(1.35) drop-shadow(0 0 8px #ffd27a)}}
#carta p.linea{margin-bottom:1em;opacity:0}
#carta.leer p.linea{animation:tinta 1.8s calc(var(--k)*1.1s + .8s) both}
@keyframes tinta{from{opacity:0;filter:blur(5px);translate:0 10px}to{opacity:1;filter:blur(0);translate:0}}
.avance{position:fixed;z-index:4;left:0;right:0;bottom:calc(112px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:9px;pointer-events:none;opacity:0;transition:opacity 1s}
body[data-fase=recuerdos] .avance{opacity:1}
.avance i{width:6px;height:6px;border-radius:50%;background:#f7dc9955;transition:.6s}
.avance i.ya{background:#ffe09a;box-shadow:0 0 8px 2px #ffbd55}
@media(hover:hover){.caja{transition:scale .5s}.caja:hover{scale:1.05}#inicio:hover{text-shadow:0 0 14px #ffd27a}}
@media(min-width:900px) and (min-height:700px){#sobre{width:min(560px,80vh)}.ramo{width:min(52vmin,440px)}.caja{width:min(38vh,420px)}#carta{width:620px}#inicio{font-size:1.8rem}}
@media(pointer:coarse){#escena{animation:none}.ramo,.flor{filter:none}.copo:nth-of-type(2n){display:none}#pausa{width:44px;height:44px}#volumen{height:32px}}
@media(max-height:500px) and (orientation:landscape){.ramo{width:46vmin}body[data-fase=fin] #inicio{top:auto;bottom:4px;font-size:1rem;padding:6px}.avance{bottom:8px}.pista{bottom:4%}#carta{padding:28px 40px}.sello-flor{width:46px;height:46px}}
@media(prefers-reduced-motion:reduce){.frente .marco{scale:1}#carta.leer p.linea{animation:none;opacity:1}}
</style>`);

/* La carta aparece párrafo a párrafo, como tinta */
$('#carta div').replaceChildren(...window.RECUERDO.carta.texto.split(/\n\s*\n/).map((t, k) => {
  const p = document.createElement('p');
  p.className = 'linea'; p.style.setProperty('--k', Math.min(k, 5)); p.textContent = t;
  return p;
}));

/* Pequeñas luces que muestran cuántos recuerdos van */
const fotos = [...document.querySelectorAll('.foto')];
body.insertAdjacentHTML('beforeend', `<div class="avance">${'<i></i>'.repeat(fotos.length)}</div>`);
const puntos = document.querySelectorAll('.avance i');
new MutationObserver(() => {
  const k = fotos.findIndex(f => f.classList.contains('frente'));
  if (k >= 0) puntos.forEach((p, j) => p.classList.toggle('ya', j <= k));
}).observe($('#fotos'), { subtree: true, attributeFilter: ['class'] });

/* Teléfono: deslizar e inclinar. Computadora: teclado */
const atras = () => dispatchEvent(new Event('retroceder'));
let x0 = null;
escena.addEventListener('pointerdown', e => x0 = e.clientX);
escena.addEventListener('pointerup', e => {
  if (x0 === null) return;
  const d = e.clientX - x0; x0 = null;
  if (e.pointerType !== 'mouse' && Math.abs(d) > 50) d < 0 ? escena.click() : atras();
});
addEventListener('deviceorientation', e => {
  if (e.gamma === null) return;
  const s = $('#fotos').style, c = v => Math.max(-6, Math.min(6, v));
  s.setProperty('--ry', `${c(e.gamma / 5)}deg`);
  s.setProperty('--rx', `${c((45 - e.beta) / 8)}deg`);
});
addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') escena.click();
  if (e.key === 'ArrowLeft') atras();
  if (e.key === 'Escape' && body.dataset.fase === 'carta') $('#cerrar').click();
});
})();
