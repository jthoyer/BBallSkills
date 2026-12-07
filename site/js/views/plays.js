import { pageHeader, backLink, esc } from '../ui.js';

const rulebookUrl = 'https://s3.tidyhq.com/orgs/fe237eb7c808/storage/b82e3b223b135058b83890f96aa15a8b765fda14/original/BNSW-Basketball-Rules-for-Beginners.pdf?1645945266';

function actionCard({ title, setup, read, next, cue, video }) {
  return `
    <li class="play-card">
      <h3>${title}</h3>
      <p><b>Set-up:</b> ${setup}</p>
      <p class="play-card__read"><b>Point guard reads:</b> ${read}</p>
      <p><b>If it is not on:</b> ${next}</p>
      <p class="play-card__cue">${cue}</p>
      ${video ? `<p class="play-card__video"><b>Watched video:</b> <a href="${esc(video.url)}" target="_blank" rel="noopener">${esc(video.title)}</a><span>Marked watched by the family. Ask the coach before using this action in a team game.</span></p>` : ''}
    </li>`;
}

function moduleSection({ id, title, intro, actions }) {
  return `
    <section class="group" aria-labelledby="${id}">
      <h2 class="rule rule--2" id="${id}">${title}</h2>
      <p>${intro}</p>
      <ul class="list list--tight">${actions.map(actionCard).join('')}</ul>
    </section>`;
}

