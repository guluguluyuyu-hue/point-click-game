// The painted scenes: each one is a hand-drawn SVG dusk picture plus the
// clickable hotspots laid over it. Hotspot positions are percentages of the
// scene, so they track the picture at any window size.
import { SCENE_COTTAGE, SCENE_LAMP, SCENE_SHORE } from './state.js';

/** Shared dusk sky: stars, a low moon and a band of fog over the sea. */
function skyDefs(id) {
  return `<defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c355e"/><stop offset=".55" stop-color="#6d5a7d"/>
      <stop offset=".8" stop-color="#c97e5a"/><stop offset="1" stop-color="#e8a06a"/>
    </linearGradient>
    <linearGradient id="${id}-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a7d8c"/><stop offset="1" stop-color="#24404f"/>
    </linearGradient>
    <radialGradient id="${id}-moon" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff6d8"/><stop offset=".7" stop-color="#f2dfa0"/>
      <stop offset="1" stop-color="#f2dfa0" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function stars() {
  const points = [
    [60, 40], [150, 90], [240, 35], [330, 70], [430, 30], [520, 80], [610, 45],
    [700, 30], [790, 70], [880, 40], [960, 85], [1050, 35], [1140, 75], [1220, 45],
    [190, 130], [380, 120], [660, 120], [840, 130], [1100, 125],
  ];
  return points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff8dc" opacity=".9"/>`).join('');
}

function gulls(x, y, scale) {
  return `<g stroke="#2a3049" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(${x} ${y}) scale(${scale})">
    <path d="M0 0 Q8 -8 16 0 Q24 -8 32 0"/><path d="M44 6 Q52 -2 60 6 Q68 -2 76 6"/>
  </g>`;
}

/** The keeper: yellow oilskin, sou'wester hat, lantern in hand. */
function keeper(x, y, scale, lit) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="0" cy="96" rx="26" ry="6" fill="#000" opacity=".3"/>
    <rect x="-9" y="52" width="8" height="42" rx="3" fill="#3a2e22"/>
    <rect x="2" y="52" width="8" height="42" rx="3" fill="#3a2e22"/>
    <path d="M-16 54 L-14 6 Q0 -2 14 6 L16 54 Q0 60 -16 54Z" fill="#f4b942" stroke="#b97f1e" stroke-width="2"/>
    <circle cx="0" cy="-8" r="11" fill="#f2c79b"/>
    <path d="M-13 -10 Q0 -26 13 -10 L11 -6 Q0 -14 -11 -6Z" fill="#f4b942" stroke="#b97f1e" stroke-width="2"/>
    <circle cx="-4" cy="-9" r="1.6" fill="#1c2233"/><circle cx="4" cy="-9" r="1.6" fill="#1c2233"/>
    <path d="M-3 -3 Q0 0 3 -3" stroke="#1c2233" stroke-width="1.6" fill="none"/>
    <g transform="translate(18 30)"><rect x="-4" y="-8" width="9" height="14" rx="3" fill="#2c355e" stroke="#f4b942" stroke-width="1.5"/>
    ${lit ? '<circle cx="0" cy="-1" r="3.5" fill="#ffe9a0"/>' : ''}</g>
  </g>`;
}

/** Old Tom, fisherman of the rock: blue coat, grey beard, cap, rod over his shoulder. */
function oldTom(x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="0" cy="98" rx="28" ry="6" fill="#000" opacity=".3"/>
    <rect x="-10" y="54" width="9" height="42" rx="3" fill="#2e2a26"/>
    <rect x="2" y="54" width="9" height="42" rx="3" fill="#2e2a26"/>
    <path d="M-18 56 L-15 8 Q0 0 15 8 L18 56 Q0 62 -18 56Z" fill="#3d5a78" stroke="#27405a" stroke-width="2"/>
    <circle cx="0" cy="-8" r="11" fill="#e8b98d"/>
    <path d="M-9 -2 Q0 14 9 -2 L9 -8 Q0 -2 -9 -8Z" fill="#d8d3c8"/>
    <path d="M-12 -13 Q0 -24 12 -13 L10 -17 Q0 -26 -10 -17Z" fill="#5a4632"/>
    <circle cx="-4" cy="-9" r="1.6" fill="#1c2233"/><circle cx="4" cy="-9" r="1.6" fill="#1c2233"/>
    <line x1="14" y1="-6" x2="34" y2="-52" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/>
    <line x1="34" y1="-52" x2="52" y2="-20" stroke="#8a8f96" stroke-width="1.4"/>
  </g>`;
}

