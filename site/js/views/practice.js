/**
 * practice.js: the 30-minute practice.
 *   #/practice                 the first session's plan
 *   #/practice/:session        that session's plan
 *   #/practice/:session/:n     step n of it: timer, cues and video
 *
 * Ticks and timers live in memory only: a reload clears them, and nothing is
 * written to storage. Every change here repaints single elements, never the
 * whole view, so focus stays put and a playing video is left alone.
 */
import { sessions, getDrill, getResource, getSession, drillBreak } from '../content.js';
import { esc, pageHeader, backLink, videoBlock, sourceCredit } from '../ui.js';

const done = new Set();        // "session/n"
const remaining = new Map();   // "session/n" -> seconds left
let running = null;            // { id, endsAt, timer }
let startNext = '';            // step that should start as soon as it is shown
let wakeLock = null;

const stepId = (s, i) => `${s.slug}/${i + 1}`;
const stepHref = (s, i) => `#/practice/${s.slug}/${i + 1}`;
const planHref = (s) => `#/practice/${s.slug}`;
const info = (step) => (step.drill ? getDrill(step.drill) : drillBreak);
const total = (s) => s.steps.reduce((n, x) => n + x.min, 0);
const secondsLeft = (s, i) => (remaining.has(stepId(s, i)) ? remaining.get(stepId(s, i)) : s.steps[i].min * 60);
const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

function progress(s) {
  const ids = s.steps.map((_, i) => stepId(s, i)).filter((id) => done.has(id));
  const minutes = s.steps.reduce((n, x, i) => (done.has(stepId(s, i)) ? n + x.min : n), 0);
  const first = s.steps.findIndex((_, i) => !done.has(stepId(s, i)));
  return {
    count: ids.length === s.steps.length ? 'All done. Great work!' : `${ids.length} of ${s.steps.length} done`,
    minutes: `${minutes} of ${total(s)} min`,
    percent: Math.round((minutes / total(s)) * 100),
    startHref: stepHref(s, first < 0 ? 0 : first),
    startText: first < 0 ? 'Do it again' : ids.length ? 'Carry on' : 'Start practice'
  };
}

const tickLabel = (on) => (on ? '<span aria-hidden="true">&#10003;</span>' : '');

function planView(s) {
  const p = progress(s);
  const picker = sessions
    .map((x) => `<li><a class="pick" href="${planHref(x)}"${x.slug === s.slug ? ' aria-current="true"' : ''}>${esc(x.name)}</a></li>`)
    .join('');
  let minute = 0;
  const blocks = [];
  s.steps.forEach((step, i) => {
    if (!blocks.length || blocks[blocks.length - 1].name !== step.block) blocks.push({ name: step.block, from: minute, rows: [] });
    const block = blocks[blocks.length - 1];
    const d = info(step);
    const on = done.has(stepId(s, i));
    minute += step.min;
    block.to = minute;
    block.rows.push(`
      <li class="row">
        <button class="tick" type="button" data-action="tick" data-step="${i}" aria-pressed="${on}"
          aria-label="Done: ${esc(d.title)}">${tickLabel(on)}</button>
        <span class="row__text">
          <span class="dtitle">${esc(d.title)}</span>
          <span class="dmeta">${step.min} min &middot; ${esc(d.doIt)}</span>
        </span>
        <a class="btn row__more" href="${stepHref(s, i)}">More detail<span class="visually-hidden">: ${esc(d.title)}</span></a>
      </li>`);
  });
  return {
    title: `30-minute practice: ${s.name}`,
    html: `
      ${pageHeader({ title: '30-minute practice', lead: 'Pick a session, then work from the top down.' })}
      <nav aria-label="Sessions"><ul class="picks">${picker}</ul></nav>
      <div class="plan" data-session="${esc(s.slug)}">
        <section class="summary" aria-labelledby="summary-h">
          <h2 id="summary-h">${esc(s.name)}</h2>
          <p>${esc(s.aim)}</p>
          <p class="summary__need"><b>You need:</b> ${esc(s.needs)}</p>
          <p class="summary__count"><span id="pr-count">${p.count}</span> <span id="pr-minutes">${p.minutes}</span></p>
          <div class="meter" aria-hidden="true"><i id="pr-meter" style="width:${p.percent}%"></i></div>
          <a class="btn summary__start" id="pr-start" href="${p.startHref}">${p.startText}</a>
          <button class="btn summary__clear" type="button" data-action="untick">Clear ticks</button>
          <p class="summary__safe">Good form beats speed. Stop if something hurts.</p>
        </section>
        <div class="plan__blocks">
          ${blocks
            .map((b, n) => `
          <section class="block" aria-labelledby="block-${n}">
            <p class="block__when">Minute ${b.from} to ${b.to}</p>
            <h2 id="block-${n}">${esc(b.name)}</h2>
            <ul class="rows">${b.rows.join('')}</ul>
          </section>`)
            .join('')}
        </div>
      </div>`
  };
}

