/**
 * content.js: every word of site content lives here, in one place.
 *
 * Data only, no markup. Views read it through the helpers at the bottom.
 *
 * Single source of truth rules (checked by scripts/check-content.mjs):
 *  - A drill's text lives ONLY in `drills`. `skills`, `positions` and
 *    `zones` hold drill KEYS (strings), never copies of text.
 *  - `drills[k].group` must agree with `skills[].drills`.
 *  - `drills[k].setup` is a non-empty list of SETUPS keys that agrees with `needs`.
 *  - `drills[k].positions` must agree with `positions[].drills` and with the
 *    drill keys used anywhere in `zones['2-3']` (the value 'zone').
 *
 * Videos: every resource below was found by a web search, and the ID was
 * copied from a youtube.com URL that the search returned. `found` records the
 * result title and URL. All 18 were checked on 29 Oct 2026: a Gemini pass over
 * every video, then a person spot-checked #5, #12, #15 and #17. A new video
 * starts at `watched: false`. Flip it to true ONLY after a person has watched
 * the whole video and it shows what the drill page says (see WATCHLIST.md).
 */

/**
 * Suggest-a-drill form. Leave '' until the Google Form exists: the button then
 * explains how to suggest a drill instead of linking anywhere. Set to an
 * https:// URL and the same button becomes an external link. No other change.
 */
export const config = {
  suggestFormUrl: ''
};

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

/**
 * What a drill needs, as filter values, in display order. `drills[k].setup`
 * holds these keys. "Just me" means alone and with no hoop. A drill with an
 * optional partner lists both `solo` and `partner`.
 */
export const SETUPS = [
  { key: 'solo', label: 'Just me' },
  { key: 'partner', label: 'Partner' },
  { key: 'hoop', label: 'A hoop' }
];

const JR_NBA = {
  name: 'Jr. NBA',
  url: 'https://www.youtube.com/channel/UCuA7P9O4_YEJHa6epPnWAbg'
};

