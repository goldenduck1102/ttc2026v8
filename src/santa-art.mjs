/* Hand-drawn SVG art for the Santa CTA scenes. Colours follow tokens.css. */

const RED = '#b5202b', RED_D = '#7e121b', RED_DD = '#5a0f15', FUR = '#fbf6ec', FUR_S = '#e6d6bb';
const SKIN = '#f2c4a0', GOLD = '#e4c68c', GOLD_D = '#c79a4b', GOLD_L = '#f8e1ac', INK = '#2a1512';

/* Head in a 120×120 box. Hooks: .santa-eyes, .santa-eye-wink (screen-right eye), .santa-mouth, .santa-pompom */
export const HEAD_PARTS = `
  <path d="M26 52C28 26 48 10 72 12c16 1 28 10 34 22-8-2-16 0-20 6 6 4 8 8 10 12Z" fill="${RED}"/>
  <path d="M72 12c16 1 28 10 34 22-8-2-16 0-20 6-4-14-8-22-14-28Z" fill="${RED_D}" opacity=".6"/>
  <path d="M40 30c8-10 20-14 30-13" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25" fill="none"/>
  <g class="santa-pompom"><circle cx="106" cy="37" r="9.5" fill="${FUR}"/><circle cx="102.5" cy="33.5" r="3.4" fill="#fff"/><circle cx="109" cy="41" r="3" fill="${FUR_S}"/></g>
  <ellipse cx="60" cy="72" rx="24" ry="19" fill="${SKIN}"/>
  <path d="M30 72c-4 18 6 40 30 44 24-4 34-26 30-44-6 8-16 12-30 12s-24-4-30-12Z" fill="${FUR}"/>
  <path d="M38 92c6 10 14 16 22 18m22-18c-6 10-14 16-22 18M46 100c4 4 9 7 14 8" fill="none" stroke="${FUR_S}" stroke-width="2" stroke-linecap="round"/>
  <ellipse class="santa-mouth" cx="60" cy="86" rx="4.4" ry="2.6" fill="#8a2a2a"/>
  <path d="M60 79c-6-6-18-4-21 4 9 2 17 0 21-4Zm0 0c6-6 18-4 21 4-9 2-17 0-21-4Z" fill="#fffaf0" stroke="${FUR_S}" stroke-width="1"/>
  <circle cx="44" cy="76" r="5.5" fill="#e8897a" opacity=".55"/><circle cx="76" cy="76" r="5.5" fill="#e8897a" opacity=".55"/>
  <g class="santa-eyes">
    <g class="santa-eye"><ellipse cx="51" cy="67" rx="2.9" ry="3.7" fill="${INK}"/><circle cx="52.1" cy="65.6" r="1.1" fill="#fff"/></g>
    <g class="santa-eye santa-eye-wink"><ellipse cx="69" cy="67" rx="2.9" ry="3.7" fill="${INK}"/><circle cx="70.1" cy="65.6" r="1.1" fill="#fff"/></g>
  </g>
  <path d="M45 60q6-4.5 12 0m6 0q6-4.5 12 0" fill="none" stroke="${FUR}" stroke-width="3.8" stroke-linecap="round"/>
  <circle cx="60" cy="75" r="5.2" fill="#e59a82"/><circle cx="58.4" cy="73.4" r="1.7" fill="#fff" opacity=".55"/>
  <rect x="19" y="45" width="84" height="16" rx="8" fill="${FUR}"/>
  <g fill="${FUR}"><circle cx="24" cy="53" r="7"/><circle cx="38" cy="47" r="5"/><circle cx="56" cy="46" r="5"/><circle cx="74" cy="46" r="5"/><circle cx="92" cy="47" r="5"/><circle cx="99" cy="54" r="6"/></g>
  <path d="M26 50h70" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/>
  <path d="M24 58h74" stroke="${FUR_S}" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;

export const HEAD = `<svg class="santa-head-svg" viewBox="0 0 120 120" aria-hidden="true">${HEAD_PARTS}</svg>`;

/* Mitten gripping an edge from above: fur cuff on top, fingers curling down. 36×44 */
export const MITTEN = `<svg viewBox="0 0 36 44" aria-hidden="true">
  <path d="M5 16c0-3 2-5 5-5h16c3 0 5 2 5 5v14c0 5-3 8-6 7-1 4-5 5-7 2-2 3-6 3-7-1-4 1-6-2-6-6Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.6"/>
  <path d="M12 30v6m6.5-6v7.5M25 30v6" stroke="${RED_DD}" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
  <path d="M9 18c1-2 3-3 5-3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35" fill="none"/>
  <rect x="2" y="2" width="32" height="12" rx="6" fill="${FUR}" stroke="${FUR_S}" stroke-width="1"/>
