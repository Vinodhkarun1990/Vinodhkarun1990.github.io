/* Rage Baiter site: the ONE place for the store switches and the game tables (docs/site/index.html, c/index.html
   and the 20 generated c/<slug>/index.html pages all load it as /site.js). Same-origin, no network, no cookies, no
   storage, and it never copies anything. docs/site/_build_challenge_pages.py reads the games and scenes tables from here too.

   OWNER: the three switches below are the only lines to change at launch; then deploy this file. */
(function () {
  'use strict';
  // OWNER: put the numeric App Store id here once the listing exists (apps.apple.com/app/id<ID>).
  var APP_STORE_ID = 'APP_STORE_ID_PLACEHOLDER';
  // OWNER: true once the Google Play listing is public. Until then the buttons say "Coming soon" / "Out soon".
  var PLAY_LIVE = false;
  // OWNER (optional): the App Store Connect provider id (App Analytics > Campaigns), so installs from challenge
  // links show up as a campaign per game. Digits only; until then the App Store link carries no campaign.
  var APP_STORE_PROVIDER_ID = 'PROVIDER_ID_PLACEHOLDER';
  var PACKAGE = 'com.vinod.ragebaiter';

  // Append-only, in code order (app/lib/engine/challenge_code.dart challengeGameIds; a test checks it).
  var challengeGameIds = ['stop_the_needle', 'drunk_walk', 'stack_to_the_moon', 'perfect_pour', 'dont_blink', 'flap_flip', 'metronome', 'one_pixel', 'the_button', 'hold_it', 'balance_beam', 'impossible_quiz', 'spell_backwards', 'read_instructions', 'crown_heist', 'laggy_runner', 'icy_climb', 'inverted_maze', 'trust_nobody', 'fake_loading'];
  // Title, score word and one-line hook for each id, same order (app/lib/app/games.dart title, scoreLabel, taunt;
  // a test keeps them in step).
  var games = [
    ["Stop the Needle", "stops", "Easy, until it flips and bluffs."],
    ["Drunk Walk", "m", "Left is not left. Up is a guess."],
    ["Stack to the Moon", "blocks", "One block at a time. Good luck."],
    ["Perfect Pour", "glasses", "Stop on the line. Not over it."],
    ["Don't Blink", "rounds", "Wait for the full ring."],
    ["Flap Flip", "gaps", "Tap to fly through gaps."],
    ["Metronome", "beats", "Tap along with the beat."],
    ["One Pixel", "dots", "Tap each dot before it fades."],
    ["The Button", "rounds", "Tap on GO. Hold on STOP."],
    ["Hold It", "holds", "Hold for the time shown."],
    ["Balance Beam", "seconds", "Keep the pole upright."],
    ["The Unfair Quiz", "answers", "Every answer looks right."],
    ["Spell It Backwards", "words", "You can spell. Do it reversed."],
    ["Read the Instructions", "pages", "It was all there. You skimmed."],
    ["Crown Heist", "crowns", "Sneak up and take the crown."],
    ["Laggy Runner", "blocks", "Time jumps over the blocks."],
    ["Icy Climb", "holds", "Every hold looks fine. One is."],
    ["Inverted Maze", "mazes", "Up is down. Exits move."],
    ["Trust Nobody", "doors", "Advisors lie. Count them."],
    ["Fake Loading", "loads", "Start when the bar is ready."]
  ];

  // Bronze, silver and gold score marks per id (app/lib/app/score_marks.dart; a test keeps them in step). Shown under a
  // friend's score ("Silver is 45. Your friend has it.") and on a game page with no code ("Bronze starts at 20.").
  var marks = {
    stop_the_needle: [20, 45, 80],
    drunk_walk: [150, 300, 420],
    stack_to_the_moon: [20, 38, 55],
    perfect_pour: [20, 50, 70],
    dont_blink: [20, 60, 80],
    flap_flip: [25, 55, 75],
    metronome: [20, 40, 50],
    one_pixel: [25, 60, 90],
    the_button: [15, 45, 65],
    hold_it: [12, 40, 60],
    balance_beam: [20, 45, 70],
    impossible_quiz: [15, 35, 50],
    spell_backwards: [15, 40, 55],
    read_instructions: [15, 38, 55],
    crown_heist: [8, 17, 22],
    laggy_runner: [20, 50, 70],
    icy_climb: [15, 38, 50],
    inverted_maze: [7, 16, 21],
    trust_nobody: [10, 24, 32],
    fake_loading: [15, 40, 55]
  };
  var MARK_NAMES = ['Bronze', 'Silver', 'Gold'];
  // The line under a score: the best mark it holds, or (no score) where bronze starts. Plain text.
  function markLine(id, score) {
    var m = marks[id];
    if (!m) return '';
    if (score == null) return 'Bronze starts at ' + m[0] + '.';
    for (var i = 2; i >= 0; i--) {
      if (score >= m[i]) return MARK_NAMES[i] + ' is ' + m[i] + '. Your friend has it.';
    }
    return 'Bronze starts at ' + m[0] + '.';
  }

  // One tiny looping scene per game (our own constant markup, 200 x 120).
  var G = '#37D67A', R = '#FF3B30', A = '#7ED3C8', W = '#F2F2F7', D = '#3A3A46', Y = '#FFB020';
  var scenes = {
    stop_the_needle: '<path d="M40 104 A60 60 0 0 1 160 104" stroke="' + D + '" stroke-width="12" fill="none"/>' +
      '<path d="M118 47 A60 60 0 0 1 140 60" stroke="' + G + '" stroke-width="12" fill="none"/>' +
      '<path d="M60 60 A60 60 0 0 1 82 47" stroke="' + R + '" stroke-width="12" fill="none"/>' +
      '<line class="sw" x1="100" y1="104" x2="100" y2="50" stroke="' + W + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="100" cy="104" r="7" fill="' + W + '"/>',
    drunk_walk: '<path d="M20 100 Q60 80 100 100 T180 100" stroke="' + D + '" stroke-width="3" fill="none" stroke-dasharray="6 6"/>' +
      '<g class="walk"><circle cx="100" cy="52" r="9" fill="' + A + '"/><line x1="100" y1="61" x2="100" y2="84" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/></g>' +
      '<text x="30" y="30" fill="' + R + '" font-size="18" font-weight="900">&#8592;?</text><text x="148" y="30" fill="' + R + '" font-size="18" font-weight="900">?&#8594;</text>',
    stack_to_the_moon: '<rect x="70" y="92" width="60" height="16" rx="3" fill="' + D + '"/><rect x="74" y="76" width="56" height="16" rx="3" fill="' + A + '"/>' +
      '<rect x="78" y="60" width="50" height="16" rx="3" fill="' + G + '"/><rect class="slide" x="78" y="30" width="46" height="16" rx="3" fill="' + W + '"/>',
    perfect_pour: '<path d="M72 18 L80 106 L120 106 L128 18" stroke="' + W + '" stroke-width="4" fill="none"/>' +
      '<rect class="fill" x="80" y="34" width="40" height="72" fill="' + Y + '" opacity=".85"/>' +
      '<line x1="66" y1="40" x2="134" y2="40" stroke="' + G + '" stroke-width="3"/><line x1="66" y1="50" x2="134" y2="50" stroke="' + G + '" stroke-width="3"/>',
    dont_blink: '<circle cx="100" cy="60" r="35" stroke="' + D + '" stroke-width="8" fill="none"/>' +
      '<circle class="ring" cx="100" cy="60" r="35" stroke="' + A + '" stroke-width="8" fill="none" transform="rotate(-90 100 60)"/>' +
      '<circle cx="100" cy="60" r="6" fill="' + W + '"/>',
    flap_flip: '<g class="scroll"><rect x="110" y="0" width="22" height="38" fill="' + G + '"/><rect x="110" y="82" width="22" height="38" fill="' + G + '"/>' +
      '<rect x="110" y="0" width="22" height="4" fill="' + R + '"/></g><circle class="bob" cx="70" cy="60" r="10" fill="' + Y + '"/>',
    metronome: '<path d="M60 112 L84 14 L116 14 L140 112 Z" fill="' + D + '"/>' +
      '<g class="pend"><line x1="100" y1="14" x2="100" y2="94" stroke="' + W + '" stroke-width="4"/><circle cx="100" cy="76" r="8" fill="' + A + '"/></g>',
    one_pixel: '<rect x="30" y="10" width="140" height="100" rx="12" fill="' + D + '" opacity=".5"/>' +
      '<circle class="jump" cx="100" cy="60" r="5" fill="' + W + '"/>',
    the_button: '<rect x="50" y="22" width="100" height="76" rx="38" fill="' + D + '"/>' +
      '<g class="fadeA"><rect x="54" y="26" width="92" height="68" rx="34" fill="' + G + '"/><text x="100" y="69" text-anchor="middle" font-size="26" font-weight="900" fill="#0E0E12">GO</text></g>' +
      '<g class="fadeB"><rect x="54" y="26" width="92" height="68" rx="34" fill="' + R + '"/><text x="100" y="69" text-anchor="middle" font-size="24" font-weight="900" fill="#0E0E12">STOP</text></g>',
    hold_it: '<text x="100" y="40" text-anchor="middle" font-size="22" font-weight="900" fill="' + W + '">2.40 s</text>' +
      '<rect x="30" y="60" width="140" height="22" rx="11" fill="' + D + '"/><rect class="fillx" x="30" y="60" width="140" height="22" rx="11" fill="' + A + '"/>' +
      '<line x1="132" y1="54" x2="132" y2="88" stroke="' + G + '" stroke-width="3"/>',
    balance_beam: '<rect x="60" y="104" width="80" height="8" rx="4" fill="' + D + '"/>' +
      '<g class="tilt"><line x1="100" y1="104" x2="100" y2="22" stroke="' + A + '" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="20" r="9" fill="' + Y + '"/></g>',
    impossible_quiz: '<text x="100" y="44" text-anchor="middle" font-size="34" font-weight="900" fill="' + W + '">?</text>' +
      '<rect x="34" y="60" width="62" height="22" rx="6" fill="' + D + '"/><rect x="104" y="60" width="62" height="22" rx="6" fill="' + D + '"/>' +
      '<rect x="34" y="88" width="62" height="22" rx="6" fill="' + D + '"/><rect x="104" y="88" width="62" height="22" rx="6" fill="' + D + '"/>' +
      '<rect class="fadeA" x="34" y="60" width="62" height="22" rx="6" fill="' + A + '" opacity=".8"/><rect class="fadeB" x="104" y="88" width="62" height="22" rx="6" fill="' + R + '" opacity=".8"/>',
    spell_backwards: '<g class="fadeA"><text x="100" y="72" text-anchor="middle" font-size="34" font-weight="900" letter-spacing="6" fill="' + W + '">RAGE</text></g>' +
      '<g class="fadeB"><text x="100" y="72" text-anchor="middle" font-size="34" font-weight="900" letter-spacing="6" fill="' + A + '">EGAR</text></g>',
    read_instructions: '<rect x="56" y="8" width="88" height="106" rx="6" fill="' + W + '"/>' +
      '<rect x="66" y="22" width="68" height="6" rx="3" fill="#9A9AAA"/><rect x="66" y="36" width="56" height="6" rx="3" fill="#9A9AAA"/>' +
      '<rect x="66" y="50" width="64" height="6" rx="3" fill="#9A9AAA"/><rect class="fadeB" x="66" y="64" width="68" height="8" rx="3" fill="' + R + '"/>' +
      '<rect x="66" y="80" width="48" height="6" rx="3" fill="#9A9AAA"/><rect x="66" y="94" width="60" height="6" rx="3" fill="#9A9AAA"/>',
    crown_heist: '<path d="M140 80 L132 50 L146 62 L156 44 L166 62 L180 50 L172 80 Z" fill="' + Y + '"/>' +
      '<circle class="creep" cx="80" cy="72" r="10" fill="' + A + '"/><line x1="20" y1="90" x2="190" y2="90" stroke="' + D + '" stroke-width="4"/>',
    laggy_runner: '<line x1="10" y1="100" x2="190" y2="100" stroke="' + D + '" stroke-width="4"/>' +
      '<rect class="scroll" x="110" y="82" width="18" height="18" fill="' + R + '"/><rect class="hop" x="52" y="78" width="20" height="22" rx="4" fill="' + A + '"/>',
    icy_climb: '<rect x="50" y="0" width="100" height="120" fill="' + D + '" opacity=".6"/>' +
      '<circle cx="80" cy="96" r="7" fill="' + W + '"/><circle cx="118" cy="70" r="7" fill="' + W + '"/><circle cx="86" cy="44" r="7" fill="' + W + '"/>' +
      '<circle cx="122" cy="20" r="7" fill="' + W + '"/><path d="M82 40 L90 48 M90 40 L82 48" stroke="' + R + '" stroke-width="2"/>' +
      '<circle class="ring" cx="118" cy="70" r="14" stroke="' + A + '" stroke-width="4" fill="none" style="stroke-dasharray:90"/>',
    inverted_maze: '<path d="M40 20 H160 V100 H40 Z M76 20 V64 M124 56 V100 M40 64 H60" stroke="' + W + '" stroke-width="4" fill="none"/>' +
      '<circle class="path" cx="58" cy="86" r="7" fill="' + A + '"/><text x="100" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="' + R + '">UP = DOWN</text>',
    trust_nobody: '<rect x="36" y="26" width="36" height="70" rx="4" fill="' + D + '"/><rect x="88" y="26" width="36" height="70" rx="4" fill="' + D + '"/>' +
      '<rect x="140" y="26" width="36" height="70" rx="4" fill="' + D + '"/>' +
      '<rect class="pick" x="34" y="24" width="40" height="74" rx="6" stroke="' + A + '" stroke-width="3" fill="none"/>' +
      '<text x="106" y="18" text-anchor="middle" font-size="14" font-weight="900" fill="' + R + '">LIAR?</text>',
    fake_loading: '<text x="100" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="' + W + '">LOADING...</text>' +
      '<rect x="30" y="58" width="140" height="18" rx="9" fill="' + D + '"/><rect class="load" x="30" y="58" width="140" height="18" rx="9" fill="' + G + '"/>' +
      '<text x="100" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="' + Y + '">99%</text>'
  };


  // The scenes' motion. Slow and calm: nothing flashes, and Reduce Motion stops them.
  var SCENE_CSS = [
    ".sw { transform-origin:100px 104px; animation:sw 1.5s ease-in-out infinite alternate; }",
    "@keyframes sw { from { transform:rotate(-62deg); } to { transform:rotate(62deg); } }",
    ".pend { transform-origin:100px 14px; animation:pend 1.1s ease-in-out infinite alternate; }",
    "@keyframes pend { from { transform:rotate(-28deg); } to { transform:rotate(28deg); } }",
    ".slide { animation:slide 1.4s ease-in-out infinite alternate; }",
    "@keyframes slide { from { transform:translateX(-46px); } to { transform:translateX(46px); } }",
    ".fill { transform-box:fill-box; transform-origin:50% 100%; animation:fill 2.6s ease-in infinite; }",
    "@keyframes fill { 0% { transform:scaleY(.02); } 85% { transform:scaleY(1); } 100% { transform:scaleY(1); } }",
    ".fillx { transform-box:fill-box; transform-origin:0 50%; animation:fillx 2.6s ease-in-out infinite; }",
    "@keyframes fillx { 0% { transform:scaleX(.02); } 80% { transform:scaleX(1); } 100% { transform:scaleX(1); } }",
    ".load { transform-box:fill-box; transform-origin:0 50%; animation:load 3.2s linear infinite; }",
    "@keyframes load { 0% { transform:scaleX(.02); } 70% { transform:scaleX(.99); } 88% { transform:scaleX(.99); } 100% { transform:scaleX(.02); } }",
    ".ring { stroke-dasharray:220; animation:ring 2.4s ease-in-out infinite; }",
    "@keyframes ring { 0% { stroke-dashoffset:220; } 60%, 100% { stroke-dashoffset:0; } }",
    ".bob { animation:bob 1.2s ease-in-out infinite alternate; }",
    "@keyframes bob { from { transform:translateY(-14px); } to { transform:translateY(14px); } }",
    ".scroll { animation:scroll 2.4s linear infinite; }",
    "@keyframes scroll { from { transform:translateX(70px); } to { transform:translateX(-90px); } }",
    ".hop { animation:hop 2.4s ease-in-out infinite; }",
    "@keyframes hop { 0%, 45% { transform:translateY(0); } 58% { transform:translateY(-34px); } 75%, 100% { transform:translateY(0); } }",
    ".tilt { transform-origin:100px 104px; animation:tilt 1.8s ease-in-out infinite alternate; }",
    "@keyframes tilt { from { transform:rotate(-14deg); } to { transform:rotate(14deg); } }",
    ".walk { animation:walk 3s ease-in-out infinite; }",
    "@keyframes walk { 0% { transform:translate(-50px, 6px); } 25% { transform:translate(-14px, -18px); } 50% { transform:translate(10px, 14px); }",
    "  75% { transform:translate(44px, -8px); } 100% { transform:translate(-50px, 6px); } }",
    ".jump { animation:jump 3s steps(1) infinite; }",
    "@keyframes jump { 0% { transform:translate(-48px, -22px); } 25% { transform:translate(36px, 18px); } 50% { transform:translate(-6px, 26px); }",
    "  75% { transform:translate(52px, -28px); } }",
    ".fadeA { animation:fadeA 3s ease-in-out infinite; }",
    ".fadeB { animation:fadeA 3s ease-in-out infinite; animation-delay:-1.5s; }",
    "@keyframes fadeA { 0%, 40% { opacity:1; } 50%, 90% { opacity:0; } 100% { opacity:1; } }",
    ".creep { animation:creep 3.2s ease-in-out infinite; }",
    "@keyframes creep { 0% { transform:translateX(-60px); } 35% { transform:translateX(-20px); } 55% { transform:translateX(-20px); }",
    "  90%, 100% { transform:translateX(26px); } }",
    ".path { animation:path 4s linear infinite; }",
    "@keyframes path { 0% { transform:translate(0, 0); } 25% { transform:translate(0, -44px); } 50% { transform:translate(48px, -44px); }",
    "  75% { transform:translate(48px, 0); } 100% { transform:translate(0, 0); } }",
    ".pick { animation:pick 3s steps(1) infinite; }",
    "@keyframes pick { 0% { transform:translateX(0); } 33% { transform:translateX(52px); } 66% { transform:translateX(104px); } }",
    "@media (prefers-reduced-motion: reduce) { .scene * { animation:none !important; } }"
  ].join('\n');

  // Page slugs that are not the id with dashes (challengeSlugOverrides / challengeLegacySlugs in challenge_link.dart,
  // SLUGS in _build_challenge_pages.py).
  var slugIds = {'unfair-quiz': 'impossible_quiz', 'impossible-quiz': 'impossible_quiz'};
  function slugOf(id) { return id === 'impossible_quiz' ? 'unfair-quiz' : id.replace(/_/g, '-'); }
  function idOfSlug(slug) {
    var id = slugIds[slug] || String(slug || '').replace(/-/g, '_');
    return challengeGameIds.indexOf(id) >= 0 ? id : null;
  }

  var appStoreLive = /^\d+$/.test(APP_STORE_ID);

  // Free install counts, nothing leaves the phone: App Store Connect shows campaign "<ct>" (needs the provider id)
  // and Play Console's acquisition report shows the utm_source by utm_campaign.
  function appStoreUrl(ct) {
    return 'https://apps.apple.com/app/id' + APP_STORE_ID +
      (/^\d+$/.test(APP_STORE_PROVIDER_ID) && ct ? '?pt=' + APP_STORE_PROVIDER_ID + '&ct=' + ct + '&mt=8' : '');
  }
  // Play passes &referrer= to the app once, after the install (Play Install Referrer API); the app reads challenge=.
  function playUrl(referrer) {
    return 'https://play.google.com/store/apps/details?id=' + PACKAGE + (referrer ? '&referrer=' + encodeURIComponent(referrer) : '');
  }

  var APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 2.6v18.8c0 .5.5.8 1 .6l10.9-10.4L5 1.9c-.5-.2-1 .2-1 .7zm12.9 10L19.6 15l-2.9 1.7-2.6-2.5 2.8-1.6zm0-1.2L14.1 9.8l2.6-2.5 2.9 1.7c.7.4.7 1.4 0 1.8l-.7.6zM6.2 22.1l9.6-5.5-2.6-2.5-7 8z"/></svg>';

  // Draws one store button: live (a link) or "Coming soon" (no link). [label] overrides the words of a live button.
  // Returns whether the store is live; a page adds its own behaviour on top (c/index.html: copy the challenge).
  function setStore(el, which, big, href, label) {
    var live = which === 'ios' ? appStoreLive : PLAY_LIVE;
    var name = which === 'ios' ? 'App Store' : 'Google Play';
    var icon = which === 'ios' ? APPLE : PLAY;
    el.hidden = false;
    if (!live) {
      el.className = 'btn ' + (big ? 'soon' : 'other');
      el.removeAttribute('href');
      el.setAttribute('aria-disabled', 'true');
      el.innerHTML = icon + '<span>Coming soon to ' + name + '</span>';
      return false;
    }
    el.removeAttribute('aria-disabled');
    el.className = 'btn ' + (big ? 'store' : 'other');
    el.href = href;
    el.innerHTML = icon + '<span>' + (label || ((big ? 'Get it free on the ' : 'Or get it on ') + name)) + '</span>';
    return true;
  }

  function addSceneStyle() {
    if (document.getElementById('rb-scene-css')) return;
    var s = document.createElement('style');
    s.id = 'rb-scene-css';
    s.textContent = SCENE_CSS;
    document.head.appendChild(s);
  }
  // Our own constant markup into an <svg viewBox="0 0 200 120" class="scene">.
  function drawScene(svg, id) {
    addSceneStyle();
    svg.innerHTML = scenes[id] || '';
  }

  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);

  window.RB = {
    PACKAGE: PACKAGE, PLAY_LIVE: PLAY_LIVE, appStoreLive: appStoreLive,
    challengeGameIds: challengeGameIds, games: games, scenes: scenes, marks: marks, markLine: markLine,
    slugOf: slugOf, idOfSlug: idOfSlug, appStoreUrl: appStoreUrl, playUrl: playUrl,
    setStore: setStore, drawScene: drawScene, APPLE: APPLE, PLAY: PLAY, ios: ios, android: android
  };
})();