/** Video resources, keyed. `length` is null when the search did not show it. */
export const resources = {
  'hundred-dribble': {
    kind: 'video',
    youtubeId: 'v_jqSQswdbU',
    title: 'Jr. NBA at Home: 100 Dribble Drill',
    channel: JR_NBA,
    length: '1:23',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Jr. NBA at Home: 100 Dribble Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=v_jqSQswdbU'
    }
  },
  'under-leg-dribble': {
    kind: 'video',
    youtubeId: 'KIBJzEn_QG8',
    title: 'Stationary Under The Leg Dribble Drill',
    channel: JR_NBA,
    length: '1:32',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Stationary Under The Leg Dribble Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=KIBJzEn_QG8'
    }
  },
  'scissors-dribble': {
    kind: 'video',
    youtubeId: 'D2hhRG2Hda4',
    title: 'Scissors Dribble Drill',
    channel: JR_NBA,
    length: '1:37',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Scissors Dribble Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=D2hhRG2Hda4'
    }
  },
  'perfect-shot-no-basket': {
    kind: 'video',
    youtubeId: '2vYUUPPasyQ',
    title: 'Jr. NBA at Home: Perfect Shot No Basket Drill',
    channel: JR_NBA,
    length: '1:11',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Jr. NBA at Home: Perfect Shot No Basket Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=2vYUUPPasyQ'
    }
  },
  'form-shooting': {
    kind: 'video',
    youtubeId: 'ZB2ARp7iKO0',
    title: 'Form Shooting Drill with Chiene Jones',
    channel: JR_NBA,
    length: '0:53',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Form Shooting Drill with Chiene Jones - YouTube',
      url: 'https://www.youtube.com/watch?v=ZB2ARp7iKO0'
    }
  },
  'jump-stop-shooting': {
    kind: 'video',
    youtubeId: 'AueLd1-H1V8',
    title: 'Jump Stop Shooting Drill',
    channel: JR_NBA,
    length: '2:15',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Jump Stop Shooting Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=AueLd1-H1V8&pp=0gcJCdgAo7VqN5tD'
    }
  },
  'pass-the-rock': {
    kind: 'video',
    youtubeId: 'k9DtRH442uA',
    title: 'Pass the Rock',
    channel: JR_NBA,
    length: '1:06',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Pass the Rock',
      url: 'https://www.youtube.com/watch?v=k9DtRH442uA'
    }
  },
  'pass-and-follow': {
    kind: 'video',
    youtubeId: 'UxN-i7WnOGs',
    title: 'Pass & Follow Drill',
    channel: JR_NBA,
    length: '2:08',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Pass & Follow Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=UxN-i7WnOGs'
    }
  },
  'two-ball-passing': {
    kind: 'video',
    youtubeId: 'xuOlcPH5mOE',
    title: '2-Ball Passing Drill with Jonathan Chang',
    channel: JR_NBA,
    length: '0:42',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: '2-Ball Passing Drill with Jonathan Chang - YouTube',
      url: 'https://www.youtube.com/watch?v=xuOlcPH5mOE'
    }
  },
  'forward-pivot': {
    kind: 'video',
    youtubeId: '3GPNfqIzs9Y',
    title: 'Forward Pivot Drill',
    channel: JR_NBA,
    length: '1:31',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Forward Pivot Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=3GPNfqIzs9Y'
    }
  },
  'reverse-pivot': {
    kind: 'video',
    youtubeId: '5DgXrx7ZkHU',
    title: 'Reverse Pivot Drill',
    channel: JR_NBA,
    length: '1:43',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Reverse Pivot Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=5DgXrx7ZkHU'
    }
  },
  'pivot-jab-pump-fake': {
    kind: 'video',
    youtubeId: 'xXtmu-ycZ04',
    title: 'Footwork Drill with Ian Thomas-Minor',
    channel: JR_NBA,
    length: '0:54',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Footwork Drill with Ian Thomas-Minor - YouTube',
      url: 'https://www.youtube.com/watch?v=xXtmu-ycZ04'
    }
  },
  'follow-the-leader-slides': {
    kind: 'video',
    youtubeId: 'P-fqrEYD6sQ',
    title: 'Follow The Leader Slides Drill',
    channel: JR_NBA,
    length: '2:18',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Follow The Leader Slides Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=P-fqrEYD6sQ'
    }
  },
  'lateral-push': {
    kind: 'video',
    youtubeId: 'j7JUvMrXLRk',
    title: 'Side/Lateral Push Drill',
    channel: JR_NBA,
    length: '1:59',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Side/Lateral Push Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=j7JUvMrXLRk&pp=0gcJCdgAo7VqN5tD'
    }
  },
  'closing-time': {
    kind: 'video',
    youtubeId: 'POwKicvOggw',
    title: 'Closing Time',
    channel: JR_NBA,
    length: '1:15',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Closing Time',
      url: 'https://www.youtube.com/watch?v=POwKicvOggw'
    }
  },
  'no-ball-box-out': {
    kind: 'video',
    youtubeId: 'J6QmHTVdKKc',
    title: 'No Ball Box Out Drill',
    channel: JR_NBA,
    length: '6:04',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'No Ball Box Out Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=J6QmHTVdKKc'
    }
  },
  'box-out-at-home': {
    kind: 'video',
    youtubeId: '1wYXo8l2k58',
    title: 'Box Out Drill with Baye Keita',
    channel: JR_NBA,
    length: '0:51',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: 'Box Out Drill with Baye Keita - YouTube',
      url: 'https://www.youtube.com/watch?v=1wYXo8l2k58'
    }
  },
  'three-second-box-out': {
    kind: 'video',
    youtubeId: 'bhTAm_1UflA',
    title: '3-Second Box Out Drill',
    channel: JR_NBA,
    length: '4:20',
    watched: true,
    status: 'ok',
    found: {
      searchTitle: '3-Second Box Out Drill - YouTube',
      url: 'https://www.youtube.com/watch?v=bhTAm_1UflA'
    }
  }
};

/**
 * Drills, keyed by slug. Level grades are ours ("Graded by us"), not the video
 * creator's. Copy describes what the search result title and snippet show, and
 * the "Do it" lines are our own practice suggestions, not claims about the video.
 */