</svg>`;

/* Arm reaching in from the right, holding a gold arrow disc at its left end. 230×64, disc centre (18,32). */
export const ARM_ARROW = `<svg viewBox="0 0 230 64" aria-hidden="true">
  <path d="M70 16h160v32H70Z" fill="${RED}"/><path d="M70 38h160v10H70Z" fill="${RED_D}" opacity=".5"/>
  <path d="M90 22h140" stroke="#fff" stroke-width="3" opacity=".18"/>
  <rect x="54" y="10" width="22" height="44" rx="10" fill="${FUR}" stroke="${FUR_S}"/>
  <g class="arm-disc"><circle cx="18" cy="32" r="16" fill="${GOLD}" stroke="${GOLD_D}" stroke-width="1.5"/><path d="M11 32h14m-5-5 5 5-5 5" fill="none" stroke="#68171d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path d="M58 22c-8-6-22-6-28 2-4 5-4 11 0 16 6 8 20 8 28 2Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.6"/>
  <ellipse cx="38" cy="18" rx="6.5" ry="8.5" transform="rotate(-30 38 18)" fill="${RED}" stroke="${RED_DD}" stroke-width="1.6"/>
  <path d="M36 28h10M35 34h10" stroke="${RED_DD}" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
</svg>`;

/* Arm hanging down from above, mitten at the bottom. 60×220, mitten tip (30,214). */
export const ARM_DOWN = `<svg viewBox="0 0 60 220" aria-hidden="true">
  <path d="M14 0h32v160H14Z" fill="${RED}"/><path d="M34 0h12v160H34Z" fill="${RED_D}" opacity=".5"/>
  <rect x="8" y="150" width="44" height="20" rx="10" fill="${FUR}" stroke="${FUR_S}"/>
  <path d="M12 172h36v22c0 10-8 20-18 20s-18-10-18-20Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.6"/>
  <ellipse cx="50" cy="184" rx="6" ry="9" transform="rotate(25 50 184)" fill="${RED}" stroke="${RED_DD}" stroke-width="1.6"/>
  <path d="M22 196v8m8-8v10m8-10v8" stroke="${RED_DD}" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
</svg>`;

/* Santa sitting on an edge (seat line y=104) in a 120×150 box. Hooks: .leg-l, .leg-r, .arm-pat */
export const SANTA_SITTING = `<svg viewBox="0 0 120 150" aria-hidden="true" overflow="visible">
  <g class="leg-l"><rect x="40" y="96" width="15" height="30" rx="6" fill="${RED_D}"/><path d="M36 122h22v8c0 4-3 6-7 6H32c-4 0-5-5-1-7Z" fill="${INK}"/><rect x="38" y="120" width="19" height="5" rx="2" fill="${FUR}"/></g>
  <g class="leg-r"><rect x="64" y="96" width="15" height="30" rx="6" fill="${RED_D}"/><path d="M62 122h22v8c0 4-3 6-7 6H58c-4 0-5-5-1-7Z" fill="${INK}"/><rect x="63" y="120" width="19" height="5" rx="2" fill="${FUR}"/></g>
  <path d="M26 84c0-20 14-34 34-34s34 14 34 34c0 12-6 20-12 22H38c-6-2-12-10-12-22Z" fill="${RED}"/>
  <path d="M60 50c20 0 34 14 34 34 0 12-6 20-12 22H64c8-14 8-40-4-56Z" fill="${RED_D}" opacity=".45"/>
  <rect x="55" y="52" width="10" height="54" rx="4" fill="${FUR}"/>
  <rect x="27" y="86" width="66" height="9" rx="3" fill="${INK}"/>
  <rect x="52" y="84" width="16" height="13" rx="2" fill="none" stroke="${GOLD}" stroke-width="3"/>
  <path d="M30 101h60" stroke="${FUR}" stroke-width="7" stroke-linecap="round"/>
  <g><path d="M32 66c-10 6-14 18-10 28" stroke="${RED}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="23" cy="97" r="7.5" fill="${RED}" stroke="${RED_DD}" stroke-width="1.4"/><path d="M17 90h12" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/></g>
  <g class="arm-pat"><path d="M88 66c10 6 14 18 10 28" stroke="${RED}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="97" cy="97" r="7.5" fill="${RED}" stroke="${RED_DD}" stroke-width="1.4"/><path d="M91 90h12" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/></g>
  <g transform="translate(24 -6) scale(.6)">${HEAD_PARTS}</g>