function stepView(s, i) {
  const step = s.steps[i];
  const d = info(step);
  const res = step.drill ? getResource(d.resource) : null;
  const sec = secondsLeft(s, i);
  const last = i === s.steps.length - 1;
  const segments = s.steps
    .map((x, n) => `<i class="${n === i ? 'is-now' : done.has(stepId(s, n)) ? 'is-done' : ''}" style="flex:${x.min}"></i>`)
    .join('');
  return {
    title: d.title,
    html: `
      ${backLink(planHref(s), `${s.name} plan`)}
      <div class="segments" aria-hidden="true">${segments}</div>
      <p class="step__count">Step ${i + 1} of ${s.steps.length} &middot; ${esc(step.block)}</p>
      <div class="step" data-session="${esc(s.slug)}" data-step="${i}">
        <section class="timer" aria-label="Timer">
          <h1 class="timer__title" id="page-title" tabindex="-1">${esc(d.title)}</h1>
          <p class="timer__clock" id="pr-clock" role="timer">${clock(sec)}</p>
          <button class="btn timer__go" type="button" data-action="timer">${sec < step.min * 60 && sec > 0 ? 'Keep going' : 'Start'}</button>
        </section>
        <div class="step__body">
          <p class="step__doit">${esc(d.doIt)}</p>
          ${d.cues.length ? `<ul class="step__cues">${d.cues.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
          <div class="step__nav">
            ${i ? `<a class="btn" href="${stepHref(s, i - 1)}">Previous</a>` : ''}
            <button class="btn btn--solid step__next" type="button" data-action="step-done">${last ? 'Done: finish' : 'Done: next drill'}</button>
          </div>
          <p class="step__after">${last ? 'Last one!' : `Up next: ${esc(info(s.steps[i + 1]).title)}`}</p>
          ${res ? `${videoBlock(res, d.title)}${sourceCredit(res)}<p><a class="step__full" href="#/drills/${esc(step.drill)}">Why this drill matters</a></p>` : ''}
        </div>
      </div>`
  };
}

/** Returns null for an unknown session or step. */
export function practiceView(slug, n) {
  const s = slug ? getSession(slug) : sessions[0];
  if (!s) return null;
  if (n === undefined) return planView(s);
  const i = /^[1-9][0-9]?$/.test(n) ? Number(n) - 1 : -1;
  return s.steps[i] ? stepView(s, i) : null;
}

/* --- Timer ------------------------------------------------------------------ */

const text = (id, value) => {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
};

const goButton = (label) => {
  const b = document.querySelector('[data-action="timer"]');
  if (b) b.textContent = label;
};

/** Keep an iPad or phone awake while the timer runs, where the browser can. */
async function holdScreen() {
  try {
    if (navigator.wakeLock && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
      if (!running) releaseScreen();
    }
  } catch {
    wakeLock = null; // Low battery or not allowed: the timer still works.
  }
}

function releaseScreen() {
  if (wakeLock) wakeLock.release().catch(() => {});
}

// The browser drops the lock when the page is hidden; take it again on return.
document.addEventListener('visibilitychange', () => {
  if (running && document.visibilityState === 'visible') holdScreen();
});

/** Stop the clock, keeping the time left. The router calls this on every navigation. */
export function pauseTimer() {
  if (!running) return;
  clearInterval(running.timer);
  remaining.set(running.id, Math.max(0, Math.ceil((running.endsAt - Date.now()) / 1000)));
  running = null;
  releaseScreen();
}

function runTimer(s, i, onEnd) {
  const id = stepId(s, i);
  const sec = secondsLeft(s, i) || s.steps[i].min * 60;
  const endsAt = Date.now() + sec * 1000;
  const tick = () => {
    const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
    text('pr-clock', clock(left));
    if (left === 0) {
      clearInterval(running.timer);
      running = null;
      releaseScreen();
      onEnd();
    }
  };
  running = { id, endsAt, timer: setInterval(tick, 250) };
  text('pr-clock', clock(sec));
  goButton('Pause');
  holdScreen();
}

/** Tick this step, then open the next one (running, if this one was). */
function finishStep(s, i, keepRunning, announce) {
  done.add(stepId(s, i));
  remaining.delete(stepId(s, i));
  const next = s.steps[i + 1];
  if (!next) {
    window.location.hash = planHref(s);
    return;
  }
  if (keepRunning) startNext = stepId(s, i + 1);
  announce(`Next: ${info(next).title}`);
  window.location.hash = stepHref(s, i + 1);
}

function currentStep() {
  const el = document.querySelector('.step[data-step]');
  if (!el) return null;
  const s = getSession(el.dataset.session);
  return s ? { s, i: Number(el.dataset.step) } : null;
}

/** Called by the router after a view is painted. */
export function afterPaint(announce) {
  const at = currentStep();
  if (at && startNext === stepId(at.s, at.i)) runTimer(at.s, at.i, () => finishStep(at.s, at.i, true, announce));
  startNext = '';
}

/* --- Actions (dispatched by interactions.js) -------------------------------- */

export function toggleTimer(announce) {
  const at = currentStep();
  if (!at) return;
  if (running) {
    pauseTimer();
    goButton('Keep going');
  } else {
    runTimer(at.s, at.i, () => finishStep(at.s, at.i, true, announce));
  }
}

export function stepDone(announce) {
  const at = currentStep();
  if (!at) return;
  const wasRunning = Boolean(running);
  pauseTimer();
  finishStep(at.s, at.i, wasRunning, announce);
}

function paintProgress(s) {
  const p = progress(s);
  text('pr-count', p.count);
  text('pr-minutes', p.minutes);
  const meter = document.getElementById('pr-meter');
  if (meter) meter.style.width = `${p.percent}%`;
  const start = document.getElementById('pr-start');
  if (start) {
    start.textContent = p.startText;
    start.setAttribute('href', p.startHref);
  }
}

function setTick(button, on) {
  button.setAttribute('aria-pressed', String(on));
  button.innerHTML = tickLabel(on);
}

export function toggleTick(button, announce) {
  const s = getSession(button.closest('[data-session]').dataset.session);
  const i = Number(button.dataset.step);
  const id = stepId(s, i);
  const on = !done.has(id);
  if (on) done.add(id);
  else done.delete(id);
  remaining.delete(id);
  setTick(button, on);
  paintProgress(s);
  announce(progress(s).count);
}

export function clearTicks(button, announce) {
  const s = getSession(button.closest('[data-session]').dataset.session);
  s.steps.forEach((_, i) => {
    done.delete(stepId(s, i));
    remaining.delete(stepId(s, i));
  });
  document.querySelectorAll('[data-action="tick"]').forEach((b) => setTick(b, false));
  paintProgress(s);
  announce('Ticks cleared.');
}