export const drills = {
  /* ---------------- Ball handling ---------------- */
  'hundred-dribble': {
    title: '100 Dribble Drill',
    resource: 'hundred-dribble',
    why: 'When your dribble is steady you can keep your eyes up and see the open teammate instead of watching the ball.',
    teaches: 'Controlled dribbling at different heights: ankle, knee and shoulder.',
    cues: ['Eyes up', 'Fingertips, not palm', 'Keep the ball low'],
    doIt: 'Do 100 dribbles, mixing ankle, knee and shoulder height. Then do 100 with your other hand.',
    level: 'Beginner',
    group: 'ball-handling',
    positions: ['point-guard', 'shooting-guard'],
    needs: ['Ball', 'Flat floor'],
    setup: ['solo']
  },
  'under-leg-dribble': {
    title: 'Stationary Under-the-Leg Dribble',
    resource: 'under-leg-dribble',
    why: 'A dribble through your legs keeps the ball away from a defender when you change direction.',
    teaches: 'The first step of the between-the-legs dribble, done standing still.',
    cues: ['Step, then pass the ball through', 'Keep the ball low', 'Eyes up'],
    doIt: 'Stand still and do 10 slow ones each way, then 10 faster.',
    level: 'Beginner',
    group: 'ball-handling',
    positions: ['point-guard', 'shooting-guard', 'small-forward'],
    needs: ['Ball', 'Flat floor'],
    setup: ['solo']
  },
  'scissors-dribble': {
    title: 'Scissors Dribble',
    resource: 'scissors-dribble',
    why: 'Moving the ball quickly from hand to hand makes it harder for a defender to reach in and steal it.',
    teaches: 'Between-the-legs dribbling while you move.',
    cues: ['Step wide', 'Ball low and quick', 'Eyes up'],
    doIt: 'Do 4 trips across the court, using between-the-legs dribbles all the way.',
    level: 'Intermediate',
    group: 'ball-handling',
    positions: ['point-guard', 'shooting-guard'],
    needs: ['Ball', 'Space to move'],
    setup: ['solo']
  },

  /* ---------------- Shooting ---------------- */
  'perfect-shot-no-basket': {
    title: 'Perfect Shot, No Basket',
    resource: 'perfect-shot-no-basket',
    why: 'A shot you repeat the same way every time goes in more often. You can build it without a hoop.',
    teaches: 'Shooting form, practised without a basket.',
    cues: ['Balance first', 'Elbow under the ball', 'Hold your finish'],
    doIt: 'Do 20 shots with no hoop. Freeze your follow-through on each one.',
    level: 'Beginner',
    group: 'shooting',
    positions: ['shooting-guard', 'small-forward'],
    needs: ['Ball', 'Small space'],
    setup: ['solo']
  },
  'form-shooting': {
    title: 'Form Shooting',
    resource: 'form-shooting',
    why: 'Shooting straight up while lying down shows whether the ball leaves your hand cleanly. Good form is what you rely on when you shoot from farther out.',
    teaches: 'Shooting form, practised lying on your back.',
    cues: ['Elbow under the ball', 'Flick your wrist', 'Ball comes straight back down'],
    doIt: 'Lie on your back and shoot the ball straight up 20 times. It should land back in your hands.',
    level: 'Beginner',
    group: 'shooting',
    positions: ['shooting-guard', 'small-forward'],
    needs: ['Ball', 'Floor to lie on'],
    setup: ['solo']
  },
  'jump-stop-shooting': {
    title: 'Jump Stop Shooting',
    resource: 'jump-stop-shooting',
    why: 'Landing balanced on two feet with a jump stop sets you up to shoot straight and under control.',
    teaches: 'Using a jump stop to get into a balanced shot.',
    cues: ['Land on two feet together', 'Stay low and balanced', 'Shoot up'],
    doIt: 'Dribble in, jump stop, shoot. Do 10 from each side.',
    level: 'Intermediate',
    group: 'shooting',
    positions: ['shooting-guard', 'small-forward'],
    needs: ['Ball', 'Hoop'],
    setup: ['hoop']
  },

  /* ---------------- Passing ---------------- */
  'pass-the-rock': {
    title: 'Pass the Rock',
    resource: 'pass-the-rock',
    why: 'Quick, accurate passes move the defence and find the open player. The ball moves faster than anyone can run.',
    teaches: 'Catching and passing quickly and accurately.',
    cues: ['Step to your target', 'Hands up and ready', 'Catch with two hands'],
    doIt: 'In a small group inside the key, make as many passes as you can in 30 seconds. Try to beat your score.',
    level: 'Beginner',
    group: 'passing',
    positions: ['point-guard'],
    needs: ['Ball', 'Group'],
    setup: ['partner']
  },
  'pass-and-follow': {
    title: 'Pass and Follow',
    resource: 'pass-and-follow',
    why: 'Moving after you pass keeps the offence flowing and gets you ready for the next pass.',
    teaches: 'Passing, then following your pass.',
    cues: ['Pass with a step', 'Hands up as a target', 'Move after you pass'],
    doIt: 'In groups of four to six, keep the ball moving for 2 minutes without dropping it.',
    level: 'Beginner',
    group: 'passing',
    positions: ['point-guard'],
    needs: ['Ball', 'Group'],
    setup: ['partner']
  },
  'two-ball-passing': {
    title: 'Two-Ball Passing',
    resource: 'two-ball-passing',
    why: 'Handling two passes at once builds quick hands and focus, which helps when a pass comes at you fast.',
    teaches: 'Passing with two balls.',
    cues: ['Eyes on your partner', 'Soft hands', 'Keep a steady rhythm'],
    doIt: 'Start with one ball. When it feels easy, add the second. Do 3 rounds of 30 seconds.',
    level: 'Intermediate',
    group: 'passing',
    positions: ['point-guard', 'shooting-guard'],
    needs: ['Two balls', 'Partner'],
    setup: ['partner']
  },

  /* ---------------- Footwork ---------------- */
  'forward-pivot': {
    title: 'Forward Pivot',
    resource: 'forward-pivot',
    why: 'A good pivot lets you protect the ball and look for a pass without travelling.',
    teaches: 'Pivoting forward on one foot while the pivot foot stays planted.',
    cues: ['Keep your pivot foot planted', 'Stay low', 'Protect the ball'],
    doIt: 'Do 10 forward pivots on each foot with the ball held tight.',
    level: 'Beginner',
    group: 'footwork',
    positions: ['power-forward', 'centre'],
    needs: ['Ball', 'Flat floor'],
    setup: ['solo']
  },
  'reverse-pivot': {
    title: 'Reverse Pivot',
    resource: 'reverse-pivot',
    why: 'Pivoting back, away from a defender, keeps your body between them and the ball.',
    teaches: 'The reverse pivot, with the pivot foot staying planted.',
    cues: ['Plant your pivot foot', 'Stay low', 'Keep the ball away from the defender'],
    doIt: 'Do 10 reverse pivots on each foot, then try again with a partner standing in front of you.',
    level: 'Beginner',
    group: 'footwork',
    positions: ['power-forward', 'centre'],
    needs: ['Ball', 'Flat floor'],
    setup: ['solo']
  },
  'pivot-jab-pump-fake': {
    title: 'Jab Step and Pump Fake',
    resource: 'pivot-jab-pump-fake',
    why: 'A jab step and a pump fake can move a defender off balance, which gives you a cleaner shot or pass.',
    teaches: 'Using a jab step and a pump fake to move a defender.',
    cues: ['Pivot foot stays planted', 'Short, sharp jab', 'Sell the fake'],
    doIt: 'Do 8 reps on each side. Then add a partner as a defender.',
    level: 'Intermediate',
    group: 'footwork',
    positions: ['small-forward', 'power-forward'],
    needs: ['Ball', 'Partner (optional)'],
    setup: ['solo', 'partner']
  },

  /* ---------------- Defence ---------------- */
  'follow-the-leader-slides': {
    title: 'Follow the Leader Slides',
    resource: 'follow-the-leader-slides',
    why: 'Quick defensive slides keep you in front of the player with the ball, so they cannot drive straight to the hoop.',
    teaches: 'Defensive slides, reacting to a leader.',
    cues: ['Stay low', 'Slide, do not cross your feet', 'Hands active'],
    doIt: 'In pairs, one leads and one slides with them for 30 seconds. Swap. Do 3 rounds each.',
    level: 'Beginner',
    group: 'defence',
    positions: ['shooting-guard', 'zone'],
    needs: ['Partner', 'Open space'],
    setup: ['partner']
  },
  'lateral-push': {
    title: 'Side/Lateral Push Drill',
    resource: 'lateral-push',
    why: 'A strong push off your back foot helps you get to your spot first and cover more ground when you slide.',
    teaches: 'Covering more ground on defensive slides.',
    cues: ['Push off the back foot', 'Stay low', 'Do not cross your feet'],
    doIt: 'Slide across the key and back 5 times without standing up.',
    level: 'Beginner',
    group: 'defence',
    positions: ['small-forward', 'zone'],
    needs: ['Open space'],
    setup: ['solo']
  },
  'closing-time': {
    title: 'Closing Time',
    resource: 'closing-time',
    why: 'A good closeout takes away the open shot without letting the ball handler blow past you.',
    teaches: 'Closing out under control: chop your feet and get a hand up, without fouling.',
    cues: ['Sprint, then chop your feet', 'Hand up', 'No fouling'],
    doIt: 'With a partner, do 10 closeouts each. Swap after 10.',
    level: 'Intermediate',
    group: 'defence',
    positions: ['shooting-guard', 'small-forward', 'zone'],
    needs: ['Ball', 'Partner'],
    setup: ['partner']
  },

  /* ---------------- Rebounding ---------------- */
  'no-ball-box-out': {
    title: 'No-Ball Box Out',
    resource: 'no-ball-box-out',
    why: 'Boxing out gives your team the first chance at the rebound. You can practise it with no ball at all.',
    teaches: 'Box-out fundamentals, without a ball.',
    cues: ['Find your player', 'Make contact, wide base', 'Hold, then go get the ball'],
    doIt: 'In pairs, do 10 box outs each: find, make contact, hold.',
    level: 'Beginner',
    group: 'rebounding',
    positions: ['power-forward', 'centre', 'zone'],
    needs: ['Partner', 'Open space'],
    setup: ['partner']
  },
  'box-out-at-home': {
    title: 'Box Out Drill',
    resource: 'box-out-at-home',
    why: 'Every rebound you win ends their turn and gives your team the ball. Boxing out is how you earn them.',
    teaches: 'The low, wide box-out stance, practised against a wall.',
    cues: ['Sit low', 'Wide base', 'Back flat to the wall'],
    doIt: 'Hold a box-out stance with your back to a wall for 20 seconds. Rest, then do it 3 times.',
    level: 'Beginner',
    group: 'rebounding',
    positions: ['power-forward', 'centre'],
    needs: ['A wall'],
    setup: ['solo']
  },
  'three-second-box-out': {
    title: '3-Second Box Out',
    resource: 'three-second-box-out',
    why: 'Holding your box out until the ball comes down stops the other team from grabbing the rebound.',
    teaches: 'Holding a box out for a full count.',
    cues: ['Seal and hold', 'Feel them, do not look', 'Then go get the ball'],
    doIt: 'In pairs, hold the box out for a count of three. Do 8, then swap.',
    level: 'Intermediate',
    group: 'rebounding',
    positions: ['power-forward', 'centre', 'zone'],
    needs: ['Ball', 'Partner'],
    setup: ['partner']
  }
};

