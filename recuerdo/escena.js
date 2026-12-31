(() => {
const C = window.RECUERDO, $ = s => document.querySelector(s), body = document.body;
const sobre = $('#sobre'), carta = $('#carta'), inicio = $('#inicio'), bVoz = $('#voz'), pausa = $('#pausa'), vol = $('#volumen');
const n = C.fotos.length, web = location.protocol.startsWith('http');
let fase = 'inicio', i = 0, paso = 0, reloj, esperandoEscarcha = false;

/* Fotografías: [x, y, profundidad, giro] */
const SOLO = [
  [[0,0,60,-1.5],[-.34,-.08,-300,5],[.34,.08,-240,-6],[-.27,.27,-460,-3],[.25,-.25,-520,4]],
  [[0,-.03,40,-1.5],[-.42,-.27,-330,6],[.42,-.2,-300,-5],[-.4,.31,-260,-4],[.4,.34,-420,5]]];
const TRIO = [
  [[0,-.02,40,1],[-.29,.04,-60,-5],[.29,.06,-90,5]],
  [[.04,0,60,2],[-.2,-.22,-70,-5],[.17,.23,-90,5]]];
const FONDO = [[-.46,-.3,-500,-8],[.46,-.24,-460,6],[-.48,.3,-420,5],[.47,.33,-520,-6],[.04,-.48,-650,3]];

const fotos = C.fotos.map((f, k) => {
  const el = document.createElement('figure');
  el.className = 'foto';
  el.innerHTML = '<div class="marco"><div class="imagen"></div></div>';
  el.firstChild.style.animationDelay = `${-k * 2.3}s`;
  const img = el.querySelector('.imagen');
  img.style.backgroundImage = `radial-gradient(circle at ${30 + k * 23 % 50}% 30%,#f0cf9588,transparent 45%),linear-gradient(${150 + k * 37}deg,#b08d62,#5b3138 55%,#232b4a)`;
  img.textContent = `Fotografía ${k + 1}`;
  if (f.src) {
    const p = new Image();
    p.onload = () => {
      img.replaceChildren();
      img.style.backgroundImage = `url("${f.src}")`;
      img.style.backgroundPosition = f.encuadre || 'center';
      img.style.aspectRatio = Math.min(1.4, Math.max(.7, p.width / p.height));
    };
    p.src = f.src;
  }
  $('#fotos').append(el);
  return el;
});

function componer() {
  const v = innerHeight > innerWidth ? 1 : 0, atras = !['inicio', 'recuerdos'].includes(fase);
  const trio = fase === 'recuerdos' && paso % 4 === 3 && n > 2;
  fotos.forEach((el, k) => {
    const r = (k - i + n) % n, s = (atras ? FONDO : trio ? TRIO[v] : SOLO[v])[r];
    const [x, y, z, g] = s || [0, 0, -900, 0];
    el.style.transform = `translate(-50%,-50%) translate3d(${x * innerWidth}px,${y * innerHeight}px,${z}px) rotate(${g}deg) scale(${trio ? (v ? .7 : .75) : 1})`;
    el.style.opacity = s ? 1 : 0;
    el.style.visibility = s ? 'visible' : 'hidden';
    el.style.filter = `${matchMedia('(pointer:coarse)').matches ? '' : `blur(${atras ? 5 : trio || !r ? 0 : 2.5}px) `}brightness(${atras ? .5 : trio || !r ? 1 : .6})`;
    el.classList.toggle('frente', !atras && !r);
  });
}

/* Polvo de luz */
const lienzo = $('#polvo'), p = lienzo.getContext('2d');
let destello = 0;
const motas = Array.from({ length: 36 }, () => ({ x: Math.random(), y: Math.random(), r: .5 + Math.random() * 1.6, f: Math.random() * 7 }));
function medir() { lienzo.width = innerWidth; lienzo.height = innerHeight; componer(); }

function cambiar(f) {
  fase = body.dataset.fase = f;
  destello = 1;
  componer();
  bVoz.hidden = f !== 'sobre';
  if (bVoz.hidden) voz.pause();
  body.dataset.voz = f === 'sobre' && !oida ? 'pendiente' : '';
  pista();
}

/* Recorrido */
function avanzar() {
  if (esperandoEscarcha || fase !== 'recuerdos') return;
  clearTimeout(reloj);
  if (paso >= n - 1) return cambiar('sobre');
  paso++; i = paso % n; destello = .7; componer(); programar();
}
addEventListener('retroceder', () => {
  if (esperandoEscarcha || fase !== 'recuerdos' || paso < 1) return;
  clearTimeout(reloj); paso--; i = paso % n; componer(); programar();
});
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  document.hidden ? ctx.suspend() : ctx.resume(); window.audioCtx = ctx;
  if (document.hidden) voz.pause();
  pista();
});
function programar() { clearTimeout(reloj); reloj = setTimeout(avanzar, (C.fotos[i].segundos || 6) * 1000); }
$('#escena').addEventListener('click', e => { if (fase === 'recuerdos' && !sobre.contains(e.target)) avanzar(); });

