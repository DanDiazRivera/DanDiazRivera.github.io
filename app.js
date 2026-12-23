/*
 * Daniel Diaz-Rivera · portfolio front end.
 * The site behaves like a game menu: a main menu with a live preview,
 * sub-screens you enter with a wipe, and Back / Esc to return.
 * All words and numbers come from content.js.
 */
import {
  person, timeline, docs, docPhases, principles, cadence, tools,
  experience, education, about, projects, caseStudies, photos,
} from './content.js';
import { sfx } from './sfx.js';

/* ---------- Helpers ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));
const docById = Object.fromEntries(docs.map((d) => [d.id, d]));
const nbName = (s) => s.replace(/-/g, '‑');
const go = '<span class="go" aria-hidden="true"></span>';
const ext = '<span aria-hidden="true">↗</span>';
/* Resume links open the PDF in the browser's own viewer, which works on desktop and mobile and offers download from there. */
const RESUME_ATTR = 'target="_blank" rel="noopener"';
const stripNum = (k = '') => k.replace(/^\d+\s*·\s*/, '');
const teamText = (t) => (/^\d+$/.test(t) ? `${t} people` : `Team of ${t}`);

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('is-on'), 2200);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(person.email);
    toast('Email copied');
  } catch (_) {
    window.location.href = `mailto:${person.email}`;
  }
  sfx.play('select');
}

const monthIndex = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + (m - 1); };

/* ---------- Generated art (projects without screenshots) ---------- */

const svgText = 'font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="9" letter-spacing="1"';

