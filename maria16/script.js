/* ===================== CONFIGURACOES (edite aqui) ===================== */
const BILHETES = [
  'esse bilhete nao serve pra nada util, so queria te fazer sorrir. missao cumprida?',
  'lembrete: aos 16 ainda pode dormir cedo. e totalmente permitido.',
  'fato: vc e uma das poucas pessoas que aguenta meus audios gigantes.',
  'se alguem perguntar, esse site foi feito em "cinco minutinhos".',
  'vc merece um bolo do tamanho da sua paciencia comigo.',
  /* o segredo: clicar na palavra "energetico" dentro do bilhete aberto */
  'dica de aniversariante: hoje pode tomar <span class="seg">energetico</span> (provavelmente nao vai).'
];
const SEGREDO = 'parabens por achar o segredo. premio: vc escolhe a proxima musica, o proximo lanche e o proximo assunto da nossa conversa.';
const ENVELOPES = [
  ['triste', 'respira. toma agua. lembra que vc ja passou por coisa pior e deu certo. e se precisar, me chama.'],
  ['sem sono (ou com muito)', 'tenta dormir. se nao der, pelo menos nao pega o celular as 3 da manha. (vc vai pegar, eu sei)'],
  ['sem saber o que comer', 'pede o que vc ja ta pensando. a primeira ideia e sempre a certa.'],
  ['precisar rir', 'lembra do SIX SEVEN e finge que e engracado. se nao funcionar, o bilhete 4 ajuda.']
];
const VALES = [
  'vale 1 audio gigante, ouvido ate o fim',
  'vale 1 lanche (valor e data a combinar)',
  'vale 1 conselho honesto, mesmo que doa',
  'vale 1 maratona de serie sem julgamento',
  'vale 1 assunto de bts ou f1 sem eu reclamar',
  'vale 1 resgate em dia ruim'
];
const ORACULO = ['sim, com certeza.','nao. de jeito nenhum.','talvez, mas dorme primeiro.','a bola de cristal ta sem bateria. tenta de novo.','sim, mas nao conta pra ninguem.','pergunta de novo mais tarde, to ocupada.','o universo disse "bora".','o universo disse "eita".'];

const $ = s => document.querySelector(s);

/* ===================== CONFETES ===================== */
const cv = $('#confete'), cx = cv.getContext('2d');
let parts = [], rodando = false;
const CORES = ['#b8322f','#efc3c6','#c9a97a','#4b3425','#f7e49a','#fffdf7'];
function ajusta(){ cv.width = innerWidth; cv.height = innerHeight; }
addEventListener('resize', ajusta); ajusta();
function confete(x = innerWidth/2, y = innerHeight/3, n = 90, forca = 1, cores = CORES){
  for(let i = 0; i < n; i++){
    const a = Math.random()*Math.PI*2, v = (3 + Math.random()*8)*forca;
    parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 4*forca, w: 5+Math.random()*7, h: 3+Math.random()*5,
      r: Math.random()*6, vr: (Math.random()-.5)*.4, c: cores[Math.random()*cores.length|0], vida: 110+Math.random()*60});
  }
  if(!rodando){ rodando = true; requestAnimationFrame(quadro); }
}
function quadro(){
  cx.clearRect(0,0,cv.width,cv.height);
  parts = parts.filter(p => p.vida > 0 && p.y < cv.height + 20);
  for(const p of parts){
    p.vy += .22; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vida--;
    cx.save(); cx.translate(p.x,p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.vida/30);
    cx.fillStyle = p.c; cx.fillRect(-p.w/2,-p.h/2,p.w,p.h); cx.restore();
  }
  if(parts.length) requestAnimationFrame(quadro); else rodando = false;
}
function aviso(t){ const d = document.createElement('div'); d.className = 'aviso'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }
/* qualquer clique solta um estouro pequeno */
document.addEventListener('click', e => { if(!e.target.closest('.pol,input,#prog,.lado')) confete(e.clientX, e.clientY, 10, .5); });
/* digitar 67 em qualquer lugar */
let teclas = '';
addEventListener('keydown', e => { teclas = (teclas + e.key).slice(-2); if(teclas === '67'){ aviso('SIX SEVEN'); confete(innerWidth/2, innerHeight/2, 140, 1.4); } });