</svg>`;

/* Reindeer + sleigh + Santa flying left in a 380×140 box. Hooks: .rd-leg-f, .rd-leg-b, .sl-wave */
export const SLEIGH = `<svg viewBox="0 0 380 140" aria-hidden="true" overflow="visible">
  <defs><radialGradient id="rd-nose" r=".6"><stop offset="0" stop-color="#ff9a8a"/><stop offset=".5" stop-color="#e23b3b"/><stop offset="1" stop-color="#e23b3b" stop-opacity="0"/></radialGradient></defs>
  <path d="M96 64C130 74 170 80 214 78" stroke="${RED}" stroke-width="2.4" fill="none"/>
  <g fill="${GOLD}" stroke="${GOLD_D}"><circle cx="128" cy="72" r="3"/><circle cx="158" cy="77" r="3"/><circle cx="188" cy="79" r="3"/></g>
  <g class="rd">
    <g class="rd-leg-b"><path d="M98 70l14 18 10 4M92 72l6 22 10 4" stroke="#6b4329" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
    <path d="M44 56c4-12 22-16 42-14 16 1 26 10 24 22-2 10-14 14-30 13-18-1-38-8-36-21Z" fill="#8a5a3b"/>
    <path d="M52 66c10 6 30 8 46 6" stroke="#f1dcc0" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/>
    <path d="M108 56c6-4 10-2 12 2-4 0-8 2-12 2Z" fill="#8a5a3b"/>
    <g class="rd-leg-f"><path d="M54 68 40 82l-10 0M62 70l-8 18-10 2" stroke="#6b4329" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
    <path d="M50 54c-6-6-10-14-12-20" stroke="#8a5a3b" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="32" cy="32" rx="15" ry="10" transform="rotate(-12 32 32)" fill="#8a5a3b"/>
    <path d="M22 36c-6 0-10-2-10-6" stroke="#6b4329" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="33" r="12" fill="url(#rd-nose)" class="rd-glow"/><circle cx="16" cy="33" r="4.6" fill="#e23b3b"/><circle cx="14.6" cy="31.6" r="1.4" fill="#fff" opacity=".8"/>
    <circle cx="30" cy="28" r="2" fill="${INK}"/>
    <path d="M40 24c4-4 10-4 12 0-4 1-8 2-12 0Z" fill="#6b4329"/>
    <path d="M36 22c-2-10 2-16 8-20M40 12c4-2 8-2 10 0M36 22c-6-6-14-8-18-6M28 18c-2-4-2-8 0-10" stroke="#5c3a22" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M44 48c6 6 8 10 8 16" stroke="${RED}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="52" cy="66" r="4" fill="${GOLD}" stroke="${GOLD_D}"/>
  </g>
  <path d="M332 48c8-14 30-12 30 6 0 10-8 16-20 16h-14Z" fill="#4a1018"/>
  <rect x="330" y="30" width="16" height="16" rx="2" fill="${GOLD}" transform="rotate(-10 338 38)"/><rect x="346" y="34" width="14" height="14" rx="2" fill="#2f6b4a" transform="rotate(12 353 41)"/>
  <ellipse cx="292" cy="58" rx="28" ry="24" fill="${RED}"/>
  <g class="sl-wave"><path d="M276 54c-10-8-14-18-12-28" stroke="${RED}" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="264" cy="24" r="7" fill="${RED}" stroke="${RED_DD}" stroke-width="1.4"/><path d="M259 31h11" stroke="${FUR}" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(258 -10) scale(.58)">${HEAD_PARTS}</g>
  <path d="M220 62h104c20 0 30-16 28-32-1-8-10-9-12-2-1 12-6 18-16 20v42H232c-14 0-22-12-12-28Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.5"/>
  <path d="M232 70c20 6 50 6 84 0" stroke="${GOLD}" stroke-width="2.5" fill="none"/>
  <path d="M244 82c6-6 14-6 18 0s12 6 18 0 14-6 18 0" stroke="${GOLD_L}" stroke-width="2" fill="none" opacity=".9"/>
  <path d="M236 92v14M318 92v14" stroke="${GOLD_D}" stroke-width="4"/>
  <path d="M206 108h124c18 0 26-12 22-22" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M206 108c-14 0-18-12-8-16 6-2 10 4 6 8" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" fill="none"/>