function upscaleArt() {
  const W = 320, H = 200, split = 168;
  const shade = (x, y) => {
    const d = Math.hypot(x - 196, y - 92);
    if (d < 48) return d < 30 ? 'var(--accent-2)' : 'var(--accent)';
    if (y > 140) return (Math.floor(x / 24) + Math.floor(y / 12)) % 2 ? 'var(--ground)' : 'var(--ground-2)';
    return y > 122 ? 'var(--ground-3)' : 'var(--ink)';
  };
  let cells = '';
  for (const [x0, x1, size] of [[0, split, 20], [split, W, 5]]) {
    for (let x = x0; x < x1; x += size) {
      for (let y = 0; y < H; y += size) {
        const c = shade(x + size / 2, y + size / 2);
        if (c !== 'var(--ink)') cells += `<rect x="${x}" y="${y}" width="${Math.min(size, x1 - x)}" height="${size}" style="fill:${c}"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="${W}" height="${H}" style="fill:var(--ink)"/>${cells}
    <line x1="${split}" y1="0" x2="${split}" y2="${H}" style="stroke:var(--on-ground)" stroke-width="1.5"/>
    <rect x="${split - 5}" y="${H / 2 - 5}" width="10" height="10" style="fill:var(--on-ground)" transform="rotate(45 ${split} ${H / 2})"/>
    <text x="34" y="20" style="fill:var(--on-ground-2)" ${svgText}>LOW RES</text><text x="${split + 12}" y="20" style="fill:var(--on-ground-2)" ${svgText}>UPSCALED</text>
  </svg>`;
}

function boardArt() {
  const cols = [['TO DO', [70, 52, 84]], ['IN PROGRESS', [64, 88]], ['DONE', [80, 58, 72]]];
  let out = '';
  cols.forEach(([label, cards], i) => {
    const x = 18 + i * 100;
    out += `<text x="${x}" y="24" style="fill:var(--on-ground-2)" ${svgText}>${label}</text>`;
    cards.forEach((w, j) => {
      const y = 34 + j * 34;
      const hl = i === 1 && j === 0;
      out += `<rect x="${x}" y="${y}" width="92" height="26" style="fill:${hl ? 'var(--accent)' : 'var(--ink-2)'};stroke:${hl ? 'none' : 'var(--ground-3)'}"/>
        <rect x="${x + 8}" y="${y + 8}" width="${w * 0.7}" height="4" style="fill:${hl ? 'var(--ink)' : 'var(--on-ground-2)'}"/>
        <rect x="${x + 8}" y="${y + 16}" width="${w * 0.4}" height="3" style="fill:${hl ? 'var(--ink)' : 'var(--ground-3)'}"/>`;
    });
  });
  return `<svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="320" height="150" style="fill:var(--ink)"/>${out}</svg>`;
}

/* ---------- Photos ---------- */

/* Live site: an empty photo slot renders nothing. Anywhere else (local, the
   preview page) it renders a labelled placeholder so the space can be judged. */
const IS_LIVE = /(^|\.)dandiazrivera\.github\.io$/i.test(location.hostname);
const hasPhoto = (key) => !!photos[key]?.src;
const showPhoto = (key) => hasPhoto(key) || !IS_LIVE;
function photo(key, cls = '') {
  const p = photos[key];
  if (!p) return '';
  if (p.src) return `<figure class="photo ${cls}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"></figure>`;
  if (IS_LIVE) return '';
  return `<figure class="photo photo--empty ${cls}" aria-hidden="true"><span>Photo slot</span><b>${esc(p.label)}</b></figure>`;
}

/* ---------- Mythbound cast rotation ---------- */

/* Renders are trimmed to the figure and scaled to one height, so every Bound
   stands in exactly the same box. One shared timer keeps all copies in step. */
const BOUND = ['eirik', 'alvar', 'skari', 'yrsa'];
const bound = { i: 0, timer: null };
function boundChars(cls) {
  return `<div class="${cls} bound" aria-hidden="true">${BOUND.map((n, k) => `<img src="assets/img/mb-bound-${n}.webp" alt=""${k === bound.i ? ' class="is-on"' : ''}>`).join('')}</div>`;
}
function startBound() {
  if (bound.timer || reducedMotion.matches) return;
  bound.timer = setInterval(() => {
    if (document.hidden || !document.querySelector('.bound')) return;
    bound.i = (bound.i + 1) % BOUND.length;
    $$('.bound').forEach((b) => $$('img', b).forEach((im, k) => im.classList.toggle('is-on', k === bound.i)));
  }, 3800);
}

/* ---------- Main menu ---------- */

const MENU = [
  { id: 'projects', label: 'Projects', hint: `${projects.length} case studies`, href: '#projects' },
  { id: 'production', label: 'How I produce', hint: 'Process + documents', href: '#production' },
  { id: 'experience', label: 'Experience', hint: 'Roles + education', href: '#experience' },
  { id: 'about', label: 'About', hint: 'Who I am', href: '#about' },
  { id: 'contact', label: 'Contact', hint: 'Get in touch', href: '#contact' },
  { id: 'resume', label: 'Resume', hint: 'PDF', href: person.resume, resume: true },
];

const state = { menuSel: 0, levelSel: 0, invPhase: 'all', invSel: null, screen: null };

function stageFor(id) {
  switch (id) {
    case 'projects': {
      const mb = projectById.mythbound;
      return {
        frame: reducedMotion.matches
          ? `<img src="${mb.previewPoster}" alt="">`
          : `<video src="${mb.preview}" poster="${mb.previewPoster}" autoplay muted loop playsinline></video>`,
        char: boundChars('stage__char'),
        title: mb.title,
        sub: `Featured project · ${mb.role}, ${teamText(mb.meta.Team).toLowerCase()}`,
      };
    }
    case 'production': {
      const lanes = cadence.lanes.map((lane) => {
        let cells = '';
        for (let d = 1; d <= cadence.days; d++) {
          const ev = cadence.events.find((e) => e.lane === lane.id && e.days.includes(d));
          cells += `<i class="${ev ? (ev.short ? 'on short' : 'on') : ''}${(d - 1) % 7 >= 5 ? ' wk' : ''}"></i>`;
        }
        return `<div class="mini-cad__lane"><span>${esc(lane.label)}</span>${cells}</div>`;
      }).join('');
      return {
        frame: `<div class="mini-cad"><p>Two-week sprint · Mythbound</p><div class="mini-cad__body">${lanes}<b class="mini-cad__head"></b></div></div>`,
        title: 'How I produce',
        sub: 'The Mythbound sprint, meeting by meeting',
      };
    }
    case 'experience': {
      const a = monthIndex(timeline.from); const span = monthIndex(timeline.to) - a;
      const rows = timeline.bars.map((b) => {
        const s = monthIndex(b.start) - a;
        const e = (b.end ? monthIndex(b.end) : monthIndex(timeline.today)) - a + 1;
        return `<div><span>${esc(b.label)}</span><i${b.featured ? ' class="hot"' : ''} style="--l:${(s / span) * 100}%;--w:${((e - s) / span) * 100}%"></i></div>`;
      }).join('');
      return { frame: `<div class="mini-timeline">${rows}</div>`, title: 'Experience', sub: `${experience.length} production roles since 2024` };
    }
    case 'about':
      return showPhoto('portrait')
        ? { frame: photo('portrait', 'photo--fill'), title: 'About', sub: 'Who I am and how I lead' }
        : { frame: `<div class="mini-quote"><p>“${esc(about.quote)}”</p></div>`, title: 'About', sub: 'People first, then structure' };
    case 'contact':
      return showPhoto('collab')
        ? { frame: photo('collab', 'photo--fill'), title: 'Contact', sub: `${person.location} · ${person.relocation}` }
        : { frame: `<div class="mini-mail"><span>${esc(person.email)}</span></div>`, title: 'Contact', sub: 'Email, phone or LinkedIn' };
    case 'resume':
      return { frame: '<img class="resume-img" src="assets/img/resume-thumb.webp" alt="">', title: 'Resume', sub: 'One page PDF' };
    default:
      return { frame: '', title: '', sub: '' };
  }
}

function renderStage(i, animate = true) {
  const stage = $('#stage');
  if (!stage) return;
  const s = stageFor(MENU[i].id);
  stage.classList.remove('swap');
  stage.innerHTML = `<div class="stage__frame">${s.frame}</div>${s.char || ''}<div class="stage__plate"><b>${esc(s.title)}</b><span>${esc(s.sub)}</span></div>`;
  if (animate && !reducedMotion.matches) { void stage.offsetWidth; stage.classList.add('swap'); }
}

function selectOpt(i, { focus = false, sound = true } = {}) {
  const opts = $$('.opt');
  if (!opts.length) return;
  i = (i + opts.length) % opts.length;
  const changed = i !== state.menuSel;
  state.menuSel = i;
  opts.forEach((o, n) => o.classList.toggle('is-sel', n === i));
  if (focus) opts[i].focus();
  if (changed) { renderStage(i); if (sound) sfx.play('tick'); }
}

function renderMenu() {
  const [first, ...rest] = person.name.split(' ');
  return `
    <section class="menu" aria-labelledby="menu-title">
      <div class="menu__left enter">
        <div class="id" style="--i:0">
          <h1 class="id__name display" id="menu-title" tabindex="-1"><span>${esc(first)}</span><span>${esc(nbName(rest.join(' ')))}</span></h1>
          <p class="id__role"><span>${esc(person.roleLine)}</span></p>
          <p class="id__line">${esc(person.positioning)}</p>
          <p class="id__now"><span class="dot" aria-hidden="true"></span>${esc(person.now)}</p>
        </div>
        <nav aria-label="Main menu" style="--i:1">
          <ul class="options">
            ${MENU.map((m, i) => `<li><a class="opt${i === state.menuSel ? ' is-sel' : ''}" href="${m.href}" data-opt="${i}"${m.resume ? ` ${RESUME_ATTR}` : ''}><span class="tri" aria-hidden="true"></span>${esc(m.label)} <small>${esc(m.hint)}</small></a></li>`).join('')}
          </ul>
        </nav>
      </div>
      <div class="preview" aria-hidden="true"><div class="stage" id="stage"></div></div>
      <div class="prompts">
        <span><kbd>↑</kbd><kbd>↓</kbd> Select</span>
        <span><kbd>Enter</kbd> Open</span>
        <span><kbd>M</kbd> Sound</span>
        <span><kbd>B</kbd> Quick brief</span>
        <span class="push"></span>
        ${contactLine()}
      </div>
      ${contactLine('menu__contact')}
    </section>`;
}

function contactLine(cls = 'prompts__contact') {
  return `<ul class="${cls}" aria-label="Contact details">
    <li><a href="mailto:${person.email}">${esc(person.email)}</a></li>
    <li><a href="${person.phoneHref}">${esc(person.phone)}</a></li>
    <li><a href="${person.linkedin}" target="_blank" rel="noopener">LinkedIn ${ext}</a></li>
    <li>${esc(person.location)} · ${esc(person.relocation)}</li>
  </ul>`;
}

function wireMenu(root) {
  renderStage(state.menuSel, false);
  const menu = $('.menu', root);
  if (menu && !reducedMotion.matches) {
    let raf = 0;
    menu.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = menu.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
        menu.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        menu.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      });
    });
  }
  $$('.opt', root).forEach((o) => {
    const i = Number(o.dataset.opt);
    o.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') selectOpt(i); });
    o.addEventListener('focus', () => selectOpt(i));
    o.addEventListener('click', () => sfx.play(MENU[i].resume ? 'select' : 'open'));
  });
}