/* ===================== TELA INICIAL ===================== */
const tit = $('#titulo'), txt = tit.textContent; tit.textContent = '';
[...txt].forEach((ch,i) => { const s = document.createElement('span'); s.textContent = ch === ' ' ? '\u00a0' : ch; s.style.animationDelay = (.2 + i*.06) + 's'; tit.appendChild(s); });
$('#comecar').onclick = () => { confete(innerWidth/2, innerHeight/2, 120); setTimeout(() => $('#fotos').scrollIntoView({behavior:'smooth'}), 350); };
addEventListener('mousemove', e => {
  const dx = e.clientX/innerWidth - .5, dy = e.clientY/innerHeight - .5;
  document.querySelectorAll('.sticker').forEach(s => s.style.translate = `${dx*s.dataset.d}px ${dy*s.dataset.d}px`);
  if(Math.random() < .12) confete(e.clientX, e.clientY, 1, .15); /* rastro de papelzinho */
});

/* ===================== GALERIA (arrastar) ===================== */
let zTop = 10;
document.querySelectorAll('.pol').forEach((el,i) => {
  el.style.setProperty('--r', ((i*37 % 13) - 6) + 'deg');
  let sx, sy, ox, oy, moveu;
  el.addEventListener('pointerdown', e => {
    sx = e.clientX; sy = e.clientY; moveu = false;
    ox = parseFloat(el.style.getPropertyValue('--x')) || 0; oy = parseFloat(el.style.getPropertyValue('--y')) || 0;
    el.setPointerCapture(e.pointerId);
    el.onpointermove = ev => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if(!moveu && Math.hypot(dx,dy) < 6) return;
      if(!moveu){ moveu = true; el.classList.add('arrasta'); el.style.zIndex = ++zTop; }
      el.style.setProperty('--x', ox + dx + 'px'); el.style.setProperty('--y', oy + dy + 'px');
    };
  });
  el.addEventListener('pointerup', () => { el.onpointermove = null; el.classList.remove('arrasta'); });
});

/* ===================== CARTA ===================== */
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold:.4});
document.querySelectorAll('.texto p').forEach(p => io.observe(p));
$('#sixseven').onclick = e => {
  const t = e.currentTarget; t.classList.remove('pula'); void t.offsetWidth; t.classList.add('pula');
  const r = t.getBoundingClientRect(); confete(r.left + r.width/2, r.top, 60);
};
$('#coracao').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); confete(r.left, r.top, 40); };

/* ===================== GOSTOS ===================== */
$('#bts').onclick = e => { confete(e.clientX, e.clientY, 70, 1, ['#b79be0','#e6d9f7','#7a56c2','#fffdf7']); aviso('roxo!'); };
$('#f1').onclick = e => {
  const g = $('#f1'); g.classList.remove('vruum'); void g.offsetWidth; g.classList.add('vruum');
  confete(e.clientX, e.clientY, 70, 1, ['#d6262c','#ffffff','#111111','#1d2540']); aviso('vruuum!');
};

/* ===================== MUSICA (IMG/musica.mp3) ===================== */
const au = $('#audio'), play = $('#play'), prog = $('#prog'), fita = $('#fita'), bar = $('#barras');
for(let i = 0; i < 14; i++) bar.appendChild(document.createElement('b'));
const bs = [...bar.children]; let vz;
const fmt = s => isFinite(s) ? Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0') : '0:00';
au.onerror = () => { $('#faixa').textContent = 'poe o arquivo em IMG/musica.mp3'; };
play.onclick = () => au.paused ? au.play().catch(() => {}) : au.pause();
au.onplay = () => { play.textContent = '❚❚'; fita.classList.add('toca'); vz = setInterval(() => bs.forEach(b => b.style.height = 4 + Math.random()*44 + 'px'), 130); };
au.onpause = au.onended = () => { play.textContent = '▶'; fita.classList.remove('toca'); clearInterval(vz); bs.forEach(b => b.style.height = '4px'); };
au.ontimeupdate = () => { prog.value = au.duration ? au.currentTime/au.duration*100 : 0; $('#tempo').textContent = fmt(au.currentTime) + ' / ' + fmt(au.duration); };
au.onloadedmetadata = au.ontimeupdate;
prog.oninput = () => { if(au.duration) au.currentTime = prog.value/100*au.duration; };