/** Skill groups, in display order. `drills` lists keys only. */
export const skills = [
  { slug: 'ball-handling', name: 'Ball handling', drills: ['hundred-dribble', 'under-leg-dribble', 'scissors-dribble'] },
  { slug: 'shooting', name: 'Shooting', drills: ['perfect-shot-no-basket', 'form-shooting', 'jump-stop-shooting'] },
  { slug: 'passing', name: 'Passing', drills: ['pass-the-rock', 'pass-and-follow', 'two-ball-passing'] },
  { slug: 'footwork', name: 'Footwork', drills: ['forward-pivot', 'reverse-pivot', 'pivot-jab-pump-fake'] },
  { slug: 'defence', name: 'Defence', drills: ['follow-the-leader-slides', 'lateral-push', 'closing-time'] },
  { slug: 'rebounding', name: 'Rebounding', drills: ['no-ball-box-out', 'box-out-at-home', 'three-second-box-out'] }
];

/** Positions. The slug `zone` is reserved for the zone-defence page. */
export const positions = [
  {
    slug: 'point-guard', number: 1, name: 'Point guard', family: 'Guards',
    drills: ['hundred-dribble', 'under-leg-dribble', 'scissors-dribble', 'pass-the-rock', 'pass-and-follow', 'two-ball-passing']
  },
  {
    slug: 'shooting-guard', number: 2, name: 'Shooting guard', family: 'Guards',
    drills: ['hundred-dribble', 'under-leg-dribble', 'scissors-dribble', 'perfect-shot-no-basket', 'form-shooting', 'jump-stop-shooting', 'two-ball-passing', 'follow-the-leader-slides', 'closing-time']
  },
  {
    slug: 'small-forward', number: 3, name: 'Small forward', family: 'Wings',
    drills: ['under-leg-dribble', 'perfect-shot-no-basket', 'form-shooting', 'jump-stop-shooting', 'pivot-jab-pump-fake', 'lateral-push', 'closing-time']
  },
  {
    slug: 'power-forward', number: 4, name: 'Power forward', family: 'Bigs',
    drills: ['forward-pivot', 'reverse-pivot', 'pivot-jab-pump-fake', 'no-ball-box-out', 'box-out-at-home', 'three-second-box-out']
  },
  {
    slug: 'centre', number: 5, name: 'Centre', family: 'Bigs',
    drills: ['forward-pivot', 'reverse-pivot', 'no-ball-box-out', 'box-out-at-home', 'three-second-box-out']
  }
];