/* ---------- Projects: level select ---------- */

function levelArt(p) {
  if (p.id === 'mythbound') {
    const media = reducedMotion.matches
      ? `<img src="${p.previewPoster}" alt="">`
      : `<video src="${p.preview}" poster="${p.previewPoster}" autoplay muted loop playsinline aria-hidden="true"></video>`;
    return `<div class="level-art__frame">${media}</div>${boundChars('level-art__char')}<img class="level-art__logo" src="${p.logo}" alt="">`;
  }
  if (p.art === 'upscale') return `<div class="level-art__frame">${upscaleArt()}</div>`;
  if (p.art === 'board') return `<div class="level-art__frame">${boardArt()}</div>`;
  return `<div class="level-art__frame"><img src="${p.cover}" alt=""></div>`;
}

function levelInfo(p) {
  const tags = [p.meta.Team && teamText(p.meta.Team), p.meta.Engine, p.meta.Genre, p.meta.Platform].filter(Boolean);
  return `
    <p>${esc(p.summary)}</p>
    <div class="tags">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div class="btn-row">
      <a class="btn" href="#work-${p.id}" data-sfx="open">Open case study ${go}</a>
      ${p.link ? `<a class="btn btn--ghost" href="${p.link.href}" target="_blank" rel="noopener">${esc(p.link.label)} ${ext}</a>` : ''}
    </div>`;
}

function selectLevel(i, { sound = true } = {}) {
  const items = $$('.level');
  if (!items.length) return;
  i = (i + items.length) % items.length;
  if (i === state.levelSel) return;
  state.levelSel = i;
  items.forEach((b, n) => { b.classList.toggle('is-sel', n === i); b.setAttribute('aria-pressed', String(n === i)); });
  const p = projects[i];
  document.body.dataset.theme = p.id;
  const wrap = $('#levels');
  wrap.classList.remove('swap');
  $('#level-art').innerHTML = levelArt(p);
  $('#level-info').innerHTML = levelInfo(p);
  if (!reducedMotion.matches) { void wrap.offsetWidth; wrap.classList.add('swap'); }
  if (sound) sfx.play('tick');
}

function renderProjects() {
  return `
    <section class="sub" aria-labelledby="screen-title">
      <div class="wrap">
        <div class="sub__head enter">
          <h1 class="sub__title display" id="screen-title" tabindex="-1">Projects</h1>
          <p class="sub__lede">Pick a project to see the team, the role and what I owned. Each one opens a full case study with the documents behind it.</p>
        </div>
        <div class="levels" id="levels">
          <div>
            <div class="level-art" id="level-art"></div>
          </div>
          <div>
            <ul class="level-list" aria-label="Projects">
              ${projects.map((p, i) => `<li><button class="level${p.tier === 1 ? ' level--featured' : ''}" type="button" data-level="${i}" aria-pressed="false" aria-controls="level-info"><span><b>${esc(p.title)}</b><span>${esc(p.role)} · ${esc(p.studio)}</span></span><em>${esc(p.status)}</em></button></li>`).join('')}
            </ul>
            <div class="level-info" id="level-info" aria-live="polite"></div>
          </div>
        </div>
      </div>
    </section>`;
}

function wireProjects(root) {
  const start = Math.max(0, state.levelSel);
  state.levelSel = -1;
  selectLevel(start, { sound: false });
  $$('.level', root).forEach((b) => {
    const i = Number(b.dataset.level);
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') selectLevel(i); });
    b.addEventListener('focus', () => selectLevel(i));
    b.addEventListener('click', () => {
      if (state.levelSel === i) { sfx.play('open'); location.hash = `#work-${projects[i].id}`; }
      else selectLevel(i);
    });
  });
}

/* ---------- How I produce ---------- */

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function renderCadence() {
  const head = `<div class="cadence__corner">Two-week sprint</div>${Array.from({ length: cadence.days }, (_, d) => `<div class="cadence__day">${DAY_NAMES[d % 7]}<br>${d + 1}</div>`).join('')}`;
  const lanes = cadence.lanes.map((lane) => {
    let cells = '';
    for (let d = 1; d <= cadence.days; d++) {
      const ev = cadence.events.find((e) => e.lane === lane.id && e.days.includes(d));
      const wknd = (d - 1) % 7 >= 5;
      const idx = ev ? cadence.events.indexOf(ev) : -1;
      cells += `<div class="cadence__cell${wknd ? ' wknd' : ''}">${ev ? `<button class="ev${ev.short ? ' short' : ''}" type="button" data-ev="${idx}" aria-label="${esc(ev.name)}, ${DAY_NAMES[(d - 1) % 7]} day ${d}" aria-controls="ev-info">${ev.short ? '' : esc(ev.name)}</button>` : ''}</div>`;
    }
    return `<div class="cadence__lane">${esc(lane.label)}</div>${cells}`;
  }).join('');
  return `
    <div class="cadence">
      <div class="cadence__scroll"><div class="cadence__grid">${head}${lanes}</div></div>
      <div class="cadence__info" id="ev-info" aria-live="polite"></div>
    </div>
    <p class="note">${esc(cadence.async)} Meeting days are illustrative; the meetings and what they cover come from the Mythbound sprint log.</p>`;
}