inicio.onclick = () => {
  if (!ctx) iniciarAudio();
  inicio.hidden = true; $('#mando').hidden = false;
  i = paso = 0; esperandoEscarcha = true; cambiar('recuerdos');
  const comenzar = () => { if (!esperandoEscarcha) return; esperandoEscarcha = false; if (fase === 'recuerdos') programar(); };
  window.escarcha ? window.escarcha(comenzar) : comenzar();
};

sobre.onclick = () => {
  if (fase !== 'sobre' && fase !== 'fin') return;
  if (!oida) return bVoz.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], 500);
  inicio.hidden = true;
  cambiar('abriendo');
  sobre.classList.add('abierto');
  setTimeout(sacarCarta, 3700);
};

/* La carta nace exactamente donde está el pliego y se despliega */
function vuelo() {
  carta.getAnimations().forEach(x => x.cancel());
  const a = sobre.querySelector('.pliego').getBoundingClientRect(), b = carta.getBoundingClientRect();
  return [{
    transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${a.width / b.width})`,
    clipPath: 'inset(34% 0 34% 0)'
  }, { transform: 'none', clipPath: 'inset(0% 0 0% 0)' }];
}
const opciones = { duration: 2200, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'both' };
function sacarCarta() {
  cambiar('carta');
  carta.classList.add('visible'); carta.setAttribute('aria-hidden', 'false'); carta.scrollTop = 0;
  sobre.style.opacity = 0;
  carta.animate(vuelo(), opciones).onfinish = e => { e.target.cancel(); carta.classList.add('leer'); };
}
$('#cerrar').onclick = () => {
  carta.classList.remove('leer'); carta.scrollTop = 0;
  sobre.style.opacity = 1;
  carta.animate(vuelo().reverse(), opciones).onfinish = () => {
    carta.classList.remove('visible'); carta.setAttribute('aria-hidden', 'true');
    sobre.classList.remove('abierto');
    cambiar('fin');
    inicio.textContent = 'Volver a los recuerdos'; inicio.hidden = false;
  };
};
carta.querySelector('h1').textContent = C.carta.titulo;
carta.querySelector('div').textContent = C.carta.texto;
carta.querySelector('.firma').textContent = C.carta.firma;

/* Audio */
const musica = new Audio(), voz = new Audio();
let oida = false, caja, despierta;
/* En el archivo único los audios van incrustados: se pasan a blob para poder regular el volumen (también en iPhone) */
const abrir = s => {
  if (!s.startsWith('data:')) return s;
  const [cab, datos] = s.split(','), bin = atob(datos), bytes = new Uint8Array(bin.length);
  for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
  return URL.createObjectURL(new Blob([bytes], { type: cab.slice(5).split(';')[0] }));
};
const regulable = web || C.musica.src.startsWith('data:');
if (C.voz.src) { voz.crossOrigin = "anonymous"; voz.src = abrir(C.voz.src); }
/* El mensaje es largo: que la pantalla no se apague (y lo corte) mientras suena */
const velar = si => {
  if (!si) { despierta?.release().catch(() => {}); despierta = null; return; }
  navigator.wakeLock?.request('screen').then(w => { voz.paused ? w.release() : despierta = w; }).catch(() => {});
};
const liberar = () => { oida = true; body.dataset.voz = ''; bVoz.querySelector('small').textContent = 'Listo: ya puedes abrir el sobre'; };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/* La canción suena en bucle durante todo el regalo; la caja de música solo si no hay canción */
function pista() {
  if (!ctx || !C.musica.src) return;
  suena && !document.hidden ? musica.play().catch(() => {}) : musica.pause();
}
let ctx, ganancia, analisis, nivel = 0, suena = true, hablando = false, demo = 0;
vol.value = C.musica.volumen;

function iniciarAudio() {
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  ganancia = ctx.createGain(); ganancia.gain.value = 0; ganancia.connect(ctx.destination);
  caja = ctx.createGain(); caja.connect(ganancia);
  if (!C.musica.src) window.cajaMusical?.(ctx, caja);
  else {
    musica.src = abrir(C.musica.src); musica.loop = true;
    if (regulable) ctx.createMediaElementSource(musica).connect(ganancia);
  }
  if (C.voz.src && web) {
    analisis = ctx.createAnalyser(); analisis.fftSize = 256;
    ctx.createMediaElementSource(voz).connect(analisis).connect(ctx.destination);
  }
}
pausa.onclick = () => {
  suena = !suena;
  pausa.classList.toggle('parada', !suena);
  pausa.setAttribute('aria-label', suena ? 'Pausar la música' : 'Reproducir la música');
  pista();
};

const rotulo = bVoz.querySelector('span');
const estado = (activa, texto) => { hablando = activa; bVoz.classList.toggle('sonando', activa); rotulo.textContent = texto; };
voz.onplay = () => { estado(true, 'Sonando… toca para pausar'); velar(true); };
voz.onpause = () => { estado(false, 'Toca para continuar'); velar(false); };
voz.onended = () => { estado(false, 'Escuchar otra vez'); velar(false); liberar(); };
if (C.voz.src) voz.onerror = liberar;
bVoz.onclick = () => {
  ctx?.resume();
  if (C.voz.src) voz.paused ? voz.play() : voz.pause();
  else estado(!hablando, hablando ? 'Toca para continuar' : 'Sonando… toca para pausar');
};

/* Un solo bucle: volumen, luciérnaga de voz y polvo */
const onda = bVoz.querySelector('canvas'), o = onda.getContext('2d'), muestras = new Uint8Array(256);
let antes = 0;
function cuadro(t) {
  const dt = Math.min(.05, (t - antes) / 1000); antes = t;
  if (ganancia) {
    nivel += ((suena ? vol.value * (hablando ? .18 : 1) : 0) - nivel) * Math.min(1, dt * 2.5);
    ganancia.gain.value = nivel;
    if (!regulable && C.musica.src) musica.volume = nivel;
  }
  if (hablando && !C.voz.src && (demo += dt) > 12) { demo = 0; estado(false, 'Escuchar otra vez'); liberar(); }

  let a = 0;
  if (hablando) {
    if (analisis) {
      analisis.getByteTimeDomainData(muestras);
      a = Math.min(1, muestras.reduce((s, m) => s + Math.abs(m - 128), 0) / 2500);
    } else a = .45 + .35 * Math.sin(t / 130) * Math.sin(t / 410);
  }
  const d = C.voz.src ? voz.duration : 12, va = C.voz.src ? voz.currentTime : demo;
  bVoz.querySelector('.barra i').style.width = `${isFinite(d) && d ? Math.min(100, va / d * 100) : 0}%`;
  bVoz.querySelector('em').textContent = `${mmss(va)} / ${isFinite(d) ? mmss(d) : '–:––'}${C.voz.src ? '' : ' · prueba sin sonido'}`;
  o.clearRect(0, 0, 200, 100);
  const luz = o.createRadialGradient(100, 50, 0, 100, 50, 22 + a * 26);
  luz.addColorStop(0, '#fff3d0'); luz.addColorStop(.2, '#f0b96acc'); luz.addColorStop(1, '#f0b96a00');
  o.fillStyle = luz; o.fillRect(0, 0, 200, 100);
  for (let l = 0; l < 3; l++) {
    o.beginPath(); o.strokeStyle = `rgba(234,200,140,${.7 - l * .2})`;
    for (let x = 0; x <= 200; x += 4)
      o.lineTo(x, 50 + Math.sin(x / (9 + l * 4) - t / 220 + l) * (1 + a * 24) * Math.sin(Math.PI * x / 200));
    o.stroke();
  }

  p.clearRect(0, 0, lienzo.width, lienzo.height);
  destello *= .975;
  for (const m of motas) {
    m.y = (m.y - dt * .008 * m.r + 1) % 1;
    p.fillStyle = `rgba(255,214,150,${.16 + .16 * Math.sin(t / 900 + m.f) + destello * .45})`;
    p.beginPath();
    p.arc((m.x + Math.sin(t / 4000 + m.f) * .02) * lienzo.width, m.y * lienzo.height, m.r * (1 + destello), 0, 7);
    p.fill();
  }
  requestAnimationFrame(cuadro);
}

addEventListener('pointermove', e => {
  const s = $('#fotos').style;
  s.setProperty('--ry', `${(e.clientX / innerWidth - .5) * 5}deg`);
  s.setProperty('--rx', `${(.5 - e.clientY / innerHeight) * 4}deg`);
});
addEventListener('resize', medir);
medir();
requestAnimationFrame(cuadro);
})();
