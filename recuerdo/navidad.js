(() => {
const $ = s => document.querySelector(s), body = document.body;
const al = (a, b) => a + Math.random() * (b - a);
const rueda = (n, d, fill, giro = 0) => Array.from({ length: n }, (_, i) =>
  `<path d="${d}" fill="${fill}" stroke="#f3d38a" stroke-opacity=".45" stroke-width=".7" transform="rotate(${giro + i * 360 / n})"/>`).join('');
const bolas = (lista, color) => lista.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join('');
const agujas = (x1, y1, cx, cy, x2, y2) => Array.from({ length: 34 }, (_, i) => {
  const t = i / 33, q = (a, b, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
  const x = q(x1, cx, x2), y = q(y1, cy, y2), g = Math.atan2(y2 - y1, x2 - x1);
  return [-.8, .8].map(d => `<path d="M${x} ${y}l${Math.cos(g + d) * 26 * (1 - t * .5)} ${Math.sin(g + d) * 26 * (1 - t * .5)}" stroke="${i % 3 ? '#2f6b4a' : '#1d4d38'}" stroke-width="2.4" stroke-linecap="round"/>`).join('');
}).join('');
const flor = (id, x, y, t) => `<use href="#${id}" x="${x}" y="${y}" width="${t}" height="${t}"/>`;
const svg = (clase, id, caja = '-50 -50 100 100') => `<svg class="${clase}" viewBox="${caja}" aria-hidden="true">${flor(id, ...caja.startsWith('0') ? [0, 0, 300] : [-50, -50, 100])}</svg>`;

body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><defs>
<radialGradient id="rojo" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="48"><stop stop-color="#4d0512"/><stop offset=".55" stop-color="#b3142e"/><stop offset="1" stop-color="#e8505f"/></radialGradient>
<radialGradient id="marfil" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop stop-color="#c9b36a"/><stop offset=".5" stop-color="#fbeed2"/><stop offset="1" stop-color="#fffdf7"/></radialGradient>
<symbol id="nochebuena" viewBox="-50 -50 100 100">${rueda(7, 'M0 0C-17-13-13-34 0-49C13-34 17-13 0 0Z', 'url(#rojo)')}${rueda(6, 'M0 0C-11-9-9-23 0-33C9-23 11-9 0 0Z', 'url(#rojo)', 26)}${bolas([[0, 0, 3.5], [-6, 2, 2.6], [5, -4, 2.6], [4, 5, 2.4], [-3, -6, 2.2]], '#f4cf72')}</symbol>
<symbol id="rosa" viewBox="-50 -50 100 100">${rueda(5, 'M0 0C-32-10-28-45 0-44C28-45 32-10 0 0Z', 'url(#marfil)')}${bolas(Array.from({ length: 14 }, (_, i) => [Math.cos(i) * (4 + i % 3 * 3), Math.sin(i) * (4 + i % 3 * 3), 1.8]), '#d9a532')}</symbol>
<symbol id="ramo" viewBox="0 0 300 300">${agujas(0, 10, 140, 70, 290, 20)}${agujas(10, 0, 70, 150, 20, 290)}${agujas(20, 20, 130, 120, 190, 175)}
${flor('rosa', 130, 12, 84)}${flor('rosa', 8, 140, 76)}${flor('nochebuena', 6, 6, 150)}${flor('nochebuena', 105, 90, 70)}
${bolas([[220, 45, 8], [236, 56, 7], [218, 62, 6], [48, 232, 8], [62, 220, 6], [168, 120, 6]], '#c4172f')}${bolas([[218, 42, 2], [46, 229, 2]], '#ffd9d9')}</symbol>
</defs></svg>
${[1, 2, 3].map(k => svg(`ramo r${k}`, 'ramo', '0 0 300 300')).join('')}
<div class="luces">${Array.from({ length: 15 }, (_, i) => `<i style="left:${i * 7 + 1}%;top:${8 + Math.abs(Math.sin(i * .9)) * 22}px;animation-delay:${-al(0, 3)}s"></i>`).join('')}</div>
${Array.from({ length: 45 }, () => `<b class="copo" style="left:${al(0, 100)}%;--t:${al(2, 7)}px;animation-duration:${al(8, 18)}s;animation-delay:${-al(0, 18)}s"></b>`).join('')}
<div id="regalo">
  <div class="luna"><i class="hora"></i><i class="minuto"></i></div>
  <button class="caja" aria-label="Abrir el regalo"><i class="rayo"></i><i class="base"></i><span class="tapa">
    <svg viewBox="-60 -40 120 70"><path d="M0 8C-20-35-62-30-52-4C-44 14-16 12 0 8C16 12 44 14 52-4C62-30 20-35 0 8ZM0 8L-24 30M0 8L24 30" fill="#d8ad55" stroke="#f7dc99" stroke-width="3"/>${flor('nochebuena', -21, -16, 42)}</svg></span></button>
</div>
<p class="pista">Toca el sello</p>`);

document.querySelectorAll('.marco').forEach((m, i) => {
  m.insertAdjacentHTML('beforeend', svg('flor', i % 2 ? 'rosa' : 'nochebuena'));
  const img = m.querySelector('.imagen');
  if (img.textContent) img.insertAdjacentHTML('afterbegin', svg('marca', i % 2 ? 'nochebuena' : 'rosa'));
});
$('#sobre').insertAdjacentHTML('beforeend', svg('adorno', 'ramo', '0 0 300 300'));
$('#carta').insertAdjacentHTML('afterbegin', svg('sello-flor', 'nochebuena'));

function estallar() {
  for (let i = 0; i < 34; i++) {
    const e = document.createElement('b');
    e.className = 'petalo' + (i % 3 ? '' : ' oro');
    body.append(e);
    const a = al(0, 6.28), r = al(.2, .6) * Math.max(innerWidth, innerHeight);
    e.animate([{ transform: 'scale(.2)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 140}px) rotate(${al(-600, 600)}deg) scale(1.2)`, opacity: 0 }],
      { duration: al(1800, 3400), easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => e.remove();
  }
}
const regalo = $('#regalo'), inicio = $('#inicio');
regalo.querySelector('.caja').onclick = () => inicio.click();
inicio.addEventListener('click', () => {
  if (!regalo.isConnected) return;
  regalo.classList.add('abre'); estallar(); setTimeout(() => regalo.remove(), 2400);
});
new MutationObserver(() => { if (['sobre', 'carta', 'fin'].includes(body.dataset.fase)) estallar(); })
  .observe(body, { attributeFilter: ['data-fase'] });
})();