function showEvent(i) {
  const ev = cadence.events[i];
  if (!ev) return;
  $$('.ev').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.ev) === i));
  $('#ev-info').innerHTML = `<div><b>${esc(ev.name)}</b><p>${esc(ev.detail)}</p></div><span class="len">${esc(ev.len)}</span>`;
}

function invDetail(d) {
  const p = projectById[d.project];
  return `
    <p class="caps">${esc(d.type)} · ${esc(p.title)}</p>
    <h3>${esc(d.title)}</h3>
    <dl>
      <div><dt>What it is</dt><dd>${esc(d.what)}</dd></div>
      <div><dt>Why it mattered</dt><dd>${esc(d.why)}</dd></div>
    </dl>
    <div class="btn-row" style="align-items:center;gap:18px">
      ${d.href ? `<a class="btn btn--ink" href="${d.href}" target="_blank" rel="noopener">Open document ${ext}</a>` : '<p class="muted" style="margin:0">Described in the case study. The file itself is not published.</p>'}
      <a class="link" href="#work-${p.id}">${esc(p.title)} case study ${go}</a>
    </div>`;
}

function selectItem(id, { sound = true } = {}) {
  const d = docById[id];
  if (!d) return;
  state.invSel = id;
  $$('.item').forEach((b) => { const on = b.dataset.doc === id; b.classList.toggle('is-sel', on); b.setAttribute('aria-pressed', String(on)); });
  $('#inv-detail').innerHTML = invDetail(d);
  if (sound) sfx.play('tick');
}

function filterInv(phase) {
  state.invPhase = phase;
  $$('.inv-tab').forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.phase === phase)));
  $$('.item').forEach((b) => b.closest('li').hidden = phase !== 'all' && b.dataset.phase !== phase);
  const sel = docById[state.invSel];
  if (!sel || (phase !== 'all' && sel.phase !== phase)) {
    const first = docs.find((d) => phase === 'all' || d.phase === phase);
    if (first) selectItem(first.id, { sound: false });
  }
}

