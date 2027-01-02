/**
 * plays.js: the point-guard playbook.
 *   #/positions/plays        the first play
 *   #/positions/plays/:play  that play
 *
 * Pick a play from the list, then step through it on the court. A step change
 * repaints the drawing only, so focus stays on the button.
 */
import { plays, playGroups, getPlay } from '../content.js';
import { esc, safeUrl, pageHeader, backLink } from '../ui.js';

const rulebookUrl = 'https://s3.tidyhq.com/orgs/fe237eb7c808/storage/b82e3b223b135058b83890f96aa15a8b765fda14/original/BNSW-Basketball-Rules-for-Beginners.pdf?1645945266';

const hrefOf = (play) => `#/positions/plays/${play.slug}`;
const isDefender = (id) => id === 'X' || id === 'Y';
const move = ([x, y]) => `transform: translate(${x}px, ${y}px)`;

/** One arrow, drawn short of both players so neither end hides under a dot. */
function arrow([kind, [x1, y1], [x2, y2]]) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / length;
  const uy = (y2 - y1) / length;
  const tipX = x2 - ux * 24;
  const tipY = y2 - uy * 24;
  const line = `<line x1="${x1 + ux * 24}" y1="${y1 + uy * 24}" x2="${kind === 'screen' ? tipX : tipX - ux * 10}" y2="${kind === 'screen' ? tipY : tipY - uy * 10}"/>`;
  const head = kind === 'screen'
    ? `<line class="court__bar" x1="${tipX - uy * 14}" y1="${tipY + ux * 14}" x2="${tipX + uy * 14}" y2="${tipY - ux * 14}"/>`
    : `<polygon points="${tipX},${tipY} ${tipX - ux * 13 - uy * 8},${tipY - uy * 13 + ux * 8} ${tipX - ux * 13 + uy * 8},${tipY - uy * 13 - ux * 8}"/>`;
  return `<g class="court__arrow court__arrow--${kind}">${line}${head}</g>`;
}

const ballAt = (step) => {
  const [x, y] = step.at[step.ball];
  return [x + 17, y - 17];
};

const describe = (play, n) => `${play.name}, step ${n + 1}: ${play.steps[n].caption}`;

function court(play) {
  const step = play.steps[0];
  const players = Object.keys(step.at)
    .map((id) => {
      const kind = isDefender(id) ? 'defender' : id === '1' ? 'guard' : 'mate';
      return `<g class="court__player court__player--${kind}" data-player="${id}" style="${move(step.at[id])}">
          <circle r="21"/><text dy="0.35em">${isDefender(id) ? 'X' : id}</text></g>`;
    })
    .join('');
  return `
    <svg class="court" viewBox="0 0 500 470" role="img" aria-label="${esc(describe(play, 0))}">
      <g class="court__lines">
        <rect x="12" y="38" width="476" height="420"/>
        <rect x="183" y="38" width="134" height="172"/>
        <circle cx="250" cy="210" r="66"/>
        <path d="M42 38 V150 A208 208 0 0 0 458 150 V38"/>
        <circle cx="250" cy="62" r="11"/>
      </g>
      <line class="court__board" x1="220" y1="48" x2="280" y2="48"/>
      <g data-arrows>${step.arrows.map(arrow).join('')}</g>
      ${players}
      <circle class="court__ball" r="10" style="${move(ballAt(step))}"/>
    </svg>`;
}

function picker(current) {
  return playGroups
    .map((g) => `
      <section aria-labelledby="${g.id}">
        <h2 class="pp__group" id="${g.id}">${esc(g.title)}</h2>
        <ul class="pp__list">${plays
          .filter((p) => p.group === g.id)
          .map((p) => `<li><a class="pp__pick" href="${hrefOf(p)}"${p === current ? ' aria-current="true"' : ''}>${esc(p.name)}</a></li>`)
          .join('')}</ul>
      </section>`)
    .join('');
}