/** The lighthouse tower, stripes and all. `lit` swaps the dark lamp for a turning beam. */
function lighthouse(x, baseY, scale, lit) {
  return `<g transform="translate(${x} ${baseY}) scale(${scale})">
    <ellipse cx="0" cy="0" rx="72" ry="10" fill="#000" opacity=".35"/>
    <path d="M-38 0 L-26 -260 L26 -260 L38 0Z" fill="#f2ead8"/>
    <path d="M-33 -52 L33 -52 L31 -104 L-31 -104Z" fill="#c65b3c"/>
    <path d="M-29 -156 L29 -156 L27 -208 L-27 -208Z" fill="#c65b3c"/>
    <rect x="-30" y="-296" width="60" height="38" rx="6" fill="#2c355e" stroke="#1c2233" stroke-width="2"/>
    ${lit
      ? `<circle cx="0" cy="-277" r="13" fill="#ffe9a0"/><polygon points="60,-290 260,-330 260,-224 60,-264" fill="#ffe9a0" opacity=".28"/><polygon points="-60,-290 -260,-330 -260,-224 -60,-264" fill="#ffe9a0" opacity=".16"/>`
      : `<circle cx="0" cy="-277" r="12" fill="#3a4468" stroke="#8a8f96" stroke-width="1.5"/>`}
    <polygon points="-34,-296 34,-296 22,-312 -22,-312" fill="#1c2233"/>
    <rect x="-4" y="-310" width="8" height="12" fill="#1c2233"/>
    <rect x="-20" y="-150" width="12" height="18" rx="5" fill="#2c355e"/>
    <rect x="8" y="-96" width="12" height="18" rx="5" fill="#2c355e"/>
    <rect x="-20" y="-44" width="12" height="18" rx="5" fill="#2c355e"/>
  </g>`;
}

