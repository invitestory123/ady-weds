/**
 * Procedural SVG artwork builders for Ivory Elegance:
 * - Chandelier-lit grand ballroom hall
 * - Neoclassical columns, marble floor, brass candle lanterns & floral garlands
 * - Symmetric 3D wrought-iron filigree gates & champagne satin ribbon bow
 * - Royal burgundy & antique gold card filigree frame + responsive heart clip-path
 */
(function (global) {
  "use strict";

  function buildRoseCluster(cx, cy, scale, seed) {
    const s = scale || 1;
    const petals = [
      { dx: 0, dy: 0, r: 10, fill: "#fffaf0", stroke: "#d9c49e" },
      { dx: -9, dy: 4, r: 8, fill: "#f7ecd9", stroke: "#d4bd95" },
      { dx: 9, dy: 3, r: 8.5, fill: "#fdf6e8", stroke: "#d4bd95" },
      { dx: -4, dy: -7, r: 7.5, fill: "#f9efdd", stroke: "#d4bd95" },
      { dx: 5, dy: -6, r: 7, fill: "#fffbf3", stroke: "#d9c49e" },
    ];
    let svg = `<g transform="translate(${cx},${cy}) scale(${s})">`;
    // Soft sage foliage leaves
    svg += `
      <ellipse cx="-12" cy="6" rx="9" ry="4.5" transform="rotate(-28 -12 6)" fill="#58674b" opacity="0.85"/>
      <ellipse cx="13" cy="6" rx="9" ry="4.5" transform="rotate(26 13 6)" fill="#4e5d42" opacity="0.85"/>
      <ellipse cx="0" cy="-10" rx="7" ry="4" fill="#637254" opacity="0.78"/>
    `;
    petals.forEach((p, idx) => {
      const rot = (seed * 27 + idx * 38) % 360;
      svg += `
        <g transform="translate(${p.dx},${p.dy}) rotate(${rot})">
          <circle r="${p.r}" fill="${p.fill}" stroke="${p.stroke}" stroke-width="0.6"/>
          <path d="M-${p.r * 0.55},0 A${p.r * 0.55},${p.r * 0.45} 0 1,1 ${p.r * 0.45},-${p.r * 0.2}" fill="none" stroke="${p.stroke}" stroke-width="0.75"/>
          <path d="M-${p.r * 0.25},-${p.r * 0.1} A${p.r * 0.3},${p.r * 0.25} 0 1,1 ${p.r * 0.22},${p.r * 0.15}" fill="none" stroke="#c8ad7f" stroke-width="0.7"/>
        </g>
      `;
    });
    // Baby's breath accents
    svg += `
      <circle cx="-15" cy="-5" r="1.6" fill="#fffdf8" opacity="0.9"/>
      <circle cx="-18" cy="-1" r="1.3" fill="#fffdf8" opacity="0.85"/>
      <circle cx="15" cy="-4" r="1.5" fill="#fffdf8" opacity="0.9"/>
      <circle cx="18" cy="1" r="1.2" fill="#fffdf8" opacity="0.85"/>
    </g>`;
    return svg;
  }

  function buildWisteriaStrand(x, y, len) {
    let svg = `<g transform="translate(${x},${y})">`;
    const count = Math.max(4, Math.floor(len / 8));
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const r = (1 - t * 0.65) * 4.4;
      const bx = Math.sin(i * 1.4) * 2.5;
      const by = i * 7.5;
      const shade = i % 2 === 0 ? "#fff9ed" : "#efe2ca";
      svg += `<ellipse cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" rx="${(r * 0.9).toFixed(1)}" ry="${(r * 1.25).toFixed(1)}" fill="${shade}" opacity="${(0.92 - t * 0.25).toFixed(2)}"/>`;
    }
    svg += `</g>`;
    return svg;
  }

  function buildLantern(x, y, scale) {
    const s = scale || 1;
    return `
      <g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="0" cy="4" rx="18" ry="20" fill="url(#warmLanternGlow)" opacity="0.85"/>
        <path d="M-9,-14 L9,-14 L12,-8 L-12,-8 Z" fill="#9a7228" stroke="#e5c158" stroke-width="0.8"/>
        <path d="M-4,-18 C-4,-22 4,-22 4,-18" fill="none" stroke="#e5c158" stroke-width="1.2"/>
        <rect x="-10" y="-8" width="20" height="28" rx="1.5" fill="rgba(255,244,208,0.18)" stroke="#caa046" stroke-width="1.2"/>
        <line x1="-3" y1="-8" x2="-3" y2="20" stroke="#caa046" stroke-width="0.7" opacity="0.8"/>
        <line x1="3" y1="-8" x2="3" y2="20" stroke="#caa046" stroke-width="0.7" opacity="0.8"/>
        <rect x="-4" y="6" width="8" height="13" rx="1" fill="#fff6df"/>
        <ellipse cx="0" cy="3" rx="2.6" ry="4.5" fill="#fffef2"/>
        <ellipse cx="0" cy="4" rx="4.5" ry="6" fill="#ffbe4f" opacity="0.5"/>
        <rect x="-12" y="20" width="24" height="4" rx="1" fill="#8b6622" stroke="#e5c158" stroke-width="0.7"/>
      </g>
    `;
  }

  function buildGateScrollwork(side) {
    // 140x460 wing; mirror right side around x=70
    const mirror = side === "right" ? `transform="translate(140,0) scale(-1,1)"` : "";
    let bars = "";
    for (let x = 22; x <= 118; x += 24) {
      bars += `<line x1="${x}" y1="22" x2="${x}" y2="438" stroke="url(#ironIvoryGrad)" stroke-width="2.2"/>`;
    }
    const scrollRows = [80, 165, 295, 385].map((y, idx) => `
      <g transform="translate(70,${y})">
        <path d="M-48,0 C-48,-24 -16,-28 -8,-8 C-3,4 -16,14 -24,6 C-30,0 -24,-10 -15,-8" fill="none" stroke="url(#ironIvoryGrad)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M48,0 C48,-24 16,-28 8,-8 C3,4 16,14 24,6 C30,0 24,-10 15,-8" fill="none" stroke="url(#ironIvoryGrad)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M-48,0 C-48,24 -16,28 -8,8 C-3,-4 -16,-14 -24,-6" fill="none" stroke="url(#ironGoldTrim)" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M48,0 C48,24 16,28 8,8 C3,-4 16,-14 24,-6" fill="none" stroke="url(#ironGoldTrim)" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="${idx % 2 === 0 ? 7 : 5.5}" fill="none" stroke="url(#ironGoldTrim)" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="2.2" fill="#fff5df"/>
      </g>
    `).join("");

    return `
      <svg viewBox="0 0 140 460" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ironIvoryGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffdf8"/>
            <stop offset="50%" stop-color="#efe3c8"/>
            <stop offset="100%" stop-color="#c9b285"/>
          </linearGradient>
          <linearGradient id="ironGoldTrim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff4d0"/>
            <stop offset="55%" stop-color="#dfbd6e"/>
            <stop offset="100%" stop-color="#a77d24"/>
          </linearGradient>
        </defs>
        <g ${mirror}>
          <!-- Subtle warm glass backing tint -->
          <rect x="4" y="6" width="132" height="448" rx="4" fill="rgba(255, 245, 220, 0.08)" stroke="url(#ironIvoryGrad)" stroke-width="4.5"/>
          <rect x="11" y="14" width="118" height="432" rx="2" fill="none" stroke="url(#ironGoldTrim)" stroke-width="1.4"/>
          ${bars}
          <!-- Center ornate vertical medallion crest -->
          <path d="M22,22 C45,4 95,4 118,22" fill="none" stroke="url(#ironGoldTrim)" stroke-width="2.2"/>
          <path d="M22,438 C45,420 95,420 118,438" fill="none" stroke="url(#ironGoldTrim)" stroke-width="2.2"/>
          ${scrollRows}
          <!-- Vertical brass finial detail -->
          <line x1="70" y1="24" x2="70" y2="436" stroke="url(#ironGoldTrim)" stroke-width="2.4"/>
          <path d="M64,195 L70,183 L76,195 L70,204 Z" fill="url(#ironGoldTrim)"/>
          <path d="M64,265 L70,253 L76,265 L70,274 Z" fill="url(#ironGoldTrim)"/>
        </g>
      </svg>
    `;
  }

  function renderHallBackdrop(container) {
    if (!container) return;
    let aisleRoses = "";
    for (let i = 0; i < 4; i++) {
      const y = 415 + i * 38;
      const xOff = 48 - i * 11;
      const sc = 0.72 + i * 0.14;
      aisleRoses += buildRoseCluster(xOff, y, sc, i + 1);
      aisleRoses += buildRoseCluster(360 - xOff, y, sc, i + 5);
    }

    container.innerHTML = `
      <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="hallCenterGlow" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="#ffe9b0"/>
            <stop offset="30%" stop-color="#c98d3c"/>
            <stop offset="68%" stop-color="#4e2b15"/>
            <stop offset="100%" stop-color="#1f1108"/>
          </radialGradient>
          <radialGradient id="chandelierHalo" cx="50%" cy="34%" r="32%">
            <stop offset="0%" stop-color="#fff8da" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#ffca69" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#ffca69" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="warmLanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff5c0" stop-opacity="0.95"/>
            <stop offset="50%" stop-color="#f2a944" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#f2a944" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="marbleFloorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6d4c2c"/>
            <stop offset="35%" stop-color="#cbb28b"/>
            <stop offset="100%" stop-color="#efe3cd"/>
          </linearGradient>
          <linearGradient id="drapeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#6a4d32"/>
            <stop offset="50%" stop-color="#c6aa84"/>
            <stop offset="100%" stop-color="#533a24"/>
          </linearGradient>
        </defs>

        <!-- Ballroom Atmosphere -->
        <rect width="360" height="640" fill="url(#hallCenterGlow)"/>
        <rect width="360" height="640" fill="url(#chandelierHalo)"/>

        <!-- Vaulted Arches & Perspective Walls -->
        <path d="M22,640 L22,220 C22,85 338,85 338,220 L338,640" fill="none" stroke="rgba(255,226,162,0.3)" stroke-width="2.5"/>
        <path d="M62,560 L62,240 C62,135 298,135 298,240 L298,560" fill="none" stroke="rgba(255,226,162,0.25)" stroke-width="2"/>
        <path d="M108,490 L108,265 C108,195 252,195 252,265 L252,490" fill="rgba(255,232,175,0.16)" stroke="rgba(255,226,162,0.35)" stroke-width="1.5"/>

        <!-- Distant Balcony Arch & Warm Bokeh -->
        <path d="M138,410 L138,285 C138,242 222,242 222,285 L222,410 Z" fill="rgba(255,240,196,0.22)"/>
        <circle cx="160" cy="325" r="4" fill="#fff6d2" opacity="0.65"/>
        <circle cx="182" cy="312" r="5.5" fill="#fff6d2" opacity="0.72"/>
        <circle cx="200" cy="332" r="3.5" fill="#fff6d2" opacity="0.6"/>
        <circle cx="175" cy="348" r="4.5" fill="#ffdf94" opacity="0.55"/>

        <!-- Draped Ivory Curtains Left & Right -->
        <path d="M0,120 Q45,250 18,450 L0,470 Z" fill="url(#drapeGrad)" opacity="0.72"/>
        <path d="M360,120 Q315,250 342,450 L360,470 Z" fill="url(#drapeGrad)" opacity="0.72"/>

        <!-- Reflective Marble Aisle Floor -->
        <polygon points="108,415 252,415 360,640 0,640" fill="url(#marbleFloorGrad)"/>
        <line x1="180" y1="415" x2="180" y2="640" stroke="rgba(255,248,225,0.45)" stroke-width="1.2"/>
        <line x1="145" y1="415" x2="68" y2="640" stroke="rgba(255,245,214,0.25)" stroke-width="1"/>
        <line x1="215" y1="415" x2="292" y2="640" stroke="rgba(255,245,214,0.25)" stroke-width="1"/>
        <ellipse cx="180" cy="520" rx="58" ry="86" fill="rgba(255,240,195,0.24)"/>

        <!-- Tiered Crystal Chandelier -->
        <g transform="translate(180, 185)">
          <line x1="0" y1="-185" x2="0" y2="-78" stroke="#e5c158" stroke-width="2.6"/>
          <!-- Upper crown -->
          <path d="M-26,-62 Q0,-86 26,-62" fill="none" stroke="#f5d77f" stroke-width="2"/>
          <!-- Tier 1 -->
          <ellipse cx="0" cy="-42" rx="46" ry="11" fill="none" stroke="#e5c158" stroke-width="2"/>
          <!-- Tier 2 -->
          <ellipse cx="0" cy="-12" rx="68" ry="14" fill="none" stroke="#f5d77f" stroke-width="2.4"/>
          <!-- Tier 3 -->
          <ellipse cx="0" cy="20" rx="50" ry="12" fill="none" stroke="#e5c158" stroke-width="2"/>
          <!-- Lower Crystal Spire -->
          <path d="M-24,25 Q0,66 24,25" fill="rgba(255,248,220,0.28)" stroke="#f5d77f" stroke-width="1.6"/>
          <polygon points="0,68 -6,50 0,42 6,50" fill="#fff9e2"/>
          <!-- Glowing Candles & Crystal Drops -->
          ${[-56, -38, -20, 0, 20, 38, 56].map((cx, i) => `
            <circle cx="${cx}" cy="${-15 + Math.abs(i - 3) * 1.5}" r="3.4" fill="#fffef2"/>
            <circle cx="${cx}" cy="${-15 + Math.abs(i - 3) * 1.5}" r="8" fill="#ffd97d" opacity="0.45"/>
            <line x1="${cx}" y1="${-8 + Math.abs(i - 3)}" x2="${cx}" y2="${7 + Math.abs(i - 3)}" stroke="#fff7df" stroke-width="1.2" opacity="0.85"/>
          `).join("")}
          ${[-34, -18, 0, 18, 34].map((cx) => `
            <circle cx="${cx}" cy="-45" r="2.6" fill="#fffef2"/>
            <circle cx="${cx * 0.85}" cy="18" r="2.6" fill="#fffef2"/>
          `).join("")}
        </g>

        <!-- Aisle Rose Mounds & Brass Lanterns -->
        ${aisleRoses}
        ${buildLantern(54, 515, 0.85)}
        ${buildLantern(306, 515, 0.85)}
        ${buildLantern(26, 578, 1.05)}
        ${buildLantern(334, 578, 1.05)}

        <!-- Overhead Hanging Wisteria -->
        ${buildWisteriaStrand(18, 0, 95)}
        ${buildWisteriaStrand(38, 0, 72)}
        ${buildWisteriaStrand(322, 0, 72)}
        ${buildWisteriaStrand(342, 0, 95)}
      </svg>
    `;
  }

  function renderGatesCover() {
    const surround = document.getElementById("gateSurround");
    const leftGate = document.getElementById("gateLeft");
    const rightGate = document.getElementById("gateRight");
    const ribbonLayer = document.getElementById("ribbonBowLayer");
    const foreground = document.getElementById("gateForeground");

    if (surround) {
      surround.innerHTML = `
        <svg viewBox="0 0 360 640" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="columnIvory" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#d8ccb5"/>
              <stop offset="35%" stop-color="#fffdf8"/>
              <stop offset="70%" stop-color="#f2e6cf"/>
              <stop offset="100%" stop-color="#b9a88a"/>
            </linearGradient>
            <linearGradient id="coverFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#c3b49b"/>
              <stop offset="45%" stop-color="#8b7b63"/>
              <stop offset="100%" stop-color="#4e4233"/>
            </linearGradient>
          </defs>
          <!-- Left & Right Neoclassical Columns -->
          <rect x="0" y="75" width="44" height="510" fill="url(#columnIvory)"/>
          <rect x="316" y="75" width="44" height="510" fill="url(#columnIvory)"/>
          <!-- Fluting lines -->
          <line x1="12" y1="95" x2="12" y2="570" stroke="rgba(162,140,104,0.35)" stroke-width="1.5"/>
          <line x1="24" y1="95" x2="24" y2="570" stroke="rgba(162,140,104,0.35)" stroke-width="1.5"/>
          <line x1="34" y1="95" x2="34" y2="570" stroke="rgba(162,140,104,0.35)" stroke-width="1.5"/>
          <line x1="326" y1="95" x2="326" y2="570" stroke="rgba(162,140,104,0.35)" stroke-width="1.5"/>
          <line x1="336" y1="95" x2="336" y2="570" stroke="rgba(162,140,104,0.35)" stroke-width="1.5"/>
          <line x1="348" y1="95" x2="348" y2="570" stroke="rgba(162,140,104,0.35)" stroke-width="1.5"/>
          <!-- Column Capitals -->
          <rect x="0" y="72" width="48" height="22" rx="2" fill="#f7eedc" stroke="#c8b38a" stroke-width="1"/>
          <rect x="312" y="72" width="48" height="22" rx="2" fill="#f7eedc" stroke="#c8b38a" stroke-width="1"/>
          <!-- Reflective Marble Foreground Floor -->
          <polygon points="0,578 360,578 360,640 0,640" fill="url(#coverFloor)"/>
          <line x1="0" y1="578" x2="360" y2="578" stroke="rgba(255,244,218,0.5)" stroke-width="1.2"/>
        </svg>
      `;
    }

    if (leftGate) leftGate.innerHTML = buildGateScrollwork("left");
    if (rightGate) rightGate.innerHTML = buildGateScrollwork("right");

    if (ribbonLayer) {
      ribbonLayer.innerHTML = `
        <svg viewBox="0 0 360 640" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="satinBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f2e6cf"/>
              <stop offset="32%" stop-color="#fffdf8"/>
              <stop offset="68%" stop-color="#e9d8b8"/>
              <stop offset="100%" stop-color="#bfa67c"/>
            </linearGradient>
            <linearGradient id="satinLoop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fffdf9"/>
              <stop offset="55%" stop-color="#efe2ca"/>
              <stop offset="100%" stop-color="#bfa477"/>
            </linearGradient>
            <radialGradient id="pearlBrooch" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="55%" stop-color="#f3ead8"/>
              <stop offset="100%" stop-color="#c3ad85"/>
            </radialGradient>
            <filter id="bowShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#1d1208" flood-opacity="0.45"/>
            </filter>
          </defs>

          <!-- Horizontal Satin Ribbon Wrapping Gates -->
          <rect x="42" y="330" width="276" height="32" fill="url(#satinBand)" opacity="0.96"/>
          <line x1="42" y1="333" x2="318" y2="333" stroke="#fffefb" stroke-width="1" opacity="0.7"/>
          <line x1="42" y1="359" x2="318" y2="359" stroke="#a68d63" stroke-width="1" opacity="0.6"/>

          <!-- Sculpted Satin Bow + Flowing Tails -->
          <g filter="url(#bowShadow)">
            <!-- Left & Right Flowing Tails -->
            <path d="M172,356 L124,470 L146,458 L156,476 L180,362 Z" fill="url(#satinLoop)" stroke="#c7b085" stroke-width="0.7"/>
            <path d="M188,356 L236,470 L214,458 L204,476 L180,362 Z" fill="url(#satinLoop)" stroke="#c7b085" stroke-width="0.7"/>

            <!-- Left Bow Loop -->
            <path d="M176,345 C140,305 94,302 96,342 C98,378 140,378 176,352 Z" fill="url(#satinLoop)" stroke="#cbb48b" stroke-width="0.8"/>
            <path d="M170,347 C144,326 116,326 114,344 C113,360 142,360 170,350 Z" fill="#cab185" opacity="0.45"/>

            <!-- Right Bow Loop -->
            <path d="M184,345 C220,305 266,302 264,342 C262,378 220,378 184,352 Z" fill="url(#satinLoop)" stroke="#cbb48b" stroke-width="0.8"/>
            <path d="M190,347 C216,326 244,326 246,344 C247,360 218,360 190,350 Z" fill="#cab185" opacity="0.45"/>

            <!-- Hanging Pearl Tassels -->
            <line x1="176" y1="362" x2="173" y2="412" stroke="#f5ebd6" stroke-width="2" stroke-dasharray="2.5 2"/>
            <line x1="184" y1="362" x2="187" y2="412" stroke="#f5ebd6" stroke-width="2" stroke-dasharray="2.5 2"/>
            <circle cx="173" cy="415" r="3" fill="#fffaf0"/>
            <circle cx="187" cy="415" r="3" fill="#fffaf0"/>

            <!-- Central Gold & Pearl Brooch -->
            <circle cx="180" cy="347" r="17" fill="#d4a745" stroke="#fff4d0" stroke-width="1.4"/>
            <circle cx="180" cy="347" r="13.5" fill="none" stroke="#fff8e2" stroke-width="1.5" stroke-dasharray="2.2 2.2"/>
            <circle cx="180" cy="347" r="9.5" fill="url(#pearlBrooch)"/>
          </g>
        </svg>
      `;
    }

    if (foreground) {
      let archRoses = "";
      const archPoints = [
        [24, 46, 1.15], [64, 34, 1.25], [108, 24, 1.2], [150, 20, 1.3],
        [192, 18, 1.28], [234, 24, 1.2], [278, 34, 1.25], [324, 46, 1.15],
        [44, 72, 0.95], [90, 58, 1.0], [136, 48, 0.95], [180, 44, 1.05],
        [226, 48, 0.95], [272, 58, 1.0], [316, 72, 0.95]
      ];
      archPoints.forEach(([x, y, s], i) => {
        archRoses += buildRoseCluster(x, y, s, i + 2);
      });

      const wisteria = [
        [20, 74, 86], [52, 68, 72], [86, 62, 64], [122, 54, 72],
        [156, 48, 58], [204, 48, 58], [238, 54, 72], [274, 62, 64],
        [308, 68, 72], [340, 74, 86]
      ].map(([x, y, l]) => buildWisteriaStrand(x, y, l)).join("");

      const fairyLights = [
        [32, 20], [74, 14], [120, 10], [166, 12], [210, 10], [254, 14], [302, 20], [340, 28],
        [52, 92], [102, 82], [148, 70], [212, 70], [258, 82], [310, 92]
      ].map(([x, y]) => `
        <circle cx="${x}" cy="${y}" r="7" fill="#ffe694" opacity="0.32"/>
        <circle cx="${x}" cy="${y}" r="2.2" fill="#fffdf0"/>
      `).join("");

      foreground.innerHTML = `
        <svg viewBox="0 0 360 640" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="warmLanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fff5c0" stop-opacity="0.95"/>
              <stop offset="50%" stop-color="#f2a944" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#f2a944" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- Overhead Floral Arch & Wisteria -->
          ${wisteria}
          ${archRoses}
          ${fairyLights}

          <!-- Bottom Corner Floral Clusters & Brass Lanterns -->
          ${buildRoseCluster(18, 492, 1.0, 11)}
          ${buildRoseCluster(28, 524, 1.1, 13)}
          ${buildRoseCluster(342, 492, 1.0, 15)}
          ${buildRoseCluster(332, 524, 1.1, 17)}
          ${buildLantern(24, 558, 1.05)}
          ${buildLantern(336, 558, 1.05)}
        </svg>
      `;
    }
  }

  function renderRoyalCardFrame(container) {
    if (!container) return;
    // Shared ornate corner paisley-floral flourish SVG symbol
    container.innerHTML = `
      <svg viewBox="0 0 360 640" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cardGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff4cf"/>
            <stop offset="38%" stop-color="#ebd07d"/>
            <stop offset="72%" stop-color="#c99937"/>
            <stop offset="100%" stop-color="#9e741f"/>
          </linearGradient>

          <g id="cornerFiligree">
            <!-- Ornate Paisley Leaf & Filigree Scroll -->
            <path d="M8,8 L112,8 C96,24 72,30 56,50 C42,68 32,92 8,118 Z" fill="rgba(229,193,88,0.12)" stroke="url(#cardGoldGrad)" stroke-width="1.3"/>
            <path d="M12,12 C48,14 78,24 94,40 C78,44 64,54 52,70 C40,86 30,98 12,110 Z" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.1"/>
            <path d="M18,22 C36,20 56,28 62,42 C66,52 54,62 42,58 C32,55 30,42 38,37" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M22,64 C20,44 28,32 42,26" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1" stroke-linecap="round"/>
            <path d="M68,18 C54,32 34,42 20,86" fill="none" stroke="url(#cardGoldGrad)" stroke-width="0.9" stroke-dasharray="2 2"/>
            <!-- Delicate Scallop Petals -->
            <circle cx="48" cy="40" r="5" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1"/>
            <circle cx="48" cy="40" r="1.8" fill="#f5d77f"/>
            <circle cx="24" cy="24" r="3" fill="#f5d77f"/>
            <circle cx="80" cy="18" r="2.2" fill="#f5d77f"/>
            <circle cx="18" cy="80" r="2.2" fill="#f5d77f"/>
          </g>

          <g id="archCrest">
            <path d="M-54,18 C-40,16 -24,6 0,-6 C24,6 40,16 54,18" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.6"/>
            <path d="M-42,22 C-28,18 -16,10 0,2 C16,10 28,18 42,22" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.1"/>
            <path d="M-24,10 Q-30,0 -18,-3" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.1"/>
            <path d="M24,10 Q30,0 18,-3" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.1"/>
            <!-- Centered Lotus Motif -->
            <g transform="translate(0,18)">
              <path d="M0,-9 C3,-4 3,2 0,5 C-3,2 -3,-4 0,-9 Z" fill="url(#cardGoldGrad)"/>
              <path d="M-2,4 C-7,1 -8,-5 -5,-8 C-2,-4 -1,0 -2,4 Z" fill="url(#cardGoldGrad)" opacity="0.9"/>
              <path d="M2,4 C7,1 8,-5 5,-8 C2,-4 1,0 2,4 Z" fill="url(#cardGoldGrad)" opacity="0.9"/>
              <path d="M-4,5 C-10,4 -12,-1 -9,-4 C-6,-1 -4,2 -4,5 Z" fill="url(#cardGoldGrad)" opacity="0.78"/>
              <path d="M4,5 C10,4 12,-1 9,-4 C6,-1 4,2 4,5 Z" fill="url(#cardGoldGrad)" opacity="0.78"/>
            </g>
          </g>
        </defs>

        <!-- Double-Ruled Perimeter Frame -->
        <rect x="8" y="8" width="344" height="624" rx="14" fill="none" stroke="url(#cardGoldGrad)" stroke-width="1.6"/>
        <rect x="13" y="13" width="334" height="614" rx="11" fill="none" stroke="url(#cardGoldGrad)" stroke-width="0.85" opacity="0.85"/>

        <!-- 4 Symmetric Corner Filigrees -->
        <use href="#cornerFiligree" x="0" y="0"/>
        <use href="#cornerFiligree" x="0" y="0" transform="translate(360,0) scale(-1,1)"/>
        <use href="#cornerFiligree" x="0" y="0" transform="translate(0,640) scale(1,-1)"/>
        <use href="#cornerFiligree" x="0" y="0" transform="translate(360,640) scale(-1,-1)"/>

        <!-- Top Arch & Lotus Motif -->
        <use href="#archCrest" x="180" y="24"/>

        <!-- Bottom Inverted Filigree Crest -->
        <use href="#archCrest" x="0" y="0" transform="translate(180,612) scale(1,-1)"/>
      </svg>
    `;

    // Ensure normalized heart clipPath exists once in DOM for responsive scaling
    if (!document.getElementById("heartClipPath")) {
      const svgNS = "http://www.w3.org/2000/svg";
      const defsSvg = document.createElementNS(svgNS, "svg");
      defsSvg.setAttribute("width", "0");
      defsSvg.setAttribute("height", "0");
      defsSvg.style.position = "absolute";
      defsSvg.setAttribute("aria-hidden", "true");

      const defs = document.createElementNS(svgNS, "defs");
      const clipPath = document.createElementNS(svgNS, "clipPath");
      clipPath.setAttribute("id", "heartClipPath");
      clipPath.setAttribute("clipPathUnits", "objectBoundingBox");

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M 0.5 0.978 C 0.2 0.733, 0 0.522, 0 0.3 C 0 0.122, 0.12 0.011, 0.27 0.011 C 0.38 0.011, 0.46 0.078, 0.5 0.178 C 0.54 0.078, 0.62 0.011, 0.73 0.011 C 0.88 0.011, 1 0.122, 1 0.3 C 1 0.522, 0.8 0.733, 0.5 0.978 Z"
      );

      clipPath.appendChild(path);
      defs.appendChild(clipPath);
      defsSvg.appendChild(defs);
      document.body.appendChild(defsSvg);
    }
  }

  global.IvoryArtwork = {
    init: function () {
      renderHallBackdrop(document.getElementById("hallBackdrop"));
      renderGatesCover();
      renderRoyalCardFrame(document.getElementById("cardFrameArt"));
    },
  };
})(window);