function detail(play) {
  const url = play.video && safeUrl(play.video.url);
  return `
    <div class="pp__detail">
      <h2 class="pp__name" id="play-name" tabindex="-1">${esc(play.name)}</h2>
      <p>${esc(play.setup)}</p>
      <p class="pp__cue">${esc(play.cue)}</p>
      <h3 class="pp__label">Look for</h3>
      <p>${esc(play.read)}</p>
      <h3 class="pp__label">If it is not on</h3>
      <p>${esc(play.next)}</p>
      ${url ? `<div class="pp__video"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Watch the video<span class="visually-hidden">: ${esc(play.video.title)} (opens in a new tab)</span></a>
        <p>Marked watched by the family. Ask the coach before using this action in a team game.</p></div>` : ''}
      <p class="pp__intro">${esc(playGroups.find((g) => g.id === play.group).intro)}</p>
    </div>`;
}

/** Returns null for an unknown play. */
export function playsView(slug) {
  const play = slug ? getPlay(slug) : plays[0];
  if (!play) return null;
  return {
    title: slug ? `${play.name}: playbook` : 'Point guard playbook',
    html: `
      ${backLink('#/positions', 'Positions')}
      ${pageHeader({ title: 'Point guard playbook' })}
      <p class="note play-note"><b>Coach first:</b> these are learning examples, not your team’s play calls. If the coach teaches a different version, follow the coach.</p>
      <div class="pp" data-play="${play.slug}">
        <nav class="pp__picker" aria-label="Plays">${picker(play)}</nav>
        <div class="pp__stage">
          <p class="pp__caption" id="play-caption" aria-live="polite">${esc(play.steps[0].caption)}</p>
          <div class="pp__steps">${play.steps
            .map((_, n) => `<button class="btn pp__step" type="button" data-action="play-step" data-n="${n}" aria-pressed="${n === 0}">Step ${n + 1}</button>`)
            .join('')}</div>
          ${court(play)}
          <p class="pp__key"><b>Red 1</b> is the point guard. X defends. Solid line: move. Dashed: pass. Dotted: dribble. Bar: screen.</p>
        </div>
        ${detail(play)}
      </div>
      <section class="group" aria-labelledby="play-rules">
        <h2 class="rule rule--2" id="play-rules">Play under control</h2>
        <p>Practise slowly first, then add a defender or decision. Good spacing, communication and a safe reset matter more than memorising a sequence.</p>
        <p>Keep balance, attack open space rather than a defender’s body, and do not push off, hold, block, trip or exaggerate contact. Defenders should move their feet and avoid reaching or illegal contact. The referee judges each situation.</p>
        <p class="play-source">Introductory reference: <a href="${rulebookUrl}" target="_blank" rel="noopener">Basketball NSW, Basketball Rules for Beginners (PDF)</a>. It introduces FIBA rules and is not a replacement for official rules; competition variations may apply. Follow the coach, referee and current competition rules.</p>
      </section>`
  };
}

/** A step button was pressed: move the players, redraw the arrows. */
export function showStep(button) {
  const box = button.closest('[data-play]');
  const play = getPlay(box.dataset.play);
  const n = Number(button.dataset.n);
  const step = play.steps[n];
  box.querySelectorAll('[data-player]').forEach((g) => { g.setAttribute('style', move(step.at[g.dataset.player])); });
  box.querySelector('.court__ball').setAttribute('style', move(ballAt(step)));
  box.querySelector('[data-arrows]').innerHTML = step.arrows.map(arrow).join('');
  box.querySelector('.court').setAttribute('aria-label', describe(play, n));
  box.querySelector('#play-caption').textContent = step.caption;
  box.querySelectorAll('[data-action="play-step"]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
}

/**
 * Called by the router after a navigation. On a narrow screen the court sits
 * below the list, so bring the picked play into view.
 */
export function afterPlayPaint() {
  const stage = document.querySelector('.pp__stage');
  if (!stage || !window.matchMedia('(max-width: 47.99rem)').matches || window.location.hash.split('/').length < 4) return;
  document.getElementById('play-name').focus({ preventScroll: true });
  stage.scrollIntoView();
}