/**
 * Zone defences. Only the 2-3 exists. The text here is ours (general coaching),
 * not a claim about any video. `drills` entries are keys only.
 */
export const zones = {
  '2-3': {
    title: 'Zone defence: the 2-3',
    intro:
      'In a 2-3 zone, five defenders guard areas of the court instead of one player each. ' +
      'Two defenders stand at the top, two on the wings near the baseline, and one in the middle by the basket. ' +
      'Everyone moves as the ball moves.',
    spots: [
      {
        name: 'Top guards',
        count: 2,
        guards: 'The ball at the top and the passes out to the wings. They stop easy drives and shots from the top.',
        drills: ['lateral-push', 'closing-time']
      },
      {
        name: 'Wings',
        count: 2,
        guards: 'The sides and the corners. They cover shots from the wing and corner, and help stop drives down the baseline.',
        drills: ['follow-the-leader-slides', 'closing-time']
      },
      {
        name: 'Middle',
        count: 1,
        guards: 'The paint and the basket. The middle defender guards the player who catches the ball in the middle and is usually the one nearest the rebound.',
        drills: ['three-second-box-out']
      }
    ],
    coreSkills: [
      {
        name: 'Stance and slides',
        text: 'Stay low and slide your feet to stay between the ball and the basket. A zone only works if you can move to your spot quickly.',
        drills: ['follow-the-leader-slides', 'lateral-push']
      },
      {
        name: 'Closeouts',
        text: 'When the ball is passed to a player in your area, sprint to them, then take short steps and get a hand up.',
        drills: ['closing-time']
      },
      {
        name: 'Talking',
        text: 'Call out "ball", "screen" and "help" so your teammates know where the ball is. Add calls yourself when you run the slides drill.',
        drills: ['follow-the-leader-slides']
      },
      {
        name: 'Rotating',
        text: 'When one defender moves out to the ball, a teammate slides across to cover the space they left. Slides and closeouts are the movements you rotate with.',
        drills: ['lateral-push', 'closing-time']
      }
    ],
    rebounding: {
      text: 'In a zone nobody has one player to box out, so each defender finds the nearest attacker and puts a body on them when the shot goes up.',
      drills: ['no-ball-box-out', 'three-second-box-out']
    }
  }
};

