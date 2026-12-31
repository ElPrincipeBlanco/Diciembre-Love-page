(() => {
const $ = s => document.querySelector(s), body = document.body;
const al = (a, b) => a + Math.random() * (b - a);

document.head.insertAdjacentHTML('beforeend', `<style>
#paisaje{position:fixed;left:0;bottom:0;width:100%;height:32vh;pointer-events:none}
.fugaz{position:fixed;top:12%;left:80%;width:130px;height:2px;background:linear-gradient(90deg,#fff,transparent);rotate:-28deg;opacity:0;animation:fugaz 9s 3s infinite;pointer-events:none}
@keyframes fugaz{0%{translate:0 0;opacity:0}3%{opacity:1}12%,100%{translate:-55vw 30vw;opacity:0}}
#corona{position:absolute;left:50%;top:50%;translate:-50% -50%;opacity:0;scale:.6;transition:opacity 2s,scale 3s;filter:drop-shadow(0 0 14px #ffca6b77);pointer-events:none}
body[data-fase=fin] #corona{opacity:1;scale:1}
body[data-fase=fin] #sobre{top:50%;scale:.55}
body[data-fase=fin] .marco::before{opacity:0}
.chispa{position:fixed;z-index:8;width:5px;height:5px;margin:-2px;border-radius:50%;pointer-events:none;box-shadow:0 0 10px 3px currentColor;background:#fff}
</style>`);

/* Bosque nevado bajo la medianoche */
const pinos = Array.from({ length: 42 }, (_, i) => {
  const x = i * 25 + al(-9, 9), h = al(35, 70) + Math.abs(i - 21) * 2.6;
  return `<path d="M${x} ${178 - h}l${h * .2} ${h * .45}h${-h * .1}l${h * .22} ${h * .4}h${-h * .64}l${h * .22} ${-h * .4}h${-h * .1}Z" fill="${i % 2 ? '#0b2a2b' : '#10373a'}"/>`;
}).join('');
body.insertAdjacentHTML('afterbegin', `<svg id="paisaje" viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax slice">${pinos}<path d="M0 165Q250 130 500 170T1000 158V200H0Z" fill="#aebbe0" opacity=".55"/><path d="M0 188Q300 160 620 188T1000 180V200H0Z" fill="#e8eefc" opacity=".7"/></svg><i class="fugaz"></i>`);

/* Corona que forman los recuerdos al final */
$('#escena').insertAdjacentHTML('afterbegin', `<svg id="corona" viewBox="-100 -100 200 200" preserveAspectRatio="none">${Array.from({ length: 260 }, (_, i) => {
  const a = i / 260 * 6.283, r = 86 + al(-5, 5), g = a + 1.57 + al(-.9, .9);
  return `<path d="M${Math.cos(a) * r} ${Math.sin(a) * r}l${Math.cos(g) * 9} ${Math.sin(g) * 9}" stroke="${['#2f6b4a', '#1d4d38', '#4d8a62'][i % 3]}" stroke-width="1.3" stroke-linecap="round"/>` +
    (i % 13 ? '' : `<circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="2.2" fill="${i % 2 ? '#d11d36' : '#ffd982'}"/>`);
}).join('')}</svg>`);

function corona() {
  const fin = body.dataset.fase === 'fin', fotos = document.querySelectorAll('.foto');
  fotos.forEach((f, k) => f.style.transitionDelay = fin ? `${k * .1}s` : '0s');
  if (!fin) return;
  const v = innerHeight > innerWidth, rx = innerWidth * (v ? .36 : .28), ry = innerHeight * (v ? .28 : .31);
  const m = fotos.length, paso = 6.283 * Math.hypot(rx, ry) / 1.414 / m;
  const escala = Math.min(v ? .3 : .26, paso * 1.05 / fotos[0].offsetWidth);
  Object.assign($('#corona').style, { width: `${rx * 2.33}px`, height: `${ry * 2.33}px` });
  fotos.forEach((f, k) => {
    const a = k / m * 6.283 - 1.571;
    f.style.transform = `translate(-50%,-50%) translate3d(${Math.cos(a) * rx}px,${Math.sin(a) * ry}px,0) rotate(${Math.cos(a) * 9}deg) scale(${escala})`;
    f.style.opacity = 1;
    f.style.visibility = 'visible';
    f.style.filter = 'none';
  });
}

function chispas(x, y, total, radio) {
  const color = ['#ffd27a', '#ff6b7d', '#fff1c9', '#8fe0b0'][Math.floor(al(0, 4))];
  for (let i = 0; i < total; i++) {
    const e = document.createElement('b'), a = i / total * 6.283, r = radio * al(.6, 1);
    e.className = 'chispa';
    Object.assign(e.style, { left: `${x}px`, top: `${y}px`, color });
    body.append(e);
    e.animate([{ opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + radio * .35}px) scale(.2)`, opacity: 0 }],
      { duration: al(900, 1700), easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => e.remove();
  }
}
addEventListener('pointerdown', e => chispas(e.clientX, e.clientY, 10, 45));
addEventListener('resize', corona);

let fuegos;
new MutationObserver(() => {
  corona();
  clearInterval(fuegos);
  if (body.dataset.fase !== 'fin') return;
  let quedan = 10;
  fuegos = setInterval(() => {
    chispas(al(.1, .9) * innerWidth, al(.08, .4) * innerHeight, 32, al(80, 150));
    if (!--quedan) clearInterval(fuegos);
  }, 700);
}).observe(body, { attributeFilter: ['data-fase'] });

/* Caja de música: «Noche de paz» (1818), solo mientras no haya canción propia */
window.cajaMusical = (ctx, salida) => {
  const notas = '67,1.5 69,.5 67,1 64,3 67,1.5 69,.5 67,1 64,3 74,2 74,1 71,3 72,2 72,1 67,3 69,2 69,1 72,1.5 71,.5 69,1 67,1.5 69,.5 67,1 64,3 69,2 69,1 72,1.5 71,.5 69,1 67,1.5 69,.5 67,1 64,3 74,2 74,1 77,1.5 74,.5 71,1 72,3 76,3 72,1 67,1 64,1 67,1.5 65,.5 62,1 60,4';
  (function tocar() {
    if (ctx.state !== 'running') return setTimeout(tocar, 800);
    let t = ctx.currentTime + .6;
    for (const par of notas.split(' ')) {
      const [m, d] = par.split(',').map(Number);
      for (const [armonico, fuerza] of [[1, .17], [2, .035], [3, .015]]) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 440 * 2 ** ((m - 57) / 12) * armonico;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(fuerza, t + .012);
        g.gain.exponentialRampToValueAtTime(.001, t + 2.4 / armonico);
        o.connect(g).connect(salida); o.start(t); o.stop(t + 2.5);
      }
      t += d * .62;
    }
    setTimeout(tocar, (t - ctx.currentTime + 2) * 1000);
  })();
};
})();