function renderProduction() {
  return `
    <section class="sub" aria-labelledby="screen-title">
      <div class="wrap">
        <div class="sub__head enter">
          <h1 class="sub__title display" id="screen-title" tabindex="-1">How I produce</h1>
          <p class="sub__lede">${esc(person.produceLede)}</p>
        </div>
        ${photo('team', 'prod-banner enter')}
        <h2 class="sr-only">Principles</h2>
        <div class="principles enter">
          <div class="principles__tabs" role="tablist" aria-orientation="vertical" aria-label="Principles">
            ${principles.map((p, i) => `<button class="ptab" type="button" role="tab" id="ptab-${i}" aria-controls="ppanel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-p="${i}"><span class="ptab__n" aria-hidden="true"></span>${esc(p.title)}</button>`).join('')}
          </div>
          <div class="principle" id="ppanel" role="tabpanel" aria-labelledby="ptab-0" aria-live="polite"></div>
        </div>

        <div class="block-title"><h2>Sprint cadence</h2><p>Every meeting in a Mythbound sprint. Select one to see what it covers.</p></div>
        ${renderCadence()}

        <div class="block-title"><h2>Production documents</h2><p>${docs.length} documents from my productions. Pick one to see what it is and why it mattered.</p></div>
        <div class="inv">
          <div>
            <div class="inv-tabs" role="group" aria-label="Filter documents">
              <button class="inv-tab" type="button" data-phase="all" aria-pressed="true">All</button>
              ${docPhases.map((ph) => `<button class="inv-tab" type="button" data-phase="${ph.id}" aria-pressed="false">${esc(ph.label)}</button>`).join('')}
            </div>
            <ul class="inv-grid">
              ${docs.map((d) => `<li><button class="item" type="button" data-doc="${d.id}" data-phase="${d.phase}" aria-pressed="false" aria-controls="inv-detail"><span class="item__type">${esc(d.type)}</span><span class="item__glyph" aria-hidden="true"></span><b>${esc(d.title)}</b><small>${esc(projectById[d.project].title)}</small></button></li>`).join('')}
            </ul>
          </div>
          <div class="inv-detail" id="inv-detail" aria-live="polite"></div>
        </div>

        <div class="block-title"><h2>Tools</h2><p>What I use to plan, track and ship.</p></div>
        <div class="tools">
          ${tools.map((g) => `<div><h3>${esc(g.group)}</h3><ul>${g.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}
        </div>
      </div>
    </section>`;
}

function showPrinciple(i, { focus = false } = {}) {
  const tabs = $$('.ptab');
  if (!tabs.length) return;
  i = (i + tabs.length) % tabs.length;
  const p = principles[i];
  tabs.forEach((t, n) => { const on = n === i; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  if (focus) tabs[i].focus();
  const panel = $('#ppanel');
  panel.setAttribute('aria-labelledby', `ptab-${i}`);
  panel.innerHTML = `<h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><p class="proof"><b>In practice</b>${esc(p.proof)}</p>`;
  if (!reducedMotion.matches) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
}

function wireProduction(root) {
  showPrinciple(0);
  $$('.ptab', root).forEach((t) => {
    const i = Number(t.dataset.p);
    t.addEventListener('click', () => { showPrinciple(i); sfx.play('tick'); });
    t.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      showPrinciple(i + step, { focus: true });
      sfx.play('tick');
    });
  });
  showEvent(0);
  $$('.ev', root).forEach((b) => {
    const i = Number(b.dataset.ev);
    b.addEventListener('pointerenter', () => showEvent(i));
    b.addEventListener('focus', () => showEvent(i));
    b.addEventListener('click', () => { showEvent(i); sfx.play('tick'); });
  });
  $$('.inv-tab', root).forEach((t) => t.addEventListener('click', () => { filterInv(t.dataset.phase); sfx.play('select'); }));
  $$('.item', root).forEach((b) => b.addEventListener('click', () => selectItem(b.dataset.doc)));
  selectItem(state.invSel && docById[state.invSel] ? state.invSel : docs[0].id, { sound: false });
  filterInv(state.invPhase);
}

/* ---------- Experience (paper) ---------- */

function renderExperience() {
  return `
    <section class="sub paper" aria-labelledby="screen-title">
      <div class="wrap">
        <div class="sub__head enter">
          <h1 class="sub__title display" id="screen-title" tabindex="-1">Experience</h1>
          <p class="sub__lede">Production roles on Unreal and Unity teams since 2024, newest first.</p>
        </div>
        <h2 class="sr-only">Roles</h2>
        <div class="jobs enter">
          ${experience.map((j, i) => `
            <article class="job" style="--i:${i}">
              <p class="job__when">${esc(j.dates)}</p>
              <div>
                <h3>${esc(j.org)}</h3>
                <p class="job__role">${esc(j.role)} · ${esc(j.project)}</p>
                <ul>${j.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
              </div>
              ${j.projectId && caseStudies[j.projectId] ? `<a class="link" href="#work-${j.projectId}">Case study ${go}</a>` : '<span></span>'}
            </article>`).join('')}
        </div>
        <div class="block-title"><h2>Education</h2></div>
        <div class="edu">
          ${education.map((e) => `<div><b>${esc(e.degree)}</b><span>${esc(e.school)}</span><em>${esc(e.date)} · GPA ${esc(e.gpa)}</em></div>`).join('')}
        </div>
        <div class="btn-row" style="margin-top:32px">
          <a class="btn btn--ink" href="${person.resume}" ${RESUME_ATTR}>View resume</a>
          <a class="btn btn--ghost" href="#contact">Contact</a>
        </div>
      </div>
    </section>`;
}

/* ---------- About + contact (blue) ---------- */

function renderAbout() {
  return `
    <section class="sub" aria-labelledby="screen-title">
      <div class="wrap">
        <div class="sub__head enter">
          <h1 class="sub__title display" id="screen-title" tabindex="-1">About</h1>
        </div>
        <div class="about enter">
          <div class="about__side" style="--i:0">
            ${photo('portrait', 'about__photo')}
            <blockquote class="about__quote">“${esc(about.quote)}”</blockquote>
          </div>
          <div class="about__body" style="--i:1">
            <p>${esc(person.intro)}</p>
            ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
            <div class="btn-row" style="margin-top:24px">
              <a class="btn" href="#projects">See the projects ${go}</a>
              <a class="btn btn--ghost" href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function renderContact() {
  return `
    <section class="sub" aria-labelledby="screen-title">
      <div class="wrap">
        <div class="sub__head enter">
          <h1 class="sub__title display" id="screen-title" tabindex="-1">Contact</h1>
          <p class="sub__lede">I am looking for producer and project management roles in games. Email is the fastest way to reach me.</p>
        </div>
        <div class="contact enter">
          ${showPhoto('collab') ? `<div style="--i:0">${photo('collab', 'contact__photo')}</div>` : `<div style="--i:0"><a class="contact__email" href="mailto:${person.email}">${esc(person.email).replace('@', '<wbr>@')}</a></div>`}
          <div style="--i:1">
            <dl>
              <div><dt>Email</dt><dd><a href="mailto:${person.email}">${esc(person.email)}</a></dd></div>
              <div><dt>Phone</dt><dd><a href="${person.phoneHref}">${esc(person.phone)}</a></dd></div>
              <div><dt>LinkedIn</dt><dd><a href="${person.linkedin}" target="_blank" rel="noopener">linkedin.com/in/ddiazrivera ${ext}</a></dd></div>
              <div><dt>Based in</dt><dd>${esc(person.location)} · ${esc(person.relocation)}</dd></div>
              <div><dt>Resume</dt><dd><a href="${person.resume}" ${RESUME_ATTR}>PDF, one page</a></dd></div>
            </dl>
            <div class="btn-row" style="margin-top:16px">
              <button class="btn" type="button" data-copy>Copy email</button>
              <a class="btn btn--ghost" href="${person.resume}" ${RESUME_ATTR}>View resume</a>
            </div>
          </div>
        </div>
        <p class="credit">Mythbound art and footage © Skaldforge. RockStars! images © Glass Record Studios.</p>
      </div>
    </section>`;
}

/* ---------- Case studies (paper) ---------- */

function docButton(d) {
  return `<li><button class="doc" type="button" data-doc="${d.id}" aria-haspopup="dialog"><span class="caps">${esc(d.type)}</span><b>${esc(d.title)}</b><span>${esc(d.what)}</span></button></li>`;
}

function renderBlock(b, project, n) {
  const head = b.title ? `<h2 class="cs-h">${esc(b.title)}</h2>` : '';
  const intro = b.intro ? `<p class="cs-intro">${esc(b.intro)}</p>` : '';
  const anchor = b.kicker ? ` id="ch-${n}" data-chapter="${esc(stripNum(b.kicker))}"` : '';
  const sec = (inner, style = '') => `<section class="cs-block"${anchor}${style ? ` style="${style}"` : ''}><div class="wrap">${inner}</div></section>`;
  switch (b.type) {
    case 'text':
      return `<section class="cs-block"${anchor}><div class="wrap cs-text"><div>${head}</div><div>${b.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div></div></section>`;
    case 'points':
      return sec(`${head}${intro}<dl class="points">${b.items.map(([k, v]) => `<div class="point"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`);
    case 'video':
      return sec(`<div class="video"><video controls preload="none" playsinline poster="${b.poster}" aria-label="${esc(b.caption)}"><source src="${b.src}" type="video/mp4">${b.captions ? `<track kind="captions" src="${b.captions}" srclang="en" label="English">` : ''}</video></div><p class="caption">${esc(b.caption)}</p>`, 'padding-top:40px');
    case 'patch': {
      const big = (v, extra = '') => {
        const m = v.match(/^(\d+)\s*(?:·\s*)?(.*)$/);
        if (!m) return v;
        return `<span class="big">${m[1]}</span>${extra}${m[2] ? `<small>${m[2]}</small>` : ''}`;
      };
      const rows = b.rows.map(([k, a, z]) => {
        const na = parseInt(a, 10); const nz = parseInt(z, 10);
        const delta = !Number.isNaN(na) && !Number.isNaN(nz) && nz > na ? `<span class="delta">×${(nz / na).toFixed(0)}</span>` : '';
        return `<div class="patch__row" role="row"><span class="k" role="rowheader">${esc(k)}</span><span class="a" role="cell">${big(esc(a))}</span><span class="b" role="cell">${big(esc(z), delta)}</span></div>`;
      }).join('');
      return sec(`${head}${intro}<div class="patch" role="table" aria-label="${esc(b.from)} compared with ${esc(b.to)}">
        <div class="patch__row patch__head" role="row"><span role="columnheader">Build content</span><span role="columnheader">${esc(b.from)}</span><span class="to" role="columnheader">${esc(b.to)}</span></div>${rows}</div>`);
    }
    case 'gallery':
      return sec(`<div class="modes">${b.items.map((it) => `<button class="mode" type="button" aria-label="Play ${esc(it.label)} clip"><img src="${it.poster}" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="${it.video}" aria-hidden="true"></video><span>${esc(it.label)}</span></button>`).join('')}</div><p class="caption">${esc(b.caption)}</p>`, 'padding-top:28px');
    case 'sprints':
      return sec(`${head}${intro}<ol class="sprints">${b.sprints.map((s) => `<li class="sprint"><span class="caps">Sprint ${esc(s.n)}</span><h3>${esc(s.goal)}</h3><ul>${s.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul></li>`).join('')}</ol>
        ${b.doc ? `<p style="margin:18px 0 0"><button class="link" type="button" data-doc="${b.doc}" aria-haspopup="dialog">Read the sprint log ${go}</button></p>` : ''}`);
    case 'pipeline':
      return sec(`${head}${intro}<div class="pipe">${b.rows.map((r) => `<div class="pipe__row"><span class="pipe__label">${esc(r.label)}</span><ol class="pipe__steps">${r.steps.map((s) => `<li class="pipe__step"><div class="pipe__img${s.contain ? ' contain' : ''}"><img src="${s.img}" alt="" loading="lazy"></div><div class="pipe__cap">${esc(s.label)}</div></li>`).join('')}</ol></div>`).join('')}</div><p class="caption">${esc(b.caption)}</p>`);
    case 'decisions':
      return sec(`${head}<div class="decisions">${b.items.map((d) => `<div class="decision"><div class="p">${esc(d.problem)}</div><div class="a">${esc(d.action)}</div></div>`).join('')}</div>`);
    case 'goals':
      return sec(`${head}<ul class="goals">${b.items.map((g) => `<li><span class="check" aria-hidden="true"></span><span>${esc(g)}</span></li>`).join('')}</ul>${b.result ? `<p class="result">${esc(b.result)}</p>` : ''}`);
    case 'docs': {
      const list = docs.filter((d) => d.project === b.project);
      return list.length ? sec(`${head}<ul class="cs-docs">${list.map(docButton).join('')}</ul>`) : '';
    }
    case 'quote':
      return sec(`<blockquote class="cs-quote">“${esc(b.body)}”</blockquote><p class="cs-quote-cite">Reflection on ${esc(project.title)}</p>`);
    default:
      return '';
  }
}

function renderCase(id) {
  const p = projectById[id];
  const cs = caseStudies[id];
  if (!p || !cs) return null;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  let heroMedia = '';
  if (cs.hero) heroMedia = `<div class="cs-hero__img"><img src="${cs.hero.image}" alt="${esc(cs.hero.alt)}"></div>`;
  else if (p.art === 'upscale') heroMedia = `<div class="cs-hero__img">${upscaleArt()}</div>`;
  else if (p.art === 'board') heroMedia = `<div class="cs-hero__img">${boardArt()}</div>`;
  const chapters = cs.blocks.map((b, n) => [n, b.kicker && stripNum(b.kicker)]).filter(([, k]) => k);
  const char = id === 'mythbound' ? boundChars('cs-hero__char') : '';
  return `
    <article class="paper">
      <header class="cs-hero">
        ${heroMedia}${char}
        <div class="cs-hero__inner enter">
          <div class="cs-plate">
            ${p.logo ? `<img class="logo" src="${p.logo}" alt="">` : ''}
            <h1 class="cs-title display${p.logo ? ' sr-only' : ''}" id="screen-title" tabindex="-1">${esc(p.title)}</h1>
            <span class="cs-role">${esc(p.role)} · ${esc(p.studio)}</span>
            <p class="cs-tagline">${esc(p.tagline)}</p>
          </div>
        </div>
      </header>
      <section class="cs-overview">
        <div class="wrap">
          <div>
            <p class="cs-summary">${esc(p.summary)}</p>
            <div class="btn-row" style="margin-top:22px">
              ${p.link ? `<a class="btn btn--ink" href="${p.link.href}" target="_blank" rel="noopener">${esc(p.link.label)} ${ext}</a>` : ''}
            </div>
          </div>
          <dl class="meta">${[['Studio', p.studio], ['Role', p.role], ...Object.entries(p.meta)].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        </div>
      </section>
      ${chapters.length > 2 ? `<nav class="chapters" aria-label="Chapters"><ol>${chapters.map(([n, label]) => `<li><a href="#ch-${n}" data-ch="${n}">${esc(label)}</a></li>`).join('')}</ol><span class="chapters__fill" aria-hidden="true"></span></nav>` : ''}
      ${cs.blocks.map((b, n) => renderBlock(b, p, n)).join('')}
      <nav class="cs-next" aria-label="Next project">
        <a href="#work-${next.id}"><span><small>Next project</small><b>${esc(next.title)}</b></span><span class="go" aria-hidden="true"></span></a>
      </nav>
    </article>`;
}

/* ---------- Case study chapter strip ---------- */

let chapterCleanup = null;
function wireChapters(root) {
  chapterCleanup?.();
  chapterCleanup = null;
  const nav = $('.chapters', root);
  if (!nav) return;
  const links = $$('a', nav);
  const secs = links.map((a) => document.getElementById(`ch-${a.dataset.ch}`)).filter(Boolean);
  const fill = $('.chapters__fill', nav);
  const update = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let cur = -1;
    secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
    links.forEach((a, i) => { a.classList.toggle('is-on', i === cur); a.classList.toggle('is-done', i < cur); if (i === cur) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) + 1);
    const on = links[cur];
    if (on && nav.scrollWidth > nav.clientWidth) {
      const ol = $('ol', nav);
      const target = on.offsetLeft - ol.clientWidth / 2 + on.offsetWidth / 2;
      if (Math.abs(ol.scrollLeft - target) > 40) ol.scrollTo({ left: target, behavior: 'smooth' });
    }
  };
  let raf = 0;
  const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  links.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const t = document.getElementById(`ch-${a.dataset.ch}`);
    const off = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) + nav.offsetHeight + 8;
    window.scrollTo({ top: t.offsetTop - off + 1, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    sfx.play('tick');
  }));
  update();
  chapterCleanup = () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
}

/* ---------- Media ---------- */

function wireMedia(root) {
  const canPreview = !reducedMotion.matches && !(navigator.connection && navigator.connection.saveData);
  $$('.mode', root).forEach((m) => {
    const v = $('video', m);
    const play = () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => m.classList.add('is-playing')).catch(() => {}); };
    const stop = () => { m.classList.remove('is-playing'); v.pause(); };
    if (canPreview) {
      m.addEventListener('pointerenter', play);
      m.addEventListener('pointerleave', stop);
      m.addEventListener('focus', play);
      m.addEventListener('blur', stop);
    }
    m.addEventListener('click', () => (m.classList.contains('is-playing') ? stop() : play()));
  });
}

