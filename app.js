import { BOOK } from './content/manifest.js?v=20';
import { VISUALS, COMING } from './visuals.js?v=20';
import { GLOSSARY } from './glossary.js?v=20';

const V = 20; // 改了 content/*.md 后 +1 以刷新缓存
const app = document.getElementById('app');
const chapters = BOOK.acts.flatMap(a => a.chapters.map(c => ({ ...c, actLabel: a.label })));

/* ===================== 极简 Markdown ===================== */
function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function inline(s){
  s = esc(s);
  s = s.replace(/`([^`]+)`/g, (_, c) => '<code>' + c + '</code>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}
function isBlockStart(l){ return /^\s*(#{1,4}\s|>|[-*]\s+|\d+\.\s+|---\s*$|\*\*\*\s*$|___\s*$)/.test(l); }
function renderMarkdown(md){
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = []; let i = 0;
  while (i < lines.length){
    const line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }
    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) { out.push('<hr/>'); i++; continue; }
    const h = line.match(/^\s*(#{1,4})\s+(.*)$/);
    if (h) { const n = h[1].length; out.push('<h' + n + '>' + inline(h[2].trim()) + '</h' + n + '>'); i++; continue; }
    if (/^\s*>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
      const inner = buf.join('\n').split(/\n{2,}/).map(p => '<p>' + inline(p.trim().replace(/\n/g, '<br/>')) + '</p>').join('');
      out.push('<blockquote>' + inner + '</blockquote>'); continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { buf.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      out.push('<ul>' + buf.map(t => '<li>' + inline(t.trim()) + '</li>').join('') + '</ul>'); continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { buf.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      out.push('<ol>' + buf.map(t => '<li>' + inline(t.trim()) + '</li>').join('') + '</ol>'); continue;
    }
    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !isBlockStart(lines[i])) { buf.push(lines[i]); i++; }
    out.push('<p>' + inline(buf.join('\n').trim().replace(/\n/g, '<br/>')) + '</p>');
  }
  return out.join('\n');
}

/* ===================== 听书 / TTS（浏览器内置语音） ===================== */
const TTS = { chunks: [], idx: 0, playing: false, gen: 0, rate: 1, voice: null, pendingAutoplay: false,
  supported: (typeof window !== 'undefined' && 'speechSynthesis' in window) };
const TTS_RATES = [1, 1.25, 1.5, 0.75];

function ttsPickVoice(){
  if (!TTS.supported) return;
  const vs = speechSynthesis.getVoices() || [];
  TTS.voice = vs.find(v => /zh[-_]?CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
}
if (TTS.supported) { try { speechSynthesis.onvoiceschanged = ttsPickVoice; } catch (e) {} ttsPickVoice(); }

function splitSentences(txt){
  const out = []; let cur = '';
  for (const ch of txt){ cur += ch; if ('。！？!?…'.indexOf(ch) >= 0){ const t = cur.trim(); if (t) out.push(t); cur = ''; } }
  const t = cur.trim(); if (t) out.push(t);
  return out;
}
function ttsBuild(){
  TTS.chunks = [];
  const reader = document.querySelector('.reader');
  if (!reader) return;
  reader.querySelectorAll('h1,h2,h3,p,li').forEach(el => {
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt) return;
    const ss = splitSentences(txt);
    (ss.length ? ss : [txt]).forEach(s => TTS.chunks.push({ text: s, el }));
  });
}
function ttsClearHL(){ document.querySelectorAll('.reader .tts-active').forEach(e => e.classList.remove('tts-active')); }
function ttsUI(){
  const fill = document.getElementById('ttsFill'), pos = document.getElementById('ttsPos'), play = document.getElementById('ttsPlay');
  const pct = TTS.chunks.length ? Math.round(TTS.idx / TTS.chunks.length * 100) : 0;
  if (fill) fill.style.width = pct + '%';
  if (pos) pos.textContent = pct + '%';
  if (play) { play.textContent = TTS.playing ? '⏸' : '▶'; play.classList.toggle('is-playing', TTS.playing); }
}
function ttsStep(gen){
  if (gen !== TTS.gen) return;
  ttsClearHL();
  if (TTS.idx >= TTS.chunks.length) { ttsDone(); return; }
  const ck = TTS.chunks[TTS.idx];
  if (ck.el) {
    ck.el.classList.add('tts-active');
    const r = ck.el.getBoundingClientRect();
    if (r.top < 70 || r.bottom > window.innerHeight - 110) ck.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  ttsUI();
  const u = new SpeechSynthesisUtterance(ck.text);
  u.lang = 'zh-CN'; u.rate = TTS.rate; if (TTS.voice) u.voice = TTS.voice;
  u.onend = () => { if (gen === TTS.gen && TTS.playing) { TTS.idx++; ttsStep(gen); } };
  u.onerror = () => { if (gen === TTS.gen && TTS.playing) { TTS.idx++; ttsStep(gen); } };
  try { speechSynthesis.speak(u); } catch (e) {}
}
function ttsPlayFrom(i){
  if (!TTS.supported) return;
  TTS.gen++; const gen = TTS.gen;
  try { speechSynthesis.cancel(); } catch (e) {}
  TTS.idx = Math.max(0, Math.min(i, Math.max(0, TTS.chunks.length - 1)));
  TTS.playing = true;
  ttsStep(gen);
}
function ttsPause(){ TTS.gen++; TTS.playing = false; try { speechSynthesis.cancel(); } catch (e) {} ttsUI(); }
function ttsDone(){ TTS.gen++; TTS.playing = false; TTS.idx = 0; ttsClearHL(); ttsUI(); }
function ttsCancel(){ TTS.gen++; TTS.playing = false; TTS.idx = 0; if (TTS.supported) { try { speechSynthesis.cancel(); } catch (e) {} } }
function ttsToggle(){ if (!TTS.supported) return; if (TTS.playing) ttsPause(); else { if (TTS.idx >= TTS.chunks.length) TTS.idx = 0; ttsPlayFrom(TTS.idx); } }
function ttsSeek(ev){
  const track = document.getElementById('ttsTrack');
  if (!track || !TTS.chunks.length) return;
  const rc = track.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (ev.clientX - rc.left) / rc.width));
  ttsPlayFrom(Math.floor(ratio * TTS.chunks.length));
}
function ttsCycleRate(){
  const i = (TTS_RATES.indexOf(TTS.rate) + 1) % TTS_RATES.length;
  TTS.rate = TTS_RATES[i];
  const b = document.getElementById('ttsRate'); if (b) b.textContent = TTS.rate + '×';
  if (TTS.playing) ttsPlayFrom(TTS.idx);
}
function ttsBarHTML(){
  if (!TTS.supported) return '';
  return '<div class="tts-bar" id="ttsBar">'
    + '<button class="tts-play" id="ttsPlay" type="button" aria-label="播放或暂停听书">▶</button>'
    + '<div class="tts-track" id="ttsTrack" title="点击跳转"><div class="tts-fill" id="ttsFill"></div></div>'
    + '<span class="tts-pos" id="ttsPos">0%</span>'
    + '<button class="tts-rate" id="ttsRate" type="button" aria-label="语速">1×</button>'
    + '</div>';
}
function ttsBind(){
  if (!TTS.supported) return;
  ttsBuild();
  const play = document.getElementById('ttsPlay'); if (play) play.onclick = ttsToggle;
  const track = document.getElementById('ttsTrack'); if (track) track.onclick = ttsSeek;
  const rate = document.getElementById('ttsRate'); if (rate) { rate.textContent = TTS.rate + '×'; rate.onclick = ttsCycleRate; }
  ttsUI();
  if (TTS.pendingAutoplay) { TTS.pendingAutoplay = false; setTimeout(() => ttsPlayFrom(0), 200); }
}

/* ===================== 概念小卡片 ===================== */
const CONCEPT_TERMS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
let conceptCardEl = null;
function ensureConceptCard(){
  if (conceptCardEl) return conceptCardEl;
  conceptCardEl = document.createElement('div');
  conceptCardEl.id = 'conceptCard';
  conceptCardEl.setAttribute('role', 'tooltip');
  document.body.appendChild(conceptCardEl);
  return conceptCardEl;
}
function showConceptCard(span){
  const g = GLOSSARY[span.dataset.term]; if (!g) return;
  const c = ensureConceptCard();
  c.innerHTML = '<div class="cc-title">' + esc(g.title) + '</div><div class="cc-desc">' + esc(g.desc) + '</div>';
  c.style.maxWidth = Math.min(300, window.innerWidth - 24) + 'px';
  c.style.left = '0px'; c.style.top = '0px';
  c.classList.add('show');
  const r = span.getBoundingClientRect(), cr = c.getBoundingClientRect();
  let left = r.left + r.width / 2 - cr.width / 2;
  left = Math.max(12, Math.min(left, window.innerWidth - cr.width - 12));
  let top = r.top - cr.height - 10;
  if (top < 8) top = r.bottom + 10;
  c.style.left = left + 'px'; c.style.top = top + 'px';
}
function hideConceptCard(){ if (conceptCardEl) conceptCardEl.classList.remove('show'); }
function annotateConcepts(root){
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n){
      if (!n.parentElement || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (n.parentElement.closest('a, code, h1, h2, h3, blockquote, .concept')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  const wrapped = new Set();
  for (const node of nodes){
    const text = node.nodeValue;
    let i = 0, buf = '', changed = false; const frag = document.createDocumentFragment();
    while (i < text.length){
      let m = null;
      for (const term of CONCEPT_TERMS){ if (!wrapped.has(term) && text.startsWith(term, i)){ m = term; break; } }
      if (m){
        if (buf){ frag.appendChild(document.createTextNode(buf)); buf = ''; }
        const s = document.createElement('span');
        s.className = 'concept'; s.tabIndex = 0; s.dataset.term = m; s.textContent = m;
        frag.appendChild(s); wrapped.add(m); changed = true; i += m.length;
      } else { buf += text[i]; i++; }
    }
    if (changed){ if (buf) frag.appendChild(document.createTextNode(buf)); node.parentNode.replaceChild(frag, node); }
  }
}
function bindConcepts(root){
  root.querySelectorAll('.concept').forEach(s => {
    s.addEventListener('mouseenter', () => showConceptCard(s));
    s.addEventListener('mouseleave', hideConceptCard);
    s.addEventListener('focus', () => showConceptCard(s));
    s.addEventListener('blur', hideConceptCard);
    s.addEventListener('click', (e) => { e.stopPropagation(); showConceptCard(s); });
  });
}

/* ===================== 主题 ===================== */
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  document.querySelectorAll('[data-theme-toggle]').forEach(b => b.textContent = (t === 'dark' ? '☀' : '☾'));
}
function toggleTheme(){
  const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('aa:theme', cur); applyTheme(cur);
}
function initTheme(){
  const saved = localStorage.getItem('aa:theme');
  applyTheme(saved || ((window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'));
}
function themeBtn(extra){ return '<button class="theme-toggle' + (extra ? ' ' + extra : '') + '" data-theme-toggle type="button" aria-label="切换深色或浅色">☾</button>'; }
function bindTheme(){
  document.querySelectorAll('[data-theme-toggle]').forEach(b => b.onclick = toggleTheme);
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
}

/* ===================== 视图 ===================== */
function routeId(){ return decodeURIComponent(location.hash.replace(/^#\/?/, '')); }

function renderHome(){
  ttsCancel();
  window.onscroll = null; window.scrollTo(0, 0);
  const last = localStorage.getItem('aa:last');
  const actsHtml = BOOK.acts.map((a, ai) => {
    const items = a.chapters.map(c => {
      const num = '<span class="toc-num">' + (c.num ? esc(c.num) : '') + '</span>';
      if (c.status === 'planned') {
        return '<li class="toc-item planned"><span class="toc-link">' + num +
          '<span class="toc-title">' + esc(c.title) + '</span><span class="toc-tag">敬请期待</span></span></li>';
      }
      const listen = TTS.supported ? '<button class="toc-listen" data-listen="' + c.id + '" type="button" title="听本章" aria-label="听本章">▶</button>' : '';
      return '<li class="toc-item"><a class="toc-link" href="#/' + c.id + '">' + num +
        '<span class="toc-title">' + esc(c.title) + '</span></a>' + listen + '</li>';
    }).join('');
    return '<section class="toc-act fade-up" style="animation-delay:' + (ai * 0.07).toFixed(2) + 's"><h2 class="toc-act-label">' + esc(a.label) + '</h2><ul class="toc-list">' + items + '</ul></section>';
  }).join('');
  app.innerHTML = themeBtn('home-theme')
    + '<header class="home-hero fade-up"><div class="hero-kicker">' + esc(BOOK.titleEn) + '</div>'
    + '<h1 class="hero-title">' + esc(BOOK.title) + '</h1>'
    + '<p class="hero-sub">' + esc(BOOK.subtitle) + '</p>'
    + '<div class="hero-actions"><a class="btn" href="#/' + (last || 'introduction') + '">' + (last ? '继续阅读' : '开始阅读') + ' →</a></div></header>'
    + '<nav class="toc">' + actsHtml + '</nav>';
  document.querySelectorAll('[data-listen]').forEach(b => {
    b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); TTS.pendingAutoplay = true; location.hash = '#/' + b.getAttribute('data-listen'); };
  });
  bindTheme();
}

function topbar(){
  return '<div class="progress"><div id="progbar" class="progress-bar"></div></div>' +
    '<div class="topbar"><a class="tb-link" href="#/">← 目录</a>' +
    '<span class="tb-title">' + esc(BOOK.title) + '</span>' + themeBtn('tb-theme') + '</div>';
}
function navFooter(idx){
  const prev = chapters[idx - 1], next = chapters[idx + 1];
  const p = prev ? '<a class="pn prev" href="#/' + prev.id + '"><span class="pn-dir">← 上一章</span><span class="pn-title">' + esc(prev.title) + '</span></a>' : '<span class="pn empty"></span>';
  const n = next ? '<a class="pn next" href="#/' + next.id + '"><span class="pn-dir">下一章 →</span><span class="pn-title">' + esc(next.title) + '</span></a>' : '<span class="pn empty"></span>';
  return '<nav class="chapter-nav">' + p + n + '</nav><div class="back-toc"><a href="#/">回到目录</a></div>';
}

function chapterVisual(id){
  const v = VISUALS[id];
  const svg = (typeof v === 'function') ? v() : (typeof v === 'string' ? v : COMING());
  return '<div class="chapter-visual">' + svg + '</div>';
}

async function renderChapter(id){
  ttsCancel();
  const idx = chapters.findIndex(c => c.id === id);
  const ch = chapters[idx];
  if (!ch) { location.hash = '#/'; return; }
  window.scrollTo(0, 0);
  if (ch.status === 'planned') {
    app.innerHTML = topbar() + '<article class="reader fade-up">' + chapterVisual(ch.id) + '<h1>' + esc(ch.title) +
      '</h1><p class="planned-note">这一章还在写。敬请期待。</p></article>' + navFooter(idx);
    bindScroll(); bindTheme(); return;
  }
  app.innerHTML = topbar() + '<article class="reader"><p class="planned-note">加载中…</p></article>';
  bindTheme();
  let text;
  try {
    const r = await fetch(ch.file + '?v=' + V);
    if (!r.ok) throw new Error(r.status);
    text = await r.text();
  } catch (e) {
    text = '# 加载失败\n\n无法加载本章内容。请通过本地服务器（`launch.bat`，或 `python -m http.server`）或 GitHub Pages 打开，**不要直接双击** `index.html`。';
  }
  app.innerHTML = topbar() + '<article class="reader fade-up">' + chapterVisual(ch.id) + renderMarkdown(text) + '</article>' + navFooter(idx) + ttsBarHTML();
  localStorage.setItem('aa:last', id);
  bindScroll(); bindTheme(); ttsBind();
  const readerEl = document.querySelector('.reader');
  if (readerEl) { annotateConcepts(readerEl); bindConcepts(readerEl); }
}

function bindScroll(){
  const bar = document.getElementById('progbar');
  if (!bar) { window.onscroll = null; return; }
  const upd = () => {
    const h = document.documentElement, b = document.body;
    const st = h.scrollTop || b.scrollTop;
    const max = (h.scrollHeight || b.scrollHeight) - h.clientHeight;
    bar.style.width = (max > 0 ? (st / max * 100) : 0) + '%';
  };
  window.onscroll = upd; upd();
}

function render(){
  const id = routeId();
  if (!id) renderHome(); else renderChapter(id);
}

initTheme();
window.addEventListener('scroll', hideConceptCard, { passive: true });
document.addEventListener('click', (e) => { if (!e.target.closest('.concept')) hideConceptCard(); });
window.addEventListener('hashchange', render);
window.addEventListener('beforeunload', () => { if (TTS.supported) { try { speechSynthesis.cancel(); } catch (e) {} } });
render();