/** #/positions/plays: point-guard learning options A, B and C. */
export function playsView() {
  return {
    title: 'Point guard playbook',
    html: `
      ${backLink('#/positions', 'Positions')}
      ${pageHeader({
        title: 'Point guard playbook',
        lead: 'Three ways to learn the game: simple actions, half-court teamwork and decisions under advantage.'
      })}
      <aside class="note play-note">
        <p><b>Coach first:</b> These are learning examples, not your team’s play calls. Ask the coach which actions the team uses before practising them in a game. If the coach teaches a different version, follow the coach’s version.</p>
        <p>Practise slowly first, then add a defender or decision. Good spacing, communication and a safe reset matter more than memorising a sequence. The family has watched the linked videos; the coach should confirm which actions fit the team before game use.</p>
      </aside>
      ${moduleSection({
        id: 'play-a',
        title: 'A. Three core actions',
        intro: 'A good starting set for a young point guard: pass and move, read a numbers advantage, and help the team restart play safely.',
        actions: [
          {
            title: 'Pass-and-cut (give-and-go)',
            setup: 'Start with a point guard at the top and a teammate on a wing. The point guard passes, then cuts toward open space and the basket.',
            read: 'Did the defender turn their head or leave a lane? Is the cutter open for a return pass?',
            next: 'Do not force the return pass through traffic. The cutter clears through; the receiver keeps spacing and the ball can be reversed.',
            cue: 'Pass, move with purpose, show hands, then be ready again.',
            video: { title: 'V-Cut Layup Drill — Coach Michael Collins', url: 'https://www.youtube.com/watch?v=QSzapEqhOaE' }
          },
          {
            title: 'Two-on-one fast-break read',
            setup: 'Two attackers move toward one defender with a coach or partner acting as the defender. Start at a controlled pace.',
            read: 'If the defender commits to the ball-handler, pass to the teammate. If the defender protects the teammate, continue under control toward a balanced finish.',
            next: 'If the defender stays between both attackers, slow down and keep possession; do not throw a risky pass.',
            cue: 'Make the defender choose; keep your eyes up.',
            video: { title: '2 ON 1 — Jr. NBA', url: 'https://www.youtube.com/watch?v=OE__BHUC8pw' }
          },
          {
            title: 'Inbound: two safe outlets',
            setup: 'Use the team’s coach-approved sideline or baseline inbound shape. The point guard gets free to receive; another teammate is the safety option.',
            read: 'Is the first receiver clearly open? Is the safety outlet available if the pass is denied?',
            next: 'If both options are covered, call for the team’s reset rather than forcing a pass. The inbounder follows the referee’s instructions and timing.',
            cue: 'Show a target, meet the pass, secure it, then look up.',
            video: { title: 'Basketball Inbounds Plays Playbook For Kids', url: 'https://www.youtube.com/watch?v=k1BT8vHRnlU' }
          }
        ]
      })}
      ${moduleSection({
        id: 'play-b',
        title: 'B. Half-court teamwork',
        intro: 'Use these only if the coach teaches them to this team. Screening actions need adult instruction so players learn to stop, give the defender room and avoid contact.',
        actions: [
          {
            title: 'Pass-and-screen-away',
            setup: 'The point guard passes to a wing. A nearby teammate sets a stationary screen away from the ball, only in the coach’s taught position.',
            read: 'Can the teammate use the screen to get open? Does the defence switch or stay with each player?',
            next: 'If the receiver is not open, keep spacing and reverse the ball. Do not run into or move the screen into a defender.',
            cue: 'Pass, screen still, then look for the next pass.'
          },
          {
            title: 'Dribble hand-off',
            setup: 'The point guard dribbles toward a teammate who approaches to receive a hand-off. Practise without defence first.',
            read: 'Is the teammate close and ready? Is the defender taking away the hand-off or leaving a lane?',
            next: 'If the exchange is crowded, keep the dribble under control and use the coach’s reset or pass to another teammate.',
            cue: 'Slow down at the exchange; communicate and protect the ball.'
          },
          {
            title: 'Pass, screen and re-space',
            setup: 'A simple coach-led sequence: pass to a teammate, set a legal stationary screen, then move to open space.',
            read: 'After the screen, is the screener open, or did the defence cover that option?',
            next: 'Choose the open teammate or reverse the ball. No one should push, hold or force through contact.',
            cue: 'A screen is a still position, not a moving block.'
          }
        ]
      })}
      ${moduleSection({
        id: 'play-c',
        title: 'C. Advantage-first decisions',
        intro: 'These are small-sided decision games, not fixed plays. The point guard learns to notice space, help defenders and teammates, then choose.',
        actions: [
          {
            title: 'Three-on-two transition',
            setup: 'Three attackers move against two defenders. Keep the court space safe and suitable for the players.',
            read: 'Where is the open lane? Which defender is helping? Can the ball move ahead safely?',
            next: 'If no clear advantage appears, slow down, protect the ball and flow into the team’s half-court shape.',
            cue: 'Run wide, see both defenders, pass ahead when it is safe.'
          },
          {
            title: 'Drive-and-kick',
            setup: 'The point guard attacks an open gap against light, controlled defence while teammates hold useful spacing.',
            read: 'Has a defender stopped the drive? If so, which teammate did they leave open?',
            next: 'If help does not come, continue only if there is a balanced, age-appropriate finish. If the lane closes, stop legally or pass out.',
            cue: 'Attack space, not the defender; pass when help arrives.'
          },
          {
            title: 'Keep or reset',
            setup: 'Start with the ball near half court and a defender applying light pressure. Teammates offer safe passing lanes.',
            read: 'Can the point guard advance safely? Is a teammate open? Is the team organised?',
            next: 'If pressure closes the route, pass to safety and re-space. Avoid risky dribbles, trapped corners and rushed passes.',
            cue: 'A safe reset is a good decision, not a failed play.'
          }
        ]
      })}
      <section class="group" aria-labelledby="play-rules">
        <h2 class="rule rule--2" id="play-rules">Play under control</h2>
        <p>Keep balance, attack open space rather than a defender’s body, and do not push off, hold, block, trip or exaggerate contact. Defenders should move their feet and avoid reaching or illegal contact. The referee judges each situation.</p>
        <p class="play-source">Introductory reference: <a href="${rulebookUrl}" target="_blank" rel="noopener">Basketball NSW, Basketball Rules for Beginners (PDF)</a>. It introduces FIBA rules and is not a replacement for official rules; competition variations may apply. Follow the coach, referee and current competition rules.</p>
      </section>`
  };
}