</svg>`;

/* Vintage camera held up with two mittens. 96×70, flash centre (72,10). */
export const CAMERA = `<svg viewBox="0 0 96 70" aria-hidden="true" overflow="visible">
  <rect x="60" y="4" width="22" height="12" rx="3" fill="#3a2a22"/><rect x="63" y="6" width="16" height="7" rx="2" fill="#fff6d6" class="cam-bulb"/>
  <rect x="10" y="14" width="76" height="46" rx="8" fill="#3a2a22"/>
  <rect x="10" y="22" width="76" height="8" fill="${GOLD_D}"/>
  <rect x="16" y="9" width="14" height="7" rx="2" fill="${RED}"/>
  <circle cx="48" cy="39" r="17" fill="${GOLD}" stroke="${GOLD_D}" stroke-width="2"/>
  <circle cx="48" cy="39" r="12" fill="#1b1310"/><circle cx="48" cy="39" r="7" fill="#2f3a52"/>
  <circle cx="44" cy="35" r="3" fill="#fff" opacity=".7"/><circle cx="52" cy="43" r="1.5" fill="#fff" opacity=".4"/>
  <g><path d="M2 28c0-6 4-9 9-9h4v34h-4c-5 0-9-3-9-9Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.5"/><rect x="12" y="20" width="7" height="32" rx="3.5" fill="${FUR}"/></g>
  <g><path d="M94 28c0-6-4-9-9-9h-4v34h4c5 0 9-3 9-9Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.5"/><rect x="77" y="20" width="7" height="32" rx="3.5" fill="${FUR}"/></g>
</svg>`;

/* Polaroid with a tiny festive picture. 50×60 */
export const POLAROID = `<svg viewBox="0 0 50 60" aria-hidden="true"><rect width="50" height="60" rx="2" fill="#fffcf5"/><rect x="5" y="5" width="40" height="38" fill="#68171d"/><circle cx="25" cy="30" r="10" fill="${GOLD}" opacity=".35"/><path d="M25 12l9 22H16Z" fill="#2f6b4a"/><path d="M25 9c.4 2.4 2 4 4.4 4.4-2.4.4-4 2-4.4 4.4-.4-2.4-2-4-4.4-4.4 2.4-.4 4-2 4.4-4.4Z" fill="${GOLD_L}"/><rect x="22" y="34" width="6" height="5" fill="#5c3a22"/><text x="25" y="54" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="8" fill="#68171d">2026</text></svg>`;

/* Hand bell held by a mitten from above. 60×86, pivot at the handle (30,14). */
export const BELL = `<svg viewBox="0 0 60 86" aria-hidden="true" overflow="visible">
  <rect x="24" y="16" width="12" height="16" rx="4" fill="#5c3a22"/>
  <path d="M30 30c-14 0-20 12-20 26v8l-4 6h48l-4-6v-8c0-14-6-26-20-26Z" fill="${GOLD}" stroke="${GOLD_D}" stroke-width="1.6"/>
  <path d="M18 50c0-8 4-14 10-16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6" fill="none"/>
  <path d="M8 68h44" stroke="${GOLD_D}" stroke-width="3" stroke-linecap="round"/>
  <circle class="bell-clapper" cx="30" cy="76" r="6" fill="${GOLD_D}"/>
  <path d="M22 30c-6-4-10 2-4 4M38 30c6-4 10 2 4 4" stroke="${RED}" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M15 4c0-3 2-4 5-4h20c3 0 5 1 5 4v12c0 4-3 6-6 5-1 3-5 3-6 1-2 2-5 2-6-1-4 1-7-1-7-5Z" fill="${RED}" stroke="${RED_DD}" stroke-width="1.5"/>
</svg>`;

/* Small Santa hat for the header button. 60×50 */
export const HAT = `<svg viewBox="0 0 60 50" aria-hidden="true" overflow="visible">
  <path d="M8 38C10 18 22 4 36 4c10 0 16 6 18 14-6-2-10 0-12 4 4 4 5 10 5 16Z" fill="${RED}"/>
  <path d="M36 4c10 0 16 6 18 14-6-2-10 0-12 4-1-8-3-14-6-18Z" fill="${RED_D}" opacity=".55"/>
  <g class="hat-pompom"><circle cx="54" cy="20" r="6.5" fill="${FUR}"/><circle cx="52" cy="18" r="2.2" fill="#fff"/></g>
  <rect x="3" y="34" width="50" height="12" rx="6" fill="${FUR}"/><path d="M8 38h40" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
</svg>`;

export const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0Z"/></svg>';
export const SNOWFLAKE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2.5L15 4M9 20l3-2.5 3 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
export const BOW = `<svg viewBox="0 0 70 44" aria-hidden="true"><path d="M35 22C24 4 6 4 6 16s18 10 29 6Zm0 0c11-18 29-18 29-6s-18 10-29 6Z" fill="${GOLD}" stroke="${GOLD_D}" stroke-width="1.6"/><path d="M33 24l-12 18 8-1 4 3Zm4 0 12 18-8-1-4 3Z" fill="${GOLD_D}"/><circle cx="35" cy="22" r="6" fill="${GOLD_L}" stroke="${GOLD_D}" stroke-width="1.4"/><path d="M14 12c4-3 9-3 13 1" stroke="#fff" stroke-width="2" opacity=".55" fill="none" stroke-linecap="round"/></svg>`;