/* ===================== BOLO ===================== */
const velas = $('#velas'); let acesas = 16;
function apaga(v){
  if(v.classList.contains('off')) return; v.classList.add('off'); acesas--;
  if(!acesas){ const r = velas.getBoundingClientRect(); confete(r.left + r.width/2, r.top, 120); $('#pedido').textContent = 'pedido feito. nao conta pra ninguem.'; }
}
for(let i = 0; i < 16; i++){ const v = document.createElement('button'); v.className = 'vela'; v.setAttribute('aria-label','apagar vela'); v.onclick = () => apaga(v); velas.appendChild(v); }
$('#soprar').onclick = () => [...velas.children].forEach((v,i) => setTimeout(() => apaga(v), i*90));
$('#reacender').onclick = () => { [...velas.children].forEach(v => v.classList.remove('off')); acesas = 16; $('#pedido').textContent = '16 velas. faz outro pedido.'; };

/* ===================== VALES ===================== */
/* vales: so 2 podem ser resgatados, e fica salvo no navegador (sobrevive a recarregar a pagina) */
const LIMITE_VALES = 2, CHAVE_VALES = 'maria16_vales_resgatados';
let escolhidos = [];
try { escolhidos = JSON.parse(localStorage.getItem(CHAVE_VALES)) || []; } catch(e) {}
function salvaVales(){ try { localStorage.setItem(CHAVE_VALES, JSON.stringify(escolhidos)); } catch(e) {} }
function atualizaVales(){
  document.querySelectorAll('.vale').forEach((b,i) => {
    b.classList.toggle('ok', escolhidos.includes(i));
    b.classList.toggle('bloq', escolhidos.length >= LIMITE_VALES && !escolhidos.includes(i));
  });
  $('#contaVales').textContent = escolhidos.length >= LIMITE_VALES ? 'vales esgotados (2 de 2)' : 'resgatados: ' + escolhidos.length + ' de ' + LIMITE_VALES;
}

VALES.forEach((t,i) => {
  const b = document.createElement('button'); b.className = 'vale'; b.textContent = t; b.style.setProperty('--r', ((i*7 % 7) - 3) + 'deg');
  b.onclick = () => {
    if(escolhidos.includes(i)) return;                                  /* ja resgatado: permanente */
    if(escolhidos.length >= LIMITE_VALES){ aviso('ja usou os 2 vales!'); return; }
    if(!confirm('resgatar esse vale? depois nao da pra trocar.')) return;
    escolhidos.push(i); salvaVales(); atualizaVales();
    const r = b.getBoundingClientRect(); confete(r.left + r.width/2, r.top + r.height/2, 40, .8);
  };
  $('#listaVales').appendChild(b);
});
atualizaVales();

/* ===================== SURPRESAS ===================== */
$('#btnConfete').onclick = $('#ultimo').onclick = () => { confete(innerWidth*.25, innerHeight*.6, 80, 1.3); confete(innerWidth*.75, innerHeight*.6, 80, 1.3); };
$('#oraculo').onclick = () => {
  const r = $('#resp'); r.classList.remove('treme'); void r.offsetWidth; r.classList.add('treme');
  r.textContent = ORACULO[Math.random()*ORACULO.length|0];
};
function cartinhas(box, itens, cls, rotulo){
  itens.forEach((t,i) => {
    const b = document.createElement('button'); b.className = cls; b.style.setProperty('--r', ((i*5 % 9) - 4) + 'deg');
    let on = false; const fecha = () => { b.textContent = rotulo(i); }; fecha();
    b.onclick = e => {
      if(e.target.classList.contains('seg')){ const m = $('#msgSegredo'); m.textContent = SEGREDO; m.hidden = false; m.scrollIntoView({behavior:'smooth',block:'center'}); confete(e.clientX, e.clientY, 80); return; }
      on = !on; if(on) b.innerHTML = t; else fecha(); b.classList.toggle('aberto', on);
    };
    box.appendChild(b);
  });
}
cartinhas($('#bilhetes'), BILHETES, 'bilhete', i => 'bilhete ' + (i+1) + ' (abre)');
cartinhas($('#envelopes'), ENVELOPES.map(e => e[1]), 'bilhete envelope', i => 'abra quando: ' + ENVELOPES[i][0]);