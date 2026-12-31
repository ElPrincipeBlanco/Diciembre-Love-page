(() => {
const body = document.body, al = (a, b) => a + Math.random() * (b - a);
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const rect = (x, y, w, h, c, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`;
const luz = (x, y, r, c) => `<circle class="titila" cx="${x}" cy="${y}" r="${r}" fill="${c}" style="animation-delay:${-al(0, 3)}s"/>`;

const pino = (x, b, h, c, nieve = .8) => `<path d="M${x} ${b - h}l${h * .2} ${h * .38}h${-h * .08}l${h * .2} ${h * .34}h${-h * .08}l${h * .2} ${h * .28}h${-h * .88}l${h * .2} ${-h * .28}h${-h * .08}l${h * .2} ${-h * .34}h${-h * .08}Z" fill="${c}"/>
<path d="M${x - h * .18} ${b - h * .63}q${h * .18} ${h * .1} ${h * .36} 0M${x - h * .29} ${b - h * .29}q${h * .29} ${h * .12} ${h * .58} 0M${x - h * .07} ${b - h * .85}l${h * .07} ${-h * .13}l${h * .07} ${h * .13}" fill="none" stroke="#e9f0ff" stroke-width="${h * .035}" stroke-linecap="round" opacity="${nieve}"/>`;

const casa = (x, y, w, h, c) => rect(x, y - h, w, h, c) + rect(x + w * .7, y - h - w * .42, w * .12, w * .3, '#2a1c2c') +
  rep(3, i => `<circle class="humo" cx="${x + w * .76}" cy="${y - h - w * .45}" r="4" style="animation-delay:${-i * 1.6}s"/>`) +
  `<path d="M${x - 6} ${y - h}L${x + w / 2} ${y - h - w * .48}L${x + w + 6} ${y - h}Z" fill="#eef3ff"/>` +
  [.16, .62].map(k => rect(x + w * k, y - h * .7, w * .22, h * .34, '#ffd27a', 'class="ventana"')).join('');

const faro = x => rect(x, 248, 3, 42, '#131a33') + `<circle cx="${x + 1.5}" cy="246" r="22" fill="url(#halo)"/>` + luz(x + 1.5, 246, 4.5, '#ffe3a0');
const regalito = (x, y, t, c) => rect(x, y, t, t, c) + rect(x + t * .42, y, t * .16, t, '#f3d38a') + rect(x, y + t * .35, t, t * .14, '#f3d38a');

document.querySelector('#paisaje')?.remove();
body.insertAdjacentHTML('afterbegin', `
<div class="aurora"></div>
${rep(55, () => `<i class="estrella" style="left:${al(0, 100)}%;top:${al(2, 58)}%;animation-delay:${-al(0, 4)}s"></i>`)}
<svg id="paisaje" viewBox="0 0 1000 320" preserveAspectRatio="xMidYMax slice">
<defs>
<linearGradient id="monte" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#53659f"/><stop offset=".8" stop-color="#1a2550"/></linearGradient>
<linearGradient id="nieve" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#cdd8f6"/><stop offset="1" stop-color="#4c5b93"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffcf7a" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
</defs>
<g class="c1"><path d="M0 190L110 90L190 160L300 60L420 170L520 100L640 175L730 70L850 165L920 110L1000 170V320H0Z" fill="url(#monte)"/>
${[[110, 90], [300, 60], [520, 100], [730, 70], [920, 110]].map(([x, y]) => `<path d="M${x} ${y}l28 25l-14-4l-10 11l-14-12l-18 5Z" fill="#dfe7ff" opacity=".85"/>`).join('')}</g>
<g class="c2" opacity=".85">${rep(70, i => pino(i * 15 + al(-6, 6), 222 + al(-8, 8), al(28, 52), '#173258', .35))}</g>
<g class="c3"><path d="M0 232Q250 195 500 228T1000 215V320H0Z" fill="#35467c"/>
${casa(352, 250, 48, 34, '#6d2236')}${casa(410, 246, 40, 30, '#1f4a48')}${casa(548, 248, 44, 36, '#4a2a55')}${casa(604, 252, 50, 30, '#7a3b25')}
${rect(478, 188, 30, 62, '#2b2f5c')}<path d="M472 190L493 140L514 190Z" fill="#eef3ff"/>${rect(454, 218, 78, 34, '#343a6c')}<path d="M448 220L493 196L538 220Z" fill="#dce5fb"/>
<circle cx="493" cy="205" r="7" fill="#ffe3a0" class="ventana"/><path d="M485 252v-17q8-11 16 0v17Z" fill="#ffc766"/>${luz(493, 136, 3.5, '#fff3c4')}</g>
<g class="c4"><path d="M0 278Q200 248 430 286T1000 266V320H0Z" fill="url(#nieve)"/>
${[[30, 300, 150], [105, 285, 100], [240, 290, 75], [328, 292, 112], [790, 288, 80], [880, 290, 135], [965, 300, 105]].map(([x, y, h]) => pino(x, y, h, '#0b2c2e')).join('')}
${pino(670, 296, 126, '#12463b', .5)}${rep(22, i => { const t = (i + 1) / 23; return luz(670 + Math.sin(i * 2.4) * t * 48, 176 + t * 112, 2.6, ['#ff5d6c', '#ffd27a', '#8fe0ff'][i % 3]); })}
<path d="M670 158l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1Z" fill="#ffe08a"/>
${regalito(634, 286, 18, '#b3142e')}${regalito(694, 290, 15, '#2f6b4a')}${regalito(655, 294, 12, '#6b3fa0')}${faro(392)}${faro(578)}</g>
</svg>
<svg class="guirnalda" viewBox="0 0 1000 50" preserveAspectRatio="none">${rep(460, i => {
  const x = i * 2.18, y = 8 + Math.abs(Math.sin((x / 10 - 1) / 7 * .9)) * 22;
  return `<path d="M${x} ${y}l${al(-9, 9)} ${al(-10, 11)}" stroke="${['#2f6b4a', '#1d4d38', '#47825d'][i % 3]}" stroke-width="2.2" stroke-linecap="round"/>`;
})}</svg>
${[[6, 30, 38, '#b3142e'], [15, 17, 26, '#c99a3c'], [25, 9, 19, '#1f6b52'], [76, 10, 20, '#e8dcc0'], [85, 21, 30, '#1f6b52'], [93, 33, 40, '#b3142e']].map(([x, l, s, c], i) =>
  `<i class="esfera" style="left:${x}%;--l:${l}vh;--s:${s}px;--c:${c};animation-delay:${-i * 1.3}s"></i>`).join('')}`);

document.head.insertAdjacentHTML('beforeend', `<style>
#paisaje{left:-2%;width:104%;height:max(36vh,min(32vw,50vh))}
#paisaje g{transform:translateX(calc(var(--px,0) * var(--f) * 1px));transition:transform 1.6s ease-out}
.c1{--f:4}.c2{--f:8}.c3{--f:13}.c4{--f:19}
.titila,.estrella{animation:titilar 2.4s ease-in-out infinite alternate}
.ventana{animation:vela 3.2s ease-in-out infinite alternate}
@keyframes vela{40%{opacity:.75}70%{opacity:1}100%{opacity:.85}}
.humo{fill:#dbe4ff;opacity:0;animation:humo 4.8s ease-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes humo{20%{opacity:.35}100%{translate:14px -40px;scale:2.8;opacity:0}}
.estrella{position:fixed;width:2px;height:2px;border-radius:50%;background:#fff;box-shadow:0 0 6px 1px #cfe0ff;pointer-events:none}
.aurora{position:fixed;left:-20%;top:4%;width:140%;height:50%;pointer-events:none;background:repeating-linear-gradient(100deg,transparent 0 5%,#4dffc022 9%,#8d7bff1c 13%,transparent 18% 23%);-webkit-mask:radial-gradient(closest-side,#000,transparent);mask:radial-gradient(closest-side,#000,transparent);animation:aurora 15s ease-in-out infinite alternate}
@keyframes aurora{to{transform:translateX(9%) skewX(-12deg) scaleY(1.2);opacity:.6}}
.guirnalda{position:fixed;z-index:2;top:env(safe-area-inset-top);left:0;width:100%;height:50px;pointer-events:none}
.luces i:nth-child(3n){background:#ff7b86;box-shadow:0 0 10px 4px #ff3d55aa}
.luces i:nth-child(3n+1){background:#a9f5c9;box-shadow:0 0 10px 4px #35c986aa}
.esfera{position:fixed;z-index:3;top:var(--l);width:var(--s);height:var(--s);border-radius:50%;pointer-events:none;background:radial-gradient(circle at 32% 28%,#fff 0 4%,#fff6 10%,transparent 28%),linear-gradient(transparent 41%,#f7dc99aa 43% 46%,transparent 48% 53%,#f7dc99aa 55% 58%,transparent 60%),radial-gradient(circle at 40% 35%,var(--c),#16050b 110%);box-shadow:0 8px 18px #0008,0 0 16px #ffca6b44;transform-origin:50% calc(var(--l) * -1);animation:colgar 4.6s ease-in-out infinite alternate}
.esfera::before{content:"";position:absolute;left:50%;bottom:100%;width:1px;height:var(--l);background:linear-gradient(#c9a46622,#e9c678)}
.esfera::after{content:"";position:absolute;left:37%;bottom:93%;width:26%;height:14%;border-radius:2px;background:linear-gradient(90deg,#8a6220,#ffe7a8,#8a6220)}
@keyframes colgar{from{rotate:-3deg}to{rotate:3deg}}
body[data-fase=inicio] #inicio,#mando{background-color:#0b1336d9;border-radius:30px;padding-left:18px;padding-right:18px}
#mando{padding:6px 12px;left:10px}
#voz{background:radial-gradient(closest-side,#0b1336dd,transparent)}
.pista{text-shadow:0 2px 8px #000,0 0 14px #000}
@media(max-width:600px){.esfera{scale:.75}}
@media(prefers-reduced-motion:reduce){.esfera,.aurora,.humo,.titila,.estrella,.ventana{animation:none}}
</style>`);

const mover = v => document.querySelector('#paisaje').style.setProperty('--px', Math.max(-1, Math.min(1, v)));
addEventListener('pointermove', e => mover(e.clientX / innerWidth * 2 - 1));
addEventListener('deviceorientation', e => { if (e.gamma !== null) mover(e.gamma / 30); });
})();