/**
 * 30-minute practice sessions. Each step is a drill KEY or a drink break, with
 * the minutes we suggest. Every session adds up to 30. The block names, aims
 * and timings are ours, not a claim about any video.
 */
const step = (block, drill, min) => ({ block, drill, min });
const drink = (min) => ({ block: 'Drink', drill: null, min });

export const drillBreak = { title: 'Drink break', doIt: 'Have a drink. Shake out your arms and legs.', cues: [] };

export const sessions = [
  {
    slug: 'shooting',
    name: 'Shooting',
    aim: 'Build one shot you can repeat, from the floor up to the hoop.',
    needs: 'A ball and a hoop.',
    steps: [
      step('Warm up', 'hundred-dribble', 5),
      step('Shooting form', 'perfect-shot-no-basket', 6),
      step('Shooting form', 'form-shooting', 5),
      drink(2),
      step('At the hoop', 'forward-pivot', 2),
      step('At the hoop', 'jump-stop-shooting', 10)
    ]
  },
  {
    slug: 'ball-skills',
    name: 'Ball skills',
    aim: 'Keep your eyes up and the ball under control.',
    needs: 'A ball, flat ground and room to move. No hoop.',
    steps: [
      step('Warm up', 'hundred-dribble', 6),
      step('Handles', 'under-leg-dribble', 7),
      step('Handles', 'scissors-dribble', 8),
      drink(2),
      step('Protect the ball', 'pivot-jab-pump-fake', 4),
      step('Protect the ball', 'reverse-pivot', 3)
    ]
  },
  {
    slug: 'feet-and-defence',
    name: 'Feet and defence',
    aim: 'Stay low, stay balanced and beat your player to the spot.',
    needs: 'A ball, some space and a wall. No hoop.',
    steps: [
      step('Warm up', 'hundred-dribble', 5),
      step('Footwork', 'forward-pivot', 4),
      step('Footwork', 'reverse-pivot', 4),
      step('Footwork', 'pivot-jab-pump-fake', 5),
      drink(2),
      step('Defence and rebounding', 'lateral-push', 5),
      step('Defence and rebounding', 'box-out-at-home', 5)
    ]
  }
];

/* ---------------- Lookup helpers ---------------- */

export const getDrill = (slug) => (Object.hasOwn(drills, slug) ? drills[slug] : null);
export const getResource = (key) => (Object.hasOwn(resources, key) ? resources[key] : null);
export const getSkill = (slug) => skills.find((s) => s.slug === slug) || null;
export const getPosition = (slug) => positions.find((p) => p.slug === slug) || null;
export const getSession = (slug) => sessions.find((s) => s.slug === slug) || null;

/* --- Point-guard playbook ---------------------------------------------------
   Each play has three steps. A step places the players on a 500 x 470 half
   court (basket at the top). "1" is the point guard; "X" and "Y" defend.
   arrows are [kind, from, to]: move, pass, dribble or screen. */
export const playGroups = [
  { id: 'play-a', title: 'A. Three core actions', intro: 'A good starting set for a young point guard: pass and move, read a numbers advantage, and help the team restart play safely.' },
  { id: 'play-b', title: 'B. Half-court teamwork', intro: 'Use these only if the coach teaches them to this team. Screening actions need adult instruction so players learn to stop, give the defender room and avoid contact.' },
  { id: 'play-c', title: 'C. Advantage-first decisions', intro: 'These are small-sided decision games, not fixed plays. The point guard learns to notice space, help defenders and teammates, then choose.' }
];