function ship(x, y, scale, lit) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" opacity=".9">
    <path d="M-46 0 L46 0 L34 16 L-34 16Z" fill="#1c2233"/>
    <line x1="0" y1="0" x2="0" y2="-42" stroke="#1c2233" stroke-width="3"/>
    <polygon points="0,-42 26,-14 0,-14" fill="#d8d3c8"/>
    ${lit ? '<circle cx="-30" cy="-4" r="2.5" fill="#ffe9a0"/><circle cx="10" cy="-4" r="2.5" fill="#ffe9a0"/>' : ''}
  </g>`;
}

function rocks() {
  return `<g fill="#4a4550">
    <path d="M0 560 Q120 500 260 545 Q360 575 470 552 L470 632 L0 632Z"/>
    <path d="M820 575 Q950 520 1080 555 Q1180 580 1280 560 L1280 632 L820 632Z"/>
  </g><g fill="#5d5766">
    <path d="M60 585 Q140 555 220 582 L220 632 L60 632Z"/>
    <path d="M980 590 Q1060 560 1140 588 L1140 632 L980 632Z"/>
  </g>`;
}

/* ---------------- the shore ---------------- */

function shoreSvg(state) {
  const lit = state.flags.lampOiled && state.flags.lensClean && state.flags.crankTurns >= 3;
  return `<svg viewBox="0 0 1280 632" preserveAspectRatio="xMidYMid slice" role="img"
    aria-label="A rocky shore at dusk: a striped lighthouse, a keeper's cottage, Old Tom fishing, and a ship in the fog">
    ${skyDefs('sh')}
    <rect width="1280" height="420" fill="url(#sh-sky)"/>
    <circle cx="1060" cy="90" r="70" fill="url(#sh-moon)"/><circle cx="1060" cy="90" r="34" fill="#f6e7b2"/>
    ${stars()}${gulls(300, 90, 1)}${gulls(700, 60, .8)}
    <ellipse cx="300" cy="150" rx="180" ry="26" fill="#fff" opacity=".12"/>
    <ellipse cx="900" cy="120" rx="220" ry="30" fill="#fff" opacity=".1"/>
    <rect y="380" width="1280" height="252" fill="url(#sh-sea)"/>
    <path d="M640 400 Q760 388 880 400 T1120 400 T1360 400" stroke="#7fa8b5" stroke-width="3" fill="none" opacity=".7"/>
    <path d="M700 450 Q820 438 940 450 T1180 450" stroke="#7fa8b5" stroke-width="2.5" fill="none" opacity=".5"/>
    <ellipse cx="640" cy="405" rx="640" ry="26" fill="#e8d9c0" opacity=".16"/>
    ${ship(880, 392, 1.15, lit)}
    <path d="M0 470 Q300 440 640 465 Q980 490 1280 460 L1280 632 L0 632Z" fill="#3d3a44"/>
    ${lighthouse(300, 560, 1.15, lit)}
    <g>
      <rect x="392" y="470" width="150" height="92" fill="#7a5a3c" stroke="#543d28" stroke-width="3"/>
      <polygon points="380,472 467,420 554,472" fill="#5a4632" stroke="#3a2c1e" stroke-width="3"/>
      <rect x="452" y="505" width="30" height="57" fill="#3a2c1e" stroke="#f4b942" stroke-width="2"/>
      <circle cx="486" cy="535" r="3" fill="#f4b942"/>
      <rect x="404" y="490" width="26" height="26" fill="#ffe9a0" opacity=".85" stroke="#3a2c1e" stroke-width="2"/>
      <rect x="512" y="490" width="26" height="26" fill="#ffe9a0" opacity=".7" stroke="#3a2c1e" stroke-width="2"/>
      <rect x="442" y="562" width="50" height="10" rx="3" fill="#8a6a45" stroke="#543d28" stroke-width="2"/>
    </g>
    <g>
      <path d="M760 560 Q800 520 850 560 L850 600 L760 600Z" fill="#6b5a4a"/>
      <circle cx="806" cy="512" r="12" fill="#f2f2f2"/>
      <circle cx="802" cy="510" r="1.8" fill="#1c2233"/>
      <path d="M814 510 L822 514 L814 517Z" fill="#f4b942"/>
      <path d="M794 520 Q806 530 818 520" stroke="#d8d3c8" stroke-width="3" fill="none"/>
    </g>
    ${oldTom(1000, 470, 1.05)}
    ${keeper(620, 480, 1)}
    <path d="M1040 600 Q1100 570 1160 598" stroke="#5d5766" stroke-width="4" fill="none" opacity=".8"/>
    ${rocks()}
    <text x="640" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-style="italic" fill="#f6ead2" opacity=".95">Grey Gull Rock — the last light before the open sea</text>
  </svg>`;
}

/* ---------------- the cottage ---------------- */

function cottageSvg(state) {
  const f = state.flags;
  return `<svg viewBox="0 0 1280 632" preserveAspectRatio="xMidYMid slice" role="img"
    aria-label="Inside the keeper's cottage: a desk with a diary, a shelf with an oil can, a cold fireplace and stairs up">
    <defs>
      <linearGradient id="co-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6b4a2f"/><stop offset="1" stop-color="#4a3220"/>
      </linearGradient>
      <linearGradient id="co-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5a4028"/><stop offset="1" stop-color="#3a2817"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="470" fill="url(#co-wall)"/>
    <rect y="470" width="1280" height="162" fill="url(#co-floor)"/>
    <path d="M0 470 L1280 470" stroke="#2e1f12" stroke-width="4"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${i * 165}" y1="470" x2="${i * 165 - 30}" y2="632" stroke="#2e1f12" stroke-width="2" opacity=".5"/>`).join('')}
    <g>
      <rect x="60" y="90" width="210" height="170" fill="#1d2440" stroke="#8a6a45" stroke-width="8"/>
      <rect x="76" y="106" width="178" height="138" fill="#2c355e"/>
      <circle cx="225" cy="140" r="22" fill="#f6e7b2" opacity=".9"/>
      <path d="M76 210 Q140 190 190 208 T254 206" stroke="#7fa8b5" stroke-width="3" fill="none"/>
      <path d="M76 228 Q150 214 254 226" stroke="#7fa8b5" stroke-width="2" fill="none" opacity=".7"/>
      <line x1="165" y1="106" x2="165" y2="244" stroke="#8a6a45" stroke-width="4"/>
      <line x1="76" y1="175" x2="254" y2="175" stroke="#8a6a45" stroke-width="4"/>
    </g>
    <g>
      <rect x="90" y="320" width="80" height="150" fill="#3a2c1e" stroke="#f4b942" stroke-width="2"/>
      <circle cx="152" cy="400" r="4" fill="#f4b942"/>
      <text x="130" y="500" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#c9b896">out to the shore</text>
    </g>
    <g>
      <rect x="330" y="330" width="90" height="140" fill="#3a2c1e"/>
      <rect x="318" y="316" width="114" height="18" rx="4" fill="#5a4632"/>
      <path d="M345 360 Q375 300 405 360Z" fill="#1c2233"/>
      <path d="M360 360 Q375 330 390 360Z" fill="#c65b3c" opacity=".25"/>
      <text x="375" y="455" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#8a8f96">cold hearth</text>
    </g>
    <g>
      <rect x="500" y="330" width="300" height="22" rx="6" fill="#5a4028" stroke="#3a2817" stroke-width="3"/>
      <rect x="516" y="352" width="14" height="118" fill="#4a3220"/>
      <rect x="770" y="352" width="14" height="118" fill="#4a3220"/>
      <g transform="translate(560 285)">
        <rect x="-28" y="-14" width="56" height="20" rx="4" fill="#7a4a2e" stroke="#543d28" stroke-width="2"/>
        <rect x="-22" y="6" width="44" height="12" rx="3" fill="#f2ead8"/>
        <path d="M-28 -4 L28 -4" stroke="#543d28" stroke-width="1.5"/>
        <path d="M-28 4 L28 4" stroke="#543d28" stroke-width="1.5"/>
      </g>
      ${f.oilTaken ? '' : `<g transform="translate(700 292)">
        <rect x="-16" y="-18" width="34" height="30" rx="5" fill="#8a8f96" stroke="#5d5766" stroke-width="2"/>
        <rect x="14" y="-26" width="16" height="8" rx="2" fill="#5d5766"/>
        <path d="M18 -22 L32 -12" stroke="#8a8f96" stroke-width="4" stroke-linecap="round"/>
        <circle cx="0" cy="-2" r="6" fill="#f4b942"/>
      </g>`}
      ${f.clothTaken ? '' : `<g transform="translate(760 270)">
        <path d="M-16 -12 Q0 -22 16 -12 L14 14 Q0 20 -14 14Z" fill="#f2ead8" stroke="#c9b896" stroke-width="2"/>
        <path d="M-10 -6 L10 8 M10 -6 L-10 8" stroke="#c9b896" stroke-width="1.5"/>
      </g>`}
      <text x="650" y="310" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#c9b896">shelf — oil &amp; cloth</text>
    </g>
    <g>
      <rect x="880" y="120" width="180" height="130" rx="8" fill="#8a6a45" stroke="#543d28" stroke-width="3"/>
      <rect x="896" y="136" width="148" height="98" rx="4" fill="#f2ead8"/>
      <text x="970" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#4a3220">GREY GULL LIGHT</text>
      <text x="970" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#4a3220">raised 1897</text>
      <text x="970" y="206" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-style="italic" fill="#6b4a2f">“the lamp eats, the lens sees”</text>
    </g>
    <g>
      <rect x="880" y="330" width="220" height="140" rx="8" fill="#7a5a3c" stroke="#543d28" stroke-width="3"/>
      <rect x="896" y="330" width="188" height="14" rx="4" fill="#543d28"/>
      <circle cx="990" cy="337" r="4" fill="#f4b942"/>
      <rect x="880" y="352" width="220" height="118" rx="6" fill="#5a4028" stroke="#543d28" stroke-width="2"/>
      <line x1="990" y1="352" x2="990" y2="470" stroke="#543d28" stroke-width="3"/>
      ${f.cabinetOpen ? '<rect x="900" y="366" width="80" height="46" rx="4" fill="#2c355e"/>' : ''}
      <text x="990" y="500" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#c9b896">${f.cabinetOpen ? 'cabinet — open' : 'locked cabinet — a brass dial'}</text>
    </g>
    <g>
      <path d="M1080 470 L1240 470 L1240 632 L1080 632Z" fill="#2e1f12"/>
      <path d="M1100 470 L1100 632 M1140 470 L1140 632 M1180 470 L1180 632 M1220 470 L1220 632" stroke="#5a4028" stroke-width="6"/>
      <text x="1160" y="60" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#c9b896">spiral stair — up to the lamp</text>
      <path d="M1140 90 L1160 70 L1180 90" stroke="#f4b942" stroke-width="3" fill="none"/>
    </g>
    <ellipse cx="640" cy="560" rx="240" ry="26" fill="#7a2e2e" opacity=".55"/>
    <ellipse cx="640" cy="560" rx="180" ry="18" fill="#a04a3a" opacity=".5"/>
    ${keeper(450, 470, 1)}
    <text x="640" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-style="italic" fill="#f6ead2" opacity=".95">The keeper's cottage — Marlow's things, left in a hurry</text>
  </svg>`;
}

/* ---------------- the lamp room ---------------- */

function lampSvg(state) {
  const f = state.flags;
  const lit = f.lampOiled && f.lensClean && f.crankTurns >= 3;
  return `<svg viewBox="0 0 1280 632" preserveAspectRatio="xMidYMid slice" role="img"
    aria-label="The lamp room at the top of the lighthouse: a great brass lamp, a crank, a locked cabinet and the sea beyond the glass">
    <defs>
      <radialGradient id="lm-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lm-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2c355e"/><stop offset="1" stop-color="#1d2440"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="632" fill="url(#lm-wall)"/>
    ${lit ? `<circle cx="640" cy="250" r="330" fill="url(#lm-glow)"/><polygon points="700,240 1280,120 1280,360 700,260" fill="#ffe9a0" opacity=".22"/>` : ''}
    <g>
      <path d="M60 60 Q640 -20 1220 60 L1220 632 L60 632Z" fill="#232a44"/>
      <path d="M60 60 Q640 -20 1220 60" stroke="#f4b942" stroke-width="4" fill="none"/>
      ${[140, 320, 500, 680, 860, 1040].map((x) => `<line x1="${x}" y1="${x < 500 ? 62 : 58}" x2="${x}" y2="560" stroke="#f4b942" stroke-width="3" opacity=".35"/>`).join('')}
    </g>
    <g>
      <rect x="80" y="120" width="240" height="180" rx="10" fill="#0e1430" stroke="#8a6a45" stroke-width="6"/>
      <rect x="96" y="136" width="208" height="148" fill="#2c355e"/>
      <circle cx="270" cy="170" r="18" fill="#f6e7b2" opacity=".9"/>
      <path d="M96 240 Q160 226 220 238 T304 236" stroke="#7fa8b5" stroke-width="3" fill="none"/>
      ${ship(210, 232, .9, lit)}
      <text x="200" y="320" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#c9b896">the ship — still out there, waiting for the light</text>
    </g>
    <g>
      <ellipse cx="640" cy="560" rx="180" ry="16" fill="#000" opacity=".4"/>
      <rect x="590" y="470" width="100" height="80" rx="8" fill="#5a4632" stroke="#3a2c1e" stroke-width="3"/>
      <rect x="570" y="300" width="140" height="170" rx="10" fill="#8a6a45" stroke="#5a4632" stroke-width="3"/>
      ${f.lensClean
        ? `<rect x="584" y="316" width="112" height="138" rx="6" fill="#cfe4ee" opacity=".85"/>`
        : `<rect x="584" y="316" width="112" height="138" rx="6" fill="#5d5766" opacity=".9"/><path d="M596 340 L660 430 M660 340 L596 430" stroke="#3a3444" stroke-width="8" opacity=".6"/>`}
      <line x1="640" y1="300" x2="640" y2="454" stroke="#5a4632" stroke-width="4"/>
      <line x1="570" y1="377" x2="710" y2="377" stroke="#5a4632" stroke-width="4"/>
      ${lit
        ? `<circle cx="640" cy="377" r="34" fill="#ffe9a0"/><circle cx="640" cy="377" r="52" fill="#ffe9a0" opacity=".3"/>`
        : `<circle cx="640" cy="377" r="22" fill="#3a3444" stroke="#8a8f96" stroke-width="2"/>`}
      <polygon points="570,300 710,300 680,270 610,270" fill="#5a4632"/>
      <text x="640" y="600" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#c9b896">${lit ? 'the lamp burns — the beam is turning' : f.lampOiled ? 'the lamp is oiled — the lens is next' : 'the great lamp — dark, and thirsty for oil'}</text>
    </g>
    <g transform="translate(920 430)">
      <circle cx="0" cy="0" r="52" fill="none" stroke="#8a6a45" stroke-width="10"/>
      <circle cx="0" cy="0" r="10" fill="#5a4632"/>
      <line x1="0" y1="0" x2="0" y2="-52" stroke="#8a6a45" stroke-width="8" stroke-linecap="round" transform="rotate(${f.crankTurns * 120})"/>
      <line x1="0" y1="0" x2="38" y2="36" stroke="#8a6a45" stroke-width="8" stroke-linecap="round" transform="rotate(${f.crankTurns * 120})"/>
      <text x="0" y="84" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#c9b896">crank — ${f.crankTurns >= 3 ? 'three turns, done' : `${f.crankTurns} of 3 turns`}</text>
    </g>
    <g>
      <rect x="1050" y="330" width="170" height="140" rx="8" fill="#7a5a3c" stroke="#543d28" stroke-width="3"/>
      <circle cx="1135" cy="400" r="16" fill="#2c355e" stroke="#f4b942" stroke-width="3"/>
      ${f.cabinetOpen ? '<text x="1135" y="404" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#f4b942">1897 ✓</text>' : '<text x="1135" y="404" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#c9b896">1 8 9 7</text>'}
      <text x="1135" y="500" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#c9b896">${f.cabinetOpen ? 'cabinet — open' : 'brass cabinet — a four-number dial'}</text>
    </g>
    <g>
      <path d="M60 470 L200 470 L200 632 L60 632Z" fill="#2e1f12"/>
      <path d="M90 470 L90 632 M130 470 L130 632 M170 470 L170 632" stroke="#5a4028" stroke-width="6"/>
      <text x="130" y="450" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#c9b896">down</text>
    </g>
    ${keeper(420, 470, 1, lit)}
    <text x="640" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-style="italic" fill="#f6ead2" opacity=".95">The lamp room — everything Marlow taught you, all at once</text>
  </svg>`;
}

/* ---------------- hotspots ---------------- */

export const HOTSPOTS = {
  [SCENE_SHORE]: [
    { id: 'door', x: 34.8, y: 79, w: 3.8, h: 9.5, label: 'Cottage door' },
    { id: 'mat', x: 34.3, y: 88.5, w: 4.5, h: 3, label: 'Doormat' },
    { id: 'tom', x: 75.5, y: 64, w: 7.5, h: 26, label: 'Talk to Old Tom' },
    { id: 'gull', x: 59, y: 79, w: 7.5, h: 15, label: 'Gull on the rock' },
    { id: 'lighthouse', x: 19.5, y: 30, w: 8, h: 58, label: 'The lighthouse' },
    { id: 'ship', x: 64, y: 53, w: 10, h: 12, label: 'Ship in the fog' },
  ],
  [SCENE_COTTAGE]: [
    { id: 'diary', x: 40.5, y: 40, w: 7.5, h: 8, label: "Marlow's diary" },
    { id: 'oil', x: 52.5, y: 42, w: 6, h: 8, label: 'Oil can' },
    { id: 'cloth', x: 58, y: 39, w: 4.5, h: 8, label: 'Soft cloth' },
    { id: 'plaque', x: 68.5, y: 18, w: 14.5, h: 21, label: 'Brass plaque' },
    { id: 'fireplace', x: 25.5, y: 50, w: 9, h: 24, label: 'Cold fireplace' },
    { id: 'stairs', x: 84, y: 72, w: 13, h: 27, label: 'Spiral stair — up' },
    { id: 'exit', x: 6.5, y: 49, w: 7.5, h: 26, label: 'Door — back outside' },
  ],
  [SCENE_LAMP]: [
    { id: 'lamp', x: 44.5, y: 42, w: 11, h: 5.5, label: 'The great lamp' },
    { id: 'lamp', x: 46, y: 74, w: 8, h: 13, label: 'The great lamp' },
    { id: 'lens', x: 45.6, y: 50, w: 8.8, h: 21.5, label: 'Lamp lens' },
    { id: 'crank', x: 68, y: 60, w: 9, h: 18, label: 'Crank wheel' },
    { id: 'cabinet', x: 82, y: 50, w: 13.5, h: 23, label: 'Brass cabinet' },
    { id: 'window', x: 6, y: 18, w: 19, h: 29, label: 'Window — the ship' },
    { id: 'down', x: 4.5, y: 72, w: 11, h: 26, label: 'Stairs — down' },
  ],
};

/** The painted scene for `sceneId`, given the game state. */
export function sceneSvg(state, sceneId) {
  if (sceneId === SCENE_COTTAGE) return cottageSvg(state);
  if (sceneId === SCENE_LAMP) return lampSvg(state);
  return shoreSvg(state);
}

/* ---------------- inventory icons & faces ---------------- */

export function itemIcon(item) {
  const icons = {
    key: `<svg viewBox="0 0 48 48"><circle cx="16" cy="24" r="9" fill="none" stroke="#f4b942" stroke-width="4"/><line x1="24" y1="24" x2="42" y2="24" stroke="#f4b942" stroke-width="4" stroke-linecap="round"/><line x1="36" y1="24" x2="36" y2="32" stroke="#f4b942" stroke-width="4" stroke-linecap="round"/><line x1="42" y1="24" x2="42" y2="30" stroke="#f4b942" stroke-width="4" stroke-linecap="round"/></svg>`,
    oil: `<svg viewBox="0 0 48 48"><rect x="10" y="18" width="24" height="22" rx="5" fill="#8a8f96" stroke="#5d5766" stroke-width="2"/><rect x="32" y="10" width="10" height="8" rx="2" fill="#5d5766"/><path d="M36 14 L44 20" stroke="#8a8f96" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="29" r="5" fill="#f4b942"/></svg>`,
    cloth: `<svg viewBox="0 0 48 48"><path d="M10 14 Q24 6 38 14 L36 36 Q24 42 12 36Z" fill="#f2ead8" stroke="#c9b896" stroke-width="2"/><path d="M16 20 L32 32 M32 20 L16 32" stroke="#c9b896" stroke-width="1.5"/></svg>`,
    diary: `<svg viewBox="0 0 48 48"><rect x="10" y="8" width="28" height="32" rx="4" fill="#7a4a2e" stroke="#543d28" stroke-width="2"/><rect x="16" y="14" width="16" height="20" rx="2" fill="#f2ead8"/><path d="M19 20 H29 M19 25 H29 M19 30 H26" stroke="#4a3220" stroke-width="1.5"/></svg>`,
    striker: `<svg viewBox="0 0 48 48"><path d="M14 10 L26 24 L18 24 L32 38 L16 22 L24 22Z" fill="#ffd97a" stroke="#f4b942" stroke-width="2"/><circle cx="34" cy="34" r="6" fill="none" stroke="#8a8f96" stroke-width="3"/></svg>`,
  };
  return icons[item] ?? '';
}

/** Small round portraits for the dialogue bar. */
export function faceSvg(who) {
  if (who === 'tom') {
    return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#3d5a78"/><circle cx="32" cy="30" r="14" fill="#e8b98d"/><path d="M20 28 Q32 48 44 28 L44 34 Q32 50 20 34Z" fill="#d8d3c8"/><path d="M18 22 Q32 8 46 22 L44 16 Q32 6 20 16Z" fill="#5a4632"/><circle cx="27" cy="29" r="1.8" fill="#1c2233"/><circle cx="37" cy="29" r="1.8" fill="#1c2233"/></svg>`;
  }
  if (who === 'gull') {
    return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#7fa8b5"/><circle cx="32" cy="32" r="13" fill="#f2f2f2"/><circle cx="28" cy="30" r="1.8" fill="#1c2233"/><path d="M42 30 L50 33 L42 36Z" fill="#f4b942"/></svg>`;
  }
  if (who === 'keeper') {
    return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#2c355e"/><circle cx="32" cy="32" r="13" fill="#f2c79b"/><path d="M19 30 Q32 12 45 30 L43 25 Q32 14 21 25Z" fill="#f4b942"/><circle cx="27" cy="31" r="1.8" fill="#1c2233"/><circle cx="37" cy="31" r="1.8" fill="#1c2233"/></svg>`;
  }
  return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#232a44"/><rect x="26" y="18" width="12" height="18" rx="3" fill="#2c355e" stroke="#f4b942" stroke-width="2"/><circle cx="32" cy="27" r="4" fill="#ffe9a0"/></svg>`;
}