/* ---------- Dialogs ---------- */

const dialog = { drawerTrigger: null, briefTrigger: null };

function lockBody() {
  document.body.classList.toggle('is-locked', !$('#drawer').hidden || !$('#brief').hidden);
}

function openDrawer(docId, trigger) {
  const d = docById[docId];
  if (!d) return;
  const p = projectById[d.project];
  dialog.drawerTrigger = trigger || document.activeElement;
  $('#drawer-panel').innerHTML = `
    <button class="x" type="button" data-close aria-label="Close">✕</button>
    <span class="caps">${esc(d.type)} · ${esc(p.title)}</span>
    <h2 id="drawer-title">${esc(d.title)}</h2>
    <dl>
      <div><dt>What it is</dt><dd>${esc(d.what)}</dd></div>
      <div><dt>Why it mattered</dt><dd>${esc(d.why)}</dd></div>
    </dl>
    ${d.href ? `<a class="btn btn--ink" href="${d.href}" target="_blank" rel="noopener">Open document ${ext}</a>` : '<p class="muted">Described in the case study. The file itself is not published.</p>'}`;
  $('#drawer').hidden = false;
  lockBody();
  sfx.play('select');
  requestAnimationFrame(() => $('#drawer-panel .x').focus());
}

function closeDrawer() {
  if ($('#drawer').hidden) return;
  $('#drawer').hidden = true;
  lockBody();
  sfx.play('back');
  dialog.drawerTrigger?.focus?.({ preventScroll: true });
}