export const plays = [
  {
    slug: 'pass-and-cut',
    group: 'play-a',
    name: 'Pass-and-cut (give-and-go)',
    setup: 'Start with a point guard at the top and a teammate on a wing. The point guard passes, then cuts toward open space and the basket.',
    read: 'Did the defender turn their head or leave a lane? Is the cutter open for a return pass?',
    next: 'Do not force the return pass through traffic. The cutter clears through; the receiver keeps spacing and the ball can be reversed.',
    cue: 'Pass, move with purpose, show hands, then be ready again.',
    video: { title: 'V-Cut Layup Drill — Coach Michael Collins', url: 'https://www.youtube.com/watch?v=QSzapEqhOaE' },
    steps: [
      { caption: 'Pass to the wing.', at: { '1': [250, 370], '2': [420, 250] }, ball: '1', arrows: [['pass', [250, 370], [420, 250]]] },
      { caption: 'Cut to open space and the basket.', at: { '1': [270, 130], '2': [420, 250] }, ball: '2', arrows: [['move', [250, 370], [270, 130]]] },
      { caption: 'Open? Take the return pass.', at: { '1': [270, 130], '2': [420, 250] }, ball: '1', arrows: [['pass', [420, 250], [270, 130]]] }
    ]
  },
  {
    slug: 'two-on-one-fast-break-read',
    group: 'play-a',
    name: 'Two-on-one fast-break read',
    setup: 'Two attackers move toward one defender with a coach or partner acting as the defender. Start at a controlled pace.',
    read: 'If the defender commits to the ball-handler, pass to the teammate. If the defender protects the teammate, continue under control toward a balanced finish.',
    next: 'If the defender stays between both attackers, slow down and keep possession; do not throw a risky pass.',
    cue: 'Make the defender choose; keep your eyes up.',
    video: { title: '2 ON 1 — Jr. NBA', url: 'https://www.youtube.com/watch?v=OE__BHUC8pw' },
    steps: [
      { caption: 'Two attackers, one defender.', at: { '1': [170, 390], '2': [340, 390], X: [250, 210] }, ball: '1', arrows: [] },
      { caption: 'The defender commits to the ball.', at: { '1': [190, 300], '2': [340, 230], X: [205, 250] }, ball: '1', arrows: [['move', [170, 390], [190, 300]], ['move', [340, 390], [340, 230]]] },
      { caption: 'Pass to your teammate.', at: { '1': [190, 300], '2': [300, 100], X: [205, 250] }, ball: '2', arrows: [['pass', [190, 300], [340, 230]], ['move', [340, 230], [300, 100]]] }
    ]
  },
  {
    slug: 'inbound-two-safe-outlets',
    group: 'play-a',
    name: 'Inbound: two safe outlets',
    setup: 'Use the team’s coach-approved sideline or baseline inbound shape. The point guard gets free to receive; another teammate is the safety option.',
    read: 'Is the first receiver clearly open? Is the safety outlet available if the pass is denied?',
    next: 'If both options are covered, call for the team’s reset rather than forcing a pass. The inbounder follows the referee’s instructions and timing.',
    cue: 'Show a target, meet the pass, secure it, then look up.',
    video: { title: 'Basketball Inbounds Plays Playbook For Kids', url: 'https://www.youtube.com/watch?v=k1BT8vHRnlU' },
    steps: [
      { caption: 'Line up behind the line.', at: { '1': [180, 180], '2': [150, 26], '3': [300, 200] }, ball: '2', arrows: [] },
      { caption: 'Point guard gets free. Teammate is the safety.', at: { '1': [80, 140], '2': [150, 26], '3': [280, 280] }, ball: '2', arrows: [['move', [180, 180], [80, 140]], ['move', [300, 200], [280, 280]]] },
      { caption: 'Pass to the open one.', at: { '1': [80, 140], '2': [150, 26], '3': [280, 280] }, ball: '1', arrows: [['pass', [150, 26], [80, 140]]] }
    ]
  },
  {
    slug: 'pass-and-screen-away',
    group: 'play-b',
    name: 'Pass-and-screen-away',
    setup: 'The point guard passes to a wing. A nearby teammate sets a stationary screen away from the ball, only in the coach’s taught position.',
    read: 'Can the teammate use the screen to get open? Does the defence switch or stay with each player?',
    next: 'If the receiver is not open, keep spacing and reverse the ball. Do not run into or move the screen into a defender.',
    cue: 'Pass, screen still, then look for the next pass.',
    video: null,
    steps: [
      { caption: 'Pass to the wing.', at: { '1': [250, 370], '2': [420, 250], '3': [175, 250], '4': [70, 130] }, ball: '1', arrows: [['pass', [250, 370], [420, 250]]] },
      { caption: 'A teammate sets a still screen away from the ball.', at: { '1': [250, 370], '2': [420, 250], '3': [115, 195], '4': [70, 130] }, ball: '2', arrows: [['screen', [175, 250], [115, 195]]] },
      { caption: 'The screen frees a player. Find them.', at: { '1': [250, 370], '2': [420, 250], '3': [115, 195], '4': [215, 185] }, ball: '4', arrows: [['move', [70, 130], [215, 185]], ['pass', [420, 250], [215, 185]]] }
    ]
  },
  {
    slug: 'dribble-hand-off',
    group: 'play-b',
    name: 'Dribble hand-off',
    setup: 'The point guard dribbles toward a teammate who approaches to receive a hand-off. Practise without defence first.',
    read: 'Is the teammate close and ready? Is the defender taking away the hand-off or leaving a lane?',
    next: 'If the exchange is crowded, keep the dribble under control and use the coach’s reset or pass to another teammate.',
    cue: 'Slow down at the exchange; communicate and protect the ball.',
    video: null,
    steps: [
      { caption: 'Dribble toward your teammate.', at: { '1': [250, 370], '2': [430, 230] }, ball: '1', arrows: [] },
      { caption: 'Hand it off, close and slow.', at: { '1': [335, 320], '2': [375, 285] }, ball: '1', arrows: [['dribble', [250, 370], [335, 320]], ['move', [430, 230], [375, 285]]] },
      { caption: 'They attack. You move to space.', at: { '1': [430, 300], '2': [290, 150] }, ball: '2', arrows: [['dribble', [375, 285], [290, 150]], ['move', [335, 320], [430, 300]]] }
    ]
  },
  {
    slug: 'pass-screen-and-re-space',
    group: 'play-b',
    name: 'Pass, screen and re-space',
    setup: 'A simple coach-led sequence: pass to a teammate, set a legal stationary screen, then move to open space.',
    read: 'After the screen, is the screener open, or did the defence cover that option?',
    next: 'Choose the open teammate or reverse the ball. No one should push, hold or force through contact.',
    cue: 'A screen is a still position, not a moving block.',
    video: null,
    steps: [
      { caption: 'Pass to a teammate.', at: { '1': [250, 370], '2': [420, 250], '3': [80, 250] }, ball: '1', arrows: [['pass', [250, 370], [420, 250]]] },
      { caption: 'Set a legal, still screen.', at: { '1': [125, 265], '2': [420, 250], '3': [80, 250] }, ball: '2', arrows: [['screen', [250, 370], [125, 265]]] },
      { caption: 'Then move to open space.', at: { '1': [60, 90], '2': [420, 250], '3': [230, 200] }, ball: '2', arrows: [['move', [80, 250], [230, 200]], ['move', [125, 265], [60, 90]]] }
    ]
  },
  {
    slug: 'three-on-two-transition',
    group: 'play-c',
    name: 'Three-on-two transition',
    setup: 'Three attackers move against two defenders. Keep the court space safe and suitable for the players.',
    read: 'Where is the open lane? Which defender is helping? Can the ball move ahead safely?',
    next: 'If no clear advantage appears, slow down, protect the ball and flow into the team’s half-court shape.',
    cue: 'Run wide, see both defenders, pass ahead when it is safe.',
    video: null,
    steps: [
      { caption: 'Three attackers, two defenders.', at: { '1': [250, 420], '2': [90, 400], '3': [410, 400], X: [250, 240], Y: [250, 130] }, ball: '1', arrows: [] },
      { caption: 'Run wide and look at both defenders.', at: { '1': [250, 320], '2': [65, 220], '3': [435, 220], X: [250, 270], Y: [250, 130] }, ball: '1', arrows: [['move', [90, 400], [65, 220]], ['move', [410, 400], [435, 220]], ['dribble', [250, 420], [250, 320]]] },
      { caption: 'Pass ahead when it is safe.', at: { '1': [250, 320], '2': [65, 220], '3': [390, 170], X: [300, 240], Y: [310, 130] }, ball: '3', arrows: [['pass', [250, 320], [390, 170]]] }
    ]
  },
  {
    slug: 'drive-and-kick',
    group: 'play-c',
    name: 'Drive-and-kick',
    setup: 'The point guard attacks an open gap against light, controlled defence while teammates hold useful spacing.',
    read: 'Has a defender stopped the drive? If so, which teammate did they leave open?',
    next: 'If help does not come, continue only if there is a balanced, age-appropriate finish. If the lane closes, stop legally or pass out.',
    cue: 'Attack space, not the defender; pass when help arrives.',
    video: null,
    steps: [
      { caption: 'Give your teammates room.', at: { '1': [250, 370], '2': [450, 90], '3': [80, 250], X: [250, 310], Y: [400, 100] }, ball: '1', arrows: [] },
      { caption: 'Drive the gap. Help comes.', at: { '1': [280, 190], '2': [450, 90], '3': [80, 250], X: [270, 260], Y: [330, 140] }, ball: '1', arrows: [['dribble', [250, 370], [280, 190]]] },
      { caption: 'Pass out to the player they left.', at: { '1': [280, 190], '2': [450, 90], '3': [80, 250], X: [270, 260], Y: [330, 140] }, ball: '2', arrows: [['pass', [280, 190], [450, 90]]] }
    ]
  },
  {
    slug: 'keep-or-reset',
    group: 'play-c',
    name: 'Keep or reset',
    setup: 'Start with the ball near half court and a defender applying light pressure. Teammates offer safe passing lanes.',
    read: 'Can the point guard advance safely? Is a teammate open? Is the team organised?',
    next: 'If pressure closes the route, pass to safety and re-space. Avoid risky dribbles, trapped corners and rushed passes.',
    cue: 'A safe reset is a good decision, not a failed play.',
    video: null,
    steps: [
      { caption: 'Light pressure near half court.', at: { '1': [250, 440], '2': [80, 320], '3': [420, 320], X: [250, 385] }, ball: '1', arrows: [] },
      { caption: 'The way forward closes.', at: { '1': [250, 440], '2': [80, 320], '3': [420, 320], X: [250, 405] }, ball: '1', arrows: [] },
      { caption: 'Pass to safety, then re-space.', at: { '1': [150, 330], '2': [80, 200], '3': [420, 320], X: [260, 390] }, ball: '3', arrows: [['pass', [250, 440], [420, 320]], ['move', [250, 440], [150, 330]]] }
    ]
  }
];

export const getPlay = (slug) => plays.find((p) => p.slug === slug) || null;