function openBrief() {
  if (!$('#brief').hidden) return;
  dialog.briefTrigger = document.activeElement;
  const lead = projects.filter((p) => p.tier <= 2);
  $('#brief-panel').innerHTML = `
    <div class="brief__top">Quick brief</div>
    <button class="x" type="button" data-close aria-label="Close">✕</button>
    <div class="brief__main">
      <div>
        <h2 id="brief-title">${esc(nbName(person.name))}</h2>
        <span class="role">${esc(person.roleLine)}</span>
        <p>${esc(person.intro)}</p>
        <div class="btn-row">
          <a class="btn btn--ink" href="${person.resume}" ${RESUME_ATTR}>View resume</a>
          <a class="btn btn--ghost" href="mailto:${person.email}">Email me</a>
          <a class="btn btn--ghost" href="${person.linkedin}" target="_blank" rel="noopener">LinkedIn ${ext}</a>
        </div>
      </div>
      <ul>
        ${lead.map((p) => `<li><b>${esc(p.title)} · ${esc(p.role)}</b><span>${esc([p.meta.Team && teamText(p.meta.Team), p.meta.Engine, p.meta.Status].filter(Boolean).join(' · '))}</span></li>`).join('')}
                <li><b>M.S. Interactive Entertainment · UCF FIEA</b><span>Dec 2026 · GPA 3.95</span></li>
        <li><b>Tools</b><span>Jira, ClickUp, Excel, Google Sheets, Perforce, Unreal Engine, Unity</span></li>
      </ul>
    </div>`;
  $('#brief').hidden = false;
  lockBody();
  sfx.play('open');
  requestAnimationFrame(() => $('#brief-panel .x').focus());
}

function closeBrief() {
  if ($('#brief').hidden) return;
  $('#brief').hidden = true;
  lockBody();
  sfx.play('back');
  dialog.briefTrigger?.focus?.({ preventScroll: true });
}

function trapFocus(e) {
  const top = !$('#drawer').hidden ? $('#drawer-panel') : !$('#brief').hidden ? $('#brief-panel') : null;
  if (!top) return;
  const items = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', top).filter((n) => n.offsetParent !== null);
  if (!items.length) return;
  const first = items[0]; const last = items[items.length - 1];
  if (e.shiftKey && (document.activeElement === first || !top.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (document.activeElement === last || !top.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
}

/* ---------- Router ---------- */

const SCREENS = {
  menu: { render: renderMenu, wire: wireMenu, title: `${person.name} · Producer` },
  projects: { render: renderProjects, wire: wireProjects, title: 'Projects' },
  production: { render: renderProduction, wire: wireProduction, title: 'How I produce' },
  experience: { render: renderExperience, title: 'Experience', paper: true },
  about: { render: renderAbout, title: 'About' },
  contact: { render: renderContact, title: 'Contact' },
};

function parseHash() {
  const h = location.hash.replace(/^#/, '');
  const m = h.match(/^work-([\w-]+)$/);
  if (m && projectById[m[1]] && caseStudies[m[1]]) return { name: 'work', id: m[1] };
  if (SCREENS[h]) return { name: h };
  return { name: 'menu' };
}

const screenKey = (r) => (r.name === 'work' ? `work-${r.id}` : r.name);

function render(r, prev) {
  const main = $('#screen');
  const body = document.body;
  let html; let title; let paper = false;
  if (r.name === 'work') {
    html = renderCase(r.id);
    title = projectById[r.id].title;
    paper = true;
    state.levelSel = projects.findIndex((p) => p.id === r.id);
  } else {
    const s = SCREENS[r.name];
    html = s.render();
    title = s.title;
    paper = !!s.paper;
  }
  if (r.name === 'work') body.dataset.theme = r.id;
  else if (r.name !== 'projects') delete body.dataset.theme;
  main.innerHTML = html;
  body.classList.toggle('is-menu', r.name === 'menu');
  body.classList.toggle('is-paper', paper);
  document.title = r.name === 'menu' ? title : `${title} · ${person.name}`;

  $('#back-btn').hidden = r.name === 'menu';
  $('#back-label').textContent = r.name === 'work' ? 'Projects' : 'Menu';

  if (r.name !== 'work') SCREENS[r.name].wire?.(main);
  window.scrollTo(0, 0);
  wireMedia(main);
  wireChapters(main);

  // First load leaves focus alone. Returning to the menu puts focus back on the
  // option you came from; anything else focuses the screen heading.
  if (prev) {
    if (r.name === 'menu') {
      const from = prev.name === 'work' ? 'projects' : prev.name;
      const i = MENU.findIndex((m) => m.id === from);
      if (i >= 0) selectOpt(i, { focus: true, sound: false });
      else $('#menu-title')?.focus({ preventScroll: true });
    } else if (r.name === 'projects' && prev.name === 'work') {
      $$('.level')[state.levelSel]?.focus({ preventScroll: true });
    } else {
      $('#screen-title')?.focus({ preventScroll: true });
    }
  }
  state.screen = r;
}

let wipeTimers = [];
function route() {
  const r = parseHash();
  const prev = state.screen;
  if (prev && screenKey(prev) === screenKey(r)) return;
  if (!$('#drawer').hidden) { $('#drawer').hidden = true; lockBody(); }
  if (!$('#brief').hidden) { $('#brief').hidden = true; lockBody(); }
  if (!prev || reducedMotion.matches) { render(r, prev); return; }
  const wipe = $('#wipe');
  wipeTimers.forEach(clearTimeout);
  wipe.classList.remove('is-on');
  void wipe.offsetWidth;
  wipe.classList.add('is-on');
  wipeTimers = [
    setTimeout(() => render(r, prev), 290),
    setTimeout(() => wipe.classList.remove('is-on'), 660),
  ];
}

function goBack() {
  const r = state.screen;
  if (!r || r.name === 'menu') return;
  sfx.play('back');
  location.hash = r.name === 'work' ? '#projects' : '#';
}

/* ---------- Sound ---------- */

function setSoundUI() {
  const b = $('#sound-btn');
  b.setAttribute('aria-pressed', String(sfx.enabled));
  $('.sound__label', b).textContent = sfx.enabled ? 'Sound on' : 'Sound off';
  b.setAttribute('aria-label', 'Sound effects');
}

function toggleSound() {
  sfx.toggle();
  setSoundUI();
  toast(sfx.enabled ? 'Sound on' : 'Sound off');
}

/* ---------- Events ---------- */

function isTyping(e) {
  const t = e.target;
  return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
}

function wireEvents() {
  window.addEventListener('hashchange', route);

  $('.skip').addEventListener('click', (e) => {
    e.preventDefault();
    ($('#menu-title') || $('#screen-title') || $('#screen')).focus();
  });
  $('#back-btn').addEventListener('click', goBack);
  $('#bar-name').addEventListener('click', () => sfx.play('back'));
  $('#brief-btn').addEventListener('click', openBrief);
  $('#sound-btn').addEventListener('click', toggleSound);
  $('#resume-btn').addEventListener('click', () => sfx.play('select'));

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-close], .doc, .link[data-doc], [data-copy], [data-sfx]');
    if (!t) return;
    if (t.matches('[data-close]')) { if (t.closest('#drawer')) closeDrawer(); else closeBrief(); return; }
    if (t.matches('.doc, .link[data-doc]')) { openDrawer(t.dataset.doc, t); return; }
    if (t.matches('[data-copy]')) { copyEmail(); return; }
    if (t.dataset.sfx) sfx.play(t.dataset.sfx);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { trapFocus(e); return; }
    if (e.key === 'Escape') {
      if (!$('#drawer').hidden) { closeDrawer(); return; }
      if (!$('#brief').hidden) { closeBrief(); return; }
      goBack();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return;
    const dialogOpen = !$('#drawer').hidden || !$('#brief').hidden;
    const k = e.key.toLowerCase();
    if (k === 'm') { toggleSound(); return; }
    if (k === 'b' && !dialogOpen) { openBrief(); return; }
    if (dialogOpen) return;

    const r = state.screen;
    const vertical = e.key === 'ArrowDown' || e.key === 'ArrowUp';
    const step = e.key === 'ArrowDown' ? 1 : -1;
    if (r?.name === 'menu' && vertical) {
      e.preventDefault();
      selectOpt(state.menuSel + step, { focus: true });
    } else if (r?.name === 'menu' && e.key === 'Enter' && !e.target.closest('a, button')) {
      $$('.opt')[state.menuSel]?.click();
    } else if (r?.name === 'projects' && vertical && e.target.closest('.level')) {
      e.preventDefault();
      const n = projects.length;
      $$('.level')[(state.levelSel + step + n) % n].focus();
    }
  });
}

setSoundUI();
wireEvents();
startBound();
route();
