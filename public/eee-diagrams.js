// Crisp Vector SVG Circuit, Phasor & Graph Diagram Library (B.L. Theraja / Sadiku Style)
// 100% theme-adaptive using CSS variables (--ink, --primary, --red, --amber, --blue, --surface)
// Responsive viewBox on Desktop, Android & iOS!

(function () {
  // Reusable clean SVG resistor horizontal & vertical helpers
  function hRes(x, y, label = '', labelAbove = true) {
    // 50px wide zigzag resistor centered at y, from x to x+50
    const path = `M ${x} ${y} l 6 0 l 3 -7 l 6 14 l 6 -14 l 6 14 l 6 -14 l 6 14 l 3 -7 l 8 0`;
    const ly = labelAbove ? y - 13 : y + 21;
    return `<path d="${path}" class="svg-wire"/>${label ? `<text x="${x + 25}" y="${ly}" class="svg-lbl" text-anchor="middle">${label}</text>` : ''}`;
  }

  function vRes(x, y, label = '', labelRight = true) {
    // 50px tall zigzag resistor centered at x, from y to y+50
    const path = `M ${x} ${y} l 0 6 l 7 3 l -14 6 l 14 6 l -14 6 l 14 6 l -14 6 l 7 3 l 0 8`;
    const lx = labelRight ? x + 14 : x - 14;
    const anchor = labelRight ? 'start' : 'end';
    return `<path d="${path}" class="svg-wire"/>${label ? `<text x="${lx}" y="${y + 29}" class="svg-lbl" text-anchor="${anchor}">${label}</text>` : ''}`;
  }

  function vSource(x, y, label = '') {
    // Circle DC voltage source centered at (x, y), radius 18
    return `
      <circle cx="${x}" cy="${y}" r="18" class="svg-comp"/>
      <text x="${x}" y="${y - 4}" class="svg-sign" text-anchor="middle">+</text>
      <text x="${x}" y="${y + 13}" class="svg-sign" text-anchor="middle">−</text>
      ${label ? `<text x="${x - 24}" y="${y + 5}" class="svg-lbl-accent" text-anchor="end">${label}</text>` : ''}
    `;
  }

  function acSource(x, y, label = '') {
    return `
      <circle cx="${x}" cy="${y}" r="18" class="svg-comp"/>
      <path d="M ${x - 10} ${y} q 5 -9 10 0 t 10 0" class="svg-wire-accent" fill="none"/>
      ${label ? `<text x="${x - 24}" y="${y + 5}" class="svg-lbl-accent" text-anchor="end">${label}</text>` : ''}
    `;
  }

  function iSource(x, y, label = '') {
    return `
      <circle cx="${x}" cy="${y}" r="18" class="svg-comp"/>
      <line x1="${x}" y1="${y + 10}" x2="${x}" y2="${y - 8}" class="svg-wire-accent"/>
      <polygon points="${x},${y - 12} ${x - 4},${y - 4} ${x + 4},${y - 4}" class="svg-fill-accent"/>
      ${label ? `<text x="${x - 24}" y="${y + 5}" class="svg-lbl-accent" text-anchor="end">${label}</text>` : ''}
    `;
  }

  function hInd(x, y, label = '') {
    // 52px wide inductor coils from x to x+52
    const path = `M ${x} ${y} l 4 0 a 5.5 6 0 0 1 11 0 a 5.5 6 0 0 1 11 0 a 5.5 6 0 0 1 11 0 a 5.5 6 0 0 1 11 0 l 4 0`;
    return `<path d="${path}" class="svg-wire"/>${label ? `<text x="${x + 26}" y="${y - 13}" class="svg-lbl" text-anchor="middle">${label}</text>` : ''}`;
  }

  function hCap(x, y, label = '') {
    // 36px wide capacitor from x to x+36
    return `
      <line x1="${x}" y1="${y}" x2="${x + 14}" y2="${y}" class="svg-wire"/>
      <line x1="${x + 14}" y1="${y - 13}" x2="${x + 14}" y2="${y + 13}" class="svg-wire-thick"/>
      <line x1="${x + 22}" y1="${y - 13}" x2="${x + 22}" y2="${y + 13}" class="svg-wire-thick"/>
      <line x1="${x + 22}" y1="${y}" x2="${x + 36}" y2="${y}" class="svg-wire"/>
      ${label ? `<text x="${x + 18}" y="${y - 18}" class="svg-lbl" text-anchor="middle">${label}</text>` : ''}
    `;
  }

  function nodeDot(x, y, label = '', dx = 0, dy = -10) {
    return `<circle cx="${x}" cy="${y}" r="3.5" class="svg-node"/>${label ? `<text x="${x + dx}" y="${y + dy}" class="svg-node-lbl" text-anchor="middle">${label}</text>` : ''}`;
  }

  const DIAGRAMS = {
    // Exact B.L. Theraja Fig. 1.17 (Series-Parallel Combination with 60V across A-B)
    'fig-theraja-1-17': {
      caption: 'Fig. 1.17 (B.L. Theraja Ex. 1.26): Series-Parallel Network across Terminals A–B (V_AB = 60 V)',
      svg: `<svg viewBox="0 0 430 165" class="eee-svg" role="img" aria-label="Series-Parallel Circuit Fig 1.17">
        <!-- Terminal A to split -->
        <circle cx="24" cy="68" r="4" class="svg-term"/>
        <text x="24" y="54" class="svg-node-lbl" text-anchor="middle">A</text>
        <line x1="28" y1="68" x2="72" y2="68" class="svg-wire"/>
        ${nodeDot(72, 68, '')}
        <!-- Parallel 3Ω and 6Ω between A and C -->
        <polyline points="72,68 72,34 102,34" class="svg-wire" fill="none"/>
        ${hRes(102, 34, '3 Ω', true)}
        <polyline points="152,34 184,34 184,68" class="svg-wire" fill="none"/>

        <polyline points="72,68 72,96 102,96" class="svg-wire" fill="none"/>
        ${hRes(102, 96, '6 Ω', true)}
        <polyline points="152,96 184,96 184,68" class="svg-wire" fill="none"/>
        ${nodeDot(184, 68, 'C', 0, -11)}

        <!-- 18Ω between C and D -->
        <line x1="184" y1="68" x2="208" y2="68" class="svg-wire"/>
        ${hRes(208, 68, '18 Ω', true)}
        <line x1="258" y1="68" x2="288" y2="68" class="svg-wire"/>
        ${nodeDot(288, 68, 'D', 0, -11)}

        <!-- Bottom 5Ω parallel branch A to D -->
        <polyline points="52,68 52,138 145,138" class="svg-wire" fill="none"/>
        ${nodeDot(52, 68, '')}
        ${hRes(145, 138, '5 Ω', true)}
        <polyline points="195,138 288,138 288,68" class="svg-wire" fill="none"/>

        <!-- 8Ω between D and B -->
        <line x1="288" y1="68" x2="312" y2="68" class="svg-wire"/>
        ${hRes(312, 68, '8 Ω', true)}
        <line x1="362" y1="68" x2="398" y2="68" class="svg-wire"/>
        <circle cx="402" cy="68" r="4" class="svg-term"/>
        <text x="402" y="54" class="svg-node-lbl" text-anchor="middle">B</text>

        <!-- Total Current & Supply indicator -->
        <text x="38" y="88" class="svg-lbl-accent">I = 5 A →</text>
        <text x="215" y="158" class="svg-lbl-muted" text-anchor="middle">Applied Potential Difference V_AB = 60 V</text>
      </svg>`
    },

    // Exact B.L. Theraja Fig. 1.19 (a)(b)(c) — Triangular Network Redrawn as Balanced Wheatstone Bridge
    'fig-theraja-1-19': {
      caption: 'Fig. 1.19 (B.L. Theraja): (a) Original Triangular Network → (b) Redrawn Wheatstone Bridge → (c) Balanced Bridge (X Removed)',
      svg: `<svg viewBox="0 0 600 185" class="eee-svg" role="img" aria-label="Wheatstone Bridge Redraw Fig 1.19">
        <!-- (a) Original Triangle -->
        <text x="95" y="176" class="svg-fig-sub" text-anchor="middle">(a) Original Circuit</text>
        <line x1="95" y1="22" x2="26" y2="128" class="svg-wire"/>
        <line x1="95" y1="22" x2="164" y2="128" class="svg-wire"/>
        <line x1="95" y1="22" x2="95" y2="90" class="svg-wire-accent"/>
        <line x1="95" y1="90" x2="26" y2="128" class="svg-wire"/>
        <line x1="95" y1="90" x2="164" y2="128" class="svg-wire"/>
        <polyline points="26,128 65,128" class="svg-wire" fill="none"/>
        <line x1="65" y1="118" x2="65" y2="138" class="svg-wire-thick"/>
        <line x1="72" y1="122" x2="72" y2="134" class="svg-wire"/>
        <line x1="72" y1="128" x2="104" y2="128" class="svg-wire"/>
        ${hRes(104, 128, '2 Ω', false)}
        <line x1="154" y1="128" x2="164" y2="128" class="svg-wire"/>
        ${nodeDot(95, 22, 'A', 0, -8)}
        ${nodeDot(26, 128, 'B', -11, 4)}
        ${nodeDot(164, 128, 'C', 11, 4)}
        ${nodeDot(95, 90, 'O', 10, 12)}
        <text x="48" y="68" class="svg-lbl">1 Ω</text>
        <text x="142" y="68" class="svg-lbl">1.5 Ω</text>
        <text x="103" y="60" class="svg-lbl-accent">X</text>
        <text x="55" y="106" class="svg-lbl">4 Ω</text>
        <text x="135" y="106" class="svg-lbl-accent">R</text>
        <text x="68" y="152" class="svg-lbl-accent" text-anchor="middle">10 V</text>

        <!-- Arrow a -> b -->
        <text x="195" y="88" class="svg-lbl-accent" text-anchor="middle" font-size="18">⇒</text>

        <!-- (b) Redrawn Wheatstone Bridge -->
        <text x="295" y="176" class="svg-fig-sub" text-anchor="middle">(b) Wheatstone Bridge</text>
        <polygon points="295,22 232,74 295,122 358,74" class="svg-wire" fill="none"/>
        <line x1="295" y1="22" x2="295" y2="122" class="svg-wire-accent" stroke-dasharray="4 3"/>
        <polyline points="232,74 232,148 272,148" class="svg-wire" fill="none"/>
        <line x1="272" y1="138" x2="272" y2="158" class="svg-wire-thick"/>
        <line x1="279" y1="142" x2="279" y2="154" class="svg-wire"/>
        <line x1="279" y1="148" x2="300" y2="148" class="svg-wire"/>
        ${hRes(300, 148, '2 Ω', true)}
        <polyline points="350,148 358,148 358,74" class="svg-wire" fill="none"/>
        ${nodeDot(295, 22, 'A', 0, -8)}
        ${nodeDot(232, 74, 'B', -11, 4)}
        ${nodeDot(358, 74, 'C', 11, 4)}
        ${nodeDot(295, 122, 'O', 0, 14)}
        <text x="255" y="42" class="svg-lbl">1 Ω</text>
        <text x="333" y="42" class="svg-lbl">1.5 Ω</text>
        <text x="303" y="77" class="svg-lbl-accent">X (I=0)</text>
        <text x="255" y="110" class="svg-lbl">4 Ω</text>
        <text x="336" y="110" class="svg-lbl-accent">R=6Ω</text>
        <text x="268" y="164" class="svg-lbl-accent" text-anchor="middle">10 V</text>

        <!-- Arrow b -> c -->
        <text x="395" y="88" class="svg-lbl-accent" text-anchor="middle" font-size="18">⇒</text>

        <!-- (c) Simplified Balanced Bridge (X Removed) -->
        <text x="498" y="176" class="svg-fig-sub" text-anchor="middle">(c) X Removed (2.5Ω ∥ 10Ω)</text>
        <polygon points="498,22 435,74 498,122 561,74" class="svg-wire" fill="none"/>
        <polyline points="435,74 435,148 475,148" class="svg-wire" fill="none"/>
        <line x1="475" y1="138" x2="475" y2="158" class="svg-wire-thick"/>
        <line x1="482" y1="142" x2="482" y2="154" class="svg-wire"/>
        <line x1="482" y1="148" x2="503" y2="148" class="svg-wire"/>
        ${hRes(503, 148, '2 Ω', true)}
        <polyline points="553,148 561,148 561,74" class="svg-wire" fill="none"/>
        ${nodeDot(498, 22, 'A', 0, -8)}
        ${nodeDot(435, 74, 'B', -11, 4)}
        ${nodeDot(561, 74, 'C', 11, 4)}
        ${nodeDot(498, 122, 'O', 0, 14)}
        <text x="498" y="54" class="svg-lbl-accent" text-anchor="middle">x = 2 A (2.5 Ω)</text>
        <text x="498" y="96" class="svg-lbl-accent" text-anchor="middle">y = 0.5 A (10 Ω)</text>
        <text x="427" y="122" class="svg-lbl" text-anchor="end">2.5 A ↑</text>
      </svg>`
    },

    // Voltage & Current Divider Rule Side-by-Side
    'fig-vdr-cdr': {
      caption: 'Fig. 1.2: Voltage Divider Rule (Series) vs. Current Divider Rule (Parallel)',
      svg: `<svg viewBox="0 0 540 165" class="eee-svg" role="img" aria-label="Voltage and Current Divider Circuits">
        <!-- Left: Voltage Divider -->
        <text x="120" y="18" class="svg-fig-sub" text-anchor="middle">Voltage Divider (Series)</text>
        <polyline points="55,140 55,40 175,40 175,46" class="svg-wire" fill="none"/>
        ${vSource(55, 90, 'V')}
        ${vRes(175, 42, 'R₁', true)}
        ${vRes(175, 92, 'R₂', true)}
        <polyline points="175,142 55,142" class="svg-wire" fill="none"/>
        <text x="115" y="158" class="svg-lbl-accent" text-anchor="middle">V₂ = V × R₂ / (R₁ + R₂)</text>

        <!-- Divider Line -->
        <line x1="255" y1="20" x2="255" y2="155" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Current Divider -->
        <text x="405" y="18" class="svg-fig-sub" text-anchor="middle">Current Divider (Parallel)</text>
        <polyline points="325,142 325,42 475,42" class="svg-wire" fill="none"/>
        ${iSource(325, 92, 'I')}
        ${nodeDot(395, 42, '')}
        ${vRes(395, 65, 'R₁', false)}
        <line x1="395" y1="42" x2="395" y2="65" class="svg-wire"/>
        <line x1="395" y1="115" x2="395" y2="142" class="svg-wire"/>
        ${vRes(475, 65, 'R₂', true)}
        <line x1="475" y1="42" x2="475" y2="65" class="svg-wire"/>
        <line x1="475" y1="115" x2="475" y2="142" class="svg-wire"/>
        <line x1="325" y1="142" x2="475" y2="142" class="svg-wire"/>
        <text x="383" y="57" class="svg-lbl-accent">I₁↓</text>
        <text x="485" y="57" class="svg-lbl-accent">I₂↓</text>
        <text x="405" y="158" class="svg-lbl-accent" text-anchor="middle">I₁ = I × R₂ / (R₁ + R₂) [Opposite!]</text>
      </svg>`
    },

    // Star (Y) <-> Delta (Δ) Transformation
    'fig-star-delta': {
      caption: 'Fig. 2.1: Delta (Δ) ↔ Star (Y) Equivalence (R₁ = R_b R_c / (R_a+R_b+R_c) | Symmetric: R_Δ = 3 R_Y)',
      svg: `<svg viewBox="0 0 520 175" class="eee-svg" role="img" aria-label="Star Delta Transformation">
        <!-- Delta -->
        <text x="120" y="166" class="svg-fig-sub" text-anchor="middle">Delta (Δ) Network</text>
        <polygon points="120,24 45,134 195,134" class="svg-wire" fill="none"/>
        ${nodeDot(120, 24, '1', 0, -9)}
        ${nodeDot(45, 134, '2', -12, 5)}
        ${nodeDot(195, 134, '3', 12, 5)}
        <text x="68" y="76" class="svg-lbl-accent">R_c</text>
        <text x="172" y="76" class="svg-lbl-accent">R_b</text>
        <text x="120" y="149" class="svg-lbl-accent" text-anchor="middle">R_a</text>

        <text x="260" y="88" class="svg-lbl-accent" text-anchor="middle" font-size="22">⟺</text>
        <text x="260" y="108" class="svg-lbl-muted" text-anchor="middle">R_Δ = 3 R_Y</text>

        <!-- Star -->
        <text x="395" y="166" class="svg-fig-sub" text-anchor="middle">Star (Y) Network</text>
        <line x1="395" y1="24" x2="395" y2="90" class="svg-wire"/>
        <line x1="395" y1="90" x2="328" y2="134" class="svg-wire"/>
        <line x1="395" y1="90" x2="462" y2="134" class="svg-wire"/>
        ${nodeDot(395, 24, '1', 0, -9)}
        ${nodeDot(328, 134, '2', -12, 5)}
        ${nodeDot(462, 134, '3', 12, 5)}
        ${nodeDot(395, 90, 'N', 12, 4)}
        <text x="408" y="60" class="svg-lbl-accent">R₁</text>
        <text x="352" y="106" class="svg-lbl-accent">R₂</text>
        <text x="438" y="106" class="svg-lbl-accent">R₃</text>
      </svg>`
    },

    // Two-Loop Mesh & Nodal Reference Circuit
    'fig-mesh-nodal': {
      caption: 'Fig. 2.2: Two-Loop Circuit for Mesh (I₁, I₂) & Nodal (V_A) Analysis Comparison',
      svg: `<svg viewBox="0 0 440 165" class="eee-svg" role="img" aria-label="Two Loop Mesh and Nodal Circuit">
        <polyline points="60,136 60,38 95,38" class="svg-wire" fill="none"/>
        ${vSource(60, 88, '24 V')}
        ${hRes(95, 38, '4 Ω', true)}
        <line x1="145" y1="38" x2="295" y2="38" class="svg-wire"/>
        ${nodeDot(220, 38, 'V_A', 0, -11)}
        <line x1="220" y1="38" x2="220" y2="62" class="svg-wire"/>
        ${vRes(220, 62, '6 Ω', true)}
        <line x1="220" y1="112" x2="220" y2="136" class="svg-wire"/>
        ${hRes(295, 38, '3 Ω', true)}
        <polyline points="345,38 380,38 380,136 60,136" class="svg-wire" fill="none"/>
        ${vSource(380, 88, '')}
        <text x="405" y="92" class="svg-lbl-accent">12 V</text>
        <!-- Mesh Loop Arrows -->
        <path d="M 122 92 a 18 18 0 1 1 28 10" class="svg-wire-accent" fill="none"/>
        <text x="136" y="96" class="svg-lbl-accent" text-anchor="middle">I₁</text>
        <path d="M 288 92 a 18 18 0 1 1 28 10" class="svg-wire-accent" fill="none"/>
        <text x="302" y="96" class="svg-lbl-accent" text-anchor="middle">I₂</text>
        <!-- Ground -->
        <line x1="208" y1="146" x2="232" y2="146" class="svg-wire"/>
        <line x1="213" y1="151" x2="227" y2="151" class="svg-wire"/>
        <line x1="217" y1="156" x2="223" y2="156" class="svg-wire"/>
        <line x1="220" y1="136" x2="220" y2="146" class="svg-wire"/>
      </svg>`
    },

    // Thevenin <-> Norton Equivalent + Maximum Power Transfer
    'fig-thevenin-norton': {
      caption: 'Fig. 3.1: Thevenin Equivalent (V_th, R_th) ⟺ Norton Equivalent (I_N = V_th/R_th, R_N = R_th) with Load R_L',
      svg: `<svg viewBox="0 0 540 160" class="eee-svg" role="img" aria-label="Thevenin and Norton Equivalent Circuits">
        <text x="125" y="18" class="svg-fig-sub" text-anchor="middle">Thevenin Equivalent</text>
        <polyline points="55,134 55,44 92,44" class="svg-wire" fill="none"/>
        ${vSource(55, 89, 'V_th')}
        ${hRes(92, 44, 'R_th', true)}
        <line x1="142" y1="44" x2="188" y2="44" class="svg-wire"/>
        <circle cx="176" cy="44" r="3.5" class="svg-term"/>
        <text x="176" y="34" class="svg-node-lbl" text-anchor="middle">a</text>
        <line x1="188" y1="44" x2="188" y2="64" class="svg-wire"/>
        ${vRes(188, 64, 'R_L', true)}
        <polyline points="188,114 188,134 55,134" class="svg-wire" fill="none"/>
        <circle cx="176" cy="134" r="3.5" class="svg-term"/>
        <text x="176" y="149" class="svg-node-lbl" text-anchor="middle">b</text>

        <text x="270" y="92" class="svg-lbl-accent" text-anchor="middle" font-size="22">⟺</text>
        <text x="270" y="112" class="svg-lbl-muted" text-anchor="middle">P_max at R_L = R_th</text>

        <text x="415" y="18" class="svg-fig-sub" text-anchor="middle">Norton Equivalent</text>
        <polyline points="345,134 345,44 475,44 475,64" class="svg-wire" fill="none"/>
        ${iSource(345, 89, 'I_N')}
        <line x1="412" y1="44" x2="412" y2="64" class="svg-wire"/>
        ${vRes(412, 64, 'R_N', false)}
        <line x1="412" y1="114" x2="412" y2="134" class="svg-wire"/>
        ${vRes(475, 64, 'R_L', true)}
        <polyline points="475,114 475,134 345,134" class="svg-wire" fill="none"/>
        <circle cx="456" cy="44" r="3.5" class="svg-term"/>
        <circle cx="456" cy="134" r="3.5" class="svg-term"/>
      </svg>`
    },

    // Magnetically Coupled Coils (Dot Convention: Series Aiding vs Opposing)
    'fig-coupled-dot': {
      caption: 'Fig. 4.1: Magnetically Coupled Coils — Series Aiding (L_eq = L₁ + L₂ + 2M) vs. Series Opposing (L_eq = L₁ + L₂ − 2M)',
      svg: `<svg viewBox="0 0 520 140" class="eee-svg" role="img" aria-label="Magnetically Coupled Inductors Dot Convention">
        <!-- Series Aiding -->
        <text x="125" y="20" class="svg-fig-sub" text-anchor="middle">Series Aiding (+2M)</text>
        <line x1="30" y1="72" x2="62" y2="72" class="svg-wire"/>
        ${hInd(62, 72, 'L₁')}
        <circle cx="68" cy="58" r="3.5" class="svg-fill-accent"/>
        <line x1="114" y1="72" x2="146" y2="72" class="svg-wire"/>
        ${hInd(146, 72, 'L₂')}
        <circle cx="152" cy="58" r="3.5" class="svg-fill-accent"/>
        <line x1="198" y1="72" x2="230" y2="72" class="svg-wire"/>
        <path d="M 88 46 Q 130 26 172 46" class="svg-wire-accent" fill="none" stroke-dasharray="4 3"/>
        <text x="130" y="34" class="svg-lbl-accent" text-anchor="middle">M</text>
        <text x="125" y="114" class="svg-lbl-accent" text-anchor="middle">L_eq = L₁ + L₂ + 2M</text>

        <line x1="260" y1="18" x2="260" y2="128" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Series Opposing -->
        <text x="395" y="20" class="svg-fig-sub" text-anchor="middle">Series Opposing (−2M)</text>
        <line x1="295" y1="72" x2="327" y2="72" class="svg-wire"/>
        ${hInd(327, 72, 'L₁')}
        <circle cx="333" cy="58" r="3.5" class="svg-fill-accent"/>
        <line x1="379" y1="72" x2="411" y2="72" class="svg-wire"/>
        ${hInd(411, 72, 'L₂')}
        <circle cx="457" cy="58" r="3.5" class="svg-fill-accent"/>
        <line x1="463" y1="72" x2="495" y2="72" class="svg-wire"/>
        <path d="M 353 46 Q 395 26 437 46" class="svg-wire-accent" fill="none" stroke-dasharray="4 3"/>
        <text x="395" y="34" class="svg-lbl-accent" text-anchor="middle">M</text>
        <text x="395" y="114" class="svg-lbl-accent" text-anchor="middle">L_eq = L₁ + L₂ − 2M</text>
      </svg>`
    },

    // RC Charging & Discharging Exponential Transient Curve
    'fig-rc-transient': {
      caption: 'Fig. 5.1: First-Order RC Charging v_C(t) = V(1 − e^(−t/τ)) & Discharging v_C(t) = V·e^(−t/τ) [At t = τ: 63.2% / 36.8%]',
      svg: `<svg viewBox="0 0 500 185" class="eee-svg" role="img" aria-label="RC Transient Exponential Curves">
        <!-- Axes -->
        <line x1="55" y1="152" x2="465" y2="152" class="svg-wire"/>
        <line x1="55" y1="152" x2="55" y2="24" class="svg-wire"/>
        <text x="472" y="156" class="svg-lbl">t</text>
        <text x="48" y="20" class="svg-lbl" text-anchor="end">v_C(t)</text>

        <!-- Steady-state V line -->
        <line x1="55" y1="36" x2="450" y2="36" class="svg-grid-line" stroke-dasharray="5 4"/>
        <text x="48" y="40" class="svg-lbl" text-anchor="end">V</text>

        <!-- Charging Curve -->
        <path d="M 55 152 C 95 75, 165 44, 445 37" class="svg-wire-accent" fill="none" stroke-width="2.5"/>
        <text x="275" y="54" class="svg-lbl-accent">Charging: V(1 − e^(−t/τ))</text>

        <!-- Discharging Curve -->
        <path d="M 55 36 C 95 112, 165 144, 445 150" class="svg-wire-red" fill="none" stroke-width="2.2" stroke-dasharray="6 3"/>
        <text x="275" y="136" class="svg-lbl-red">Discharging: V·e^(−t/τ)</text>

        <!-- t = tau vertical guide -->
        <line x1="130" y1="152" x2="130" y2="79" class="svg-grid-line" stroke-dasharray="3 3"/>
        <circle cx="130" cy="79" r="4" class="svg-fill-accent"/>
        <text x="130" y="168" class="svg-lbl-accent" text-anchor="middle">τ = RC</text>
        <text x="138" y="76" class="svg-lbl-accent">0.632 V (63.2%)</text>

        <text x="380" y="168" class="svg-lbl-muted" text-anchor="middle">5τ (99.3% Steady State)</text>
      </svg>`
    },

    // AC Sinusoid & Phasor Leading/Lagging Diagram
    'fig-ac-phasor': {
      caption: 'Fig. 6.1: AC Sinusoidal Waveform (V_m, V_rms = 0.707 V_m) & R-L-C Impedance/Phasor Triangle',
      svg: `<svg viewBox="0 0 530 175" class="eee-svg" role="img" aria-label="AC Sinusoid and Impedance Triangle">
        <!-- Left: Sine Wave -->
        <line x1="26" y1="88" x2="265" y2="88" class="svg-wire"/>
        <line x1="36" y1="22" x2="36" y2="154" class="svg-wire"/>
        <path d="M 36 88 Q 88 12, 140 88 T 244 88" class="svg-wire-accent" fill="none" stroke-width="2.4"/>
        <line x1="36" y1="50" x2="244" y2="50" class="svg-grid-line" stroke-dasharray="4 3"/>
        <text x="88" y="38" class="svg-lbl-accent" text-anchor="middle">V_m</text>
        <text x="248" y="48" class="svg-lbl-muted">V_rms</text>
        <text x="140" y="104" class="svg-lbl" text-anchor="middle">π</text>
        <text x="244" y="104" class="svg-lbl" text-anchor="middle">2π (T)</text>
        <text x="140" y="166" class="svg-fig-sub" text-anchor="middle">v(t) = V_m sin(ωt)</text>

        <!-- Right: Impedance Triangle -->
        <polygon points="325,138 475,138 475,44" class="svg-tri-fill"/>
        <line x1="325" y1="138" x2="475" y2="138" class="svg-wire"/>
        <line x1="475" y1="138" x2="475" y2="44" class="svg-wire-accent"/>
        <line x1="325" y1="138" x2="475" y2="44" class="svg-wire-red" stroke-width="2.4"/>
        <text x="400" y="154" class="svg-lbl" text-anchor="middle">Resistance R</text>
        <text x="484" y="95" class="svg-lbl-accent">X = X_L − X_C</text>
        <text x="382" y="82" class="svg-lbl-red" text-anchor="middle">Z = √(R² + X²)</text>
        <text x="358" y="131" class="svg-lbl-accent">φ</text>
        <text x="410" y="168" class="svg-fig-sub" text-anchor="middle">Impedance Triangle (cos φ = R/Z)</text>
      </svg>`
    },

    // AC Power Triangle & Power Factor Correction
    'fig-power-triangle': {
      caption: 'Fig. 7.1: AC Power Triangle & Capacitor Bank PF Improvement (Q_c = P(tan φ₁ − tan φ₂))',
      svg: `<svg viewBox="0 0 460 185" class="eee-svg" role="img" aria-label="AC Power Triangle and PF Correction">
        <line x1="50" y1="145" x2="345" y2="145" class="svg-wire" stroke-width="2.2"/>
        <line x1="345" y1="145" x2="345" y2="30" class="svg-wire-red" stroke-width="2.2"/>
        <line x1="50" y1="145" x2="345" y2="30" class="svg-wire-red" stroke-width="2"/>
        <!-- Improved S2 -->
        <line x1="50" y1="145" x2="345" y2="92" class="svg-wire-accent" stroke-width="2.4"/>
        <line x1="354" y1="30" x2="354" y2="92" class="svg-wire-accent" stroke-dasharray="4 2"/>
        <text x="195" y="164" class="svg-lbl" text-anchor="middle">Active Power P = VI cos φ (kW)</text>
        <text x="180" y="76" class="svg-lbl-red">Old S₁ (kVA)</text>
        <text x="215" y="112" class="svg-lbl-accent">New S₂ (kVA)</text>
        <text x="364" y="64" class="svg-lbl-accent">Q_c (Capacitor kVAR)</text>
        <text x="356" y="122" class="svg-lbl">Q₂</text>
        <text x="108" y="138" class="svg-lbl-accent">φ₂</text>
        <text x="128" y="126" class="svg-lbl-red">φ₁</text>
      </svg>`
    },

    // Series RLC Resonance Bell Curve (I vs f, Half-Power Points f1, f2)
    'fig-rlc-resonance': {
      caption: 'Fig. 8.1: Series RLC Resonance Curve — Peak Current I_max = V/R at f₀, Half-Power Points (0.707 I_max) define BW = f₂ − f₁',
      svg: `<svg viewBox="0 0 480 185" class="eee-svg" role="img" aria-label="Series RLC Resonance Bell Curve">
        <line x1="48" y1="148" x2="445" y2="148" class="svg-wire"/>
        <line x1="48" y1="148" x2="48" y2="20" class="svg-wire"/>
        <text x="454" y="152" class="svg-lbl">f</text>
        <text x="42" y="18" class="svg-lbl" text-anchor="end">I</text>

        <!-- Bell Curve -->
        <path d="M 55 144 C 130 140, 175 30, 235 30 C 295 30, 340 140, 425 144" class="svg-wire-accent" fill="none" stroke-width="2.6"/>

        <!-- Center f0 -->
        <line x1="235" y1="30" x2="235" y2="148" class="svg-grid-line" stroke-dasharray="4 3"/>
        <circle cx="235" cy="30" r="4" class="svg-fill-accent"/>
        <text x="235" y="164" class="svg-lbl-accent" text-anchor="middle">f₀ = 1/(2π√LC)</text>
        <text x="235" y="21" class="svg-lbl-accent" text-anchor="middle">I_max = V/R</text>

        <!-- 0.707 I_max Half-Power line -->
        <line x1="48" y1="68" x2="320" y2="68" class="svg-wire-red" stroke-dasharray="4 3"/>
        <line x1="186" y1="68" x2="186" y2="148" class="svg-grid-line" stroke-dasharray="3 3"/>
        <line x1="284" y1="68" x2="284" y2="148" class="svg-grid-line" stroke-dasharray="3 3"/>
        <circle cx="186" cy="68" r="3.5" class="svg-fill-red"/>
        <circle cx="284" cy="68" r="3.5" class="svg-fill-red"/>
        <text x="115" y="62" class="svg-lbl-red" text-anchor="middle">0.707 I_max (−3 dB)</text>
        <text x="186" y="164" class="svg-lbl" text-anchor="middle">f₁</text>
        <text x="284" y="164" class="svg-lbl" text-anchor="middle">f₂</text>
        <text x="235" y="96" class="svg-lbl-red" text-anchor="middle">← BW = f₀/Q →</text>
      </svg>`
    },

    // 3-Phase Balanced Star (Y) & Delta (Δ) Connections
    'fig-three-phase': {
      caption: 'Fig. 9.1: Balanced 3-Phase Star (V_L = √3 V_p, I_L = I_p) vs. Delta (V_L = V_p, I_L = √3 I_p)',
      svg: `<svg viewBox="0 0 540 175" class="eee-svg" role="img" aria-label="Three Phase Star and Delta Connections">
        <!-- Star -->
        <text x="125" y="18" class="svg-fig-sub" text-anchor="middle">3-Phase Star (Y)</text>
        <line x1="125" y1="32" x2="125" y2="92" class="svg-wire"/>
        <line x1="125" y1="92" x2="65" y2="132" class="svg-wire"/>
        <line x1="125" y1="92" x2="185" y2="132" class="svg-wire"/>
        <line x1="125" y1="92" x2="210" y2="92" class="svg-grid-line" stroke-dasharray="4 3"/>
        ${nodeDot(125, 32, 'R', 0, -8)}
        ${nodeDot(65, 132, 'Y', -11, 5)}
        ${nodeDot(185, 132, 'B', 11, 5)}
        ${nodeDot(125, 92, 'N', -11, -6)}
        <text x="125" y="164" class="svg-lbl-accent" text-anchor="middle">V_L = √3 V_p | I_L = I_p</text>

        <line x1="265" y1="20" x2="265" y2="165" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Delta -->
        <text x="405" y="18" class="svg-fig-sub" text-anchor="middle">3-Phase Delta (Δ)</text>
        <polygon points="405,34 340,134 470,134" class="svg-wire" fill="none"/>
        ${nodeDot(405, 34, 'R', 0, -8)}
        ${nodeDot(340, 134, 'Y', -11, 5)}
        ${nodeDot(470, 134, 'B', 11, 5)}
        <text x="405" y="164" class="svg-lbl-accent" text-anchor="middle">V_L = V_p | I_L = √3 I_p</text>
      </svg>`
    },

    // Two-Port Network General Model (V1, I1, V2, I2)
    'fig-two-port': {
      caption: 'Fig. 10.1: General Two-Port Network (Port 1: V₁, I₁ | Port 2: V₂, I₂) — Z, Y, h & ABCD Parameter Conventions',
      svg: `<svg viewBox="0 0 460 155" class="eee-svg" role="img" aria-label="Two-Port Network Diagram">
        <!-- Center Box -->
        <rect x="145" y="34" width="170" height="86" rx="10" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="230" y="72" class="svg-lbl-accent" text-anchor="middle" font-size="14">Linear Two-Port</text>
        <text x="230" y="92" class="svg-lbl-muted" text-anchor="middle">Z / Y / h / ABCD</text>

        <!-- Port 1 -->
        <line x1="55" y1="54" x2="145" y2="54" class="svg-wire"/>
        <line x1="55" y1="100" x2="145" y2="100" class="svg-wire"/>
        <circle cx="55" cy="54" r="4" class="svg-term"/>
        <circle cx="55" cy="100" r="4" class="svg-term"/>
        <text x="98" y="45" class="svg-lbl-accent" text-anchor="middle">I₁ →</text>
        <text x="36" y="81" class="svg-lbl" text-anchor="middle">+ V₁ −</text>

        <!-- Port 2 -->
        <line x1="315" y1="54" x2="405" y2="54" class="svg-wire"/>
        <line x1="315" y1="100" x2="405" y2="100" class="svg-wire"/>
        <circle cx="405" cy="54" r="4" class="svg-term"/>
        <circle cx="405" cy="100" r="4" class="svg-term"/>
        <text x="360" y="45" class="svg-lbl-accent" text-anchor="middle">← I₂</text>
        <text x="424" y="81" class="svg-lbl" text-anchor="middle">+ V₂ −</text>

        <text x="230" y="142" class="svg-lbl-muted" text-anchor="middle">Reciprocal: Z₁₂ = Z₂₁ &amp; AD − BC = 1 | Symmetric: Z₁₁ = Z₂₂ &amp; A = D</text>
      </svg>`
    },

    // ==================== ELECTRICAL MACHINES VECTOR SVG DIAGRAMS ====================
    'fig-dc-gen-types': {
      caption: 'Fig. M1.1: DC Shunt Generator (I_a = I_L + I_sh, E_g = V + I_a R_a) vs. DC Series Generator (I_a = I_se = I_L)',
      svg: `<svg viewBox="0 0 560 175" class="eee-svg" role="img" aria-label="DC Shunt and Series Generator Circuits">
        <!-- Shunt Generator -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">DC Shunt Generator</text>
        <polyline points="68,142 68,36 220,36 220,60" class="svg-wire" fill="none"/>
        <circle cx="68" cy="88" r="20" class="svg-comp"/>
        <text x="68" y="93" class="svg-lbl-accent" text-anchor="middle">G</text>
        <text x="42" y="92" class="svg-lbl-accent" text-anchor="end">E_g</text>
        <text x="78" y="54" class="svg-lbl">R_a</text>
        <line x1="145" y1="36" x2="145" y2="62" class="svg-wire"/>
        ${vRes(145, 62, 'R_sh', false)}
        <line x1="145" y1="112" x2="145" y2="142" class="svg-wire"/>
        ${vRes(220, 62, 'Load', true)}
        <polyline points="220,112 220,142 68,142" class="svg-wire" fill="none"/>
        ${nodeDot(145, 36, '')}
        <text x="108" y="30" class="svg-lbl-accent" text-anchor="middle">I_a →</text>
        <text x="186" y="30" class="svg-lbl-accent" text-anchor="middle">I_L →</text>
        <text x="135" y="164" class="svg-lbl-muted" text-anchor="middle">I_a = I_L + I_sh | E_g = V + I_a R_a</text>

        <line x1="286" y1="16" x2="286" y2="165" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Series Generator -->
        <text x="425" y="18" class="svg-fig-sub" text-anchor="middle">DC Series Generator</text>
        <polyline points="348,142 348,36 396,36" class="svg-wire" fill="none"/>
        <circle cx="348" cy="88" r="20" class="svg-comp"/>
        <text x="348" y="93" class="svg-lbl-accent" text-anchor="middle">G</text>
        <text x="322" y="92" class="svg-lbl-accent" text-anchor="end">E_g</text>
        ${hRes(396, 36, 'R_se', true)}
        <polyline points="446,36 492,36 492,62" class="svg-wire" fill="none"/>
        ${vRes(492, 62, 'Load', true)}
        <polyline points="492,112 492,142 348,142" class="svg-wire" fill="none"/>
        <text x="425" y="164" class="svg-lbl-muted" text-anchor="middle">I_a = I_se = I_L | E_g = V + I_a(R_a + R_se)</text>
      </svg>`
    },

    'fig-dc-motor-char': {
      caption: 'Fig. M2.1: DC Motor Characteristics — Torque vs. Armature Current (T–I_a) & Speed vs. Torque (N–T)',
      svg: `<svg viewBox="0 0 540 185" class="eee-svg" role="img" aria-label="DC Motor Torque and Speed Characteristics">
        <!-- Left: T vs Ia -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">Torque vs. I_a (T_a ∝ Φ I_a)</text>
        <line x1="42" y1="148" x2="235" y2="148" class="svg-wire"/>
        <line x1="42" y1="148" x2="42" y2="30" class="svg-wire"/>
        <text x="242" y="152" class="svg-lbl">I_a</text>
        <text x="35" y="34" class="svg-lbl" text-anchor="end">T</text>
        <!-- Shunt straight line -->
        <line x1="42" y1="148" x2="215" y2="56" class="svg-wire-accent" stroke-width="2.2"/>
        <text x="218" y="55" class="svg-lbl-accent">Shunt (T ∝ I_a)</text>
        <!-- Series parabolic then straight -->
        <path d="M 42 148 Q 115 144, 175 38" class="svg-wire-red" fill="none" stroke-width="2.4"/>
        <text x="150" y="34" class="svg-lbl-red">Series (T ∝ I_a²)</text>

        <line x1="274" y1="18" x2="274" y2="170" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: N vs T -->
        <text x="410" y="18" class="svg-fig-sub" text-anchor="middle">Speed vs. Load Torque (N–T)</text>
        <line x1="315" y1="148" x2="505" y2="148" class="svg-wire"/>
        <line x1="315" y1="148" x2="315" y2="30" class="svg-wire"/>
        <text x="512" y="152" class="svg-lbl">T</text>
        <text x="308" y="34" class="svg-lbl" text-anchor="end">N</text>
        <!-- Shunt nearly constant speed -->
        <line x1="315" y1="84" x2="495" y2="96" class="svg-wire-accent" stroke-width="2.4"/>
        <text x="462" y="84" class="svg-lbl-accent" text-anchor="middle">Shunt (≈Const.)</text>
        <!-- Series hyperbolic runaway at no-load! -->
        <path d="M 328 32 C 334 95, 365 128, 495 140" class="svg-wire-red" fill="none" stroke-width="2.4"/>
        <text x="415" y="46" class="svg-lbl-red" text-anchor="middle">Series (No-Load Runaway!)</text>
        <text x="410" y="170" class="svg-lbl-muted" text-anchor="middle">Never start DC Series Motor without load!</text>
      </svg>`
    },

    'fig-xfmr-equiv': {
      caption: 'Fig. M3.1: Approximate Equivalent Circuit of 1-Phase Transformer Referred to Primary (R_01 = R₁ + a²R₂, X_01 = X₁ + a²X₂)',
      svg: `<svg viewBox="0 0 540 165" class="eee-svg" role="img" aria-label="Transformer Approximate Equivalent Circuit">
        <polyline points="52,136 52,42 204,42" class="svg-wire" fill="none"/>
        ${acSource(52, 89, 'V₁')}
        <!-- Shunt No-Load Branch R0 || jXm -->
        ${nodeDot(125, 42, '')}
        <polyline points="125,42 125,60 100,60 100,64" class="svg-wire" fill="none"/>
        ${vRes(100, 64, 'R₀', false)}
        <polyline points="100,114 100,122 125,122 125,136" class="svg-wire" fill="none"/>
        <polyline points="125,60 152,60 152,68" class="svg-wire" fill="none"/>
        <path d="M 152 68 a 5 5 0 0 1 0 10 a 5 5 0 0 1 0 10 a 5 5 0 0 1 0 10 a 5 5 0 0 1 0 10" class="svg-wire"/>
        <text x="163" y="92" class="svg-lbl">jX_m</text>
        <polyline points="152,108 152,122 125,122" class="svg-wire" fill="none"/>
        <text x="125" y="32" class="svg-lbl-accent" text-anchor="middle">I₀↓</text>

        <!-- Series R01 + jX01 -->
        ${hRes(204, 42, 'R_01', true)}
        <line x1="254" y1="42" x2="282" y2="42" class="svg-wire"/>
        ${hInd(282, 42, 'jX_01')}
        <polyline points="334,42 435,42 435,64" class="svg-wire" fill="none"/>
        <text x="380" y="34" class="svg-lbl-accent" text-anchor="middle">I₂' →</text>

        <!-- Referred Load Z_L' -->
        <rect x="417" y="64" width="36" height="50" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="435" y="93" class="svg-lbl-accent" text-anchor="middle">Z_L'</text>
        <text x="466" y="93" class="svg-lbl">V₂'</text>
        <polyline points="435,114 435,136 52,136" class="svg-wire" fill="none"/>

        <text x="270" y="158" class="svg-lbl-muted" text-anchor="middle">R_01 = R₁ + R₂/K² | X_01 = X₁ + X₂/K² | Z_L' = Z_L/K² (K = N₂/N₁)</text>
      </svg>`
    },

    'fig-xfmr-oc-sc': {
      caption: 'Fig. M4.1: Transformer Open-Circuit Test (LV Side → Core Loss P_i, R₀, X_m) & Short-Circuit Test (HV Side → Copper Loss P_cu, R_01, X_01)',
      svg: `<svg viewBox="0 0 560 165" class="eee-svg" role="img" aria-label="Transformer OC and SC Test Diagrams">
        <!-- OC Test -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">OC Test (Rated V on LV Side)</text>
        <rect x="148" y="42" width="58" height="86" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="177" y="79" class="svg-lbl-accent" text-anchor="middle">LV | HV</text>
        <text x="177" y="98" class="svg-lbl-muted" text-anchor="middle">OPEN</text>
        <polyline points="46,122 46,48 148,48" class="svg-wire" fill="none"/>
        <polyline points="46,122 148,122" class="svg-wire" fill="none"/>
        ${acSource(46, 85, 'V_rated')}
        <circle cx="96" cy="48" r="11" class="svg-comp"/><text x="96" y="52" class="svg-lbl-accent" text-anchor="middle">W</text>
        <circle cx="228" cy="54" r="4" class="svg-term"/><circle cx="228" cy="116" r="4" class="svg-term"/>
        <line x1="206" y1="54" x2="224" y2="54" class="svg-wire"/><line x1="206" y1="116" x2="224" y2="116" class="svg-wire"/>
        <text x="135" y="156" class="svg-lbl-accent" text-anchor="middle">W_oc ≈ Core Loss P_i (I₀ ≈ 2–5%)</text>

        <line x1="280" y1="16" x2="280" y2="160" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- SC Test -->
        <text x="425" y="18" class="svg-fig-sub" text-anchor="middle">SC Test (5–10% V on HV Side)</text>
        <rect x="426" y="42" width="58" height="86" rx="6" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="455" y="79" class="svg-lbl-red" text-anchor="middle">HV | LV</text>
        <text x="455" y="98" class="svg-lbl-muted" text-anchor="middle">SHORT</text>
        <polyline points="324,122 324,48 426,48" class="svg-wire" fill="none"/>
        <polyline points="324,122 426,122" class="svg-wire" fill="none"/>
        ${acSource(324, 85, 'V_sc')}
        <circle cx="374" cy="48" r="11" class="svg-comp"/><text x="374" y="52" class="svg-lbl-accent" text-anchor="middle">W</text>
        <polyline points="484,54 510,54 510,116 484,116" class="svg-wire-red" stroke-width="2.4" fill="none"/>
        <text x="425" y="156" class="svg-lbl-red" text-anchor="middle">W_sc ≈ Full-Load Copper Loss P_cu</text>
      </svg>`
    },

    'fig-auto-xfmr': {
      caption: 'Fig. M4.2: Step-Down Autotransformer — Single Shared Winding (Copper Saving = K, Conductive Power = K·S, Inductive Power = (1−K)·S)',
      svg: `<svg viewBox="0 0 460 170" class="eee-svg" role="img" aria-label="Autotransformer Circuit">
        <line x1="70" y1="28" x2="180" y2="28" class="svg-wire"/>
        <line x1="70" y1="142" x2="365" y2="142" class="svg-wire"/>
        <circle cx="70" cy="28" r="4" class="svg-term"/><circle cx="70" cy="142" r="4" class="svg-term"/>
        <text x="48" y="88" class="svg-lbl-accent" text-anchor="middle">V₁</text>
        <text x="125" y="21" class="svg-lbl-accent" text-anchor="middle">I₁ →</text>

        <!-- Winding A-B (Series) -->
        <path d="M 180 28 a 7 6 0 0 1 0 12 a 7 6 0 0 1 0 12 a 7 6 0 0 1 0 12 a 7 6 0 0 1 0 12" class="svg-wire"/>
        <text x="155" y="58" class="svg-lbl" text-anchor="end">N₁−N₂</text>
        ${nodeDot(180, 76, 'B', -12, 4)}
        <!-- Winding B-C (Common) -->
        <path d="M 180 76 a 7 6 0 0 1 0 13 a 7 6 0 0 1 0 13 a 7 6 0 0 1 0 13 a 7 6 0 0 1 0 13 l 0 14" class="svg-wire-accent"/>
        <text x="158" y="114" class="svg-lbl-accent" text-anchor="end">I₂−I₁↑</text>

        <!-- Output V2 -->
        <line x1="180" y1="76" x2="365" y2="76" class="svg-wire"/>
        <circle cx="365" cy="76" r="4" class="svg-term"/><circle cx="365" cy="142" r="4" class="svg-term"/>
        <text x="275" y="68" class="svg-lbl-accent" text-anchor="middle">I₂ →</text>
        <text x="388" y="112" class="svg-lbl-red" text-anchor="start">V₂ (Load)</text>
        <text x="230" y="162" class="svg-lbl-muted" text-anchor="middle">W_auto / W_2w = 1 − K | Saving = K × 100% (K = V_L / V_H)</text>
      </svg>`
    },

    'fig-3ph-xfmr-vec': {
      caption: 'Fig. M5.1: 3-Phase Distribution Transformer (Δ–Y / Dyn11) & Open-Delta (V–V) 57.7% Emergency Operation',
      svg: `<svg viewBox="0 0 540 168" class="eee-svg" role="img" aria-label="Three Phase Transformer Delta-Star and Open-Delta">
        <!-- Delta-Star -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">Δ–Y (Dyn11 — 11kV / 400V)</text>
        <polygon points="82,42 36,124 128,124" class="svg-wire" fill="none"/>
        <text x="82" y="102" class="svg-lbl-accent" text-anchor="middle">Δ HV</text>
        <text x="155" y="88" class="svg-lbl-accent" text-anchor="middle">∥</text>
        <line x1="215" y1="40" x2="215" y2="92" class="svg-wire-accent"/>
        <line x1="215" y1="92" x2="172" y2="124" class="svg-wire-accent"/>
        <line x1="215" y1="92" x2="258" y2="124" class="svg-wire-accent"/>
        ${nodeDot(215, 92, 'N', 12, -2)}
        <text x="135" y="154" class="svg-lbl-muted" text-anchor="middle">Neutral N supplies 230V 1-Ph + 400V 3-Ph</text>

        <line x1="285" y1="18" x2="285" y2="160" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Open Delta V-V -->
        <text x="415" y="18" class="svg-fig-sub" text-anchor="middle">Open-Delta (V–V: 1 Unit Faulted)</text>
        <polyline points="355,126 415,42 475,126" class="svg-wire-red" stroke-width="2.4" fill="none"/>
        <line x1="355" y1="126" x2="475" y2="126" class="svg-grid-line" stroke-dasharray="5 4"/>
        ${nodeDot(415, 42, 'A', 0, -9)}
        ${nodeDot(355, 126, 'B', -12, 4)}
        ${nodeDot(475, 126, 'C', 12, 4)}
        <text x="415" y="114" class="svg-lbl-muted" text-anchor="middle">(3rd Unit Removed)</text>
        <text x="415" y="154" class="svg-lbl-red" text-anchor="middle">S_VV = 57.7% of S_ΔΔ (Utilization = 86.6%)</text>
      </svg>`
    },

    'fig-im-equiv-power': {
      caption: 'Fig. M6.1: 3-Phase Induction Motor Power Flow Stages — Golden Ratio P_ag : P_rcu : P_m = 1 : s : (1 − s)',
      svg: `<svg viewBox="0 0 580 155" class="eee-svg" role="img" aria-label="Induction Motor Power Flow Diagram">
        <!-- Boxes -->
        <rect x="14" y="34" width="96" height="54" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="62" y="57" class="svg-lbl-accent" text-anchor="middle">Stator Input</text>
        <text x="62" y="75" class="svg-lbl" text-anchor="middle">P_in</text>

        <line x1="110" y1="61" x2="152" y2="61" class="svg-wire-accent"/>
        <line x1="131" y1="61" x2="131" y2="112" class="svg-wire-red"/>
        <text x="131" y="128" class="svg-lbl-red" text-anchor="middle">P_scu + P_i</text>

        <rect x="152" y="34" width="106" height="54" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="205" y="57" class="svg-lbl-accent" text-anchor="middle">Air-Gap Power</text>
        <text x="205" y="75" class="svg-lbl" text-anchor="middle">P_ag (1)</text>

        <line x1="258" y1="61" x2="306" y2="61" class="svg-wire-accent"/>
        <line x1="282" y1="61" x2="282" y2="112" class="svg-wire-red"/>
        <text x="282" y="128" class="svg-lbl-red" text-anchor="middle">P_rcu = s·P_ag</text>

        <rect x="306" y="34" width="114" height="54" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="363" y="57" class="svg-lbl-accent" text-anchor="middle">Gross Mech.</text>
        <text x="363" y="75" class="svg-lbl" text-anchor="middle">P_m = (1−s)P_ag</text>

        <line x1="420" y1="61" x2="464" y2="61" class="svg-wire-accent"/>
        <line x1="442" y1="61" x2="442" y2="112" class="svg-wire-red"/>
        <text x="442" y="128" class="svg-lbl-red" text-anchor="middle">P_f+w</text>

        <rect x="464" y="34" width="102" height="54" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="515" y="57" class="svg-lbl-accent" text-anchor="middle">Shaft Output</text>
        <text x="515" y="75" class="svg-lbl" text-anchor="middle">P_out</text>

        <text x="290" y="148" class="svg-lbl-muted" text-anchor="middle">Rotor Efficiency η_rotor = P_m / P_ag = 1 − s | Gross Torque T_g = P_ag / ω_s</text>
      </svg>`
    },

    'fig-im-torque-slip': {
      caption: 'Fig. M7.1: 3-Phase Induction Motor Torque–Slip Curve (T_max at s_m = R₂/X_20; Adding R_ext shifts peak left without changing T_max!)',
      svg: `<svg viewBox="0 0 500 185" class="eee-svg" role="img" aria-label="Induction Motor Torque Slip Curve">
        <line x1="55" y1="145" x2="455" y2="145" class="svg-wire"/>
        <line x1="55" y1="145" x2="55" y2="22" class="svg-wire"/>
        <text x="462" y="149" class="svg-lbl">s (1 → 0)</text>
        <text x="48" y="26" class="svg-lbl" text-anchor="end">T</text>

        <!-- Low R2 curve (normal cage) -->
        <path d="M 62 114 C 165 102, 295 36, 342 36 C 378 36, 408 92, 435 145" class="svg-wire-accent" fill="none" stroke-width="2.5"/>
        <!-- High R2 curve (added rotor resistance) -->
        <path d="M 62 36 C 140 36, 285 68, 435 145" class="svg-wire-red" fill="none" stroke-width="2" stroke-dasharray="5 3"/>

        <line x1="55" y1="36" x2="355" y2="36" class="svg-grid-line" stroke-dasharray="3 3"/>
        <circle cx="342" cy="36" r="4" class="svg-fill-accent"/>
        <line x1="342" y1="36" x2="342" y2="145" class="svg-grid-line" stroke-dasharray="3 3"/>
        <text x="342" y="25" class="svg-lbl-accent" text-anchor="middle">T_max (Independent of R₂!)</text>
        <text x="342" y="162" class="svg-lbl-accent" text-anchor="middle">s_m = R₂/X_20</text>
        <text x="62" y="162" class="svg-lbl" text-anchor="middle">s = 1 (Start)</text>
        <text x="435" y="162" class="svg-lbl" text-anchor="middle">s = 0 (N_s)</text>
        <text x="155" y="54" class="svg-lbl-red">R₂ = X_20 ⇒ T_st = T_max</text>
        <text x="90" y="128" class="svg-lbl-accent">T_st (Normal)</text>
      </svg>`
    },

    'fig-sync-gen-phasor': {
      caption: 'Fig. M8.1: Synchronous Generator (Alternator) Equivalent Circuit & Lagging PF Phasor Diagram (E_f = V + I_a R_a + j I_a X_s)',
      svg: `<svg viewBox="0 0 540 175" class="eee-svg" role="img" aria-label="Synchronous Generator Equivalent Circuit and Phasor Diagram">
        <!-- Left: Equiv Circuit -->
        <text x="125" y="18" class="svg-fig-sub" text-anchor="middle">Per-Phase Equivalent</text>
        <polyline points="48,136 48,46 84,46" class="svg-wire" fill="none"/>
        ${acSource(48, 91, 'E_f')}
        ${hRes(84, 46, 'R_a', true)}
        <line x1="134" y1="46" x2="148" y2="46" class="svg-wire"/>
        ${hInd(148, 46, 'jX_s')}
        <line x1="200" y1="46" x2="230" y2="46" class="svg-wire"/>
        <circle cx="230" cy="46" r="4" class="svg-term"/>
        <line x1="48" y1="136" x2="230" y2="136" class="svg-wire"/>
        <circle cx="230" cy="136" r="4" class="svg-term"/>
        <text x="242" y="95" class="svg-lbl-accent">V_t</text>

        <line x1="278" y1="18" x2="278" y2="162" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Lagging PF Phasor -->
        <text x="412" y="18" class="svg-fig-sub" text-anchor="middle">Lagging PF Phasor (E_f > V)</text>
        <!-- V horizontal -->
        <line x1="315" y1="115" x2="430" y2="115" class="svg-wire" stroke-width="2.4"/>
        <text x="372" y="132" class="svg-lbl" text-anchor="middle">V (Ref 0°)</text>
        <!-- Ia lagging by phi -->
        <line x1="315" y1="115" x2="390" y2="148" class="svg-wire-accent" stroke-width="2"/>
        <text x="398" y="154" class="svg-lbl-accent">I_a (lag φ)</text>
        <!-- Ia Ra -->
        <line x1="430" y1="115" x2="452" y2="124" class="svg-wire"/>
        <!-- j Ia Xs perpendicular to Ia -->
        <line x1="452" y1="124" x2="484" y2="44" class="svg-wire-accent" stroke-width="2"/>
        <text x="492" y="88" class="svg-lbl-accent">jI_a X_s</text>
        <!-- Ef resultant -->
        <line x1="315" y1="115" x2="484" y2="44" class="svg-wire-red" stroke-width="2.5"/>
        <text x="392" y="72" class="svg-lbl-red">E_f∠δ</text>
        <text x="358" y="108" class="svg-lbl-red">δ</text>
      </svg>`
    },

    'fig-sync-vcurve': {
      caption: 'Fig. M9.1: Synchronous Motor V-Curves (I_a vs. I_f) — Under-Excited (Lagging), Unity PF (Min I_a) & Over-Excited (Leading / Condenser)',
      svg: `<svg viewBox="0 0 490 185" class="eee-svg" role="img" aria-label="Synchronous Motor V Curves">
        <line x1="55" y1="148" x2="450" y2="148" class="svg-wire"/>
        <line x1="55" y1="148" x2="55" y2="20" class="svg-wire"/>
        <text x="458" y="152" class="svg-lbl">I_f</text>
        <text x="46" y="25" class="svg-lbl" text-anchor="end">I_a</text>

        <!-- Full load V -->
        <path d="M 105 32 Q 250 132, 415 32" class="svg-wire-red" fill="none" stroke-width="2.2"/>
        <text x="420" y="36" class="svg-lbl-red">Full Load</text>
        <!-- Half load V -->
        <path d="M 125 56 Q 245 144, 390 56" class="svg-wire-accent" fill="none" stroke-width="2.2"/>
        <text x="395" y="60" class="svg-lbl-accent">Half Load</text>
        <!-- No load V -->
        <path d="M 150 86 Q 238 158, 360 86" class="svg-wire" fill="none" stroke-width="2"/>
        <text x="366" y="90" class="svg-lbl">No Load</text>

        <!-- Unity PF Locus -->
        <line x1="238" y1="145" x2="256" y2="34" class="svg-grid-line" stroke-dasharray="5 3"/>
        <text x="256" y="25" class="svg-lbl-accent" text-anchor="middle">Unity PF Locus (Min I_a)</text>

        <text x="145" y="168" class="svg-lbl-red" text-anchor="middle">← Under-Excited (Lagging PF)</text>
        <text x="362" y="168" class="svg-lbl-accent" text-anchor="middle">Over-Excited (Leading / Condenser) →</text>
      </svg>`
    },

    // ==================== POWER SYSTEMS & PROTECTION VECTOR SVG DIAGRAMS ====================
    'fig-ps-load-curve': {
      caption: 'Fig. P1.1: Daily Chronological Load Curve vs. Load Duration Curve (Base Load vs. Peak Load, Area = kWh Energy)',
      svg: `<svg viewBox="0 0 540 180" class="eee-svg" role="img" aria-label="Daily Load Curve and Load Duration Curve">
        <!-- Left: Daily Load Curve -->
        <text x="132" y="18" class="svg-fig-sub" text-anchor="middle">Daily Load Curve (MW vs. Time)</text>
        <line x1="38" y1="145" x2="242" y2="145" class="svg-wire"/>
        <line x1="38" y1="145" x2="38" y2="30" class="svg-wire"/>
        <text x="32" y="34" class="svg-lbl" text-anchor="end">MW</text>
        <text x="246" y="149" class="svg-lbl">24h</text>
        <path d="M 38 112 L 75 116 L 110 86 L 150 92 L 195 44 L 220 58 L 240 105 L 240 145 L 38 145 Z" class="svg-tri-fill"/>
        <polyline points="38,112 75,116 110,86 150,92 195,44 220,58 240,105" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <line x1="38" y1="84" x2="240" y2="84" class="svg-wire-red" stroke-dasharray="4 3"/>
        <text x="195" y="36" class="svg-lbl-red" text-anchor="middle">Peak Load</text>
        <text x="112" y="78" class="svg-lbl-red">Avg Load</text>
        <text x="135" y="132" class="svg-lbl-accent" text-anchor="middle">Base Load (Nuclear/Coal/CCGT)</text>

        <line x1="276" y1="18" x2="276" y2="166" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Load Duration Curve -->
        <text x="408" y="18" class="svg-fig-sub" text-anchor="middle">Load Duration Curve (Descending)</text>
        <line x1="312" y1="145" x2="508" y2="145" class="svg-wire"/>
        <line x1="312" y1="145" x2="312" y2="30" class="svg-wire"/>
        <path d="M 312 42 C 345 62, 395 96, 505 112 L 505 145 L 312 145 Z" class="svg-tri-fill"/>
        <path d="M 312 42 C 345 62, 395 96, 505 112" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <line x1="312" y1="112" x2="505" y2="112" class="svg-grid-line" stroke-dasharray="4 3"/>
        <text x="352" y="54" class="svg-lbl-red">Peak (GT/Hydro)</text>
        <text x="410" y="132" class="svg-lbl-accent" text-anchor="middle">Base Load Area = kWh</text>
        <text x="410" y="166" class="svg-lbl-muted" text-anchor="middle">LF = Avg/Max ≤ 1 | Diversity Factor > 1</text>
      </svg>`
    },

    'fig-ps-line-models': {
      caption: 'Fig. P3.1: Medium Transmission Line — Nominal-π Model (A = D = 1 + YZ/2, B = Z, C = Y(1 + YZ/4), AD − BC = 1)',
      svg: `<svg viewBox="0 0 500 165" class="eee-svg" role="img" aria-label="Nominal Pi Transmission Line Model">
        <line x1="48" y1="44" x2="185" y2="44" class="svg-wire"/>
        <line x1="48" y1="132" x2="452" y2="132" class="svg-wire"/>
        <circle cx="48" cy="44" r="4" class="svg-term"/><circle cx="48" cy="132" r="4" class="svg-term"/>
        <text x="28" y="92" class="svg-lbl-accent" text-anchor="middle">V_S</text>
        <text x="82" y="34" class="svg-lbl-accent" text-anchor="middle">I_S →</text>

        <!-- Left Shunt Y/2 -->
        ${nodeDot(125, 44, '')}
        <line x1="125" y1="44" x2="125" y2="76" class="svg-wire-accent"/>
        <line x1="112" y1="76" x2="138" y2="76" class="svg-wire-thick"/>
        <line x1="112" y1="86" x2="138" y2="86" class="svg-wire-thick"/>
        <line x1="125" y1="86" x2="125" y2="132" class="svg-wire-accent"/>
        <text x="106" y="86" class="svg-lbl-accent" text-anchor="end">Y/2</text>

        <!-- Series Z = R + jXL -->
        ${hRes(185, 44, 'R', true)}
        <line x1="235" y1="44" x2="255" y2="44" class="svg-wire"/>
        ${hInd(255, 44, 'jX_L')}
        <line x1="307" y1="44" x2="452" y2="44" class="svg-wire"/>

        <!-- Right Shunt Y/2 -->
        ${nodeDot(375, 44, '')}
        <line x1="375" y1="44" x2="375" y2="76" class="svg-wire-accent"/>
        <line x1="362" y1="76" x2="388" y2="76" class="svg-wire-thick"/>
        <line x1="362" y1="86" x2="388" y2="86" class="svg-wire-thick"/>
        <line x1="375" y1="86" x2="375" y2="132" class="svg-wire-accent"/>
        <text x="394" y="86" class="svg-lbl-accent" text-anchor="start">Y/2</text>

        <circle cx="452" cy="44" r="4" class="svg-term"/><circle cx="452" cy="132" r="4" class="svg-term"/>
        <text x="418" y="34" class="svg-lbl-red" text-anchor="middle">I_R →</text>
        <text x="474" y="92" class="svg-lbl-red" text-anchor="middle">V_R</text>
        <text x="250" y="156" class="svg-lbl-muted" text-anchor="middle">Ferranti Effect (No-Load): V_R > V_S | SIL = V_L² / √(L/C)</text>
      </svg>`
    },

    'fig-ps-sag-insulator': {
      caption: 'Fig. P4.1: Overhead Conductor Sag (S = wL² / 8T) & 3-Disc Suspension Insulator String (K = C₁/C, η = V / (3 V₃))',
      svg: `<svg viewBox="0 0 560 175" class="eee-svg" role="img" aria-label="Line Sag and Suspension Insulator String">
        <!-- Left: Sag -->
        <text x="138" y="18" class="svg-fig-sub" text-anchor="middle">Overhead Line Sag (Equal Supports)</text>
        <line x1="38" y1="44" x2="38" y2="148" class="svg-wire-thick"/>
        <line x1="238" y1="44" x2="238" y2="148" class="svg-wire-thick"/>
        <line x1="38" y1="48" x2="238" y2="48" class="svg-grid-line" stroke-dasharray="4 3"/>
        <path d="M 38 48 Q 138 136 238 48" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <line x1="138" y1="48" x2="138" y2="92" class="svg-wire-red" stroke-width="2"/>
        <text x="148" y="74" class="svg-lbl-red">Sag S</text>
        <text x="138" y="38" class="svg-lbl" text-anchor="middle">← Span L →</text>
        <text x="138" y="164" class="svg-lbl-accent" text-anchor="middle">S = wL² / (8T) | Tension T</text>

        <line x1="280" y1="16" x2="280" y2="165" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: 3-Disc Insulator String -->
        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">3-Disc Suspension Insulator String</text>
        <line x1="336" y1="34" x2="466" y2="34" class="svg-wire-thick"/>
        <text x="332" y="38" class="svg-lbl-muted" text-anchor="end">Tower</text>
        <line x1="336" y1="34" x2="336" y2="142" class="svg-wire"/>
        <!-- 3 Discs -->
        <line x1="422" y1="34" x2="422" y2="142" class="svg-wire-accent"/>
        <rect x="408" y="48" width="28" height="14" rx="4" class="svg-comp"/><text x="444" y="60" class="svg-lbl">C (V₁)</text>
        <rect x="408" y="82" width="28" height="14" rx="4" class="svg-comp"/><text x="444" y="94" class="svg-lbl">C (V₂)</text>
        <rect x="408" y="116" width="28" height="14" rx="4" class="svg-comp"/><text x="444" y="128" class="svg-lbl-red">C (V₃ max!)</text>
        <!-- Shunt C1 to tower -->
        <line x1="336" y1="72" x2="422" y2="72" class="svg-grid-line" stroke-dasharray="3 2"/><text x="378" y="68" class="svg-lbl-muted" text-anchor="middle">C₁</text>
        <line x1="336" y1="106" x2="422" y2="106" class="svg-grid-line" stroke-dasharray="3 2"/><text x="378" y="102" class="svg-lbl-muted" text-anchor="middle">C₁</text>
        <circle cx="422" cy="142" r="4.5" class="svg-fill-red"/>
        <text x="458" y="146" class="svg-lbl-red">Conductor (V)</text>
        <text x="422" y="166" class="svg-lbl-muted" text-anchor="middle">V₃ > V₂ > V₁ | Guard Ring equalizes V</text>
      </svg>`
    },

    'fig-ps-underground-cable': {
      caption: 'Fig. P4.2: Single-Core Underground Cable Cross-Section — Max Electric Stress at Conductor Surface g_max = V / (r ln(R/r))',
      svg: `<svg viewBox="0 0 460 175" class="eee-svg" role="img" aria-label="Underground Cable Cross Section and Stress">
        <!-- Concentric Circles -->
        <circle cx="130" cy="88" r="66" class="svg-tri-fill" stroke="var(--ink)" stroke-width="2.2"/>
        <circle cx="130" cy="88" r="26" class="svg-comp" stroke-width="2.2"/>
        <line x1="130" y1="88" x2="156" y2="88" class="svg-wire-red" stroke-width="2"/>
        <text x="142" y="83" class="svg-lbl-red" text-anchor="middle">r</text>
        <line x1="130" y1="88" x2="178" y2="42" class="svg-wire-accent" stroke-width="1.8"/>
        <text x="164" y="52" class="svg-lbl-accent">R</text>
        <text x="130" y="168" class="svg-lbl-muted" text-anchor="middle">Core (r) • Dielectric • Sheath (R)</text>

        <!-- Stress Profile Graph -->
        <line x1="242" y1="142" x2="432" y2="142" class="svg-wire"/>
        <line x1="242" y1="142" x2="242" y2="26" class="svg-wire"/>
        <text x="236" y="30" class="svg-lbl" text-anchor="end">g</text>
        <text x="438" y="146" class="svg-lbl">x</text>
        <path d="M 272 34 Q 320 96 418 118" class="svg-wire-red" stroke-width="2.5" fill="none"/>
        <line x1="272" y1="34" x2="272" y2="142" class="svg-grid-line" stroke-dasharray="3 3"/>
        <line x1="418" y1="118" x2="418" y2="142" class="svg-grid-line" stroke-dasharray="3 3"/>
        <text x="272" y="157" class="svg-lbl-red" text-anchor="middle">r (g_max)</text>
        <text x="418" y="157" class="svg-lbl" text-anchor="middle">R (g_min)</text>
        <text x="348" y="54" class="svg-lbl-accent" text-anchor="middle">Optimal: R / r = e = 2.718</text>
        <text x="348" y="74" class="svg-lbl-red" text-anchor="middle">g_max / g_min = R / r</text>
      </svg>`
    },

    'fig-ps-per-unit-sld': {
      caption: 'Fig. P5.1: Single-Line Diagram (SLD) with 3 Per-Unit Voltage Base Zones (Zone 1: Gen | Zone 2: Line | Zone 3: Motor)',
      svg: `<svg viewBox="0 0 580 155" class="eee-svg" role="img" aria-label="Power System Single Line Diagram Per Unit Zones">
        <!-- Zone Separators -->
        <line x1="168" y1="16" x2="168" y2="132" class="svg-grid-line" stroke-dasharray="4 3"/>
        <line x1="412" y1="16" x2="412" y2="132" class="svg-grid-line" stroke-dasharray="4 3"/>
        <text x="90" y="24" class="svg-fig-sub" text-anchor="middle">Zone 1 (11 kV)</text>
        <text x="290" y="24" class="svg-fig-sub" text-anchor="middle">Zone 2 (132 kV Line)</text>
        <text x="492" y="24" class="svg-fig-sub" text-anchor="middle">Zone 3 (11 kV)</text>

        <!-- Generator -->
        <circle cx="62" cy="78" r="20" class="svg-comp"/>
        <text x="62" y="83" class="svg-lbl-accent" text-anchor="middle">G</text>
        <line x1="82" y1="78" x2="144" y2="78" class="svg-wire"/>

        <!-- Step-up Transformer T1 -->
        <circle cx="158" cy="78" r="14" class="svg-comp"/>
        <circle cx="178" cy="78" r="14" class="svg-comp"/>
        <text x="168" y="108" class="svg-lbl-accent" text-anchor="middle">T₁ (11/132)</text>

        <!-- Transmission Line -->
        <line x1="192" y1="78" x2="258" y2="78" class="svg-wire"/>
        ${hInd(258, 78, 'jX_line')}
        <line x1="310" y1="78" x2="388" y2="78" class="svg-wire"/>

        <!-- Step-down Transformer T2 -->
        <circle cx="402" cy="78" r="14" class="svg-comp"/>
        <circle cx="422" cy="78" r="14" class="svg-comp"/>
        <text x="412" y="108" class="svg-lbl-accent" text-anchor="middle">T₂ (132/11)</text>

        <!-- Motor -->
        <line x1="436" y1="78" x2="498" y2="78" class="svg-wire"/>
        <circle cx="518" cy="78" r="20" class="svg-comp"/>
        <text x="518" y="83" class="svg-lbl-red" text-anchor="middle">M</text>

        <text x="290" y="144" class="svg-lbl-muted" text-anchor="middle">Same S_base (e.g. 100 MVA) across all zones | Z_base = kV_base² / MVA_base</text>
      </svg>`
    },

    'fig-ps-sym-components': {
      caption: 'Fig. P6.1: Fortescue Symmetrical Components — Positive (a-b-c), Negative (a-c-b) & Zero Sequence (In-Phase)',
      svg: `<svg viewBox="0 0 540 165" class="eee-svg" role="img" aria-label="Symmetrical Components Positive Negative Zero Sequence">
        <!-- Positive Sequence -->
        <text x="90" y="18" class="svg-fig-sub" text-anchor="middle">Positive Seq (1)</text>
        <line x1="90" y1="88" x2="145" y2="88" class="svg-wire-accent" stroke-width="2.2"/>
        <line x1="90" y1="88" x2="62" y2="132" class="svg-wire-accent" stroke-width="2.2"/>
        <line x1="90" y1="88" x2="62" y2="44" class="svg-wire-accent" stroke-width="2.2"/>
        <text x="150" y="92" class="svg-lbl-accent">I_a1</text>
        <text x="50" y="142" class="svg-lbl">I_b1</text>
        <text x="50" y="42" class="svg-lbl">I_c1</text>
        <text x="90" y="158" class="svg-lbl-muted" text-anchor="middle">120° apart (a→b→c)</text>

        <!-- Negative Sequence -->
        <text x="270" y="18" class="svg-fig-sub" text-anchor="middle">Negative Seq (2)</text>
        <line x1="270" y1="88" x2="325" y2="88" class="svg-wire-red" stroke-width="2.2"/>
        <line x1="270" y1="88" x2="242" y2="44" class="svg-wire-red" stroke-width="2.2"/>
        <line x1="270" y1="88" x2="242" y2="132" class="svg-wire-red" stroke-width="2.2"/>
        <text x="330" y="92" class="svg-lbl-red">I_a2</text>
        <text x="230" y="42" class="svg-lbl">I_b2</text>
        <text x="230" y="142" class="svg-lbl">I_c2</text>
        <text x="270" y="158" class="svg-lbl-muted" text-anchor="middle">120° reversed (a→c→b)</text>

        <!-- Zero Sequence -->
        <text x="450" y="18" class="svg-fig-sub" text-anchor="middle">Zero Seq (0)</text>
        <line x1="408" y1="62" x2="486" y2="62" class="svg-wire" stroke-width="2.2"/><text x="492" y="66" class="svg-lbl">I_a0</text>
        <line x1="408" y1="88" x2="486" y2="88" class="svg-wire" stroke-width="2.2"/><text x="492" y="92" class="svg-lbl">I_b0</text>
        <line x1="408" y1="114" x2="486" y2="114" class="svg-wire" stroke-width="2.2"/><text x="492" y="118" class="svg-lbl">I_c0</text>
        <text x="450" y="158" class="svg-lbl-muted" text-anchor="middle">Equal &amp; In-Phase (I_n = 3 I_a0)</text>
      </svg>`
    },

    'fig-ps-fault-seq': {
      caption: 'Fig. P7.1: Sequence Network Interconnections — SLG (Series: Z₁+Z₂+Z₀) | LL (Parallel: Z₁ ∥ Z₂) | DLG (Parallel: Z₁ ∥ Z₂ ∥ Z₀)',
      svg: `<svg viewBox="0 0 580 170" class="eee-svg" role="img" aria-label="Unsymmetrical Fault Sequence Interconnections">
        <!-- SLG: Series -->
        <text x="95" y="18" class="svg-fig-sub" text-anchor="middle">SLG Fault (Series)</text>
        <rect x="40" y="30" width="110" height="30" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="95" y="49" class="svg-lbl-accent" text-anchor="middle">Seq 1 (E_a, Z₁)</text>
        <rect x="40" y="72" width="110" height="28" rx="5" class="svg-tri-fill" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="95" y="90" class="svg-lbl" text-anchor="middle">Seq 2 (Z₂)</text>
        <rect x="40" y="112" width="110" height="28" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.6"/>
        <text x="95" y="130" class="svg-lbl-red" text-anchor="middle">Seq 0 (Z₀ + 3Z_f)</text>
        <line x1="95" y1="60" x2="95" y2="72" class="svg-wire-accent"/>
        <line x1="95" y1="100" x2="95" y2="112" class="svg-wire-accent"/>
        <polyline points="150,126 168,126 168,45 150,45" class="svg-wire-accent" fill="none"/>
        <text x="95" y="160" class="svg-lbl-accent" text-anchor="middle">I_f = 3 I_a1</text>

        <line x1="194" y1="18" x2="194" y2="162" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- LL: Parallel Z1 || Z2 -->
        <text x="290" y="18" class="svg-fig-sub" text-anchor="middle">LL Fault (No Z₀!)</text>
        <rect x="218" y="54" width="64" height="58" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="250" y="88" class="svg-lbl-accent" text-anchor="middle">Seq 1</text>
        <rect x="302" y="54" width="64" height="58" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.6"/>
        <text x="334" y="88" class="svg-lbl-red" text-anchor="middle">Seq 2</text>
        <polyline points="250,54 250,38 334,38 334,54" class="svg-wire-accent" fill="none"/>
        <polyline points="250,112 250,128 334,128 334,112" class="svg-wire-accent" fill="none"/>
        <text x="290" y="160" class="svg-lbl-accent" text-anchor="middle">I_a0 = 0 | I_f = √3 I_a1</text>

        <line x1="388" y1="18" x2="388" y2="162" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- DLG: All 3 Parallel -->
        <text x="485" y="18" class="svg-fig-sub" text-anchor="middle">DLG Fault (All Parallel)</text>
        <rect x="404" y="56" width="48" height="56" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="428" y="88" class="svg-lbl-accent" text-anchor="middle">Z₁</text>
        <rect x="462" y="56" width="48" height="56" rx="5" class="svg-tri-fill" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="486" y="88" class="svg-lbl" text-anchor="middle">Z₂</text>
        <rect x="520" y="56" width="48" height="56" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.6"/>
        <text x="544" y="88" class="svg-lbl-red" text-anchor="middle">Z₀</text>
        <polyline points="428,56 428,38 544,38 544,56" class="svg-wire-accent" fill="none"/>
        <line x1="486" y1="38" x2="486" y2="56" class="svg-wire-accent"/>
        <polyline points="428,112 428,128 544,128 544,112" class="svg-wire-accent" fill="none"/>
        <line x1="486" y1="112" x2="486" y2="128" class="svg-wire-accent"/>
        <text x="485" y="160" class="svg-lbl-red" text-anchor="middle">Z₁ + (Z₂ ∥ Z₀)</text>
      </svg>`
    },

    'fig-ps-equal-area': {
      caption: 'Fig. P8.1: Equal Area Criterion for Transient Stability — Accelerating Area A₁ = Decelerating Area A₂ (δ_max = π − δ₀)',
      svg: `<svg viewBox="0 0 490 185" class="eee-svg" role="img" aria-label="Equal Area Criterion Power Angle Curve">
        <line x1="48" y1="148" x2="452" y2="148" class="svg-wire"/>
        <line x1="48" y1="148" x2="48" y2="20" class="svg-wire"/>
        <text x="460" y="152" class="svg-lbl">δ</text>
        <text x="42" y="24" class="svg-lbl" text-anchor="end">P</text>

        <!-- Sine curve P_max sin(delta) -->
        <path d="M 48 148 Q 238 -40 428 148" class="svg-wire-accent" stroke-width="2.5" fill="none"/>
        <text x="238" y="34" class="svg-lbl-accent" text-anchor="middle">P_e = P_max sin δ</text>

        <!-- Mechanical Input P_m -->
        <line x1="48" y1="98" x2="438" y2="98" class="svg-wire-red" stroke-width="2"/>
        <text x="442" y="102" class="svg-lbl-red">P_m</text>

        <!-- Vertical lines at delta0, delta_cr, delta_max -->
        <line x1="116" y1="98" x2="116" y2="148" class="svg-grid-line" stroke-dasharray="3 3"/>
        <line x1="210" y1="54" x2="210" y2="148" class="svg-wire-red" stroke-dasharray="4 3"/>
        <line x1="360" y1="98" x2="360" y2="148" class="svg-grid-line" stroke-dasharray="3 3"/>

        <!-- A1 & A2 Labels -->
        <rect x="116" y="98" width="94" height="50" class="svg-tri-fill" opacity="0.45"/>
        <text x="163" y="128" class="svg-lbl-red" text-anchor="middle">A₁ (Accel.)</text>
        <text x="275" y="82" class="svg-lbl-accent" text-anchor="middle">A₂ (Decel.)</text>

        <text x="116" y="164" class="svg-lbl" text-anchor="middle">δ₀</text>
        <text x="210" y="164" class="svg-lbl-red" text-anchor="middle">δ_cr</text>
        <text x="360" y="164" class="svg-lbl" text-anchor="middle">δ_max = π−δ₀</text>
        <text x="428" y="164" class="svg-lbl-muted" text-anchor="middle">180°</text>
      </svg>`
    },

    'fig-ps-diff-relay': {
      caption: 'Fig. P9.1: Merz-Price Percentage Differential Relay — Internal Fault drives (I₁ − I₂) through Operating Coil',
      svg: `<svg viewBox="0 0 500 165" class="eee-svg" role="img" aria-label="Merz Price Percentage Differential Relay">
        <!-- Protected Zone (Generator/Transformer) -->
        <line x1="35" y1="52" x2="175" y2="52" class="svg-wire-thick"/>
        <rect x="175" y="32" width="150" height="40" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="250" y="56" class="svg-lbl-accent" text-anchor="middle">Protected Equipment</text>
        <line x1="325" y1="52" x2="465" y2="52" class="svg-wire-thick"/>

        <!-- CT1 & CT2 -->
        <circle cx="118" cy="52" r="11" class="svg-comp"/><text x="118" y="34" class="svg-lbl" text-anchor="middle">CT₁</text>
        <circle cx="382" cy="52" r="11" class="svg-comp"/><text x="382" y="34" class="svg-lbl" text-anchor="middle">CT₂</text>

        <!-- Pilot Wires & Restraining Coil -->
        <polyline points="118,63 118,118 205,118" class="svg-wire-accent" fill="none"/>
        <polyline points="382,63 382,118 295,118" class="svg-wire-accent" fill="none"/>
        <rect x="205" y="106" width="90" height="24" rx="5" class="svg-comp"/>
        <text x="250" y="122" class="svg-lbl" text-anchor="middle">Restraining</text>

        <!-- Operating Coil -->
        <line x1="250" y1="130" x2="250" y2="152" class="svg-wire-red" stroke-width="2.2"/>
        <rect x="214" y="138" width="72" height="22" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="250" y="153" class="svg-lbl-red" text-anchor="middle">Op (I₁−I₂)</text>
        <text x="72" y="96" class="svg-lbl-accent">I₁↓</text>
        <text x="404" y="96" class="svg-lbl-accent">↓I₂</text>
      </svg>`
    },

    'fig-ps-cb-distance': {
      caption: 'Fig. P9.2: 3-Zone Stepped Distance (Mho) Relay Protection (Zone 1: 80% Inst. | Zone 2: 120% 0.3s | Zone 3: Backup)',
      svg: `<svg viewBox="0 0 540 165" class="eee-svg" role="img" aria-label="Three Zone Distance Relay Protection">
        <!-- Substations A, B, C -->
        <line x1="48" y1="132" x2="495" y2="132" class="svg-wire-thick"/>
        <line x1="48" y1="118" x2="48" y2="144" class="svg-wire-thick"/>
        <line x1="275" y1="118" x2="275" y2="144" class="svg-wire-thick"/>
        <line x1="478" y1="118" x2="478" y2="144" class="svg-wire-thick"/>
        <text x="48" y="158" class="svg-node-lbl" text-anchor="middle">Bus A (Relay)</text>
        <text x="275" y="158" class="svg-node-lbl" text-anchor="middle">Bus B</text>
        <text x="478" y="158" class="svg-node-lbl" text-anchor="middle">Bus C</text>

        <!-- Time Axis -->
        <line x1="48" y1="132" x2="48" y2="24" class="svg-wire"/>
        <text x="40" y="28" class="svg-lbl" text-anchor="end">t</text>

        <!-- Zone 1 (80% of AB, t1 ~ 0s) -->
        <polyline points="48,112 230,112 230,82" class="svg-wire-accent" stroke-width="2.5" fill="none"/>
        <text x="138" y="104" class="svg-lbl-accent" text-anchor="middle">Zone 1 (80–85% AB, Inst.)</text>

        <!-- Zone 2 (100% AB + 20-50% BC, t2 ~ 0.3s) -->
        <polyline points="230,82 340,82 340,48" class="svg-wire-red" stroke-width="2.4" fill="none"/>
        <text x="285" y="74" class="svg-lbl-red" text-anchor="middle">Zone 2 (~120%, t₂)</text>

        <!-- Zone 3 (AB + 100% BC + 20% next, t3 ~ 0.8s) -->
        <line x1="340" y1="48" x2="495" y2="48" class="svg-wire" stroke-width="2.2"/>
        <text x="422" y="40" class="svg-lbl" text-anchor="middle">Zone 3 (Remote Backup, t₃)</text>
      </svg>`
    },

    // ==================== ELECTRONICS & POWER ELECTRONICS VECTOR SVG DIAGRAMS ====================
    'fig-el-diode-vi-rect': {
      caption: 'Fig. E1.1: PN Diode V–I Characteristic (Si 0.7 V / Ge 0.3 V / Zener −V_Z) & Full-Wave Bridge Rectifier (PIV = V_m, f_out = 2f)',
      svg: `<svg viewBox="0 0 560 180" class="eee-svg" role="img" aria-label="PN Diode VI Curve and Full-Wave Bridge Rectifier">
        <!-- Left: Diode V-I Curve -->
        <text x="130" y="18" class="svg-fig-sub" text-anchor="middle">PN Diode V–I Characteristic</text>
        <line x1="28" y1="108" x2="245" y2="108" class="svg-wire"/>
        <line x1="138" y1="28" x2="138" y2="162" class="svg-wire"/>
        <text x="242" y="102" class="svg-lbl" text-anchor="end">V_D</text>
        <text x="144" y="34" class="svg-lbl">I_D</text>
        <!-- Forward Si curve -->
        <path d="M 138 108 L 178 106 Q 194 102 204 34" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <!-- Forward Ge curve -->
        <path d="M 138 108 L 158 106 Q 170 102 178 38" class="svg-wire-red" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
        <!-- Reverse + Zener breakdown -->
        <path d="M 138 108 L 62 112 L 58 158" class="svg-wire-accent" stroke-width="2.2" fill="none"/>
        <text x="206" y="48" class="svg-lbl-accent">Si (0.7 V)</text>
        <text x="172" y="32" class="svg-lbl-red" text-anchor="middle">Ge (0.3 V)</text>
        <text x="58" y="102" class="svg-lbl-red" text-anchor="middle">−V_Z</text>
        <text x="98" y="128" class="svg-lbl-muted" text-anchor="middle">I_s (leakage)</text>

        <line x1="274" y1="16" x2="274" y2="166" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Bridge Rectifier -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">Full-Wave Bridge Rectifier</text>
        <polygon points="392,36 332,92 392,148 452,92" class="svg-wire" fill="none"/>
        <!-- 4 diode markers -->
        <circle cx="362" cy="64" r="6" class="svg-comp"/><text x="350" y="54" class="svg-lbl-accent" text-anchor="end">D₁</text>
        <circle cx="422" cy="64" r="6" class="svg-comp"/><text x="434" y="54" class="svg-lbl-accent">D₂</text>
        <circle cx="362" cy="120" r="6" class="svg-comp"/><text x="350" y="134" class="svg-lbl">D₄</text>
        <circle cx="422" cy="120" r="6" class="svg-comp"/><text x="434" y="134" class="svg-lbl">D₃</text>
        <!-- AC input -->
        <circle cx="298" cy="92" r="14" class="svg-comp"/>
        <path d="M 290 92 q 4 -7 8 0 t 8 0" class="svg-wire-accent" fill="none"/>
        <line x1="312" y1="92" x2="332" y2="92" class="svg-wire"/>
        <!-- Load R_L -->
        <line x1="452" y1="92" x2="498" y2="92" class="svg-wire"/>
        <line x1="392" y1="36" x2="518" y2="36" class="svg-wire"/>
        <line x1="392" y1="148" x2="518" y2="148" class="svg-wire"/>
        ${vRes(518, 66, 'R_L', true)}
        <line x1="518" y1="36" x2="518" y2="66" class="svg-wire"/>
        <line x1="518" y1="116" x2="518" y2="148" class="svg-wire"/>
        <text x="418" y="170" class="svg-lbl-muted" text-anchor="middle">V_dc = 2V_m/π | η_max = 81.2% | γ = 0.482</text>
      </svg>`
    },

    'fig-el-zener-reg': {
      caption: 'Fig. E1.2: Zener Shunt Voltage Regulator (I_s = I_z + I_L, R_s = (V_in − V_z) / (I_z + I_L), P_z,max = V_z × I_z,max)',
      svg: `<svg viewBox="0 0 470 165" class="eee-svg" role="img" aria-label="Zener Diode Voltage Regulator Circuit">
        <polyline points="55,134 55,44 125,44" class="svg-wire" fill="none"/>
        ${vSource(55, 89, 'V_in')}
        ${hRes(125, 44, 'R_s', true)}
        <line x1="175" y1="44" x2="365" y2="44" class="svg-wire"/>
        <text x="218" y="34" class="svg-lbl-accent" text-anchor="middle">I_s →</text>
        ${nodeDot(268, 44, 'V_z', 0, -11)}
        <!-- Zener branch -->
        <line x1="268" y1="44" x2="268" y2="74" class="svg-wire"/>
        <polygon points="256,102 280,102 268,78" class="svg-fill-accent"/>
        <polyline points="252,82 256,76 280,76 284,70" class="svg-wire-thick" fill="none"/>
        <line x1="268" y1="102" x2="268" y2="134" class="svg-wire"/>
        <text x="246" y="96" class="svg-lbl-accent" text-anchor="end">I_z↓</text>
        <!-- Load branch -->
        <line x1="365" y1="44" x2="365" y2="64" class="svg-wire"/>
        ${vRes(365, 64, 'R_L', true)}
        <line x1="365" y1="114" x2="365" y2="134" class="svg-wire"/>
        <text x="348" y="57" class="svg-lbl-red" text-anchor="end">I_L↓</text>
        <line x1="55" y1="134" x2="365" y2="134" class="svg-wire"/>
        <text x="415" y="93" class="svg-lbl-accent">+ V_o = V_z −</text>
        <text x="235" y="156" class="svg-lbl-muted" text-anchor="middle">Check: V_th = V_in · R_L / (R_s + R_L) ≥ V_z for ON state</text>
      </svg>`
    },

    'fig-el-bjt-bias': {
      caption: 'Fig. E2.1: BJT Voltage-Divider Bias (R₁, R₂, R_C, R_E) & DC Load Line Showing Q-Point (I_CQ, V_CEQ)',
      svg: `<svg viewBox="0 0 550 185" class="eee-svg" role="img" aria-label="BJT Voltage Divider Bias and DC Load Line">
        <!-- Left: Voltage-Divider Bias -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">Voltage-Divider Bias (Best Stability)</text>
        <line x1="58" y1="32" x2="188" y2="32" class="svg-wire-thick"/>
        <text x="122" y="27" class="svg-lbl-accent" text-anchor="middle">+V_CC</text>
        <!-- R1, R2 -->
        <line x1="78" y1="32" x2="78" y2="42" class="svg-wire"/>
        ${vRes(78, 42, 'R₁', false)}
        <line x1="78" y1="92" x2="78" y2="108" class="svg-wire"/>
        ${nodeDot(78, 100, 'B', -11, 4)}
        ${vRes(78, 108, 'R₂', false)}
        <line x1="78" y1="158" x2="78" y2="168" class="svg-wire"/>
        <!-- Base to Transistor -->
        <line x1="78" y1="100" x2="152" y2="100" class="svg-wire"/>
        <circle cx="168" cy="100" r="18" class="svg-comp"/>
        <line x1="158" y1="88" x2="158" y2="112" class="svg-wire-thick"/>
        <line x1="158" y1="94" x2="178" y2="82" class="svg-wire"/>
        <line x1="158" y1="106" x2="178" y2="118" class="svg-wire"/>
        <!-- RC & RE -->
        <line x1="178" y1="32" x2="178" y2="40" class="svg-wire"/>
        ${vRes(178, 40, 'R_C', true)}
        <line x1="178" y1="90" x2="178" y2="82" class="svg-wire"/>
        <line x1="178" y1="118" x2="178" y2="122" class="svg-wire"/>
        ${vRes(178, 122, 'R_E', true)}
        <line x1="58" y1="168" x2="198" y2="168" class="svg-wire-thick"/>
        <text x="128" y="180" class="svg-lbl-muted" text-anchor="middle">GND</text>

        <line x1="274" y1="16" x2="274" y2="170" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: DC Load Line -->
        <text x="415" y="18" class="svg-fig-sub" text-anchor="middle">DC Load Line &amp; Q-Point</text>
        <line x1="316" y1="148" x2="516" y2="148" class="svg-wire"/>
        <line x1="316" y1="148" x2="316" y2="30" class="svg-wire"/>
        <text x="518" y="152" class="svg-lbl">V_CE</text>
        <text x="310" y="32" class="svg-lbl" text-anchor="end">I_C</text>
        <!-- Load line -->
        <line x1="316" y1="42" x2="494" y2="148" class="svg-wire-red" stroke-width="2.4"/>
        <!-- Q-point -->
        <circle cx="405" cy="95" r="5" class="svg-fill-accent"/>
        <line x1="405" y1="95" x2="405" y2="148" class="svg-grid-line" stroke-dasharray="3 3"/>
        <line x1="316" y1="95" x2="405" y2="95" class="svg-grid-line" stroke-dasharray="3 3"/>
        <text x="416" y="88" class="svg-lbl-accent">Q (V_CEQ, I_CQ)</text>
        <text x="322" y="40" class="svg-lbl-red">I_C,sat = V_CC/(R_C+R_E)</text>
        <text x="494" y="164" class="svg-lbl-red" text-anchor="middle">V_CC</text>
        <text x="405" y="164" class="svg-lbl-accent" text-anchor="middle">V_CC/2</text>
      </svg>`
    },

    'fig-el-mosfet-amp': {
      caption: 'Fig. E3.1: N-Channel Enhancement MOSFET Common-Source Amp & I_D–V_DS Curves (Triode V_DS < V_OV vs. Saturation V_DS ≥ V_OV)',
      svg: `<svg viewBox="0 0 545 180" class="eee-svg" role="img" aria-label="MOSFET Common Source Amp and Output Curves">
        <!-- Left: CS Amplifier -->
        <text x="122" y="18" class="svg-fig-sub" text-anchor="middle">Common-Source (CS) Amp</text>
        <line x1="62" y1="30" x2="188" y2="30" class="svg-wire-thick"/>
        <text x="148" y="25" class="svg-lbl-accent" text-anchor="middle">+V_DD</text>
        <line x1="148" y1="30" x2="148" y2="36" class="svg-wire"/>
        ${vRes(148, 36, 'R_D', true)}
        <line x1="148" y1="86" x2="148" y2="94" class="svg-wire"/>
        <text x="172" y="96" class="svg-lbl-accent">v_out</text>
        <circle cx="164" cy="92" r="3" class="svg-term"/>
        <!-- MOSFET symbol -->
        <line x1="112" y1="92" x2="112" y2="122" class="svg-wire-thick"/>
        <line x1="120" y1="90" x2="120" y2="124" class="svg-wire" stroke-dasharray="6 3"/>
        <line x1="120" y1="94" x2="148" y2="94" class="svg-wire"/>
        <line x1="120" y1="120" x2="148" y2="120" class="svg-wire"/>
        <line x1="68" y1="114" x2="112" y2="114" class="svg-wire"/>
        <text x="64" y="118" class="svg-lbl-accent" text-anchor="end">v_in</text>
        <line x1="148" y1="120" x2="148" y2="156" class="svg-wire"/>
        <line x1="128" y1="156" x2="168" y2="156" class="svg-wire-thick"/>
        <text x="148" y="170" class="svg-lbl-muted" text-anchor="middle">A_v = −g_m (R_D ∥ r_o)</text>

        <line x1="258" y1="16" x2="258" y2="166" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: I_D vs V_DS Curves -->
        <text x="405" y="18" class="svg-fig-sub" text-anchor="middle">I_D – V_DS Characteristic</text>
        <line x1="305" y1="148" x2="508" y2="148" class="svg-wire"/>
        <line x1="305" y1="148" x2="305" y2="30" class="svg-wire"/>
        <text x="512" y="152" class="svg-lbl">V_DS</text>
        <text x="299" y="34" class="svg-lbl" text-anchor="end">I_D</text>
        <!-- Pinch-off locus parabola -->
        <path d="M 305 148 Q 355 110 398 36" class="svg-wire-red" stroke-dasharray="4 3" fill="none"/>
        <!-- Family curves -->
        <path d="M 305 148 Q 332 76 382 62 L 495 56" class="svg-wire-accent" stroke-width="2.2" fill="none"/>
        <path d="M 305 148 Q 326 106 360 98 L 495 94" class="svg-wire-accent" stroke-width="2" fill="none"/>
        <path d="M 305 148 Q 320 128 340 125 L 495 123" class="svg-wire" stroke-width="1.8" fill="none"/>
        <text x="334" y="60" class="svg-lbl-red" text-anchor="middle">Triode</text>
        <text x="442" y="48" class="svg-lbl-accent" text-anchor="middle">Saturation (Pinch-off)</text>
        <text x="405" y="166" class="svg-lbl-muted" text-anchor="middle">I_D = k_n (V_GS − V_t)² (Saturation)</text>
      </svg>`
    },

    'fig-el-opamp-configs': {
      caption: 'Fig. E4.1: Ideal Op-Amp Inverting Amplifier (A_v = −R_f / R₁) & Non-Inverting Amplifier (A_v = 1 + R_f / R₁)',
      svg: `<svg viewBox="0 0 560 175" class="eee-svg" role="img" aria-label="Inverting and Non-Inverting Op-Amp Configurations">
        <!-- Left: Inverting -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">Inverting Op-Amp</text>
        <polygon points="122,64 122,124 196,94" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="130" y="84" class="svg-lbl-accent">−</text>
        <text x="130" y="114" class="svg-lbl">+</text>
        ${hRes(40, 80, 'R₁', false)}
        <line x1="90" y1="80" x2="122" y2="80" class="svg-wire"/>
        <text x="34" y="84" class="svg-lbl-accent" text-anchor="end">V_in</text>
        <!-- Feedback Rf -->
        <polyline points="104,80 104,40 132,40" class="svg-wire" fill="none"/>
        ${nodeDot(104, 80, '')}
        ${hRes(132, 40, 'R_f', true)}
        <polyline points="182,40 218,40 218,94 196,94" class="svg-wire" fill="none"/>
        <line x1="218" y1="94" x2="238" y2="94" class="svg-wire"/>
        <text x="242" y="98" class="svg-lbl-red">V_o</text>
        <!-- + to ground -->
        <polyline points="122,110 104,110 104,132" class="svg-wire" fill="none"/>
        <line x1="94" y1="132" x2="114" y2="132" class="svg-wire-thick"/>
        <text x="135" y="162" class="svg-lbl-accent" text-anchor="middle">A_v = −R_f / R₁ | R_in = R₁</text>

        <line x1="280" y1="16" x2="280" y2="166" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Non-Inverting -->
        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">Non-Inverting Op-Amp</text>
        <polygon points="404,64 404,124 478,94" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="412" y="84" class="svg-lbl-accent">−</text>
        <text x="412" y="114" class="svg-lbl">+</text>
        <!-- Vin to + -->
        <line x1="330" y1="110" x2="404" y2="110" class="svg-wire"/>
        <text x="324" y="114" class="svg-lbl-accent" text-anchor="end">V_in</text>
        <!-- R1 to GND & Rf feedback -->
        <polyline points="404,80 382,80 382,40 412,40" class="svg-wire" fill="none"/>
        ${nodeDot(382, 80, '')}
        ${hRes(412, 40, 'R_f', true)}
        <polyline points="462,40 498,40 498,94 478,94" class="svg-wire" fill="none"/>
        <line x1="498" y1="94" x2="518" y2="94" class="svg-wire"/>
        <text x="522" y="98" class="svg-lbl-red">V_o</text>
        <polyline points="382,80 330,80" class="svg-wire" fill="none"/>
        ${hRes(304, 80, 'R₁', true)}
        <line x1="304" y1="80" x2="304" y2="132" class="svg-wire"/>
        <line x1="294" y1="132" x2="314" y2="132" class="svg-wire-thick"/>
        <text x="422" y="162" class="svg-lbl-accent" text-anchor="middle">A_v = 1 + R_f / R₁ | R_in ≈ ∞</text>
      </svg>`
    },

    'fig-el-feedback-osc': {
      caption: 'Fig. E5.1: Closed-Loop Negative Feedback (A_f = A / (1 + Aβ)) & Barkhausen Oscillation Criterion (|Aβ| = 1, ∠Aβ = 0° / 360°)',
      svg: `<svg viewBox="0 0 500 165" class="eee-svg" role="img" aria-label="Negative Feedback Loop Block Diagram">
        <!-- Input to summing node -->
        <line x1="38" y1="54" x2="96" y2="54" class="svg-wire"/>
        <text x="34" y="58" class="svg-lbl-accent" text-anchor="end">X_i</text>
        <circle cx="112" cy="54" r="15" class="svg-comp"/>
        <text x="112" y="59" class="svg-lbl-accent" text-anchor="middle">Σ</text>
        <text x="90" y="46" class="svg-lbl">+</text>
        <text x="122" y="76" class="svg-lbl-red">±</text>

        <!-- Forward Block A -->
        <line x1="127" y1="54" x2="195" y2="54" class="svg-wire"/>
        <text x="160" y="44" class="svg-lbl-muted" text-anchor="middle">X_e</text>
        <rect x="195" y="32" width="120" height="44" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="255" y="59" class="svg-lbl-accent" text-anchor="middle" font-size="14">Forward Gain A</text>
        <line x1="315" y1="54" x2="430" y2="54" class="svg-wire"/>
        ${nodeDot(378, 54, '')}
        <text x="438" y="58" class="svg-lbl-red">X_o</text>

        <!-- Feedback Block β -->
        <polyline points="378,54 378,120 315,120" class="svg-wire-accent" fill="none"/>
        <rect x="195" y="98" width="120" height="44" rx="8" class="svg-comp" stroke-width="2"/>
        <text x="255" y="125" class="svg-lbl-red" text-anchor="middle" font-size="14">Feedback β</text>
        <polyline points="195,120 112,120 112,69" class="svg-wire-accent" fill="none"/>
        <text x="150" y="112" class="svg-lbl-accent" text-anchor="middle">X_f = β X_o</text>

        <text x="250" y="158" class="svg-lbl-muted" text-anchor="middle">Neg Feedback: A_f = A/(1+Aβ), BW↑ by (1+Aβ) | Oscillator: 1 − Aβ = 0 ⇒ |Aβ| = 1, ∠Aβ = 0°</text>
      </svg>`
    },

    'fig-el-digital-ff': {
      caption: 'Fig. E6.1: Universal NAND Gate Synthesis (NOT, AND, OR) & Positive Edge-Triggered JK Flip-Flop Symbol',
      svg: `<svg viewBox="0 0 545 160" class="eee-svg" role="img" aria-label="Universal NAND Gate and JK Flip-Flop">
        <!-- Left: NAND basics -->
        <text x="142" y="18" class="svg-fig-sub" text-anchor="middle">Minimum NAND Gates Needed</text>
        <rect x="30" y="34" width="224" height="28" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="142" y="52" class="svg-lbl-accent" text-anchor="middle">NOT = 1 NAND | AND = 2 NAND</text>
        <rect x="30" y="72" width="224" height="28" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="142" y="90" class="svg-lbl-accent" text-anchor="middle">OR = 3 NAND | NOR = 4 NAND</text>
        <rect x="30" y="110" width="224" height="28" rx="6" class="svg-comp" stroke-width="1.5"/>
        <text x="142" y="128" class="svg-lbl-red" text-anchor="middle">XOR = 4 NAND (5 NOR)</text>

        <line x1="280" y1="16" x2="280" y2="150" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Edge-Triggered JK Flip-Flop -->
        <text x="415" y="18" class="svg-fig-sub" text-anchor="middle">Edge-Triggered JK Flip-Flop</text>
        <rect x="362" y="34" width="106" height="96" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <!-- Inputs J, CLK, K -->
        <line x1="322" y1="54" x2="362" y2="54" class="svg-wire"/>
        <text x="316" y="58" class="svg-lbl-accent" text-anchor="end">J</text>
        <line x1="322" y1="82" x2="362" y2="82" class="svg-wire-red"/>
        <polygon points="362,75 374,82 362,89" class="svg-wire-red" fill="none"/>
        <text x="316" y="86" class="svg-lbl-red" text-anchor="end">CLK</text>
        <line x1="322" y1="110" x2="362" y2="110" class="svg-wire"/>
        <text x="316" y="114" class="svg-lbl-accent" text-anchor="end">K</text>
        <!-- Outputs Q, Q' -->
        <line x1="468" y1="54" x2="508" y2="54" class="svg-wire"/>
        <text x="514" y="58" class="svg-lbl-accent">Q</text>
        <line x1="468" y1="110" x2="508" y2="110" class="svg-wire"/>
        <text x="514" y="114" class="svg-lbl">Q′</text>
        <text x="415" y="86" class="svg-lbl-accent" text-anchor="middle">JK FF</text>
        <text x="415" y="148" class="svg-lbl-muted" text-anchor="middle">Q(n+1) = JQ′ + K′Q | J=K=1 ⇒ Toggle</text>
      </svg>`
    },

    'fig-pe-scr-vi': {
      caption: 'Fig. PE8.1: SCR / Thyristor V–I Characteristic (V_BO, Latching I_L > Holding I_H) & Two-Transistor (PNP–NPN) Regenerative Model',
      svg: `<svg viewBox="0 0 550 180" class="eee-svg" role="img" aria-label="SCR VI Characteristic and Two Transistor Model">
        <!-- Left: SCR V-I Curve -->
        <text x="145" y="18" class="svg-fig-sub" text-anchor="middle">SCR V–I Characteristic</text>
        <line x1="32" y1="118" x2="262" y2="118" class="svg-wire"/>
        <line x1="116" y1="28" x2="116" y2="162" class="svg-wire"/>
        <text x="260" y="112" class="svg-lbl" text-anchor="end">V_AK</text>
        <text x="122" y="34" class="svg-lbl">I_A</text>
        <!-- Forward Blocking + Trigger Snap + On-state -->
        <path d="M 116 118 L 222 110 C 234 106, 224 92, 134 96 L 146 34" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <!-- Reverse Blocking -->
        <path d="M 116 118 L 52 124 L 46 158" class="svg-wire-red" stroke-width="2.2" fill="none"/>
        <text x="228" y="132" class="svg-lbl-accent" text-anchor="middle">V_BO</text>
        <text x="164" y="88" class="svg-lbl-red">I_L &gt; I_H</text>
        <text x="158" y="48" class="svg-lbl-accent">ON State</text>
        <text x="52" y="112" class="svg-lbl-red" text-anchor="middle">−V_BR</text>

        <line x1="286" y1="16" x2="286" y2="166" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: 2-Transistor Analogy -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">2-Transistor Model (p-n-p-n)</text>
        <rect x="355" y="42" width="126" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="418" y="62" class="svg-lbl-accent" text-anchor="middle">Q₁ (PNP: α₁)</text>
        <rect x="355" y="96" width="126" height="32" rx="6" class="svg-comp" stroke-width="1.8"/>
        <text x="418" y="116" class="svg-lbl-red" text-anchor="middle">Q₂ (NPN: α₂)</text>
        <!-- Regenerative loop -->
        <line x1="418" y1="24" x2="418" y2="42" class="svg-wire"/>
        <text x="426" y="34" class="svg-lbl-accent">Anode (A)</text>
        <line x1="418" y1="74" x2="418" y2="96" class="svg-wire-accent"/>
        <line x1="418" y1="128" x2="418" y2="146" class="svg-wire"/>
        <text x="426" y="144" class="svg-lbl">Cathode (K)</text>
        <line x1="316" y1="112" x2="355" y2="112" class="svg-wire-red"/>
        <text x="312" y="116" class="svg-lbl-red" text-anchor="end">Gate</text>
        <text x="418" y="166" class="svg-lbl-muted" text-anchor="middle">I_A = I_G α₂ / (1 − (α₁ + α₂)) → ON when α₁+α₂ → 1</text>
      </svg>`
    },

    'fig-pe-controlled-rect': {
      caption: 'Fig. PE9.1: 1-Phase Full-Bridge Controlled Rectifier Output Waveform (Firing Angle α: V_o = (2V_m / π) cos α Continuous)',
      svg: `<svg viewBox="0 0 510 175" class="eee-svg" role="img" aria-label="Single Phase Controlled Rectifier Waveform">
        <line x1="38" y1="106" x2="482" y2="106" class="svg-wire"/>
        <line x1="48" y1="24" x2="48" y2="152" class="svg-wire"/>
        <text x="488" y="110" class="svg-lbl">ωt</text>
        <text x="42" y="28" class="svg-lbl" text-anchor="end">v_o</text>
        <!-- Reference full-wave dashed -->
        <path d="M 48 106 Q 100 18 152 106 Q 204 18 256 106 Q 308 18 360 106 Q 412 18 464 106" class="svg-grid-line" stroke-dasharray="4 3" fill="none"/>
        <!-- Controlled output with firing angle alpha (continuous R-L load dip) -->
        <path d="M 78 106 L 78 52 Q 112 24 152 106 L 166 132 L 182 106 L 182 52 Q 216 24 256 106 L 270 132 L 286 106 L 286 52 Q 320 24 360 106 L 374 132 L 390 106 L 390 52 Q 424 24 464 106" class="svg-wire-accent" stroke-width="2.5" fill="none"/>
        <line x1="78" y1="106" x2="78" y2="146" class="svg-wire-red" stroke-dasharray="3 2"/>
        <text x="64" y="146" class="svg-lbl-red" text-anchor="middle">α</text>
        <text x="152" y="146" class="svg-lbl" text-anchor="middle">π</text>
        <text x="182" y="146" class="svg-lbl-red" text-anchor="middle">π+α</text>
        <text x="256" y="146" class="svg-lbl" text-anchor="middle">2π</text>
        <text x="260" y="166" class="svg-lbl-muted" text-anchor="middle">α &lt; 90°: Rectifier (V_o &gt; 0) | α &gt; 90°: Line-Commutated Inverter (V_o &lt; 0)</text>
      </svg>`
    },

    'fig-pe-chopper-inv': {
      caption: 'Fig. PE10.1: Step-Down Buck DC–DC Chopper (V_o = D·V_s) & 1-Phase Full-Bridge Inverter (V_o1,rms = 4V_s / (π√2))',
      svg: `<svg viewBox="0 0 560 170" class="eee-svg" role="img" aria-label="Buck Chopper and Full Bridge Inverter">
        <!-- Left: Buck Chopper -->
        <text x="132" y="18" class="svg-fig-sub" text-anchor="middle">Buck Chopper (V_o = D·V_s)</text>
        <polyline points="42,134 42,46 84,46" class="svg-wire" fill="none"/>
        ${vSource(42, 90, 'V_s')}
        <!-- Switch S -->
        <rect x="84" y="34" width="38" height="24" rx="5" class="svg-comp"/>
        <text x="103" y="50" class="svg-lbl-accent" text-anchor="middle">SW</text>
        <line x1="122" y1="46" x2="152" y2="46" class="svg-wire"/>
        ${nodeDot(144, 46, '')}
        <!-- Freewheeling Diode -->
        <line x1="144" y1="46" x2="144" y2="82" class="svg-wire"/>
        <polygon points="134,104 154,104 144,82" class="svg-fill-accent"/>
        <line x1="134" y1="82" x2="154" y2="82" class="svg-wire-thick"/>
        <line x1="144" y1="104" x2="144" y2="134" class="svg-wire"/>
        <!-- Inductor L -->
        ${hInd(152, 46, 'L')}
        <polyline points="204,46 236,46 236,68" class="svg-wire" fill="none"/>
        ${vRes(236, 68, 'R', true)}
        <polyline points="236,118 236,134 42,134" class="svg-wire" fill="none"/>
        <text x="132" y="158" class="svg-lbl-muted" text-anchor="middle">D = T_on / T | Boost: V_o = V_s / (1−D)</text>

        <line x1="286" y1="16" x2="286" y2="162" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: 1-Ph Full-Bridge Inverter Output -->
        <text x="424" y="18" class="svg-fig-sub" text-anchor="middle">Full-Bridge Inverter Output</text>
        <line x1="312" y1="90" x2="538" y2="90" class="svg-wire"/>
        <line x1="322" y1="32" x2="322" y2="148" class="svg-wire"/>
        <!-- Square wave +V_s / -V_s -->
        <polyline points="322,90 322,46 412,46 412,134 502,134 502,46 530,46" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <!-- Fundamental sine wave dashed -->
        <path d="M 322 90 Q 367 16 412 90 Q 457 164 502 90" class="svg-wire-red" stroke-dasharray="4 3" stroke-width="1.9" fill="none"/>
        <text x="316" y="49" class="svg-lbl-accent" text-anchor="end">+V_s</text>
        <text x="316" y="137" class="svg-lbl-accent" text-anchor="end">−V_s</text>
        <text x="424" y="158" class="svg-lbl-muted" text-anchor="middle">V_o1,rms = 0.90 V_s | THD = 48.3%</text>
      </svg>`
    },

    // ==================== COMMUNICATION, CONTROL & 8085 VECTOR SVG DIAGRAMS ====================
    'fig-cc-am-fm': {
      caption: 'Fig. C1.1: AM Envelope Modulation (μ = (V_max − V_min)/(V_max + V_min)) & AM vs. FM Bandwidth Spectrum',
      svg: `<svg viewBox="0 0 560 175" class="eee-svg" role="img" aria-label="AM Envelope and AM FM Spectrum">
        <!-- Left: AM Envelope -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">AM Envelope (μ ≤ 1)</text>
        <line x1="28" y1="90" x2="250" y2="90" class="svg-wire"/>
        <path d="M 32 62 Q 86 30 140 62 Q 194 82 246 62" class="svg-wire-red" stroke-width="2" fill="none"/>
        <path d="M 32 118 Q 86 150 140 118 Q 194 98 246 118" class="svg-wire-red" stroke-width="2" fill="none"/>
        <path d="M 32 90 l 6 -26 l 6 52 l 6 -56 l 6 60 l 6 -66 l 6 72 l 6 -78 l 6 84 l 6 -88 l 6 88 l 6 -84 l 6 78 l 6 -72 l 6 66 l 6 -60 l 6 56 l 6 -52 l 6 44 l 6 -36 l 6 28 l 6 -22 l 6 20 l 6 -22 l 6 28 l 6 -36 l 6 44 l 6 -52 l 6 56 l 6 -60 l 6 64 l 6 -62 l 6 56" class="svg-wire-accent" stroke-width="1.3" fill="none"/>
        <text x="86" y="34" class="svg-lbl-red" text-anchor="middle">V_max</text>
        <text x="194" y="75" class="svg-lbl-red" text-anchor="middle">V_min</text>
        <text x="135" y="162" class="svg-lbl-muted" text-anchor="middle">P_t = P_c (1 + μ²/2) | η_max = 33.3%</text>

        <line x1="278" y1="16" x2="278" y2="165" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: AM Spectrum -->
        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">AM Spectrum (BW = 2f_m)</text>
        <line x1="304" y1="132" x2="540" y2="132" class="svg-wire"/>
        <line x1="422" y1="132" x2="422" y2="42" class="svg-wire-accent" stroke-width="3"/>
        <circle cx="422" cy="42" r="3" class="svg-fill-accent"/>
        <line x1="362" y1="132" x2="362" y2="86" class="svg-wire-red" stroke-width="2.6"/>
        <circle cx="362" cy="86" r="3" class="svg-fill-red"/>
        <line x1="482" y1="132" x2="482" y2="86" class="svg-wire-red" stroke-width="2.6"/>
        <circle cx="482" cy="86" r="3" class="svg-fill-red"/>
        <text x="422" y="34" class="svg-lbl-accent" text-anchor="middle">f_c (A_c)</text>
        <text x="362" y="78" class="svg-lbl-red" text-anchor="middle">LSB (f_c−f_m)</text>
        <text x="482" y="78" class="svg-lbl-red" text-anchor="middle">USB (f_c+f_m)</text>
        <text x="422" y="148" class="svg-lbl-muted" text-anchor="middle">← BW_AM = 2f_m →</text>
        <text x="422" y="164" class="svg-lbl-accent" text-anchor="middle">FM Carson: BW = 2(Δf + f_m)</text>
      </svg>`
    },

    'fig-cc-pcm-sampling': {
      caption: 'Fig. C2.1: PCM Communication Chain (LPF → Sampler f_s ≥ 2f_m → Quantizer L = 2ⁿ → Encoder) & Shannon Limit C = B log₂(1 + SNR)',
      svg: `<svg viewBox="0 0 580 155" class="eee-svg" role="img" aria-label="PCM Transmitter Block Diagram">
        <text x="22" y="69" class="svg-lbl-accent" text-anchor="middle">m(t)</text>
        <line x1="38" y1="65" x2="62" y2="65" class="svg-wire"/>
        <rect x="62" y="42" width="76" height="46" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="100" y="61" class="svg-lbl-accent" text-anchor="middle">LPF</text>
        <text x="100" y="78" class="svg-lbl-muted" text-anchor="middle">Anti-Alias</text>

        <line x1="138" y1="65" x2="164" y2="65" class="svg-wire"/>
        <rect x="164" y="42" width="84" height="46" rx="7" class="svg-comp" stroke-width="1.8"/>
        <text x="206" y="61" class="svg-lbl-red" text-anchor="middle">Sampler</text>
        <text x="206" y="78" class="svg-lbl-muted" text-anchor="middle">f_s ≥ 2f_m</text>

        <line x1="248" y1="65" x2="274" y2="65" class="svg-wire"/>
        <rect x="274" y="42" width="90" height="46" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="319" y="61" class="svg-lbl-accent" text-anchor="middle">Quantizer</text>
        <text x="319" y="78" class="svg-lbl-muted" text-anchor="middle">L = 2ⁿ levels</text>

        <line x1="364" y1="65" x2="390" y2="65" class="svg-wire"/>
        <rect x="390" y="42" width="84" height="46" rx="7" class="svg-comp" stroke-width="1.8"/>
        <text x="432" y="61" class="svg-lbl-red" text-anchor="middle">Encoder</text>
        <text x="432" y="78" class="svg-lbl-muted" text-anchor="middle">n bits/sample</text>

        <line x1="474" y1="65" x2="500" y2="65" class="svg-wire"/>
        <rect x="500" y="42" width="66" height="46" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="533" y="61" class="svg-lbl-accent" text-anchor="middle">Channel</text>
        <text x="533" y="78" class="svg-lbl-muted" text-anchor="middle">R_b=nf_s</text>

        <text x="290" y="118" class="svg-lbl-accent" text-anchor="middle">SQNR (dB) = 6.02n + 1.76 dB  |  Min BW = (n f_s) / 2</text>
        <text x="290" y="140" class="svg-lbl-muted" text-anchor="middle">Shannon–Hartley Channel Capacity: C = B log₂(1 + S/N) bits/sec</text>
      </svg>`
    },

    'fig-cc-digital-constellation': {
      caption: 'Fig. C3.1: Digital Modulation Constellations — BPSK (1 bit/sym), QPSK (2 bits/sym) & 16-QAM (4 bits/sym, BW = R_b / log₂M)',
      svg: `<svg viewBox="0 0 560 165" class="eee-svg" role="img" aria-label="BPSK QPSK and 16-QAM Constellations">
        <!-- BPSK -->
        <text x="90" y="18" class="svg-fig-sub" text-anchor="middle">BPSK (M = 2, 1 b/sym)</text>
        <line x1="25" y1="86" x2="155" y2="86" class="svg-wire"/>
        <line x1="90" y1="36" x2="90" y2="136" class="svg-wire"/>
        <circle cx="48" cy="86" r="5" class="svg-fill-red"/><text x="48" y="72" class="svg-lbl-red" text-anchor="middle">0</text>
        <circle cx="132" cy="86" r="5" class="svg-fill-accent"/><text x="132" y="72" class="svg-lbl-accent" text-anchor="middle">1</text>
        <text x="90" y="154" class="svg-lbl-muted" text-anchor="middle">180° phase shift</text>

        <line x1="184" y1="16" x2="184" y2="154" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- QPSK -->
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">QPSK (M = 4, 2 b/sym)</text>
        <line x1="215" y1="86" x2="345" y2="86" class="svg-wire"/>
        <line x1="280" y1="36" x2="280" y2="136" class="svg-wire"/>
        <circle cx="280" cy="86" r="38" class="svg-grid-line" fill="none" stroke-dasharray="3 3"/>
        <circle cx="307" cy="59" r="4.5" class="svg-fill-accent"/><text x="320" y="54" class="svg-lbl-accent">11</text>
        <circle cx="253" cy="59" r="4.5" class="svg-fill-accent"/><text x="236" y="54" class="svg-lbl-accent">01</text>
        <circle cx="253" cy="113" r="4.5" class="svg-fill-red"/><text x="236" y="122" class="svg-lbl-red">00</text>
        <circle cx="307" cy="113" r="4.5" class="svg-fill-red"/><text x="320" y="122" class="svg-lbl-red">10</text>
        <text x="280" y="154" class="svg-lbl-muted" text-anchor="middle">BW = ½ of BPSK</text>

        <line x1="376" y1="16" x2="376" y2="154" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- 16-QAM -->
        <text x="468" y="18" class="svg-fig-sub" text-anchor="middle">16-QAM (4 b/sym)</text>
        <line x1="404" y1="86" x2="532" y2="86" class="svg-wire"/>
        <line x1="468" y1="34" x2="468" y2="138" class="svg-wire"/>
        <circle cx="426" cy="48" r="3.5" class="svg-fill-accent"/><circle cx="452" cy="48" r="3.5" class="svg-fill-accent"/><circle cx="484" cy="48" r="3.5" class="svg-fill-accent"/><circle cx="510" cy="48" r="3.5" class="svg-fill-accent"/>
        <circle cx="426" cy="70" r="3.5" class="svg-fill-accent"/><circle cx="452" cy="70" r="3.5" class="svg-fill-accent"/><circle cx="484" cy="70" r="3.5" class="svg-fill-accent"/><circle cx="510" cy="70" r="3.5" class="svg-fill-accent"/>
        <circle cx="426" cy="102" r="3.5" class="svg-fill-red"/><circle cx="452" cy="102" r="3.5" class="svg-fill-red"/><circle cx="484" cy="102" r="3.5" class="svg-fill-red"/><circle cx="510" cy="102" r="3.5" class="svg-fill-red"/>
        <circle cx="426" cy="124" r="3.5" class="svg-fill-red"/><circle cx="452" cy="124" r="3.5" class="svg-fill-red"/><circle cx="484" cy="124" r="3.5" class="svg-fill-red"/><circle cx="510" cy="124" r="3.5" class="svg-fill-red"/>
        <text x="468" y="154" class="svg-lbl-muted" text-anchor="middle">Amp + Phase Modulation</text>
      </svg>`
    },

    'fig-cc-fiber-cellular': {
      caption: 'Fig. C4.1: Optical Fiber Total Internal Reflection (NA = √(n₁² − n₂²)) & 7-Cell Cellular Frequency Reuse Cluster (N = i² + ij + j²)',
      svg: `<svg viewBox="0 0 550 170" class="eee-svg" role="img" aria-label="Optical Fiber TIR and 7 Cell Cellular Cluster">
        <!-- Left: Optical Fiber -->
        <text x="145" y="18" class="svg-fig-sub" text-anchor="middle">Optical Fiber (n₁ &gt; n₂)</text>
        <rect x="44" y="42" width="212" height="18" class="svg-grid-line" fill="var(--surface-alt)"/>
        <rect x="44" y="60" width="212" height="48" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="44" y="108" width="212" height="18" class="svg-grid-line" fill="var(--surface-alt)"/>
        <text x="150" y="54" class="svg-lbl-muted" text-anchor="middle">Cladding (n₂)</text>
        <text x="150" y="121" class="svg-lbl-muted" text-anchor="middle">Cladding (n₂)</text>
        <!-- Light ray TIR -->
        <polyline points="16,96 44,84 96,60 162,108 228,60 256,74" class="svg-wire-red" stroke-width="2.2" fill="none"/>
        <line x1="20" y1="84" x2="256" y2="84" class="svg-grid-line" stroke-dasharray="4 3"/>
        <text x="30" y="76" class="svg-lbl-red">θ_a</text>
        <text x="145" y="148" class="svg-lbl-accent" text-anchor="middle">NA = sin θ_a = √(n₁² − n₂²)</text>
        <text x="145" y="164" class="svg-lbl-muted" text-anchor="middle">V &lt; 2.405 ⇒ Single-Mode Fiber</text>

        <line x1="292" y1="16" x2="292" y2="160" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: 7-Cell Cluster -->
        <text x="424" y="18" class="svg-fig-sub" text-anchor="middle">Cellular Reuse (N = 7)</text>
        <!-- Center hex -->
        <polygon points="444,86 434,69 414,69 404,86 414,103 434,103" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="424" y="90" class="svg-lbl-accent" text-anchor="middle">A</text>
        <!-- Surrounding 6 hexes -->
        <polygon points="444,52 434,35 414,35 404,52 414,69 434,69" class="svg-comp" stroke-width="1.5"/><text x="424" y="56" class="svg-lbl" text-anchor="middle">B</text>
        <polygon points="474,69 464,52 444,52 434,69 444,86 464,86" class="svg-comp" stroke-width="1.5"/><text x="454" y="73" class="svg-lbl" text-anchor="middle">C</text>
        <polygon points="474,103 464,86 444,86 434,103 444,120 464,120" class="svg-comp" stroke-width="1.5"/><text x="454" y="107" class="svg-lbl" text-anchor="middle">D</text>
        <polygon points="444,120 434,103 414,103 404,120 414,137 434,137" class="svg-comp" stroke-width="1.5"/><text x="424" y="124" class="svg-lbl" text-anchor="middle">E</text>
        <polygon points="414,103 404,86 384,86 374,103 384,120 404,120" class="svg-comp" stroke-width="1.5"/><text x="394" y="107" class="svg-lbl" text-anchor="middle">F</text>
        <polygon points="414,69 404,52 384,52 374,69 384,86 404,86" class="svg-comp" stroke-width="1.5"/><text x="394" y="73" class="svg-lbl" text-anchor="middle">G</text>
        <text x="424" y="156" class="svg-lbl-accent" text-anchor="middle">Q = D / R = √(3N) = 4.58</text>
      </svg>`
    },

    'fig-ctrl-block-sfg': {
      caption: 'Fig. CS5.1: Closed-Loop Transfer Function T(s) = G(s)/(1 + G(s)H(s)) & Signal Flow Graph (Mason’s Gain: T = Σ P_k Δ_k / Δ)',
      svg: `<svg viewBox="0 0 540 165" class="eee-svg" role="img" aria-label="Control Loop and Signal Flow Graph">
        <!-- Closed Loop -->
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">Unity/Non-Unity Feedback</text>
        <line x1="22" y1="62" x2="66" y2="62" class="svg-wire"/>
        <text x="20" y="54" class="svg-lbl-accent">R(s)</text>
        <circle cx="80" cy="62" r="14" class="svg-comp"/>
        <text x="80" y="67" class="svg-lbl-accent" text-anchor="middle">Σ</text>
        <text x="64" y="54" class="svg-lbl">+</text>
        <text x="88" y="84" class="svg-lbl-red">−</text>
        <line x1="94" y1="62" x2="132" y2="62" class="svg-wire"/>
        <rect x="132" y="42" width="84" height="40" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="174" y="67" class="svg-lbl-accent" text-anchor="middle">G(s)</text>
        <line x1="216" y1="62" x2="266" y2="62" class="svg-wire"/>
        ${nodeDot(244, 62, '')}
        <text x="268" y="54" class="svg-lbl-red" text-anchor="end">C(s)</text>
        <polyline points="244,62 244,120 216,120" class="svg-wire-accent" fill="none"/>
        <rect x="132" y="102" width="84" height="36" rx="7" class="svg-comp" stroke-width="1.8"/>
        <text x="174" y="125" class="svg-lbl-red" text-anchor="middle">H(s)</text>
        <polyline points="132,120 80,120 80,76" class="svg-wire-accent" fill="none"/>
        <text x="148" y="156" class="svg-lbl-muted" text-anchor="middle">T(s) = G / (1 + GH)</text>

        <line x1="286" y1="16" x2="286" y2="156" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- SFG -->
        <text x="415" y="18" class="svg-fig-sub" text-anchor="middle">Signal Flow Graph (SFG)</text>
        <line x1="316" y1="74" x2="516" y2="74" class="svg-wire-accent" stroke-width="2"/>
        ${nodeDot(316, 74, 'R', 0, -11)}
        ${nodeDot(382, 74, 'x₁', 0, -11)}
        ${nodeDot(450, 74, 'x₂', 0, -11)}
        ${nodeDot(516, 74, 'C', 0, -11)}
        <text x="349" y="66" class="svg-lbl">1</text>
        <text x="416" y="66" class="svg-lbl-accent" text-anchor="middle">G₁</text>
        <text x="483" y="66" class="svg-lbl-accent" text-anchor="middle">G₂</text>
        <path d="M 450 74 Q 416 128 382 74" class="svg-wire-red" stroke-width="2" fill="none"/>
        <text x="416" y="116" class="svg-lbl-red" text-anchor="middle">−H₁</text>
        <text x="415" y="142" class="svg-lbl-accent" text-anchor="middle">Δ = 1 − Σ L_i + Σ L_i L_j</text>
        <text x="415" y="158" class="svg-lbl-muted" text-anchor="middle">Mason: T = Σ (P_k Δ_k) / Δ</text>
      </svg>`
    },

    'fig-ctrl-step-response': {
      caption: 'Fig. CS6.1: Underdamped 2nd-Order Unit-Step Response (t_r, Peak Time t_p = π/ω_d, Overshoot M_p & Settling Time t_s = 4/(ζω_n))',
      svg: `<svg viewBox="0 0 500 185" class="eee-svg" role="img" aria-label="Underdamped Second Order Step Response">
        <line x1="46" y1="146" x2="466" y2="146" class="svg-wire"/>
        <line x1="46" y1="146" x2="46" y2="20" class="svg-wire"/>
        <text x="472" y="150" class="svg-lbl">t</text>
        <text x="40" y="24" class="svg-lbl" text-anchor="end">c(t)</text>
        <!-- Reference 1.0 line + ±2% band -->
        <line x1="46" y1="74" x2="454" y2="74" class="svg-grid-line" stroke-dasharray="5 3"/>
        <text x="38" y="78" class="svg-lbl" text-anchor="end">1.0</text>
        <!-- Underdamped curve -->
        <path d="M 46 146 C 72 142, 92 98, 114 74 C 134 40, 152 26, 168 28 C 194 32, 212 96, 240 94 C 266 92, 286 64, 314 68 C 340 71, 365 76, 450 74" class="svg-wire-accent" stroke-width="2.5" fill="none"/>
        <!-- t_p & M_p -->
        <line x1="168" y1="28" x2="168" y2="146" class="svg-wire-red" stroke-dasharray="3 3"/>
        <circle cx="168" cy="28" r="4" class="svg-fill-red"/>
        <text x="168" y="162" class="svg-lbl-red" text-anchor="middle">t_p = π/ω_d</text>
        <text x="206" y="42" class="svg-lbl-red">M_p = e^(−πζ/√(1−ζ²))</text>
        <!-- t_r & t_s -->
        <line x1="114" y1="74" x2="114" y2="146" class="svg-grid-line" stroke-dasharray="3 3"/>
        <text x="114" y="162" class="svg-lbl" text-anchor="middle">t_r</text>
        <line x1="364" y1="74" x2="364" y2="146" class="svg-grid-line" stroke-dasharray="3 3"/>
        <text x="364" y="162" class="svg-lbl-accent" text-anchor="middle">t_s = 4/(ζω_n) (±2%)</text>
      </svg>`
    },

    'fig-ctrl-routh-rootlocus': {
      caption: 'Fig. CS7.1: s-Plane Pole Stability Regions (LHP Stable / jω Marginal / RHP Unstable) & Root Locus Asymptote Centroid σ_a',
      svg: `<svg viewBox="0 0 530 175" class="eee-svg" role="img" aria-label="s Plane Stability and Root Locus">
        <!-- Left: s-plane stability -->
        <text x="130" y="18" class="svg-fig-sub" text-anchor="middle">s-Plane Stability Map</text>
        <rect x="30" y="30" width="100" height="122" class="svg-tri-fill" opacity="0.55"/>
        <line x1="130" y1="26" x2="130" y2="156" class="svg-wire-thick"/>
        <line x1="28" y1="90" x2="232" y2="90" class="svg-wire"/>
        <text x="80" y="54" class="svg-lbl-accent" text-anchor="middle">LHP: Stable</text>
        <text x="80" y="70" class="svg-lbl-muted" text-anchor="middle">(Re &lt; 0)</text>
        <text x="180" y="54" class="svg-lbl-red" text-anchor="middle">RHP: Unstable</text>
        <text x="180" y="70" class="svg-lbl-muted" text-anchor="middle">(Re &gt; 0)</text>
        <text x="130" y="168" class="svg-lbl-muted" text-anchor="middle">jω-axis = Marginal (Oscillatory)</text>

        <line x1="266" y1="16" x2="266" y2="165" class="svg-grid-line" stroke-dasharray="4 4"/>

        <!-- Right: Root Locus 3-pole sketch -->
        <text x="404" y="18" class="svg-fig-sub" text-anchor="middle">3-Pole Root Locus (±60°, 180°)</text>
        <line x1="464" y1="28" x2="464" y2="154" class="svg-wire"/>
        <line x1="296" y1="92" x2="508" y2="92" class="svg-wire"/>
        <!-- Poles -->
        <text x="448" y="96" class="svg-lbl-red" text-anchor="middle">×</text>
        <text x="408" y="96" class="svg-lbl-red" text-anchor="middle">×</text>
        <text x="348" y="96" class="svg-lbl-red" text-anchor="middle">×</text>
        <!-- Centroid & Asymptotes -->
        <circle cx="401" cy="92" r="3.5" class="svg-fill-accent"/>
        <line x1="401" y1="92" x2="442" y2="30" class="svg-grid-line" stroke-dasharray="4 3"/>
        <line x1="401" y1="92" x2="442" y2="152" class="svg-grid-line" stroke-dasharray="4 3"/>
        <path d="M 428 92 C 428 74, 445 50, 480 30" class="svg-wire-accent" stroke-width="2.2" fill="none"/>
        <path d="M 428 92 C 428 110, 445 134, 480 152" class="svg-wire-accent" stroke-width="2.2" fill="none"/>
        <line x1="348" y1="92" x2="298" y2="92" class="svg-wire-accent" stroke-width="2.4"/>
        <text x="394" y="168" class="svg-lbl-accent" text-anchor="middle">σ_a = (Σp − Σz) / (n − m)</text>
      </svg>`
    },

    'fig-ctrl-bode-nyquist': {
      caption: 'Fig. CS7.2: Bode Plot Stability Margins — Gain Margin GM (at ω_pc, ∠GH = −180°) & Phase Margin PM (at ω_gc, |GH| = 0 dB)',
      svg: `<svg viewBox="0 0 510 175" class="eee-svg" role="img" aria-label="Bode Plot Gain and Phase Margin">
        <line x1="48" y1="54" x2="478" y2="54" class="svg-grid-line" stroke-dasharray="4 3"/>
        <text x="40" y="58" class="svg-lbl" text-anchor="end">0 dB</text>
        <line x1="48" y1="132" x2="478" y2="132" class="svg-grid-line" stroke-dasharray="4 3"/>
        <text x="40" y="136" class="svg-lbl-red" text-anchor="end">−180°</text>
        <line x1="48" y1="20" x2="48" y2="156" class="svg-wire"/>

        <!-- Magnitude curve -->
        <path d="M 62 28 L 190 30 L 310 66 L 448 106" class="svg-wire-accent" stroke-width="2.4" fill="none"/>
        <text x="122" y="24" class="svg-lbl-accent" text-anchor="middle">|G(jω)H(jω)| dB</text>

        <!-- Phase curve -->
        <path d="M 62 96 C 170 98, 290 122, 448 148" class="svg-wire-red" stroke-width="2.2" fill="none"/>
        <text x="115" y="114" class="svg-lbl-red" text-anchor="middle">∠G(jω)H(jω)</text>

        <!-- ω_gc & PM -->
        <line x1="270" y1="54" x2="270" y2="132" class="svg-wire-accent" stroke-dasharray="3 2"/>
        <circle cx="270" cy="54" r="3.5" class="svg-fill-accent"/>
        <text x="270" y="45" class="svg-lbl-accent" text-anchor="middle">ω_gc</text>
        <text x="282" y="124" class="svg-lbl-accent">PM &gt; 0°</text>

        <!-- ω_pc & GM -->
        <line x1="358" y1="54" x2="358" y2="132" class="svg-wire-red" stroke-dasharray="3 2"/>
        <circle cx="358" cy="132" r="3.5" class="svg-fill-red"/>
        <text x="358" y="148" class="svg-lbl-red" text-anchor="middle">ω_pc</text>
        <text x="372" y="72" class="svg-lbl-red">GM &gt; 0 dB</text>

        <text x="260" y="168" class="svg-lbl-muted" text-anchor="middle">Stable Closed-Loop when ω_gc &lt; ω_pc (Both GM &amp; PM Positive)</text>
      </svg>`
    },

    'fig-ctrl-pid-statespace': {
      caption: 'Fig. CS8.1: Parallel PID Controller (K_p + K_i/s + K_d s) & State-Space Vector Model (ẋ = Ax + Bu, y = Cx + Du)',
      svg: `<svg viewBox="0 0 540 165" class="eee-svg" role="img" aria-label="PID Controller Block Diagram">
        <line x1="24" y1="82" x2="86" y2="82" class="svg-wire"/>
        <text x="26" y="72" class="svg-lbl-accent">e(t)</text>
        ${nodeDot(86, 82, '')}
        <!-- 3 Parallel Branches -->
        <polyline points="86,82 86,34 152,34" class="svg-wire" fill="none"/>
        <rect x="152" y="18" width="110" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="207" y="39" class="svg-lbl-accent" text-anchor="middle">P: K_p</text>
        <polyline points="262,34 328,34 328,67" class="svg-wire" fill="none"/>

        <line x1="86" y1="82" x2="152" y2="82" class="svg-wire"/>
        <rect x="152" y="66" width="110" height="32" rx="6" class="svg-comp" stroke-width="1.8"/>
        <text x="207" y="87" class="svg-lbl-red" text-anchor="middle">I: K_i / s</text>
        <line x1="262" y1="82" x2="313" y2="82" class="svg-wire"/>

        <polyline points="86,82 86,130 152,130" class="svg-wire" fill="none"/>
        <rect x="152" y="114" width="110" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="207" y="135" class="svg-lbl-accent" text-anchor="middle">D: K_d · s</text>
        <polyline points="262,130 328,130 328,97" class="svg-wire" fill="none"/>

        <circle cx="328" cy="82" r="15" class="svg-comp"/>
        <text x="328" y="87" class="svg-lbl-accent" text-anchor="middle">Σ</text>
        <line x1="343" y1="82" x2="395" y2="82" class="svg-wire"/>
        <text x="369" y="72" class="svg-lbl-red" text-anchor="middle">u(t)</text>

        <!-- Plant / State Space Box -->
        <rect x="395" y="48" width="124" height="68" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="457" y="75" class="svg-lbl-accent" text-anchor="middle">Plant (State-Space)</text>
        <text x="457" y="94" class="svg-lbl-muted" text-anchor="middle">ẋ = Ax + Bu</text>
        <text x="457" y="109" class="svg-lbl-muted" text-anchor="middle">y = Cx + Du</text>
      </svg>`
    },

    'fig-mp-8085-arch': {
      caption: 'Fig. MP9.1: Intel 8085 Microprocessor Architecture (8-bit Data, 16-bit Addr = 64 KB, 5 Flags, 5 Hardware Interrupts TRAP→INTR)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Intel 8085 Microprocessor Architecture Block Diagram">
        <!-- Internal Data Bus -->
        <line x1="28" y1="30" x2="532" y2="30" class="svg-wire-accent" stroke-width="3"/>
        <text x="280" y="20" class="svg-lbl-accent" text-anchor="middle">8-Bit Internal Data Bus</text>

        <!-- Accumulator & Flags & ALU -->
        <rect x="28" y="50" width="110" height="36" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="83" y="72" class="svg-lbl-accent" text-anchor="middle">Acc (A) 8-bit</text>
        <rect x="28" y="98" width="110" height="32" rx="6" class="svg-comp" stroke-width="1.6"/>
        <text x="83" y="118" class="svg-lbl-red" text-anchor="middle">Flags: S Z AC P CY</text>
        <rect x="28" y="140" width="110" height="30" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="83" y="160" class="svg-lbl-accent" text-anchor="middle">8-bit ALU</text>
        <line x1="83" y1="30" x2="83" y2="50" class="svg-wire"/>

        <!-- Registers -->
        <rect x="164" y="50" width="150" height="80" rx="6" class="svg-comp" stroke-width="1.8"/>
        <text x="239" y="70" class="svg-fig-sub" text-anchor="middle">Register Array</text>
        <text x="239" y="88" class="svg-lbl" text-anchor="middle">B | C   D | E   H | L</text>
        <text x="239" y="106" class="svg-lbl-accent" text-anchor="middle">Stack Pointer (SP) 16b</text>
        <text x="239" y="122" class="svg-lbl-accent" text-anchor="middle">Program Counter (PC) 16b</text>
        <line x1="239" y1="30" x2="239" y2="50" class="svg-wire"/>
        <rect x="164" y="140" width="150" height="30" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="239" y="160" class="svg-lbl" text-anchor="middle">A₈–A₁₅ | AD₀–AD₇ (ALE)</text>

        <!-- Control & Interrupts -->
        <rect x="340" y="50" width="192" height="58" rx="6" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.7"/>
        <text x="436" y="70" class="svg-lbl-red" text-anchor="middle">Interrupt Control (Priority)</text>
        <text x="436" y="87" class="svg-lbl-muted" text-anchor="middle">TRAP (0024H) &gt; RST 7.5 &gt; 6.5</text>
        <text x="436" y="101" class="svg-lbl-muted" text-anchor="middle">&gt; RST 5.5 &gt; INTR (Maskable)</text>

        <rect x="340" y="120" width="192" height="50" rx="6" class="svg-comp" stroke-width="1.6"/>
        <text x="436" y="141" class="svg-lbl-accent" text-anchor="middle">Timing &amp; Control Unit</text>
        <text x="436" y="159" class="svg-lbl-muted" text-anchor="middle">RD, WR, IO/M, S₁, S₀, CLK</text>
        <line x1="436" y1="30" x2="436" y2="50" class="svg-wire"/>
      </svg>`
    },

    // =========================================================================
    // BOOK 6: MEASUREMENTS, INSTRUMENTATION, ELECTROMAGNETICS & SIGNALS (10 SVGs)
    // =========================================================================
    'fig-ms-pmmc-mi': {
      caption: 'Fig. MS1.1: PMMC Meter (Linear Scale θ ∝ I, DC-Only, Ammeter Shunt R_sh & Voltmeter Multiplier R_se) vs. Moving Iron (θ ∝ I², AC/DC)',
      svg: `<svg viewBox="0 0 560 195" class="eee-svg" role="img" aria-label="PMMC and Moving Iron Meter Scales and Range Extension">
        <!-- Left: PMMC Ammeter Shunt -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">(a) PMMC Ammeter Shunt (DC Only)</text>
        <line x1="20" y1="78" x2="80" y2="78" class="svg-wire"/>
        <circle cx="80" cy="78" r="2.8" fill="var(--primary)"/>
        <line x1="80" y1="78" x2="80" y2="48" class="svg-wire"/>
        <line x1="80" y1="48" x2="108" y2="48" class="svg-wire"/>
        <circle cx="135" cy="48" r="20" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="135" y="45" class="svg-lbl-accent" text-anchor="middle">PMMC</text>
        <text x="135" y="57" class="svg-lbl-muted" text-anchor="middle">R_m, I_m</text>
        <line x1="155" y1="48" x2="190" y2="48" class="svg-wire"/>
        <line x1="190" y1="48" x2="190" y2="78" class="svg-wire"/>
        <circle cx="190" cy="78" r="2.8" fill="var(--primary)"/>
        <line x1="190" y1="78" x2="250" y2="78" class="svg-wire"/>
        <!-- Shunt branch -->
        <line x1="80" y1="78" x2="80" y2="106" class="svg-wire-accent"/>
        <line x1="80" y1="106" x2="105" y2="106" class="svg-wire-accent"/>
        <rect x="105" y="96" width="60" height="20" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="135" y="110" class="svg-lbl-red" text-anchor="middle">R_sh</text>
        <line x1="165" y1="106" x2="190" y2="106" class="svg-wire-accent"/>
        <line x1="190" y1="106" x2="190" y2="78" class="svg-wire-accent"/>
        <text x="48" y="70" class="svg-lbl-accent" text-anchor="middle">I →</text>
        <text x="135" y="136" class="svg-lbl" text-anchor="middle">R_sh = R_m / (m − 1), m = I/I_m</text>
        <!-- Linear scale bar -->
        <line x1="40" y1="162" x2="230" y2="162" class="svg-wire-accent" stroke-width="2"/>
        <line x1="40" y1="156" x2="40" y2="168" class="svg-wire"/>
        <line x1="87.5" y1="156" x2="87.5" y2="168" class="svg-wire"/>
        <line x1="135" y1="156" x2="135" y2="168" class="svg-wire"/>
        <line x1="182.5" y1="156" x2="182.5" y2="168" class="svg-wire"/>
        <line x1="230" y1="156" x2="230" y2="168" class="svg-wire"/>
        <text x="40" y="180" class="svg-lbl-muted" text-anchor="middle">0</text>
        <text x="87.5" y="180" class="svg-lbl-muted" text-anchor="middle">25</text>
        <text x="135" y="180" class="svg-lbl-muted" text-anchor="middle">50</text>
        <text x="182.5" y="180" class="svg-lbl-muted" text-anchor="middle">75</text>
        <text x="230" y="180" class="svg-lbl-muted" text-anchor="middle">100</text>
        <text x="135" y="191" class="svg-lbl-accent" text-anchor="middle">Uniform Scale: θ ∝ I</text>

        <!-- Divider -->
        <line x1="280" y1="12" x2="280" y2="188" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Voltmeter Multiplier & MI Non-linear Scale -->
        <text x="420" y="18" class="svg-fig-sub" text-anchor="middle">(b) Voltmeter Multiplier &amp; MI Scale</text>
        <line x1="305" y1="54" x2="340" y2="54" class="svg-wire"/>
        <rect x="340" y="44" width="66" height="20" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="373" y="58" class="svg-lbl-red" text-anchor="middle">R_se</text>
        <line x1="406" y1="54" x2="438" y2="54" class="svg-wire"/>
        <circle cx="460" cy="54" r="20" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="460" y="51" class="svg-lbl-accent" text-anchor="middle">PMMC</text>
        <text x="460" y="63" class="svg-lbl-muted" text-anchor="middle">R_m, V_m</text>
        <line x1="480" y1="54" x2="532" y2="54" class="svg-wire"/>
        <text x="420" y="92" class="svg-lbl" text-anchor="middle">R_se = R_m(m − 1), m = V/V_m</text>
        <text x="420" y="108" class="svg-lbl-muted" text-anchor="middle">Swamping R (Manganin) reduces Temp Error</text>

        <!-- Moving Iron cramped scale -->
        <rect x="315" y="122" width="210" height="22" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="420" y="137" class="svg-lbl-accent" text-anchor="middle">Moving Iron (AC/DC RMS Reading)</text>
        <line x1="325" y1="162" x2="515" y2="162" class="svg-wire-accent" stroke-width="2"/>
        <line x1="325" y1="156" x2="325" y2="168" class="svg-wire"/>
        <line x1="337" y1="156" x2="337" y2="168" class="svg-wire"/>
        <line x1="372" y1="156" x2="372" y2="168" class="svg-wire"/>
        <line x1="432" y1="156" x2="432" y2="168" class="svg-wire"/>
        <line x1="515" y1="156" x2="515" y2="168" class="svg-wire"/>
        <text x="325" y="180" class="svg-lbl-muted" text-anchor="middle">0</text>
        <text x="341" y="180" class="svg-lbl-muted" text-anchor="middle">25</text>
        <text x="372" y="180" class="svg-lbl-muted" text-anchor="middle">50</text>
        <text x="432" y="180" class="svg-lbl-muted" text-anchor="middle">75</text>
        <text x="515" y="180" class="svg-lbl-muted" text-anchor="middle">100</text>
        <text x="420" y="191" class="svg-lbl-red" text-anchor="middle">Cramped Scale: θ ∝ I² (Non-Uniform)</text>
      </svg>`
    },

    'fig-ms-watt-energy': {
      caption: 'Fig. MS2.1: Electrodynamometer Wattmeter (CC Series, PC Parallel) & 1-Phase Induction Energy Meter (Shunt/Series Magnets, Al Disc, Brake)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Electrodynamometer Wattmeter and Single Phase Induction Energy Meter">
        <!-- Left: Wattmeter -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">(a) Dynamometer Wattmeter</text>
        <text x="26" y="64" class="svg-lbl-accent">L</text>
        <text x="26" y="142" class="svg-lbl">N</text>
        <line x1="40" y1="60" x2="88" y2="60" class="svg-wire"/>
        <rect x="88" y="48" width="58" height="24" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="117" y="64" class="svg-lbl-accent" text-anchor="middle">CC (M→L)</text>
        <line x1="146" y1="60" x2="215" y2="60" class="svg-wire"/>
        <line x1="40" y1="138" x2="215" y2="138" class="svg-wire"/>
        <!-- Load box -->
        <rect x="200" y="76" width="32" height="46" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="216" y="102" class="svg-lbl-red" text-anchor="middle">Load</text>
        <!-- Pressure Coil -->
        <circle cx="164" cy="60" r="2.8" fill="var(--primary)"/>
        <line x1="164" y1="60" x2="164" y2="78" class="svg-wire-accent"/>
        <rect x="147" y="78" width="34" height="42" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="164" y="96" class="svg-lbl-accent" text-anchor="middle">PC</text>
        <text x="164" y="110" class="svg-lbl-muted" text-anchor="middle">R_p</text>
        <line x1="164" y1="120" x2="164" y2="138" class="svg-wire-accent"/>
        <circle cx="164" cy="138" r="2.8" fill="var(--primary)"/>
        <text x="135" y="162" class="svg-lbl" text-anchor="middle">P = V I cos φ   (CC: thick, low R)</text>
        <text x="135" y="178" class="svg-lbl-red" text-anchor="middle">%Err ≈ tan φ · tan β × 100%</text>

        <!-- Divider -->
        <line x1="278" y1="12" x2="278" y2="184" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Induction Energy Meter -->
        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) 1-Phase Induction Energy Meter</text>
        <!-- Shunt magnet top -->
        <rect x="372" y="34" width="76" height="40" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="410" y="51" class="svg-lbl-accent" text-anchor="middle">Shunt Magnet</text>
        <text x="410" y="65" class="svg-lbl-muted" text-anchor="middle">PC (Lag 90°)</text>
        <!-- Aluminium Disc -->
        <ellipse cx="410" cy="96" rx="76" ry="11" class="svg-comp" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="410" y="100" class="svg-lbl-accent" text-anchor="middle">Al Disc (Anti-Creep Holes)</text>
        <!-- Spindle -->
        <line x1="410" y1="74" x2="410" y2="152" class="svg-wire" stroke-width="2" stroke-dasharray="3 2"/>
        <!-- Series magnet bottom -->
        <rect x="372" y="118" width="76" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="410" y="138" class="svg-lbl-accent" text-anchor="middle">Series Magnet (CC)</text>
        <!-- Brake Magnet -->
        <rect x="492" y="76" width="44" height="40" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="514" y="93" class="svg-lbl-red" text-anchor="middle">Brake</text>
        <text x="514" y="106" class="svg-lbl-red" text-anchor="middle">Mag</text>
        <!-- Register gear box -->
        <rect x="294" y="82" width="42" height="28" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="315" y="100" class="svg-lbl" text-anchor="middle">kWh</text>
        <text x="422" y="167" class="svg-lbl" text-anchor="middle">T_d ∝ V I cos φ ,  T_b ∝ N</text>
        <text x="422" y="182" class="svg-lbl-accent" text-anchor="middle">K = rev / kWh (Meter Constant)</text>
      </svg>`
    },

    'fig-ms-bridges': {
      caption: 'Fig. MS3.1: Kelvin Double Bridge (Low R < 1 Ω) & General AC Bridge Balance (Z₁Z₄ = Z₂Z₃: Maxwell, Hay, Schering, Wien)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Kelvin Double Bridge and AC Bridge Balance">
        <!-- Left: AC Bridge Diamond -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) General AC Bridge (Z₁Z₄ = Z₂Z₃)</text>
        <polygon points="140,36 226,98 140,156 54,98" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <!-- Arms boxes -->
        <rect x="74" y="54" width="38" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="93" y="68" class="svg-lbl-accent" text-anchor="middle">Z₁</text>
        <rect x="168" y="54" width="38" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="187" y="68" class="svg-lbl-accent" text-anchor="middle">Z₂</text>
        <rect x="74" y="116" width="38" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="93" y="130" class="svg-lbl-accent" text-anchor="middle">Z₃</text>
        <rect x="168" y="116" width="38" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="187" y="130" class="svg-lbl-accent" text-anchor="middle">Z₄</text>
        <!-- Detector -->
        <line x1="54" y1="98" x2="122" y2="98" class="svg-wire-accent"/>
        <circle cx="140" cy="98" r="16" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="140" y="102" class="svg-lbl-red" text-anchor="middle">D</text>
        <line x1="158" y1="98" x2="226" y2="98" class="svg-wire-accent"/>
        <!-- AC supply labels -->
        <text x="140" y="31" class="svg-lbl-muted" text-anchor="middle">AC Source ~</text>
        <text x="140" y="172" class="svg-lbl-accent" text-anchor="middle">∣Z₁∣·∣Z₄∣ = ∣Z₂∣·∣Z₃∣</text>
        <text x="140" y="185" class="svg-lbl-red" text-anchor="middle">θ₁ + θ₄ = θ₂ + θ₃</text>

        <!-- Divider -->
        <line x1="278" y1="12" x2="278" y2="184" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Kelvin Double Bridge Summary -->
        <text x="420" y="18" class="svg-fig-sub" text-anchor="middle">(b) Kelvin Double Bridge &amp; Bridge Map</text>
        <!-- Mini double arm -->
        <line x1="306" y1="54" x2="364" y2="54" class="svg-wire"/>
        <rect x="314" y="44" width="44" height="19" rx="3" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="336" y="57" class="svg-lbl-accent" text-anchor="middle">R_x (low)</text>
        <line x1="364" y1="54" x2="430" y2="54" class="svg-wire"/>
        <rect x="374" y="44" width="32" height="19" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.5"/>
        <text x="390" y="57" class="svg-lbl-red" text-anchor="middle">r_y</text>
        <line x1="406" y1="54" x2="450" y2="54" class="svg-wire"/>
        <rect x="450" y="44" width="44" height="19" rx="3" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="472" y="57" class="svg-lbl-accent" text-anchor="middle">S (std)</text>
        <line x1="494" y1="54" x2="534" y2="54" class="svg-wire"/>
        <!-- Inner ratio box -->
        <rect x="314" y="76" width="204" height="22" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="416" y="91" class="svg-lbl" text-anchor="middle">Ratio: P/Q = p/q ⇒ eliminates lead r_y</text>
        <!-- Quick map boxes -->
        <rect x="300" y="108" width="116" height="32" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="358" y="122" class="svg-lbl-accent" text-anchor="middle">Maxwell L-C</text>
        <text x="358" y="135" class="svg-lbl-muted" text-anchor="middle">1 &lt; Q &lt; 10 (Med)</text>
        <rect x="424" y="108" width="116" height="32" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="482" y="122" class="svg-lbl-accent" text-anchor="middle">Hay Bridge</text>
        <text x="482" y="135" class="svg-lbl-muted" text-anchor="middle">Q &gt; 10 (High Q)</text>
        <rect x="300" y="146" width="116" height="32" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.2"/>
        <text x="358" y="160" class="svg-lbl-red" text-anchor="middle">Schering</text>
        <text x="358" y="173" class="svg-lbl-muted" text-anchor="middle">C &amp; tan δ = ωC₄R₄</text>
        <rect x="424" y="146" width="116" height="32" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.2"/>
        <text x="482" y="160" class="svg-lbl-red" text-anchor="middle">Wien Bridge</text>
        <text x="482" y="173" class="svg-lbl-muted" text-anchor="middle">f = 1 / (2πRC)</text>
      </svg>`
    },

    'fig-ms-ct-pt-cro': {
      caption: 'Fig. MS4.1: CT Phasor Diagram (Ratio & Phase-Angle Error θ; Never Open Secondary!) & CRO Lissajous Phase Ellipse (sin φ = Y₁ / Y₂)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="CT Phasor Diagram and CRO Lissajous Pattern">
        <!-- Left: CT Phasor -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) CT Phasor &amp; Safety Rule</text>
        <line x1="65" y1="138" x2="215" y2="138" class="svg-wire" stroke-dasharray="3 2"/>
        <text x="220" y="142" class="svg-lbl-muted">Φ</text>
        <!-- I0 excitation -->
        <line x1="65" y1="138" x2="96" y2="96" class="svg-wire-accent" stroke-width="2"/>
        <text x="68" y="106" class="svg-lbl-red">I₀</text>
        <!-- nIs vector -->
        <line x1="65" y1="138" x2="178" y2="70" class="svg-wire" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="150" y="114" class="svg-lbl-accent">nI_s</text>
        <!-- Ip vector -->
        <line x1="65" y1="138" x2="206" y2="44" class="svg-wire-accent" stroke="var(--red)" stroke-width="2.2"/>
        <text x="128" y="68" class="svg-lbl-red">I_p = nI_s + I₀</text>
        <line x1="178" y1="70" x2="206" y2="44" class="svg-wire" stroke-dasharray="3 2"/>
        <!-- Phase error theta arc label -->
        <text x="158" y="88" class="svg-lbl">θ</text>
        <rect x="26" y="150" width="230" height="30" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.4"/>
        <text x="141" y="164" class="svg-lbl-red" text-anchor="middle">NEVER Open CT Secondary!</text>
        <text x="141" y="176" class="svg-lbl-muted" text-anchor="middle">All I_p → I₀ ⇒ High V + Core Saturation</text>

        <!-- Divider -->
        <line x1="280" y1="12" x2="280" y2="184" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: CRO Lissajous Ellipse -->
        <text x="420" y="18" class="svg-fig-sub" text-anchor="middle">(b) CRO Lissajous Phase Ellipse</text>
        <!-- Grid box -->
        <rect x="330" y="34" width="180" height="110" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <line x1="330" y1="89" x2="510" y2="89" class="svg-wire" stroke-dasharray="3 2" opacity="0.6"/>
        <line x1="420" y1="34" x2="420" y2="144" class="svg-wire" stroke-dasharray="3 2" opacity="0.6"/>
        <!-- Tilted Ellipse -->
        <ellipse cx="420" cy="89" rx="68" ry="26" transform="rotate(-28 420 89)" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
        <!-- Y1 intercept marker -->
        <line x1="420" y1="61" x2="420" y2="117" stroke="var(--red)" stroke-width="2.2"/>
        <text x="434" y="72" class="svg-lbl-red">Y₁</text>
        <!-- Y2 max marker -->
        <line x1="498" y1="44" x2="498" y2="134" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="502" y="54" class="svg-lbl-accent">Y₂</text>
        <text x="420" y="162" class="svg-lbl-accent" text-anchor="middle">sin φ = Y₁ / Y₂   (same freq)</text>
        <text x="420" y="178" class="svg-lbl-muted" text-anchor="middle">f_y / f_x = (Horiz. tangencies) / (Vert. tangencies)</text>
      </svg>`
    },

    'fig-ms-transducers': {
      caption: 'Fig. MS5.1: LVDT Differential Transformer (V_o = V_s1 − V_s2 Linear vs. Core Displacement) & Strain Gauge Bridge (GF = (ΔR/R) / ε)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="LVDT and Strain Gauge Transducers">
        <!-- Left: LVDT -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) LVDT (Inductive Transducer)</text>
        <rect x="44" y="58" width="46" height="44" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="67" y="84" class="svg-lbl-accent" text-anchor="middle">S₁</text>
        <rect x="108" y="58" width="60" height="44" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="138" y="77" class="svg-lbl-red" text-anchor="middle">Primary</text>
        <text x="138" y="92" class="svg-lbl-muted" text-anchor="middle">V_in (AC)</text>
        <rect x="186" y="58" width="46" height="44" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="209" y="84" class="svg-lbl-accent" text-anchor="middle">S₂</text>
        <!-- Soft Iron Core -->
        <rect x="86" y="114" width="104" height="14" rx="3" fill="var(--primary)" opacity="0.75"/>
        <text x="138" y="142" class="svg-lbl" text-anchor="middle">← Soft Iron Core (±x) →</text>
        <!-- Null output curve -->
        <line x1="60" y1="176" x2="216" y2="176" class="svg-wire" stroke-dasharray="2 2"/>
        <line x1="138" y1="150" x2="138" y2="180" class="svg-wire" stroke-dasharray="2 2"/>
        <polyline points="72,155 138,176 204,155" fill="none" stroke="var(--red)" stroke-width="2.2"/>
        <text x="138" y="168" class="svg-lbl-accent" text-anchor="middle">Null: V_o = 0</text>
        <text x="138" y="188" class="svg-lbl-muted" text-anchor="middle">V_o = ∣V_s1 − V_s2∣ (180° phase flip at 0)</text>

        <!-- Divider -->
        <line x1="278" y1="12" x2="278" y2="184" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Strain Gauge Quarter Bridge -->
        <text x="420" y="18" class="svg-fig-sub" text-anchor="middle">(b) Strain Gauge Wheatstone Bridge</text>
        <polygon points="420,38 498,92 420,146 342,92" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <rect x="355" y="54" width="44" height="18" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="377" y="67" class="svg-lbl-red" text-anchor="middle">R+ΔR</text>
        <rect x="444" y="54" width="32" height="18" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="460" y="67" class="svg-lbl-accent" text-anchor="middle">R</text>
        <rect x="362" y="112" width="32" height="18" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="378" y="125" class="svg-lbl-accent" text-anchor="middle">R</text>
        <rect x="444" y="112" width="32" height="18" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="460" y="125" class="svg-lbl-accent" text-anchor="middle">R</text>
        <line x1="342" y1="92" x2="498" y2="92" class="svg-wire-accent"/>
        <circle cx="420" cy="92" r="14" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="420" y="96" class="svg-lbl-red" text-anchor="middle">V_o</text>
        <text x="420" y="33" class="svg-lbl-muted" text-anchor="middle">V_in</text>
        <text x="420" y="164" class="svg-lbl-accent" text-anchor="middle">GF = (ΔR/R) / ε = 1 + 2ν + piezo</text>
        <text x="420" y="180" class="svg-lbl-muted" text-anchor="middle">Quarter Bridge: V_o ≈ (V_in/4) · GF · ε</text>
      </svg>`
    },

    'fig-em-electro-mag': {
      caption: 'Fig. EM1.1: Gauss’s Law (∮ D·dS = Q_enc, Spherical/Cylindrical Symmetry) & Ampère’s Circuital Law (∮ H·dl = I_enc)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Gauss Law and Ampere Circuital Law">
        <!-- Left: Gauss Sphere -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) Gauss’s Law: ∮ D·dS = Q_enc</text>
        <circle cx="140" cy="92" r="56" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="140" cy="92" r="18" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/>
        <text x="140" y="96" class="svg-lbl-red" text-anchor="middle">+Q</text>
        <!-- Radial D arrows -->
        <line x1="140" y1="74" x2="140" y2="29" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="140" y1="110" x2="140" y2="154" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="158" y1="92" x2="206" y2="92" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="122" y1="92" x2="74" y2="92" class="svg-wire-accent" stroke-width="1.8"/>
        <text x="190" y="54" class="svg-lbl-accent">D = εE</text>
        <text x="140" y="168" class="svg-lbl" text-anchor="middle">Point: E = Q / (4πεr²)</text>
        <text x="140" y="181" class="svg-lbl-muted" text-anchor="middle">∇ · D = ρ_v   (Maxwell’s 1st Eq.)</text>

        <!-- Divider -->
        <line x1="280" y1="12" x2="280" y2="180" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Ampere Law -->
        <text x="420" y="18" class="svg-fig-sub" text-anchor="middle">(b) Ampère’s Law: ∮ H·dl = I_enc</text>
        <!-- Vertical current conductor -->
        <line x1="420" y1="30" x2="420" y2="148" class="svg-wire-accent" stroke="var(--red)" stroke-width="3.2"/>
        <text x="434" y="42" class="svg-lbl-red">I ↑</text>
        <!-- Amperian loop ellipse -->
        <ellipse cx="420" cy="96" rx="74" ry="24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="6 3"/>
        <circle cx="494" cy="96" r="3" fill="var(--primary)"/>
        <text x="502" y="100" class="svg-lbl-accent">H</text>
        <text x="358" y="84" class="svg-lbl-muted">r</text>
        <line x1="420" y1="96" x2="346" y2="96" class="svg-wire" stroke-dasharray="2 2"/>
        <text x="420" y="158" class="svg-lbl" text-anchor="middle">Infinite Wire: H = I / (2πr)</text>
        <text x="420" y="172" class="svg-lbl-muted" text-anchor="middle">Solenoid: H = nI ,  Toroid: NI / (2πr)</text>
        <text x="420" y="183" class="svg-lbl-accent" text-anchor="middle">∇ × H = J + ∂D/∂t</text>
      </svg>`
    },

    'fig-em-maxwell-wave': {
      caption: 'Fig. EM2.1: Uniform Plane EM Wave (E ⊥ H ⊥ k, η₀ = 377 Ω, Poynting P = E × H) & Skin Depth Decay (δ = 1/√(πfμσ))',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Uniform Plane EM Wave and Skin Depth">
        <!-- Left: E, H, k Wave -->
        <text x="165" y="18" class="svg-fig-sub" text-anchor="middle">(a) Plane EM Wave (E ⊥ H ⊥ k)</text>
        <!-- Propagation axis z/k -->
        <line x1="30" y1="96" x2="302" y2="96" class="svg-wire" stroke-width="1.6"/>
        <text x="308" y="100" class="svg-lbl-accent">k (z)</text>
        <!-- E field vertical sine -->
        <path d="M 35 96 Q 68 28 101 96 T 167 96 T 233 96 T 299 96" fill="none" stroke="var(--red)" stroke-width="2.4"/>
        <text x="68" y="42" class="svg-lbl-red" text-anchor="middle">E (x)</text>
        <!-- H field tilted/dashed sine -->
        <path d="M 35 96 Q 68 128 101 96 T 167 96 T 233 96 T 299 96" fill="none" stroke="var(--primary)" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="134" y="128" class="svg-lbl-accent" text-anchor="middle">H (y)</text>
        <text x="165" y="156" class="svg-lbl" text-anchor="middle">η₀ = √(μ₀/ε₀) = 120π ≈ 377 Ω</text>
        <text x="165" y="172" class="svg-lbl-red" text-anchor="middle">P_avg = E₀² / (2η)   [W/m²]</text>
        <text x="165" y="185" class="svg-lbl-muted" text-anchor="middle">v_p = ω/β = 1/√(με) = c/√(μ_r ε_r)</text>

        <!-- Divider -->
        <line x1="328" y1="12" x2="328" y2="184" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Skin Depth -->
        <text x="444" y="18" class="svg-fig-sub" text-anchor="middle">(b) Skin Depth in Conductor</text>
        <line x1="354" y1="138" x2="534" y2="138" class="svg-wire"/>
        <line x1="354" y1="36" x2="354" y2="138" class="svg-wire"/>
        <!-- Exponential decay -->
        <path d="M 354 44 C 380 86 410 118 525 135" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
        <!-- 1/e line -->
        <line x1="354" y1="103" x2="412" y2="103" class="svg-wire" stroke-dasharray="3 2"/>
        <line x1="412" y1="103" x2="412" y2="138" class="svg-wire" stroke="var(--red)" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="348" y="48" class="svg-lbl-muted" text-anchor="end">E₀</text>
        <text x="378" y="99" class="svg-lbl-red">0.368 E₀</text>
        <text x="412" y="151" class="svg-lbl-red" text-anchor="middle">δ</text>
        <text x="520" y="151" class="svg-lbl-muted" text-anchor="middle">depth z</text>
        <text x="444" y="168" class="svg-lbl-accent" text-anchor="middle">δ = 1 / √(πfμσ)</text>
        <text x="444" y="182" class="svg-lbl-muted" text-anchor="middle">Higher f ⇒ smaller δ (Skin Effect)</text>
      </svg>`
    },

    'fig-em-txline-smith': {
      caption: 'Fig. EM3.1: RF Transmission Line (Z₀, Load Z_L, Γ, VSWR) & Quarter-Wave Impedance Matching Transformer (Z_q = √(Z₀·Z_L))',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="RF Transmission Line and Quarter Wave Matching">
        <!-- Source -->
        <circle cx="46" cy="84" r="18" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="46" y="88" class="svg-lbl-accent" text-anchor="middle">V_g</text>
        <line x1="46" y1="102" x2="46" y2="118" class="svg-wire"/>
        <line x1="46" y1="118" x2="108" y2="118" class="svg-wire"/>
        <line x1="46" y1="66" x2="46" y2="52" class="svg-wire"/>
        <rect x="60" y="43" width="34" height="18" rx="3" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="77" y="56" class="svg-lbl-muted" text-anchor="middle">Z_g</text>
        <line x1="94" y1="52" x2="108" y2="52" class="svg-wire"/>

        <!-- Main Tx Line Z0 -->
        <rect x="108" y="48" width="166" height="74" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="191" y="76" class="svg-lbl-accent" text-anchor="middle">Tx Line: Z₀ = √(L/C)</text>
        <text x="191" y="94" class="svg-lbl-muted" text-anchor="middle">V⁺ →   ← V⁻ = Γ V⁺</text>
        <text x="191" y="111" class="svg-lbl-red" text-anchor="middle">β = 2π/λ</text>

        <!-- Quarter-wave transformer -->
        <line x1="274" y1="52" x2="296" y2="52" class="svg-wire"/>
        <line x1="274" y1="118" x2="296" y2="118" class="svg-wire"/>
        <rect x="296" y="48" width="128" height="74" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="360" y="74" class="svg-lbl-red" text-anchor="middle">λ/4 Transformer</text>
        <text x="360" y="93" class="svg-lbl-accent" text-anchor="middle">Z_q = √(Z₀ · Z_L)</text>
        <text x="360" y="111" class="svg-lbl-muted" text-anchor="middle">Length l = λ / 4</text>

        <!-- Load Z_L -->
        <line x1="424" y1="52" x2="478" y2="52" class="svg-wire"/>
        <line x1="424" y1="118" x2="478" y2="118" class="svg-wire"/>
        <rect x="462" y="64" width="38" height="42" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="481" y="89" class="svg-lbl-accent" text-anchor="middle">Z_L</text>

        <!-- Bottom formulas -->
        <rect x="28" y="138" width="504" height="36" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="160" y="154" class="svg-lbl-accent" text-anchor="middle">Γ = (Z_L − Z₀) / (Z_L + Z₀)</text>
        <text x="372" y="154" class="svg-lbl-red" text-anchor="middle">VSWR = (1 + ∣Γ∣) / (1 − ∣Γ∣)</text>
        <text x="280" y="168" class="svg-lbl-muted" text-anchor="middle">Matched: Z_L = Z₀ ⇒ Γ = 0, VSWR = 1 | Open/Short: ∣Γ∣ = 1, VSWR = ∞</text>
      </svg>`
    },

    'fig-sig-lti-conv': {
      caption: 'Fig. SG1.1: LTI System Impulse Response & Convolution y(t) = x(t) * h(t) — Causality h(t)=0 (t<0) & BIBO Stability ∫∣h(t)∣dt < ∞',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="LTI System Convolution Block Diagram and Properties">
        <!-- Input -->
        <text x="72" y="54" class="svg-lbl-accent" text-anchor="middle">Input x(t)</text>
        <line x1="26" y1="68" x2="128" y2="68" class="svg-wire-accent" stroke-width="2.2"/>
        <polygon points="128,63 138,68 128,73" fill="var(--primary)"/>
        <!-- LTI System Box -->
        <rect x="138" y="40" width="212" height="58" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="244" y="64" class="svg-fig-sub" text-anchor="middle">LTI System</text>
        <text x="244" y="84" class="svg-lbl-red" text-anchor="middle">Impulse Response: h(t) / h[n]</text>
        <!-- Output -->
        <line x1="350" y1="68" x2="432" y2="68" class="svg-wire-accent" stroke-width="2.2"/>
        <polygon points="432,63 442,68 432,73" fill="var(--primary)"/>
        <text x="492" y="62" class="svg-lbl-accent" text-anchor="middle">Output y(t)</text>
        <text x="492" y="78" class="svg-lbl-red" text-anchor="middle">y(t) = x(t) * h(t)</text>

        <!-- Three property cards -->
        <rect x="24" y="114" width="164" height="58" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="106" y="132" class="svg-lbl-accent" text-anchor="middle">Convolution Formula</text>
        <text x="106" y="148" class="svg-lbl" text-anchor="middle">∫ x(τ) h(t − τ) dτ</text>
        <text x="106" y="162" class="svg-lbl-muted" text-anchor="middle">Len(x*h) = L_x + L_h − 1</text>

        <rect x="198" y="114" width="164" height="58" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="280" y="132" class="svg-lbl-red" text-anchor="middle">Causality</text>
        <text x="280" y="148" class="svg-lbl" text-anchor="middle">h(t) = 0 for t &lt; 0</text>
        <text x="280" y="162" class="svg-lbl-muted" text-anchor="middle">h[n] = 0 for n &lt; 0</text>

        <rect x="372" y="114" width="164" height="58" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="454" y="132" class="svg-lbl-accent" text-anchor="middle">BIBO Stability</text>
        <text x="454" y="148" class="svg-lbl" text-anchor="middle">∫ ∣h(t)∣ dt &lt; ∞</text>
        <text x="454" y="162" class="svg-lbl-muted" text-anchor="middle">Σ ∣h[n]∣ &lt; ∞</text>
      </svg>`
    },

    'fig-sig-fourier-z': {
      caption: 'Fig. SG2.1: Fourier Duality (rect ↔ sinc), Nyquist Sampling (f_s ≥ 2f_m) & Z-Plane Unit Circle ROC Stability (All Poles Inside ∣z∣ < 1)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Fourier Transform Duality and Z-Plane Unit Circle ROC">
        <!-- Left: Rect <-> Sinc -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) Fourier Duality: rect ↔ sinc</text>
        <!-- rect -->
        <line x1="28" y1="84" x2="112" y2="84" class="svg-wire"/>
        <polyline points="42,84 42,46 98,46 98,84" fill="none" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="70" y="100" class="svg-lbl-muted" text-anchor="middle">rect(t / τ)</text>
        <text x="132" y="68" class="svg-lbl-red" text-anchor="middle">⇄</text>
        <!-- sinc -->
        <line x1="150" y1="84" x2="262" y2="84" class="svg-wire"/>
        <path d="M 152 84 Q 164 74 176 84 Q 186 96 194 84 Q 206 36 218 84 Q 226 96 236 84 Q 248 74 260 84" fill="none" stroke="var(--red)" stroke-width="2.2"/>
        <text x="206" y="100" class="svg-lbl-muted" text-anchor="middle">τ · sinc(fτ)</text>
        <!-- Nyquist box -->
        <rect x="26" y="116" width="228" height="58" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="140" y="135" class="svg-lbl-accent" text-anchor="middle">Nyquist Sampling Theorem</text>
        <text x="140" y="152" class="svg-lbl-red" text-anchor="middle">f_s ≥ 2 f_m   (No Aliasing)</text>
        <text x="140" y="167" class="svg-lbl-muted" text-anchor="middle">f_s &lt; 2 f_m ⇒ Spectral Overlap (Aliasing)</text>

        <!-- Divider -->
        <line x1="280" y1="12" x2="280" y2="184" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Z-Plane Unit Circle -->
        <text x="420" y="18" class="svg-fig-sub" text-anchor="middle">(b) Z-Plane Unit Circle &amp; ROC</text>
        <line x1="336" y1="98" x2="504" y2="98" class="svg-wire"/>
        <line x1="420" y1="30" x2="420" y2="162" class="svg-wire"/>
        <!-- Unit Circle -->
        <circle cx="420" cy="98" r="50" fill="none" stroke="var(--primary)" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="476" y="92" class="svg-lbl-accent">∣z∣=1</text>
        <!-- Inner pole circle (causal & stable) -->
        <circle cx="420" cy="98" r="26" fill="var(--primary)" opacity="0.14" stroke="var(--red)" stroke-width="1.4"/>
        <!-- X poles -->
        <text x="436" y="94" class="svg-lbl-red" text-anchor="middle">×</text>
        <text x="404" y="106" class="svg-lbl-red" text-anchor="middle">×</text>
        <text x="420" y="42" class="svg-lbl-muted" text-anchor="middle">ROC: ∣z∣ &gt; r_max</text>
        <text x="420" y="170" class="svg-lbl-accent" text-anchor="middle">Causal &amp; Stable ⇔ All poles in ∣z∣ &lt; 1</text>
        <text x="420" y="183" class="svg-lbl-muted" text-anchor="middle">Laplace: All poles in LHP (Re(s) &lt; 0)</text>
      </svg>`
    },

    // =========================================================================
    // GENERAL MATH & BANK MATH VECTOR DIAGRAMS (10 SVGs — Total 73 Diagrams)
    // =========================================================================
    'fig-math-real-tree': {
      caption: 'Fig. GM1.1: বাস্তব সংখ্যার শ্রেণিবিন্যাস (Real Number Tree ℝ = Rational ℚ ∪ Irrational)',
      svg: `<svg viewBox="0 0 560 195" class="eee-svg" role="img" aria-label="Real Number Tree Classification">
        <rect x="190" y="10" width="180" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="280" y="30" class="svg-fig-sub" text-anchor="middle">বাস্তব সংখ্যা (Real, ℝ)</text>
        <line x1="280" y1="42" x2="280" y2="56" class="svg-wire"/>
        <line x1="160" y1="56" x2="430" y2="56" class="svg-wire"/>
        <line x1="160" y1="56" x2="160" y2="70" class="svg-wire"/>
        <line x1="430" y1="56" x2="430" y2="70" class="svg-wire"/>

        <rect x="52" y="70" width="216" height="34" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="160" y="85" class="svg-lbl-accent" text-anchor="middle">মূলদ সংখ্যা (Rational, ℚ = p/q)</text>
        <text x="160" y="98" class="svg-lbl-muted" text-anchor="middle">সসীম, আবৃত দশমিক, ২২/৭</text>

        <rect x="316" y="70" width="224" height="34" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="428" y="85" class="svg-lbl-red" text-anchor="middle">অমূলদ সংখ্যা (Irrational)</text>
        <text x="428" y="98" class="svg-lbl-muted" text-anchor="middle">√২, √৩, √৫, π, e (অসীম অনাবৃত)</text>

        <line x1="160" y1="104" x2="160" y2="118" class="svg-wire"/>
        <line x1="78" y1="118" x2="246" y2="118" class="svg-wire"/>
        <line x1="78" y1="118" x2="78" y2="132" class="svg-wire"/>
        <line x1="246" y1="118" x2="246" y2="132" class="svg-wire"/>

        <rect x="14" y="132" width="128" height="48" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="78" y="149" class="svg-lbl-accent" text-anchor="middle">পূর্ণসংখ্যা (ℤ)</text>
        <text x="78" y="162" class="svg-lbl-muted" text-anchor="middle">..., −2, −1, 0, 1, 2, ...</text>
        <text x="78" y="174" class="svg-lbl-muted" text-anchor="middle">স্বাভাবিক ℕ: 1, 2, 3...</text>

        <rect x="166" y="132" width="160" height="48" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="246" y="149" class="svg-lbl-accent" text-anchor="middle">ভগ্নাংশ ও আবৃত দশমিক</text>
        <text x="246" y="162" class="svg-lbl-muted" text-anchor="middle">প্রকৃত, অপ্রকৃত, মিশ্র</text>
        <text x="246" y="174" class="svg-lbl-muted" text-anchor="middle">0.3̇ = 1/3,  0.23̇ = 7/30</text>

        <rect x="344" y="132" width="198" height="48" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="443" y="149" class="svg-lbl-red" text-anchor="middle">মৌলিক সংখ্যা (1–100 = 25টি)</text>
        <text x="443" y="162" class="svg-lbl" text-anchor="middle">44-22-322-321</text>
        <text x="443" y="174" class="svg-lbl-muted" text-anchor="middle">1 মৌলিক নয়; 2 একমাত্র জোড়</text>
      </svg>`
    },

    'fig-math-profit-discount': {
      caption: 'Fig. GM3.1: CP → MP → SP Golden Chain (SP = CP(1 + P%) = MP(1 − D%), CP / MP = (100 − D%) / (100 + P%))',
      svg: `<svg viewBox="0 0 560 175" class="eee-svg" role="img" aria-label="Cost Price Marked Price Selling Price Golden Chain">
        <!-- CP Box -->
        <rect x="26" y="42" width="132" height="58" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="92" y="66" class="svg-fig-sub" text-anchor="middle">CP (ক্রয়মূল্য)</text>
        <text x="92" y="84" class="svg-lbl-muted" text-anchor="middle">Cost Price = 100%</text>

        <!-- MP Box -->
        <rect x="214" y="42" width="132" height="58" rx="8" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="280" y="66" class="svg-lbl-red" text-anchor="middle">MP (ধার্যমূল্য)</text>
        <text x="280" y="84" class="svg-lbl-muted" text-anchor="middle">Marked / List Price</text>

        <!-- SP Box -->
        <rect x="402" y="42" width="132" height="58" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="468" y="66" class="svg-fig-sub" text-anchor="middle">SP (বিক্রয়মূল্য)</text>
        <text x="468" y="84" class="svg-lbl-muted" text-anchor="middle">Selling Price</text>

        <!-- Arrows -->
        <line x1="158" y1="71" x2="206" y2="71" class="svg-wire-accent" stroke-width="2.2"/>
        <polygon points="206,66 214,71 206,76" fill="var(--primary)"/>
        <text x="186" y="61" class="svg-lbl-accent" text-anchor="middle">+Markup%</text>

        <line x1="346" y1="71" x2="394" y2="71" stroke="var(--red)" stroke-width="2.2"/>
        <polygon points="394,66 402,71 394,76" fill="var(--red)"/>
        <text x="374" y="61" class="svg-lbl-red" text-anchor="middle">−Discount%</text>

        <!-- Curved Profit arc below -->
        <path d="M 92 100 Q 280 144 468 100" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="280" y="128" class="svg-lbl-accent" text-anchor="middle">Profit / Loss% ALWAYS on CP: SP = CP × (100 ± P%) / 100</text>

        <!-- Golden Ratio strip -->
        <rect x="52" y="142" width="456" height="24" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="280" y="158" class="svg-lbl" text-anchor="middle">Golden Shortcut:  CP / MP = (100 − D%) / (100 + P%)   |   ±x% Equal SP ⇒ Loss (x²/100)%</text>
      </svg>`
    },

    'fig-math-si-ci': {
      caption: 'Fig. GM4.1: সরল মুনাফা (Simple Interest — Linear) বনাম চক্রবৃদ্ধি মুনাফা (Compound Interest — Exponential) ও ২ বছরের পার্থক্য',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Simple Interest vs Compound Interest Curve">
        <!-- Axes -->
        <line x1="56" y1="146" x2="332" y2="146" class="svg-wire" stroke-width="1.8"/>
        <line x1="56" y1="24" x2="56" y2="146" class="svg-wire" stroke-width="1.8"/>
        <text x="338" y="150" class="svg-lbl-muted">Time (n)</text>
        <text x="48" y="28" class="svg-lbl-muted" text-anchor="end">Amount</text>
        <text x="48" y="118" class="svg-lbl-accent" text-anchor="end">P</text>

        <!-- SI Linear Line -->
        <line x1="56" y1="114" x2="310" y2="66" stroke="var(--primary)" stroke-width="2.4" stroke-dasharray="6 3"/>
        <text x="278" y="88" class="svg-lbl-accent">SI (সরল)</text>

        <!-- CI Exponential Curve -->
        <path d="M 56 114 Q 185 96 310 26" fill="none" stroke="var(--red)" stroke-width="2.6"/>
        <text x="242" y="34" class="svg-lbl-red">CI (চক্রবৃদ্ধি)</text>

        <!-- Year 1 equal dot -->
        <circle cx="118" cy="102" r="3.8" fill="var(--primary)"/>
        <text x="118" y="160" class="svg-lbl-muted" text-anchor="middle">1 yr</text>
        <text x="186" y="160" class="svg-lbl-muted" text-anchor="middle">2 yr</text>
        <text x="254" y="160" class="svg-lbl-muted" text-anchor="middle">3 yr</text>
        <line x1="186" y1="146" x2="186" y2="80" class="svg-wire" stroke-dasharray="2 2" opacity="0.6"/>
        <text x="186" y="74" class="svg-lbl-red" text-anchor="middle">CI−SI</text>

        <!-- Formula cards on right -->
        <rect x="352" y="24" width="190" height="44" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="447" y="42" class="svg-lbl-accent" text-anchor="middle">1st Year: CI = SI</text>
        <text x="447" y="58" class="svg-lbl-muted" text-anchor="middle">SI = P·r·n / 100</text>

        <rect x="352" y="76" width="190" height="44" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="447" y="94" class="svg-lbl-red" text-anchor="middle">2-Yr Diff: CI − SI</text>
        <text x="447" y="110" class="svg-lbl" text-anchor="middle">= P × (r / 100)²</text>

        <rect x="352" y="128" width="190" height="44" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="447" y="146" class="svg-lbl-accent" text-anchor="middle">3-Yr Diff: CI − SI</text>
        <text x="447" y="162" class="svg-lbl" text-anchor="middle">= P(r/100)²(3 + r/100)</text>
      </svg>`
    },

    'fig-math-algebra-id': {
      caption: 'Fig. GM5.1: (a + b)² = a² + 2ab + b² জ্যামিতিক প্রমাণ ও বীজগাণিতিক মান নির্ণয়ের কোর শর্টকাট',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Geometric Proof of (a + b) squared">
        <!-- Big square broken into a^2, ab, ab, b^2 -->
        <rect x="44" y="26" width="90" height="90" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="89" y="76" class="svg-fig-sub" text-anchor="middle">a²</text>
        <rect x="134" y="26" width="46" height="90" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="157" y="76" class="svg-lbl-red" text-anchor="middle">ab</text>
        <rect x="44" y="116" width="90" height="46" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="89" y="144" class="svg-lbl-red" text-anchor="middle">ab</text>
        <rect x="134" y="116" width="46" height="46" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="157" y="144" class="svg-lbl-accent" text-anchor="middle">b²</text>

        <!-- Dimension labels -->
        <text x="89" y="18" class="svg-lbl-muted" text-anchor="middle">a</text>
        <text x="157" y="18" class="svg-lbl-muted" text-anchor="middle">b</text>
        <text x="32" y="76" class="svg-lbl-muted" text-anchor="end">a</text>
        <text x="32" y="144" class="svg-lbl-muted" text-anchor="end">b</text>
        <text x="112" y="178" class="svg-lbl-accent" text-anchor="middle">(a + b)² = a² + 2ab + b²</text>

        <!-- Right side value-finding cheat map -->
        <rect x="220" y="22" width="318" height="148" rx="8" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="379" y="44" class="svg-fig-sub" text-anchor="middle">মান নির্ণয় দ্রুত শর্টকাট (x + 1/x = k)</text>
        <text x="238" y="70" class="svg-lbl">• x² + 1/x²  =  k² − 2</text>
        <text x="238" y="92" class="svg-lbl-accent">• x³ + 1/x³  =  k³ − 3k</text>
        <text x="238" y="114" class="svg-lbl-red">• x − 1/x   =  ±√(k² − 4)</text>
        <text x="238" y="136" class="svg-lbl">• x⁴ + 1/x⁴  =  (k² − 2)² − 2</text>
        <text x="238" y="158" class="svg-lbl-muted">• x⁵ + 1/x⁵  =  (x²+1/x²)(x³+1/x³) − (x+1/x)</text>
      </svg>`
    },

    'fig-math-number-line': {
      caption: 'Fig. GM6.1: অসমতার সংখ্যারেখা (Open ○ vs Closed ●) ও দ্বিঘাত সমীকরণের নিশ্চায়ক (D = b² − 4ac)',
      svg: `<svg viewBox="0 0 560 175" class="eee-svg" role="img" aria-label="Inequality Number Line and Quadratic Discriminant">
        <text x="145" y="20" class="svg-fig-sub" text-anchor="middle">(a) অসমতা ও সংখ্যারেখা</text>
        <!-- Line 1: open circle x > 2 -->
        <line x1="28" y1="58" x2="262" y2="58" class="svg-wire"/>
        <line x1="150" y1="58" x2="258" y2="58" stroke="var(--primary)" stroke-width="3.2"/>
        <circle cx="150" cy="58" r="5.5" fill="var(--bg, #fff)" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="150" y="78" class="svg-lbl-muted" text-anchor="middle">2</text>
        <text x="145" y="42" class="svg-lbl-accent" text-anchor="middle">x &gt; 2   →   (2, ∞)  [খোলা ○]</text>

        <!-- Line 2: closed interval -1 <= x <= 3 -->
        <line x1="28" y1="118" x2="262" y2="118" class="svg-wire"/>
        <line x1="92" y1="118" x2="208" y2="118" stroke="var(--red)" stroke-width="3.2"/>
        <circle cx="92" cy="118" r="5.5" fill="var(--red)"/>
        <circle cx="208" cy="118" r="5.5" fill="var(--red)"/>
        <text x="92" y="138" class="svg-lbl-muted" text-anchor="middle">−1</text>
        <text x="208" y="138" class="svg-lbl-muted" text-anchor="middle">3</text>
        <text x="145" y="102" class="svg-lbl-red" text-anchor="middle">−1 ≤ x ≤ 3   →   [−1, 3]  [বদ্ধ ●]</text>
        <text x="145" y="160" class="svg-lbl-muted" text-anchor="middle">ঋণাত্মক সংখ্যা দিয়ে গুণ/ভাগে চিহ্ন উল্টে যায়!</text>

        <line x1="282" y1="14" x2="282" y2="165" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="420" y="20" class="svg-fig-sub" text-anchor="middle">(b) দ্বিঘাত সমীকরণ: ax² + bx + c = 0</text>
        <rect x="298" y="34" width="242" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="419" y="54" class="svg-lbl-accent" text-anchor="middle">নিশ্চায়ক D = b² − 4ac</text>
        <rect x="298" y="74" width="242" height="24" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="419" y="90" class="svg-lbl" text-anchor="middle">D &gt; 0 ⇒ বাস্তব ও অসমান দুটি মূল</text>
        <rect x="298" y="104" width="242" height="24" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.2"/>
        <text x="419" y="120" class="svg-lbl-red" text-anchor="middle">D = 0 ⇒ বাস্তব ও সমান (−b / 2a)</text>
        <rect x="298" y="134" width="242" height="24" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="419" y="150" class="svg-lbl-muted" text-anchor="middle">D &lt; 0 ⇒ অবাস্তব / জটিল মূল</text>
      </svg>`
    },

    'fig-math-log-exp': {
      caption: 'Fig. GM7.1: সূচকীয় ফাংশন (y = aˣ) বনাম লগারিদম ফাংশন (y = logₐx) এবং সমান্তর-গুণোত্তর ধারা',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Exponential and Logarithm Graphs">
        <!-- Axes -->
        <line x1="36" y1="126" x2="264" y2="126" class="svg-wire" stroke-width="1.6"/>
        <line x1="126" y1="20" x2="126" y2="168" class="svg-wire" stroke-width="1.6"/>
        <!-- y=x mirror -->
        <line x1="60" y1="168" x2="240" y2="20" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>
        <!-- y = a^x -->
        <path d="M 42 123 Q 112 120 144 96 T 192 24" fill="none" stroke="var(--red)" stroke-width="2.4"/>
        <text x="206" y="34" class="svg-lbl-red">y = aˣ</text>
        <circle cx="126" cy="108" r="3" fill="var(--red)"/>
        <text x="108" y="106" class="svg-lbl-muted" text-anchor="end">(0,1)</text>
        <!-- y = log_a(x) -->
        <path d="M 134 166 Q 140 128 168 106 T 256 76" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="228" y="68" class="svg-lbl-accent">y = logₐx</text>
        <circle cx="144" cy="126" r="3" fill="var(--primary)"/>
        <text x="158" y="140" class="svg-lbl-muted">(1,0)</text>

        <!-- Right side formulas -->
        <rect x="292" y="22" width="248" height="148" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="416" y="42" class="svg-fig-sub" text-anchor="middle">লগারিদম ও ধারা মাস্টার চার্ট</text>
        <text x="310" y="66" class="svg-lbl">• logₐ(MN) = logₐM + logₐN</text>
        <text x="310" y="86" class="svg-lbl">• logₐ(M/N) = logₐM − logₐN</text>
        <text x="310" y="106" class="svg-lbl-accent">• logₐ1 = 0,  logₐa = 1</text>
        <text x="310" y="128" class="svg-lbl-red">• AP n-তম পদ: a + (n − 1)d</text>
        <text x="310" y="148" class="svg-lbl">• GP n-তম পদ: a·rⁿ⁻¹,  S∞ = a/(1−r)</text>
      </svg>`
    },

    'fig-math-geometry-circle': {
      caption: 'Fig. GM8.1: পিথাগোরাস সমকোণী ত্রিভুজ (a² + b² = c²), বৃত্তের কেন্দ্রস্থ ও বৃত্তস্থ কোণ (2θ ও θ) এবং স্পর্শক ⊥ ব্যাসার্ধ',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Pythagoras Theorem and Circle Theorems">
        <!-- Left: Right Triangle -->
        <text x="130" y="18" class="svg-fig-sub" text-anchor="middle">(a) পিথাগোরাস (Right Triangle)</text>
        <polygon points="48,144 208,144 48,46" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2.2"/>
        <rect x="48" y="130" width="14" height="14" fill="none" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="36" y="96" class="svg-lbl-accent" text-anchor="end">a</text>
        <text x="128" y="160" class="svg-lbl-accent" text-anchor="middle">b</text>
        <text x="142" y="88" class="svg-lbl-red">c (অতিভুজ)</text>
        <text x="130" y="176" class="svg-lbl" text-anchor="middle">c² = a² + b²  |  (3,4,5), (5,12,13)</text>

        <line x1="268" y1="14" x2="268" y2="176" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Circle Angle Theorem -->
        <text x="414" y="18" class="svg-fig-sub" text-anchor="middle">(b) কেন্দ্রস্থ কোণ = ২ × বৃত্তস্থ কোণ</text>
        <circle cx="414" cy="96" r="56" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="414" cy="96" r="3" fill="var(--red)"/>
        <text x="424" y="94" class="svg-lbl-red">O</text>
        <!-- Chord AB on bottom -->
        <circle cx="372" cy="133" r="3" fill="var(--primary)"/>
        <circle cx="456" cy="133" r="3" fill="var(--primary)"/>
        <text x="360" y="146" class="svg-lbl-muted">A</text>
        <text x="462" y="146" class="svg-lbl-muted">B</text>
        <!-- Top point C -->
        <circle cx="414" cy="40" r="3" fill="var(--primary)"/>
        <text x="414" y="34" class="svg-lbl-muted" text-anchor="middle">C (θ)</text>
        <!-- Inscribed angle lines -->
        <line x1="372" y1="133" x2="414" y2="40" class="svg-wire" stroke="var(--primary)" stroke-width="1.6"/>
        <line x1="456" y1="133" x2="414" y2="40" class="svg-wire" stroke="var(--primary)" stroke-width="1.6"/>
        <!-- Central angle lines -->
        <line x1="372" y1="133" x2="414" y2="96" stroke="var(--red)" stroke-width="2"/>
        <line x1="456" y1="133" x2="414" y2="96" stroke="var(--red)" stroke-width="2"/>
        <text x="414" y="122" class="svg-lbl-red" text-anchor="middle">2θ</text>
        <text x="414" y="172" class="svg-lbl-accent" text-anchor="middle">∠AOB = 2∠ACB  |  অর্ধবৃত্তস্থ কোণ = 90°</text>
      </svg>`
    },

    'fig-math-mensuration-2d3d': {
      caption: 'Fig. GM9.1: পরিমিতি 2D ও 3D ঘনবস্তু (বেলন πr²h, কোণক ⅓πr²h, গোলক ⁴⁄₃πr³ ও রম্বস ½d₁d₂)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="2D and 3D Mensuration Formulas">
        <!-- Cylinder -->
        <rect x="30" y="28" width="122" height="132" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <ellipse cx="91" cy="52" rx="34" ry="9" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <line x1="57" y1="52" x2="57" y2="104" class="svg-wire" stroke="var(--primary)" stroke-width="1.8"/>
        <line x1="125" y1="52" x2="125" y2="104" class="svg-wire" stroke="var(--primary)" stroke-width="1.8"/>
        <ellipse cx="91" cy="104" rx="34" ry="9" fill="none" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="91" y="130" class="svg-lbl-accent" text-anchor="middle">বেলন (Cylinder)</text>
        <text x="91" y="146" class="svg-lbl" text-anchor="middle">V = πr²h</text>

        <!-- Cone -->
        <rect x="166" y="28" width="122" height="132" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <polygon points="227,42 195,104 259,104" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <ellipse cx="227" cy="104" rx="32" ry="8" fill="none" stroke="var(--red)" stroke-width="1.6"/>
        <text x="227" y="130" class="svg-lbl-red" text-anchor="middle">কোণক (Cone)</text>
        <text x="227" y="146" class="svg-lbl" text-anchor="middle">V = (1/3)πr²h</text>

        <!-- Sphere -->
        <rect x="302" y="28" width="122" height="132" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <circle cx="363" cy="76" r="32" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <ellipse cx="363" cy="76" rx="32" ry="9" fill="none" stroke="var(--primary)" stroke-dasharray="3 2"/>
        <text x="363" y="130" class="svg-lbl-accent" text-anchor="middle">গোলক (Sphere)</text>
        <text x="363" y="146" class="svg-lbl" text-anchor="middle">V = (4/3)πr³</text>

        <!-- Rhombus / Trapezium -->
        <rect x="438" y="28" width="102" height="132" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <polygon points="489,44 522,76 489,108 456,76" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <line x1="456" y1="76" x2="522" y2="76" class="svg-wire" stroke-dasharray="3 2"/>
        <line x1="489" y1="44" x2="489" y2="108" class="svg-wire" stroke-dasharray="3 2"/>
        <text x="489" y="130" class="svg-lbl-red" text-anchor="middle">রম্বস (2D)</text>
        <text x="489" y="146" class="svg-lbl" text-anchor="middle">A = ½·d₁·d₂</text>
      </svg>`
    },

    'fig-math-venn-prob': {
      caption: 'Fig. GM10.1: ২-সেট ভেনচিত্র n(A∪B) = n(A) + n(B) − n(A∩B) এবং বিন্যাস (ⁿPᵣ) বনাম সমাবেশ (ⁿCᵣ)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Venn Diagram and Permutation vs Combination">
        <!-- Universal set box -->
        <rect x="26" y="26" width="236" height="128" rx="8" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="40" y="42" class="svg-lbl-muted">U</text>
        <circle cx="118" cy="90" r="44" fill="var(--primary)" opacity="0.16" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="170" cy="90" r="44" fill="var(--red)" opacity="0.16" stroke="var(--red)" stroke-width="2"/>
        <text x="96" y="94" class="svg-lbl-accent" text-anchor="middle">A</text>
        <text x="192" y="94" class="svg-lbl-red" text-anchor="middle">B</text>
        <text x="144" y="94" class="svg-lbl" text-anchor="middle">A∩B</text>
        <text x="144" y="172" class="svg-lbl-accent" text-anchor="middle">n(A∪B) = n(A) + n(B) − n(A∩B)</text>

        <!-- Right side Perm/Comb/Prob -->
        <rect x="292" y="26" width="244" height="128" rx="8" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="414" y="48" class="svg-fig-sub" text-anchor="middle">বিন্যাস, সমাবেশ ও সম্ভাব্যতা</text>
        <text x="310" y="74" class="svg-lbl-accent">• বিন্যাস (ক্রম গুরুত্বপূর্ণ): ⁿPᵣ = n! / (n − r)!</text>
        <text x="310" y="98" class="svg-lbl-red">• সমাবেশ (বাছাই): ⁿCᵣ = n! / [r!(n − r)!]</text>
        <text x="310" y="122" class="svg-lbl">• সম্পর্ক: ⁿPᵣ = r! × ⁿCᵣ</text>
        <text x="310" y="144" class="svg-lbl-muted">• P(E) = অনুকূল ফলাফল / মোট সম্ভাব্য ফলাফল</text>
      </svg>`
    },

    'fig-math-alligation-work': {
      caption: 'Fig. BM2.1: Rule of Alligation Cross Diagram & Upstream/Downstream Boat Speed Vector',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Rule of Alligation and Boat Current Speed">
        <!-- Left: Alligation Cross -->
        <text x="140" y="20" class="svg-fig-sub" text-anchor="middle">(a) Rule of Alligation (Mixture)</text>
        <rect x="44" y="34" width="66" height="28" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="77" y="52" class="svg-lbl-accent" text-anchor="middle">Cheap (C)</text>
        <rect x="170" y="34" width="66" height="28" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="203" y="52" class="svg-lbl-red" text-anchor="middle">Dear (D)</text>

        <line x1="88" y1="62" x2="188" y2="122" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="192" y1="62" x2="92" y2="122" stroke="var(--red)" stroke-width="1.8"/>
        <circle cx="140" cy="92" r="20" class="svg-comp" stroke="var(--primary)" stroke-width="2"/>
        <text x="140" y="96" class="svg-fig-sub" text-anchor="middle">M</text>

        <rect x="44" y="122" width="66" height="26" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="1.5"/>
        <text x="77" y="139" class="svg-lbl-red" text-anchor="middle">D − M</text>
        <rect x="170" y="122" width="66" height="26" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="203" y="139" class="svg-lbl-accent" text-anchor="middle">M − C</text>
        <text x="140" y="170" class="svg-lbl" text-anchor="middle">Qty(C) : Qty(D) = (D − M) : (M − C)</text>

        <line x1="278" y1="14" x2="278" y2="176" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Boat & Stream -->
        <text x="418" y="20" class="svg-fig-sub" text-anchor="middle">(b) Boat, Stream &amp; Train Speed</text>
        <rect x="304" y="36" width="232" height="36" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="420" y="58" class="svg-lbl-accent" text-anchor="middle">Downstream (অনুকূল):  D = B + S  →</text>
        <rect x="304" y="80" width="232" height="36" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.5"/>
        <text x="420" y="102" class="svg-lbl-red" text-anchor="middle">Upstream (প্রতিকূল):  U = B − S  ←</text>
        <rect x="304" y="124" width="232" height="44" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.3"/>
        <text x="420" y="142" class="svg-lbl" text-anchor="middle">Boat B = (D + U) / 2   |   Stream S = (D − U) / 2</text>
        <text x="420" y="158" class="svg-lbl-muted" text-anchor="middle">Avg Speed (equal dist) = 2xy / (x + y)</text>
      </svg>`
    },

    // =========================================================================
    // IT & CSE BOOK 1: PROGRAMMING (C/C++/JAVA/PYTHON), OOP & DSA (10 SVGs)
    // =========================================================================
    'fig-it-memory-layout': {
      caption: 'Fig. IT1.1: Process Memory Layout (Text/Code, Data/BSS, Heap ↑, Stack ↓ Activation Frames) & Pointer Arithmetic *(p + i)',
      svg: `<svg viewBox="0 0 560 195" class="eee-svg" role="img" aria-label="Process Memory Layout and Pointer Arithmetic">
        <!-- Left: Vertical Memory Stack -->
        <text x="145" y="17" class="svg-fig-sub" text-anchor="middle">(a) Process Memory Segments</text>
        <text x="58" y="34" class="svg-lbl-muted" text-anchor="end">High Addr</text>
        <text x="58" y="174" class="svg-lbl-muted" text-anchor="end">Low Addr</text>

        <rect x="68" y="25" width="166" height="28" rx="4" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="151" y="43" class="svg-lbl-red" text-anchor="middle">Stack ↓ (Local, Frames, Ret)</text>

        <rect x="68" y="56" width="166" height="28" rx="4" fill="none" stroke="var(--primary)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="151" y="74" class="svg-lbl-muted" text-anchor="middle">Free Space (Grows ↓ / ↑)</text>

        <rect x="68" y="87" width="166" height="28" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="151" y="105" class="svg-lbl-accent" text-anchor="middle">Heap ↑ (malloc / new)</text>

        <rect x="68" y="118" width="166" height="22" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="151" y="133" class="svg-lbl" text-anchor="middle">BSS (Uninit global/static = 0)</text>

        <rect x="68" y="143" width="166" height="20" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="151" y="157" class="svg-lbl" text-anchor="middle">Data (Init global/static)</text>

        <rect x="68" y="166" width="166" height="20" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="151" y="180" class="svg-lbl-red" text-anchor="middle">Text / Code (Read-Only)</text>

        <line x1="258" y1="14" x2="258" y2="188" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Pointer Arithmetic -->
        <text x="410" y="17" class="svg-fig-sub" text-anchor="middle">(b) Pointer Arithmetic: int a[4]</text>
        <rect x="282" y="48" width="62" height="36" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="344" y="48" width="62" height="36" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="406" y="48" width="62" height="36" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <rect x="468" y="48" width="62" height="36" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="313" y="70" class="svg-lbl-accent" text-anchor="middle">10</text>
        <text x="375" y="70" class="svg-lbl" text-anchor="middle">20</text>
        <text x="437" y="70" class="svg-lbl-red" text-anchor="middle">30</text>
        <text x="499" y="70" class="svg-lbl" text-anchor="middle">40</text>
        <text x="313" y="98" class="svg-lbl-muted" text-anchor="middle">1000</text>
        <text x="375" y="98" class="svg-lbl-muted" text-anchor="middle">1004</text>
        <text x="437" y="98" class="svg-lbl-red" text-anchor="middle">1008</text>
        <text x="499" y="98" class="svg-lbl-muted" text-anchor="middle">1012</text>
        <text x="313" y="40" class="svg-lbl-accent" text-anchor="middle">p</text>
        <text x="437" y="40" class="svg-lbl-red" text-anchor="middle">p + 2</text>

        <rect x="282" y="114" width="248" height="64" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.3"/>
        <text x="406" y="133" class="svg-lbl" text-anchor="middle">Addr(p + i) = p + i × sizeof(type)</text>
        <text x="406" y="150" class="svg-lbl-red" text-anchor="middle">*(p + 2) == p[2] == 30 (at 1008)</text>
        <text x="406" y="167" class="svg-lbl-muted" text-anchor="middle">free(p) without p=NULL ⇒ Dangling Ptr</text>
      </svg>`
    },

    'fig-it-oop-pillars': {
      caption: 'Fig. IT2.1: 4 Pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction) & C++ Virtual Diamond Resolution',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Four Pillars of OOP and Diamond Problem">
        <text x="165" y="18" class="svg-fig-sub" text-anchor="middle">(a) 4 Core Pillars of OOP</text>
        <rect x="20" y="32" width="136" height="58" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.7"/>
        <text x="88" y="54" class="svg-lbl-accent" text-anchor="middle">1. Encapsulation</text>
        <text x="88" y="70" class="svg-lbl-muted" text-anchor="middle">Data Hiding + Get/Set</text>
        <text x="88" y="83" class="svg-lbl-muted" text-anchor="middle">(private / protected)</text>

        <rect x="168" y="32" width="136" height="58" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.7"/>
        <text x="236" y="54" class="svg-lbl-red" text-anchor="middle">2. Inheritance</text>
        <text x="236" y="70" class="svg-lbl-muted" text-anchor="middle">IS-A Reuse (extends)</text>
        <text x="236" y="83" class="svg-lbl-muted" text-anchor="middle">Super → Subclass</text>

        <rect x="20" y="102" width="136" height="62" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.7"/>
        <text x="88" y="123" class="svg-lbl-red" text-anchor="middle">3. Polymorphism</text>
        <text x="88" y="139" class="svg-lbl-muted" text-anchor="middle">Compile: Overloading</text>
        <text x="88" y="153" class="svg-lbl-muted" text-anchor="middle">Run: Overriding (vptr)</text>

        <rect x="168" y="102" width="136" height="62" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.7"/>
        <text x="236" y="123" class="svg-lbl-accent" text-anchor="middle">4. Abstraction</text>
        <text x="236" y="139" class="svg-lbl-muted" text-anchor="middle">Hide Impl Details</text>
        <text x="236" y="153" class="svg-lbl-muted" text-anchor="middle">Abstract / Interface</text>

        <line x1="322" y1="14" x2="322" y2="180" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Diamond Problem -->
        <text x="440" y="18" class="svg-fig-sub" text-anchor="middle">(b) C++ Diamond Problem</text>
        <rect x="404" y="30" width="72" height="26" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="440" y="47" class="svg-lbl-accent" text-anchor="middle">Base A</text>

        <line x1="422" y1="56" x2="380" y2="82" class="svg-wire-accent"/>
        <line x1="458" y1="56" x2="500" y2="82" class="svg-wire-accent"/>

        <rect x="344" y="82" width="72" height="26" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="380" y="99" class="svg-lbl" text-anchor="middle">B : virtual A</text>
        <rect x="464" y="82" width="72" height="26" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="500" y="99" class="svg-lbl" text-anchor="middle">C : virtual A</text>

        <line x1="380" y1="108" x2="422" y2="132" class="svg-wire-accent"/>
        <line x1="500" y1="108" x2="458" y2="132" class="svg-wire-accent"/>

        <rect x="400" y="132" width="80" height="26" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="440" y="149" class="svg-lbl-red" text-anchor="middle">D (B, C)</text>

        <text x="440" y="176" class="svg-lbl-muted" text-anchor="middle">virtual ⇒ 1 copy of A | Java: Interface</text>
      </svg>`
    },

    'fig-it-big-o-curves': {
      caption: 'Fig. IT3.1: Asymptotic Time Complexity Growth Curves (O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)) & Master Theorem',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Big O Asymptotic Growth Curves and Master Theorem">
        <!-- Axes -->
        <line x1="48" y1="150" x2="294" y2="150" class="svg-wire" stroke-width="1.8"/>
        <line x1="48" y1="20" x2="48" y2="150" class="svg-wire" stroke-width="1.8"/>
        <text x="298" y="154" class="svg-lbl-muted">n</text>
        <text x="42" y="24" class="svg-lbl-muted" text-anchor="end">T(n)</text>

        <!-- O(1) -->
        <line x1="48" y1="142" x2="288" y2="142" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="272" y="138" class="svg-lbl-accent">O(1)</text>
        <!-- O(log n) -->
        <path d="M 52 146 Q 110 124 288 118" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="4 2"/>
        <text x="242" y="114" class="svg-lbl-accent">O(log n)</text>
        <!-- O(n) -->
        <line x1="48" y1="150" x2="288" y2="86" stroke="var(--primary)" stroke-width="2"/>
        <text x="258" y="84" class="svg-lbl">O(n)</text>
        <!-- O(n log n) -->
        <path d="M 48 150 Q 150 112 248 48" fill="none" stroke="var(--red)" stroke-width="2.1"/>
        <text x="220" y="45" class="svg-lbl-red">O(n log n)</text>
        <!-- O(n^2) -->
        <path d="M 48 150 Q 118 118 166 26" fill="none" stroke="var(--red)" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="148" y="24" class="svg-lbl-red">O(n²)</text>
        <!-- O(2^n) -->
        <path d="M 48 150 Q 82 138 104 26" fill="none" stroke="var(--red)" stroke-width="2.6"/>
        <text x="86" y="24" class="svg-lbl-red">O(2ⁿ)</text>
        <text x="172" y="172" class="svg-lbl-muted" text-anchor="middle">O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)</text>

        <!-- Master Theorem Summary Box -->
        <rect x="314" y="22" width="228" height="148" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="428" y="42" class="svg-fig-sub" text-anchor="middle">Master Theorem</text>
        <text x="428" y="59" class="svg-lbl-accent" text-anchor="middle">T(n) = aT(n/b) + f(n), c = log_b(a)</text>
        <line x1="328" y1="68" x2="528" y2="68" class="svg-wire" opacity="0.4"/>
        <text x="326" y="88" class="svg-lbl">• Case 1: f(n) = O(n^(c−ε))</text>
        <text x="342" y="103" class="svg-lbl-accent">⇒ T(n) = Θ(n^c)</text>
        <text x="326" y="122" class="svg-lbl">• Case 2: f(n) = Θ(n^c log^k n)</text>
        <text x="342" y="137" class="svg-lbl-red">⇒ T(n) = Θ(n^c log^(k+1) n)</text>
        <text x="326" y="156" class="svg-lbl">• Case 3: f(n) = Ω(n^(c+ε)) ⇒ Θ(f(n))</text>
      </svg>`
    },

    'fig-it-linked-list': {
      caption: 'Fig. IT4.1: Singly & Doubly Linked List Node Structure (prev | data | next → NULL) & 3-Pointer In-Place Reversal',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Singly and Doubly Linked List Diagram">
        <!-- Singly LL -->
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) Singly Linked List (Head → Node → NULL)</text>
        <text x="42" y="54" class="svg-lbl-red" text-anchor="middle">HEAD</text>
        <line x1="62" y1="50" x2="86" y2="50" class="svg-wire-accent" stroke-width="2"/>
        <polygon points="86,46 94,50 86,54" fill="var(--primary)"/>

        <!-- Node 1 -->
        <rect x="94" y="34" width="60" height="32" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="154" y="34" width="32" height="32" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="124" y="54" class="svg-lbl-accent" text-anchor="middle">10</text>
        <text x="170" y="54" class="svg-lbl-muted" text-anchor="middle">•→</text>
        <line x1="186" y1="50" x2="218" y2="50" class="svg-wire-accent" stroke-width="2"/>
        <polygon points="218,46 226,50 218,54" fill="var(--primary)"/>

        <!-- Node 2 -->
        <rect x="226" y="34" width="60" height="32" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="286" y="34" width="32" height="32" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="256" y="54" class="svg-lbl-accent" text-anchor="middle">20</text>
        <text x="302" y="54" class="svg-lbl-muted" text-anchor="middle">•→</text>
        <line x1="318" y1="50" x2="350" y2="50" class="svg-wire-accent" stroke-width="2"/>
        <polygon points="350,46 358,50 350,54" fill="var(--primary)"/>

        <!-- Node 3 -->
        <rect x="358" y="34" width="60" height="32" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="418" y="34" width="32" height="32" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="388" y="54" class="svg-lbl-accent" text-anchor="middle">30</text>
        <text x="434" y="54" class="svg-lbl-red" text-anchor="middle">/</text>
        <line x1="450" y1="50" x2="480" y2="50" class="svg-wire"/>
        <text x="506" y="54" class="svg-lbl-red" text-anchor="middle">NULL</text>

        <!-- Doubly LL -->
        <text x="280" y="96" class="svg-fig-sub" text-anchor="middle">(b) Doubly Linked List (prev | data | next)</text>
        <text x="58" y="128" class="svg-lbl-red" text-anchor="middle">NULL</text>
        <line x1="78" y1="124" x2="106" y2="124" stroke="var(--red)" stroke-width="1.6"/>
        <rect x="106" y="108" width="34" height="32" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <rect x="140" y="108" width="54" height="32" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="194" y="108" width="34" height="32" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="123" y="128" class="svg-lbl-muted" text-anchor="middle">←</text>
        <text x="167" y="128" class="svg-lbl-accent" text-anchor="middle">A</text>
        <text x="211" y="128" class="svg-lbl-muted" text-anchor="middle">→</text>

        <line x1="228" y1="118" x2="274" y2="118" class="svg-wire-accent" stroke-width="1.6"/>
        <line x1="228" y1="130" x2="274" y2="130" stroke="var(--red)" stroke-width="1.6"/>

        <rect x="274" y="108" width="34" height="32" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <rect x="308" y="108" width="54" height="32" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <rect x="362" y="108" width="34" height="32" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="291" y="128" class="svg-lbl-muted" text-anchor="middle">←</text>
        <text x="335" y="128" class="svg-lbl-accent" text-anchor="middle">B</text>
        <text x="379" y="128" class="svg-lbl-muted" text-anchor="middle">→</text>
        <line x1="396" y1="124" x2="430" y2="124" class="svg-wire"/>
        <text x="454" y="128" class="svg-lbl-red" text-anchor="middle">NULL</text>

        <rect x="44" y="150" width="472" height="26" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="280" y="167" class="svg-lbl" text-anchor="middle">Insert@Head: O(1) | Search: O(n) | Cycle: Floyd slow/fast (O(n), O(1)) | Reverse: 3 ptrs</text>
      </svg>`
    },

    'fig-it-stack-queue': {
      caption: 'Fig. IT5.1: Stack LIFO (Push/Pop at Top) & Circular Queue FIFO (rear = (rear + 1) % N, front = (front + 1) % N)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Stack LIFO and Circular Queue FIFO">
        <!-- Left: Stack -->
        <text x="130" y="18" class="svg-fig-sub" text-anchor="middle">(a) Stack (LIFO — O(1))</text>
        <line x1="78" y1="42" x2="78" y2="152" class="svg-wire" stroke="var(--primary)" stroke-width="2.2"/>
        <line x1="182" y1="42" x2="182" y2="152" class="svg-wire" stroke="var(--primary)" stroke-width="2.2"/>
        <line x1="78" y1="152" x2="182" y2="152" class="svg-wire" stroke="var(--primary)" stroke-width="2.2"/>

        <rect x="84" y="120" width="92" height="26" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="130" y="137" class="svg-lbl" text-anchor="middle">10</text>
        <rect x="84" y="88" width="92" height="26" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="130" y="105" class="svg-lbl" text-anchor="middle">20</text>
        <rect x="84" y="56" width="92" height="26" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="130" y="73" class="svg-lbl-red" text-anchor="middle">30 (TOP)</text>
        <text x="218" y="73" class="svg-lbl-red" text-anchor="middle">← push/pop</text>
        <text x="130" y="172" class="svg-lbl-muted" text-anchor="middle">DFS • Recursion • Postfix Eval</text>

        <line x1="274" y1="14" x2="274" y2="182" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Circular Queue Ring -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Circular Queue (FIFO — Mod N)</text>
        <circle cx="418" cy="94" r="56" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="418" cy="94" r="30" fill="none" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="418" y="98" class="svg-lbl-accent" text-anchor="middle">% N</text>

        <!-- Slot labels around ring -->
        <text x="418" y="54" class="svg-lbl-red" text-anchor="middle">0 [F]</text>
        <text x="461" y="98" class="svg-lbl" text-anchor="middle">1</text>
        <text x="418" y="140" class="svg-lbl-accent" text-anchor="middle">2 [R]</text>
        <text x="375" y="98" class="svg-lbl-muted" text-anchor="middle">3</text>

        <text x="418" y="168" class="svg-lbl-accent" text-anchor="middle">Full: (rear + 1) % N == front</text>
        <text x="418" y="182" class="svg-lbl-muted" text-anchor="middle">BFS • CPU Scheduling • Print Spool</text>
      </svg>`
    },

    'fig-it-bst-avl': {
      caption: 'Fig. IT6.1: Binary Search Tree (Left < Root < Right, Inorder Sorted) & AVL Balance Factor BF = h_L − h_R ∈ {−1, 0, +1}',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Binary Search Tree and AVL Rotations">
        <!-- Left: BST -->
        <text x="145" y="18" class="svg-fig-sub" text-anchor="middle">(a) BST (Inorder = 20, 30, 40, 50, 70)</text>
        <line x1="145" y1="48" x2="88" y2="90" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="145" y1="48" x2="202" y2="90" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="88" y1="90" x2="54" y2="134" class="svg-wire"/>
        <line x1="88" y1="90" x2="122" y2="134" class="svg-wire"/>

        <circle cx="145" cy="48" r="17" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="145" y="53" class="svg-lbl-accent" text-anchor="middle">50</text>
        <circle cx="88" cy="90" r="16" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="88" y="95" class="svg-lbl" text-anchor="middle">30</text>
        <circle cx="202" cy="90" r="16" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="202" y="95" class="svg-lbl" text-anchor="middle">70</text>
        <circle cx="54" cy="134" r="15" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.6"/>
        <text x="54" y="139" class="svg-lbl-red" text-anchor="middle">20</text>
        <circle cx="122" cy="134" r="15" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.6"/>
        <text x="122" y="139" class="svg-lbl-red" text-anchor="middle">40</text>
        <text x="145" y="170" class="svg-lbl" text-anchor="middle">Avg: O(log n) | Skewed Worst: O(n)</text>
        <text x="145" y="183" class="svg-lbl-muted" text-anchor="middle">Delete 2-child ⇒ Inorder Successor</text>

        <line x1="274" y1="14" x2="274" y2="182" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: AVL Rotation Map -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) AVL Self-Balancing Rotations</text>
        <rect x="292" y="34" width="250" height="30" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="417" y="53" class="svg-lbl-accent" text-anchor="middle">BF = height(L) − height(R) ∈ {−1, 0, +1}</text>

        <rect x="292" y="72" width="120" height="36" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="352" y="88" class="svg-lbl-accent" text-anchor="middle">LL Imbalance</text>
        <text x="352" y="101" class="svg-lbl-muted" text-anchor="middle">→ 1 Right Rotate</text>
        <rect x="422" y="72" width="120" height="36" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="482" y="88" class="svg-lbl-accent" text-anchor="middle">RR Imbalance</text>
        <text x="482" y="101" class="svg-lbl-muted" text-anchor="middle">→ 1 Left Rotate</text>

        <rect x="292" y="114" width="120" height="36" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="352" y="130" class="svg-lbl-red" text-anchor="middle">LR Imbalance</text>
        <text x="352" y="143" class="svg-lbl-muted" text-anchor="middle">→ Left then Right</text>
        <rect x="422" y="114" width="120" height="36" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="482" y="130" class="svg-lbl-red" text-anchor="middle">RL Imbalance</text>
        <text x="482" y="143" class="svg-lbl-muted" text-anchor="middle">→ Right then Left</text>

        <text x="417" y="172" class="svg-lbl-accent" text-anchor="middle">Strict Height: h ≤ 1.44 log₂(n + 2)</text>
        <text x="417" y="184" class="svg-lbl-muted" text-anchor="middle">Guaranteed O(log n) Search / Insert / Delete</text>
      </svg>`
    },

    'fig-it-heap-hash': {
      caption: 'Fig. IT7.1: Max-Heap Array Mapping (parent = ⌊(i−1)/2⌋, left = 2i+1, right = 2i+2) & Hash Table Chaining vs Open Addressing',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="Max Heap Array Mapping and Hash Table Chaining">
        <!-- Left: Max-Heap -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) Max-Heap (0-Indexed Array)</text>
        <line x1="140" y1="46" x2="86" y2="82" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="140" y1="46" x2="194" y2="82" class="svg-wire-accent" stroke-width="1.8"/>
        <circle cx="140" cy="46" r="16" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/>
        <text x="140" y="51" class="svg-lbl-red" text-anchor="middle">90</text>
        <circle cx="86" cy="82" r="15" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="86" y="87" class="svg-lbl-accent" text-anchor="middle">70</text>
        <circle cx="194" cy="82" r="15" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="194" y="87" class="svg-lbl-accent" text-anchor="middle">50</text>
        <!-- Array boxes -->
        <rect x="44" y="112" width="38" height="26" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.5"/>
        <rect x="82" y="112" width="38" height="26" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <rect x="120" y="112" width="38" height="26" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <rect x="158" y="112" width="38" height="26" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <rect x="196" y="112" width="38" height="26" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="63" y="129" class="svg-lbl-red" text-anchor="middle">90</text>
        <text x="101" y="129" class="svg-lbl" text-anchor="middle">70</text>
        <text x="139" y="129" class="svg-lbl" text-anchor="middle">50</text>
        <text x="177" y="129" class="svg-lbl-muted" text-anchor="middle">30</text>
        <text x="215" y="129" class="svg-lbl-muted" text-anchor="middle">20</text>
        <text x="63" y="150" class="svg-lbl-muted" text-anchor="middle">0</text>
        <text x="101" y="150" class="svg-lbl-muted" text-anchor="middle">1</text>
        <text x="139" y="150" class="svg-lbl-muted" text-anchor="middle">2</text>
        <text x="177" y="150" class="svg-lbl-muted" text-anchor="middle">3</text>
        <text x="215" y="150" class="svg-lbl-muted" text-anchor="middle">4</text>
        <text x="140" y="168" class="svg-lbl-accent" text-anchor="middle">L=2i+1, R=2i+2, P=⌊(i−1)/2⌋</text>
        <text x="140" y="182" class="svg-lbl-muted" text-anchor="middle">Build-Heap: O(n) | ExtractMax: O(log n)</text>

        <line x1="274" y1="14" x2="274" y2="182" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Hash Table Chaining -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Hash Table (α = n / m)</text>
        <rect x="296" y="34" width="44" height="24" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="318" y="50" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="296" y="60" width="44" height="24" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.6"/>
        <text x="318" y="76" class="svg-lbl-red" text-anchor="middle">1</text>
        <rect x="296" y="86" width="44" height="24" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="318" y="102" class="svg-lbl-muted" text-anchor="middle">2</text>
        <rect x="296" y="112" width="44" height="24" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="318" y="128" class="svg-lbl-accent" text-anchor="middle">3</text>
        <!-- Chains -->
        <line x1="340" y1="72" x2="366" y2="72" stroke="var(--red)" stroke-width="1.6"/>
        <rect x="366" y="61" width="54" height="22" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="393" y="76" class="svg-lbl-red" text-anchor="middle">k=11</text>
        <line x1="420" y1="72" x2="444" y2="72" stroke="var(--red)" stroke-width="1.6"/>
        <rect x="444" y="61" width="54" height="22" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="471" y="76" class="svg-lbl-red" text-anchor="middle">k=21</text>
        <line x1="340" y1="124" x2="366" y2="124" class="svg-wire-accent"/>
        <rect x="366" y="113" width="54" height="22" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="393" y="128" class="svg-lbl-accent" text-anchor="middle">k=13</text>

        <text x="418" y="154" class="svg-lbl" text-anchor="middle">h(k) = k mod m | Avg Lookup: O(1)</text>
        <text x="418" y="169" class="svg-lbl-red" text-anchor="middle">Open Addr: Linear, Quad, Double Hash</text>
        <text x="418" y="182" class="svg-lbl-muted" text-anchor="middle">Chaining Unsuccess ≈ 1 + α</text>
      </svg>`
    },

    'fig-it-sorting-tree': {
      caption: 'Fig. IT8.1: Merge Sort Divide-and-Conquer Recursion Tree (T(n) = 2T(n/2) + cn ⇒ Θ(n log n), log₂n Levels, Stable)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Merge Sort Recursion Tree">
        <!-- Level 0 -->
        <rect x="196" y="18" width="108" height="26" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="250" y="35" class="svg-lbl-accent" text-anchor="middle">n   [cost: cn]</text>
        <text x="498" y="35" class="svg-lbl-red" text-anchor="end">Level 0: cn</text>
        <!-- Level 1 -->
        <line x1="226" y1="44" x2="148" y2="68" class="svg-wire-accent"/>
        <line x1="274" y1="44" x2="352" y2="68" class="svg-wire-accent"/>
        <rect x="108" y="68" width="80" height="24" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="148" y="84" class="svg-lbl" text-anchor="middle">n / 2</text>
        <rect x="312" y="68" width="80" height="24" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="352" y="84" class="svg-lbl" text-anchor="middle">n / 2</text>
        <text x="498" y="84" class="svg-lbl-red" text-anchor="end">Level 1: 2(cn/2) = cn</text>
        <!-- Level 2 -->
        <line x1="128" y1="92" x2="86" y2="114" class="svg-wire"/>
        <line x1="168" y1="92" x2="210" y2="114" class="svg-wire"/>
        <line x1="332" y1="92" x2="290" y2="114" class="svg-wire"/>
        <line x1="372" y1="92" x2="414" y2="114" class="svg-wire"/>
        <rect x="58" y="114" width="56" height="22" rx="4" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.4"/>
        <text x="86" y="129" class="svg-lbl-red" text-anchor="middle">n / 4</text>
        <rect x="182" y="114" width="56" height="22" rx="4" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.4"/>
        <text x="210" y="129" class="svg-lbl-red" text-anchor="middle">n / 4</text>
        <rect x="262" y="114" width="56" height="22" rx="4" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.4"/>
        <text x="290" y="129" class="svg-lbl-red" text-anchor="middle">n / 4</text>
        <rect x="386" y="114" width="56" height="22" rx="4" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.4"/>
        <text x="414" y="129" class="svg-lbl-red" text-anchor="middle">n / 4</text>
        <text x="530" y="129" class="svg-lbl-red" text-anchor="end">4(cn/4) = cn</text>
        <!-- Summary -->
        <rect x="34" y="148" width="492" height="28" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="280" y="166" class="svg-lbl-accent" text-anchor="middle">Total = cn × (log₂n + 1) = Θ(n log n) | Stable, Aux Space O(n) | QuickSort Worst O(n²)</text>
      </svg>`
    },

    'fig-it-graph-bfs-dfs': {
      caption: 'Fig. IT9.1: Graph Traversal BFS (Queue — Unweighted Shortest Path) vs DFS (Stack — Cycles/SCC/Topo) & MST / Dijkstra',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Graph BFS DFS MST and Dijkstra">
        <!-- Small graph on left -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">(a) Weighted Graph (V=5, E=6)</text>
        <line x1="66" y1="62" x2="146" y2="46" class="svg-wire-accent" stroke-width="2"/>
        <line x1="66" y1="62" x2="112" y2="128" class="svg-wire-accent" stroke-width="2"/>
        <line x1="146" y1="46" x2="210" y2="86" stroke="var(--red)" stroke-width="2"/>
        <line x1="112" y1="128" x2="210" y2="86" class="svg-wire-accent" stroke-width="2"/>
        <line x1="146" y1="46" x2="112" y2="128" class="svg-wire" stroke-dasharray="3 2"/>
        <line x1="210" y1="86" x2="234" y2="138" class="svg-wire-accent" stroke-width="2"/>

        <text x="104" y="47" class="svg-lbl-accent">2</text>
        <text x="74" y="102" class="svg-lbl-accent">4</text>
        <text x="186" y="59" class="svg-lbl-red">3</text>
        <text x="166" y="118" class="svg-lbl-accent">1</text>
        <text x="135" y="92" class="svg-lbl-muted">5</text>
        <text x="231" y="112" class="svg-lbl-accent">2</text>

        <circle cx="66" cy="62" r="14" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/>
        <text x="66" y="66" class="svg-lbl-red" text-anchor="middle">A</text>
        <circle cx="146" cy="46" r="14" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="146" y="50" class="svg-lbl-accent" text-anchor="middle">B</text>
        <circle cx="112" cy="128" r="14" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="112" y="132" class="svg-lbl-accent" text-anchor="middle">C</text>
        <circle cx="210" cy="86" r="14" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="210" y="90" class="svg-lbl-accent" text-anchor="middle">D</text>
        <circle cx="234" cy="138" r="14" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="234" y="142" class="svg-lbl-accent" text-anchor="middle">E</text>
        <text x="145" y="170" class="svg-lbl-muted" text-anchor="middle">Handshaking: Σ deg(v) = 2∣E∣</text>

        <line x1="274" y1="14" x2="274" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right summary table-cards -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Core Graph Algorithm Map</text>
        <rect x="292" y="32" width="248" height="30" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="416" y="51" class="svg-lbl-accent" text-anchor="middle">BFS (Queue): O(V + E) • Unwt. Shortest</text>
        <rect x="292" y="68" width="248" height="30" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="416" y="87" class="svg-lbl" text-anchor="middle">DFS (Stack): O(V + E) • Cycle/SCC/Topo</text>
        <rect x="292" y="104" width="248" height="30" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="416" y="123" class="svg-lbl-red" text-anchor="middle">Dijkstra: O((V+E) log V) [w ≥ 0 only!]</text>
        <rect x="292" y="140" width="248" height="30" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="416" y="159" class="svg-lbl-muted" text-anchor="middle">Bellman-Ford: O(VE) • Kruskal: O(E log E)</text>
      </svg>`
    },

    'fig-it-dp-table': {
      caption: 'Fig. IT10.1: Dynamic Programming 0/1 Knapsack Table (Optimal Substructure + Overlapping Subproblems, O(nW)) & P vs NP Hierarchy',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Dynamic Programming Table and P vs NP">
        <!-- Left: 0/1 Knapsack DP grid -->
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">(a) 0/1 Knapsack DP Table</text>
        <text x="42" y="56" class="svg-lbl-muted" text-anchor="end">i=0</text>
        <text x="42" y="86" class="svg-lbl-muted" text-anchor="end">i=1</text>
        <text x="42" y="116" class="svg-lbl-muted" text-anchor="end">i=2</text>
        <text x="74" y="36" class="svg-lbl-muted" text-anchor="middle">w=0</text>
        <text x="116" y="36" class="svg-lbl-muted" text-anchor="middle">1</text>
        <text x="158" y="36" class="svg-lbl-muted" text-anchor="middle">2</text>
        <text x="200" y="36" class="svg-lbl-muted" text-anchor="middle">3</text>
        <text x="242" y="36" class="svg-lbl-muted" text-anchor="middle">4</text>

        <!-- Row 0 -->
        <rect x="53" y="42" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="74" y="60" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="95" y="42" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="116" y="60" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="137" y="42" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="158" y="60" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="179" y="42" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="200" y="60" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="221" y="42" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="242" y="60" class="svg-lbl-muted" text-anchor="middle">0</text>
        <!-- Row 1 (wt=2, val=3) -->
        <rect x="53" y="70" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="74" y="88" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="95" y="70" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="116" y="88" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="137" y="70" width="42" height="28" class="svg-tri-fill" stroke="var(--primary)"/><text x="158" y="88" class="svg-lbl-accent" text-anchor="middle">3</text>
        <rect x="179" y="70" width="42" height="28" class="svg-tri-fill" stroke="var(--primary)"/><text x="200" y="88" class="svg-lbl-accent" text-anchor="middle">3</text>
        <rect x="221" y="70" width="42" height="28" class="svg-tri-fill" stroke="var(--primary)"/><text x="242" y="88" class="svg-lbl-accent" text-anchor="middle">3</text>
        <!-- Row 2 (wt=3, val=4) -->
        <rect x="53" y="98" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="74" y="116" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="95" y="98" width="42" height="28" class="svg-comp" stroke="var(--primary)"/><text x="116" y="116" class="svg-lbl-muted" text-anchor="middle">0</text>
        <rect x="137" y="98" width="42" height="28" class="svg-tri-fill" stroke="var(--primary)"/><text x="158" y="116" class="svg-lbl-accent" text-anchor="middle">3</text>
        <rect x="179" y="98" width="42" height="28" class="svg-tri-fill" stroke="var(--primary)"/><text x="200" y="116" class="svg-lbl-accent" text-anchor="middle">4</text>
        <rect x="221" y="98" width="42" height="28" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/><text x="242" y="116" class="svg-lbl-red" text-anchor="middle">4</text>

        <text x="152" y="150" class="svg-lbl" text-anchor="middle">dp[i][w] = max(skip, val + dp[i−1][w−wt])</text>
        <text x="152" y="168" class="svg-lbl-muted" text-anchor="middle">Time: O(nW) • Pseudo-Polynomial!</text>

        <line x1="286" y1="14" x2="286" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: P vs NP Venn -->
        <text x="424" y="18" class="svg-fig-sub" text-anchor="middle">(b) Complexity Classes (P ⊆ NP)</text>
        <ellipse cx="424" cy="98" rx="112" ry="62" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <text x="424" y="54" class="svg-lbl-accent" text-anchor="middle">NP (Poly-time Verifiable)</text>
        <ellipse cx="378" cy="112" rx="48" ry="30" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="378" y="116" class="svg-lbl-accent" text-anchor="middle">P (Fast)</text>
        <ellipse cx="472" cy="112" rx="52" ry="30" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="472" y="109" class="svg-lbl-red" text-anchor="middle">NP-Complete</text>
        <text x="472" y="123" class="svg-lbl-muted" text-anchor="middle">SAT, 3-SAT</text>
        <text x="424" y="176" class="svg-lbl-muted" text-anchor="middle">NP-Hard ⊇ NP-Complete (e.g. Halting)</text>
      </svg>`
    },

    // =========================================================================
    // IT & CSE BOOK 2: DBMS, SQL QUERIES, NORMALIZATION & TRANSACTIONS (10 SVGs)
    // =========================================================================
    'fig-db-3schema-arch': {
      caption: 'Fig. DB1.1: ANSI-SPARC 3-Schema Architecture (External/View, Conceptual/Logical, Internal/Physical) & Data Independence',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="ANSI-SPARC 3-Schema Architecture">
        <!-- External Views -->
        <rect x="34" y="16" width="110" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="89" y="36" class="svg-lbl-accent" text-anchor="middle">View 1 (User A)</text>
        <rect x="170" y="16" width="110" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="225" y="36" class="svg-lbl-accent" text-anchor="middle">View 2 (Bank UI)</text>
        <rect x="306" y="16" width="110" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="361" y="36" class="svg-lbl-accent" text-anchor="middle">View 3 (Report)</text>
        <text x="486" y="36" class="svg-lbl-muted" text-anchor="middle">External Level</text>

        <!-- Mapping 1 -->
        <line x1="89" y1="48" x2="225" y2="76" class="svg-wire-accent"/>
        <line x1="225" y1="48" x2="225" y2="76" class="svg-wire-accent"/>
        <line x1="361" y1="48" x2="225" y2="76" class="svg-wire-accent"/>
        <rect x="430" y="54" width="114" height="20" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.2"/>
        <text x="487" y="68" class="svg-lbl-red" text-anchor="middle">Logical Data Indep.</text>

        <!-- Conceptual Level -->
        <rect x="74" y="76" width="302" height="34" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="225" y="97" class="svg-fig-sub" text-anchor="middle">Conceptual Schema (Tables, Keys, Constraints)</text>
        <text x="486" y="97" class="svg-lbl-muted" text-anchor="middle">Logical Level</text>

        <!-- Mapping 2 -->
        <line x1="225" y1="110" x2="225" y2="136" class="svg-wire-accent"/>
        <rect x="430" y="113" width="114" height="20" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="1.2"/>
        <text x="487" y="127" class="svg-lbl-accent" text-anchor="middle">Physical Data Indep.</text>

        <!-- Internal Level -->
        <rect x="74" y="136" width="302" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="225" y="156" class="svg-lbl-accent" text-anchor="middle">Internal Schema (B+-Tree, Hashing, File Blocks)</text>
        <text x="486" y="156" class="svg-lbl-muted" text-anchor="middle">Physical Level</text>
        <text x="225" y="182" class="svg-lbl-muted" text-anchor="middle">Logical Indep. (harder) vs Physical Indep. (easier to achieve)</text>
      </svg>`
    },

    'fig-db-er-notation': {
      caption: 'Fig. DB1.2: ER Diagram Notations — Strong/Weak Entity, Attributes (Key/Composite/Multivalued/Derived) & Relationship Cardinality',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="ER Diagram Notation Symbols">
        <!-- Strong Entity -->
        <rect x="24" y="24" width="112" height="34" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="80" y="45" class="svg-lbl-accent" text-anchor="middle">EMPLOYEE</text>
        <text x="80" y="72" class="svg-lbl-muted" text-anchor="middle">Strong Entity</text>

        <!-- Weak Entity -->
        <rect x="160" y="24" width="116" height="34" fill="none" stroke="var(--red)" stroke-width="1.8"/>
        <rect x="165" y="29" width="106" height="24" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="218" y="45" class="svg-lbl-red" text-anchor="middle">DEPENDENT</text>
        <text x="218" y="72" class="svg-lbl-muted" text-anchor="middle">Weak Entity</text>

        <!-- Relationship -->
        <polygon points="354,18 408,41 354,64 300,41" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="354" y="45" class="svg-lbl-accent" text-anchor="middle">Works_In</text>
        <text x="354" y="74" class="svg-lbl-muted" text-anchor="middle">Relationship</text>

        <!-- Identifying Relationship -->
        <polygon points="484,18 538,41 484,64 430,41" fill="none" stroke="var(--red)" stroke-width="1.6"/>
        <polygon points="484,24 528,41 484,58 440,41" class="svg-comp" stroke="var(--red)" stroke-width="1.4"/>
        <text x="484" y="45" class="svg-lbl-red" text-anchor="middle">Has</text>
        <text x="484" y="74" class="svg-lbl-muted" text-anchor="middle">Identifying (Weak)</text>

        <!-- Attributes Row -->
        <ellipse cx="80" cy="116" rx="48" ry="20" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="80" y="120" class="svg-lbl-accent" text-anchor="middle" text-decoration="underline">Emp_ID</text>
        <text x="80" y="148" class="svg-lbl-muted" text-anchor="middle">Key Attribute</text>

        <ellipse cx="218" cy="116" rx="52" ry="22" fill="none" stroke="var(--primary)" stroke-width="1.6"/>
        <ellipse cx="218" cy="116" rx="45" ry="16" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="218" y="120" class="svg-lbl" text-anchor="middle">Phone</text>
        <text x="218" y="148" class="svg-lbl-muted" text-anchor="middle">Multivalued (New Tbl)</text>

        <ellipse cx="354" cy="116" rx="48" ry="20" class="svg-comp" stroke="var(--red)" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="354" y="120" class="svg-lbl-red" text-anchor="middle">Age</text>
        <text x="354" y="148" class="svg-lbl-muted" text-anchor="middle">Derived (from DOB)</text>

        <rect x="424" y="96" width="118" height="40" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.3"/>
        <text x="483" y="113" class="svg-lbl" text-anchor="middle">M : N ⇒ New Table</text>
        <text x="483" y="128" class="svg-lbl-muted" text-anchor="middle">1 : N ⇒ FK on N-side</text>

        <text x="280" y="176" class="svg-lbl-accent" text-anchor="middle">Total Participation (Double Line ═══)  |  Partial Participation (Single Line ───)</text>
      </svg>`
    },

    'fig-db-rel-algebra': {
      caption: 'Fig. DB2.1: Relational Algebra Core Operators (σ, π, ⋈, ÷, ×) & SQL Logical Execution Order',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Relational Algebra Operators and SQL Execution Order">
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">(a) Relational Algebra Operators</text>
        <rect x="20" y="30" width="256" height="26" rx="4" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="148" y="47" class="svg-lbl-accent" text-anchor="middle">σ (Select rows)  |  π (Project cols)</text>
        <rect x="20" y="62" width="256" height="26" rx="4" class="svg-comp" stroke="var(--primary)"/>
        <text x="148" y="79" class="svg-lbl" text-anchor="middle">ρ (Rename)  |  ∪ ∩ − (Union-Compat.)</text>
        <rect x="20" y="94" width="256" height="26" rx="4" class="svg-comp" stroke="var(--red)"/>
        <text x="148" y="111" class="svg-lbl-red" text-anchor="middle">× (Cross)  |  ⋈ (Join = σ(R × S))</text>
        <rect x="20" y="126" width="256" height="26" rx="4" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="148" y="143" class="svg-lbl-red" text-anchor="middle">÷ (Division: "FOR ALL" Queries)</text>
        <text x="148" y="172" class="svg-lbl-muted" text-anchor="middle">π removes duplicates; SQL SELECT keeps them</text>

        <line x1="292" y1="14" x2="292" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="424" y="18" class="svg-fig-sub" text-anchor="middle">(b) SQL Logical Execution Order</text>
        <rect x="318" y="28" width="212" height="20" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="424" y="42" class="svg-lbl-accent" text-anchor="middle">1. FROM / JOIN</text>
        <rect x="318" y="52" width="212" height="20" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="424" y="66" class="svg-lbl" text-anchor="middle">2. WHERE (row filter)</text>
        <rect x="318" y="76" width="212" height="20" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="424" y="90" class="svg-lbl" text-anchor="middle">3. GROUP BY</text>
        <rect x="318" y="100" width="212" height="20" rx="4" class="svg-comp" stroke="var(--red)"/><text x="424" y="114" class="svg-lbl-red" text-anchor="middle">4. HAVING (group filter)</text>
        <rect x="318" y="124" width="212" height="20" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="424" y="138" class="svg-lbl-accent" text-anchor="middle">5. SELECT → DISTINCT</text>
        <rect x="318" y="148" width="212" height="20" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="424" y="162" class="svg-lbl" text-anchor="middle">6. ORDER BY → LIMIT/OFFSET</text>
        <text x="424" y="181" class="svg-lbl-muted" text-anchor="middle">WHERE cannot use SELECT aliases!</text>
      </svg>`
    },

    'fig-db-sql-joins': {
      caption: 'Fig. DB3.1: SQL Joins Venn Diagrams (INNER, LEFT OUTER, RIGHT OUTER, FULL OUTER) & NULL Three-Valued Logic',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="SQL Joins Venn Diagrams">
        <!-- INNER -->
        <circle cx="54" cy="68" r="28" fill="none" stroke="var(--primary)" stroke-width="1.8"/>
        <circle cx="84" cy="68" r="28" fill="none" stroke="var(--primary)" stroke-width="1.8"/>
        <ellipse cx="69" cy="68" rx="13" ry="23" fill="var(--primary)" opacity="0.45"/>
        <text x="69" y="112" class="svg-lbl-accent" text-anchor="middle">INNER JOIN</text>
        <text x="69" y="126" class="svg-lbl-muted" text-anchor="middle">A ∩ B only</text>

        <!-- LEFT -->
        <circle cx="188" cy="68" r="28" fill="var(--primary)" opacity="0.35" stroke="var(--primary)" stroke-width="1.8"/>
        <circle cx="218" cy="68" r="28" fill="none" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="203" y="112" class="svg-lbl-accent" text-anchor="middle">LEFT OUTER</text>
        <text x="203" y="126" class="svg-lbl-muted" text-anchor="middle">All A + Match B</text>

        <!-- RIGHT -->
        <circle cx="322" cy="68" r="28" fill="none" stroke="var(--red)" stroke-width="1.8"/>
        <circle cx="352" cy="68" r="28" fill="var(--red)" opacity="0.35" stroke="var(--red)" stroke-width="1.8"/>
        <text x="337" y="112" class="svg-lbl-red" text-anchor="middle">RIGHT OUTER</text>
        <text x="337" y="126" class="svg-lbl-muted" text-anchor="middle">Match A + All B</text>

        <!-- FULL -->
        <circle cx="456" cy="68" r="28" fill="var(--red)" opacity="0.30" stroke="var(--red)" stroke-width="1.8"/>
        <circle cx="486" cy="68" r="28" fill="var(--primary)" opacity="0.30" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="471" y="112" class="svg-lbl-red" text-anchor="middle">FULL OUTER</text>
        <text x="471" y="126" class="svg-lbl-muted" text-anchor="middle">All A ∪ All B</text>

        <rect x="28" y="142" width="504" height="32" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.3"/>
        <text x="280" y="156" class="svg-lbl" text-anchor="middle">CROSS JOIN: m × n rows  |  NULL = NULL ⇒ UNKNOWN (use IS NULL / IS NOT NULL)</text>
        <text x="280" y="169" class="svg-lbl-red" text-anchor="middle">COUNT(*) counts NULL rows; COUNT(col) ignores NULLs!</text>
      </svg>`
    },

    'fig-db-fd-closure': {
      caption: 'Fig. DB5.1: Functional Dependency Closure (X⁺) & L / M / R Attribute Classification for Finding All Candidate Keys',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Functional Dependency Closure and LMR Candidate Key Method">
        <rect x="24" y="24" width="160" height="58" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="104" y="46" class="svg-lbl-accent" text-anchor="middle">L-Only (LHS only)</text>
        <text x="104" y="64" class="svg-lbl-muted" text-anchor="middle">MUST be in EVERY CK</text>

        <rect x="200" y="24" width="160" height="58" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="280" y="46" class="svg-lbl-red" text-anchor="middle">M (Both LHS &amp; RHS)</text>
        <text x="280" y="64" class="svg-lbl-muted" text-anchor="middle">Test combos with L</text>

        <rect x="376" y="24" width="160" height="58" rx="7" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="456" y="46" class="svg-lbl" text-anchor="middle">R-Only (RHS only)</text>
        <text x="456" y="64" class="svg-lbl-muted" text-anchor="middle">NEVER in any CK</text>

        <rect x="24" y="96" width="512" height="76" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.4"/>
        <text x="280" y="116" class="svg-fig-sub" text-anchor="middle">Armstrong’s Axioms &amp; Lossless Test</text>
        <text x="280" y="135" class="svg-lbl" text-anchor="middle">1. Reflexivity (Y ⊆ X ⇒ X → Y)  •  2. Augmentation (X→Y ⇒ XZ→YZ)  •  3. Transitivity</text>
        <text x="280" y="153" class="svg-lbl-red" text-anchor="middle">Lossless R = R₁ ∪ R₂ ⇔ (R₁ ∩ R₂) → R₁  OR  (R₁ ∩ R₂) → R₂</text>
        <text x="280" y="167" class="svg-lbl-muted" text-anchor="middle">None (nowhere in FDs) ⇒ MUST be in every Candidate Key!</text>
      </svg>`
    },

    'fig-db-norm-ladder': {
      caption: 'Fig. DB6.1: Normalization Ladder (1NF → 2NF → 3NF → BCNF → 4NF → 5NF) & Lossless / Dependency Preservation',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Database Normalization Ladder 1NF to 5NF">
        <rect x="20" y="128" width="84" height="36" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="62" y="144" class="svg-lbl-accent" text-anchor="middle">1NF</text>
        <text x="62" y="157" class="svg-lbl-muted" text-anchor="middle">Atomic cols</text>

        <rect x="108" y="106" width="84" height="58" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="150" y="128" class="svg-lbl-accent" text-anchor="middle">2NF</text>
        <text x="150" y="143" class="svg-lbl-muted" text-anchor="middle">No Partial</text>
        <text x="150" y="155" class="svg-lbl-muted" text-anchor="middle">FD</text>

        <rect x="196" y="82" width="90" height="82" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="241" y="108" class="svg-lbl-accent" text-anchor="middle">3NF</text>
        <text x="241" y="124" class="svg-lbl-muted" text-anchor="middle">No Trans. FD</text>
        <text x="241" y="139" class="svg-lbl-accent" text-anchor="middle">Lossless ✓</text>
        <text x="241" y="153" class="svg-lbl-accent" text-anchor="middle">Dep-Pres ✓</text>

        <rect x="290" y="56" width="94" height="108" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/>
        <text x="337" y="82" class="svg-lbl-red" text-anchor="middle">BCNF</text>
        <text x="337" y="98" class="svg-lbl-muted" text-anchor="middle">Every LHS =</text>
        <text x="337" y="112" class="svg-lbl-muted" text-anchor="middle">Superkey</text>
        <text x="337" y="131" class="svg-lbl-accent" text-anchor="middle">Lossless ✓</text>
        <text x="337" y="146" class="svg-lbl-red" text-anchor="middle">Dep-Pres ?</text>

        <rect x="388" y="36" width="76" height="128" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="426" y="76" class="svg-lbl-accent" text-anchor="middle">4NF</text>
        <text x="426" y="94" class="svg-lbl-muted" text-anchor="middle">No MVD</text>
        <text x="426" y="108" class="svg-lbl-muted" text-anchor="middle">(X ↠ Y)</text>

        <rect x="468" y="18" width="74" height="146" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="505" y="62" class="svg-lbl-accent" text-anchor="middle">5NF</text>
        <text x="505" y="80" class="svg-lbl-muted" text-anchor="middle">No Join</text>
        <text x="505" y="94" class="svg-lbl-muted" text-anchor="middle">Dep (PJNF)</text>

        <text x="280" y="180" class="svg-lbl-muted" text-anchor="middle">Higher Normal Form ⇒ Less Redundancy, More Joins on Read!</text>
      </svg>`
    },

    'fig-db-btree-index': {
      caption: 'Fig. DB7.1: B+-Tree Multi-Level Index (Internal Routing Keys + Linked Leaf Blocks for Fast Range Queries) & bfr = ⌊B / R⌋',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="B plus Tree Multi-Level Database Index">
        <!-- Root Node -->
        <rect x="200" y="20" width="160" height="32" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/>
        <text x="280" y="40" class="svg-lbl-red" text-anchor="middle">Root: [ 30 | 60 ]</text>

        <!-- Arrows to leaves -->
        <line x1="230" y1="52" x2="100" y2="86" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="280" y1="52" x2="280" y2="86" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="330" y1="52" x2="460" y2="86" class="svg-wire-accent" stroke-width="1.8"/>

        <!-- Leaf Nodes -->
        <rect x="30" y="86" width="136" height="36" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="98" y="108" class="svg-lbl-accent" text-anchor="middle">[10, 20] → Data</text>

        <rect x="212" y="86" width="136" height="36" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="280" y="108" class="svg-lbl-accent" text-anchor="middle">[30, 45, 50]</text>

        <rect x="394" y="86" width="136" height="36" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="462" y="108" class="svg-lbl-accent" text-anchor="middle">[60, 75, 90]</text>

        <!-- Doubly linked leaf arrows -->
        <line x1="166" y1="104" x2="212" y2="104" stroke="var(--red)" stroke-width="2"/>
        <polygon points="205,100 212,104 205,108" fill="var(--red)"/>
        <line x1="348" y1="104" x2="394" y2="104" stroke="var(--red)" stroke-width="2"/>
        <polygon points="387,100 394,104 387,108" fill="var(--red)"/>

        <rect x="30" y="138" width="500" height="36" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.3"/>
        <text x="280" y="153" class="svg-lbl" text-anchor="middle">All Data Pointers in LEAVES Only ⇒ Higher Internal Fan-Out &amp; Shorter Height!</text>
        <text x="280" y="167" class="svg-lbl-muted" text-anchor="middle">bfr = ⌊B / R⌋  |  Internal: p·P_b + (p−1)·K ≤ B  |  Range Scan = Sequential Leaf Links</text>
      </svg>`
    },

    'fig-db-query-opt': {
      caption: 'Fig. DB8.1: Heuristic Query Optimization Tree — Pushing Selection (σ) & Projection (π) Below Join (⋈) Cuts Intermediate Cost',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Query Optimization Pushdown Tree">
        <!-- Left: Unoptimized -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">(a) Unoptimized (Expensive!)</text>
        <rect x="85" y="28" width="100" height="24" rx="4" class="svg-comp" stroke="var(--red)"/><text x="135" y="44" class="svg-lbl-red" text-anchor="middle">π_name</text>
        <line x1="135" y1="52" x2="135" y2="66" class="svg-wire"/>
        <rect x="65" y="66" width="140" height="24" rx="4" class="svg-comp" stroke="var(--red)"/><text x="135" y="82" class="svg-lbl-red" text-anchor="middle">σ_dept='IT'</text>
        <line x1="135" y1="90" x2="135" y2="106" class="svg-wire"/>
        <rect x="95" y="106" width="80" height="24" rx="4" class="svg-tri-fill" stroke="var(--red)"/><text x="135" y="122" class="svg-lbl" text-anchor="middle">⋈</text>
        <line x1="115" y1="130" x2="72" y2="148" class="svg-wire"/>
        <line x1="155" y1="130" x2="198" y2="148" class="svg-wire"/>
        <text x="68" y="162" class="svg-lbl-muted" text-anchor="middle">EMP (100k)</text>
        <text x="200" y="162" class="svg-lbl-muted" text-anchor="middle">DEPT (50)</text>

        <text x="278" y="96" class="svg-lbl-accent" text-anchor="middle">⇒</text>

        <!-- Right: Optimized -->
        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) Optimized (Push σ Down!)</text>
        <rect x="372" y="28" width="100" height="24" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="422" y="44" class="svg-lbl-accent" text-anchor="middle">π_name</text>
        <line x1="422" y1="52" x2="422" y2="70" class="svg-wire-accent"/>
        <rect x="382" y="70" width="80" height="24" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="422" y="86" class="svg-lbl-accent" text-anchor="middle">⋈</text>
        <line x1="402" y1="94" x2="354" y2="114" class="svg-wire-accent"/>
        <line x1="442" y1="94" x2="490" y2="114" class="svg-wire-accent"/>
        <rect x="304" y="114" width="100" height="24" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="354" y="130" class="svg-lbl-accent" text-anchor="middle">σ_dept='IT'</text>
        <rect x="444" y="114" width="92" height="24" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="490" y="130" class="svg-lbl" text-anchor="middle">DEPT (50)</text>
        <line x1="354" y1="138" x2="354" y2="150" class="svg-wire"/>
        <text x="354" y="162" class="svg-lbl-muted" text-anchor="middle">EMP (→ 2k)</text>
        <text x="422" y="179" class="svg-lbl-accent" text-anchor="middle">Hash Join Cost ≈ 3(b_r + b_s)</text>
      </svg>`
    },

    'fig-db-tx-acid': {
      caption: 'Fig. DB9.1: Transaction State Machine, ACID Properties & Conflict Serializability Precedence Graph (Acyclic ⇒ Serializable)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Transaction State Machine and Precedence Graph">
        <!-- State flow -->
        <rect x="18" y="34" width="76" height="30" rx="14" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="56" y="53" class="svg-lbl-accent" text-anchor="middle">Active</text>
        <line x1="94" y1="49" x2="122" y2="49" class="svg-wire-accent"/>

        <rect x="122" y="34" width="104" height="30" rx="14" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="174" y="53" class="svg-lbl" text-anchor="middle">Part. Commit</text>
        <line x1="226" y1="49" x2="254" y2="49" class="svg-wire-accent"/>

        <rect x="254" y="34" width="90" height="30" rx="14" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="299" y="53" class="svg-lbl-accent" text-anchor="middle">Committed</text>

        <!-- Failed & Aborted below -->
        <line x1="56" y1="64" x2="56" y2="96" stroke="var(--red)" stroke-width="1.6"/>
        <line x1="174" y1="64" x2="112" y2="96" stroke="var(--red)" stroke-width="1.6"/>
        <rect x="34" y="96" width="84" height="28" rx="14" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="76" y="114" class="svg-lbl-red" text-anchor="middle">Failed</text>
        <line x1="118" y1="110" x2="152" y2="110" stroke="var(--red)" stroke-width="1.6"/>
        <rect x="152" y="96" width="84" height="28" rx="14" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="194" y="114" class="svg-lbl-red" text-anchor="middle">Aborted</text>
        <line x1="236" y1="110" x2="299" y2="110" class="svg-wire"/>
        <line x1="299" y1="64" x2="299" y2="96" class="svg-wire"/>
        <text x="299" y="114" class="svg-lbl-muted" text-anchor="middle">Terminated</text>

        <!-- Precedence Graph Box on right -->
        <rect x="366" y="20" width="174" height="108" rx="7" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="453" y="38" class="svg-fig-sub" text-anchor="middle">Precedence Graph</text>
        <circle cx="404" cy="76" r="16" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="404" y="80" class="svg-lbl-accent" text-anchor="middle">T₁</text>
        <circle cx="502" cy="76" r="16" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="502" y="80" class="svg-lbl-red" text-anchor="middle">T₂</text>
        <path d="M 420 68 Q 453 48 486 68" fill="none" stroke="var(--primary)" stroke-width="1.8"/>
        <path d="M 486 84 Q 453 104 420 84" fill="none" stroke="var(--red)" stroke-width="1.8"/>
        <text x="453" y="118" class="svg-lbl-red" text-anchor="middle">Cycle ⇒ NOT Serializable!</text>

        <rect x="18" y="142" width="522" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.3"/>
        <text x="279" y="162" class="svg-lbl-accent" text-anchor="middle">ACID: Atomicity (Undo) • Consistency • Isolation (Locks/MVCC) • Durability (Redo/WAL)</text>
      </svg>`
    },

    'fig-db-2pl-aries': {
      caption: 'Fig. DB10.1: Strict 2PL Locking, ARIES 3-Phase WAL Recovery (Analysis → Redo → Undo) & Distributed CAP Theorem',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Strict 2PL, ARIES Recovery and CAP Theorem">
        <!-- Left: 2PL graph -->
        <text x="108" y="18" class="svg-fig-sub" text-anchor="middle">(a) Two-Phase Locking</text>
        <line x1="26" y1="120" x2="190" y2="120" class="svg-wire"/>
        <line x1="26" y1="30" x2="26" y2="120" class="svg-wire"/>
        <polyline points="26,118 104,40 128,40 184,118" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
        <line x1="104" y1="40" x2="104" y2="120" stroke="var(--red)" stroke-dasharray="3 2"/>
        <text x="64" y="72" class="svg-lbl-accent" text-anchor="middle">Grow</text>
        <text x="156" y="72" class="svg-lbl-red" text-anchor="middle">Shrink</text>
        <text x="104" y="135" class="svg-lbl-red" text-anchor="middle">Lock Pt</text>
        <text x="108" y="154" class="svg-lbl-muted" text-anchor="middle">Strict 2PL: hold X-locks</text>
        <text x="108" y="168" class="svg-lbl-muted" text-anchor="middle">until COMMIT / ABORT</text>

        <!-- Middle: ARIES -->
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(b) ARIES WAL Recovery</text>
        <rect x="212" y="34" width="136" height="32" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="280" y="54" class="svg-lbl-accent" text-anchor="middle">1. Analysis (Forward)</text>
        <line x1="280" y1="66" x2="280" y2="78" class="svg-wire-accent"/>
        <rect x="212" y="78" width="136" height="32" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="280" y="98" class="svg-lbl" text-anchor="middle">2. Redo (Repeat History)</text>
        <line x1="280" y1="110" x2="280" y2="122" class="svg-wire-accent"/>
        <rect x="212" y="122" width="136" height="32" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="280" y="142" class="svg-lbl-red" text-anchor="middle">3. Undo (Backward + CLR)</text>
        <text x="280" y="170" class="svg-lbl-muted" text-anchor="middle">STEAL / NO-FORCE Policy</text>

        <!-- Right: CAP Triangle -->
        <text x="458" y="18" class="svg-fig-sub" text-anchor="middle">(c) CAP Theorem</text>
        <polygon points="458,34 388,142 528,142" fill="var(--primary)" opacity="0.1" stroke="var(--primary)" stroke-width="2"/>
        <text x="458" y="29" class="svg-lbl-accent" text-anchor="middle">C (Consistency)</text>
        <text x="382" y="156" class="svg-lbl-accent" text-anchor="middle">A (Avail.)</text>
        <text x="530" y="156" class="svg-lbl-red" text-anchor="middle">P (Part.)</text>
        <text x="458" y="102" class="svg-lbl-red" text-anchor="middle">Pick 2 of 3</text>
        <text x="458" y="118" class="svg-lbl-muted" text-anchor="middle">CP: Mongo/HBase</text>
        <text x="458" y="132" class="svg-lbl-muted" text-anchor="middle">AP: Cassandra/Dyn</text>
        <text x="458" y="174" class="svg-lbl-muted" text-anchor="middle">2PC = Atomic Dist. Commit</text>
      </svg>`
    },

    // =========================================================================
    // IT & CSE BOOK 3: COMPUTER NETWORKS, SUBNETTING, CLOUD & SECURITY (10 SVGs)
    // =========================================================================
    'fig-net-osi-tcpip': {
      caption: 'Fig. NT1.1: OSI 7-Layer vs TCP/IP 4-Layer Encapsulation (Data → Segment → Packet → Frame → Bits) & Device Layer Map',
      svg: `<svg viewBox="0 0 560 195" class="eee-svg" role="img" aria-label="OSI 7 Layer vs TCP/IP 4 Layer Model">
        <text x="115" y="16" class="svg-fig-sub" text-anchor="middle">OSI 7 Layers</text>
        <text x="275" y="16" class="svg-fig-sub" text-anchor="middle">PDU / Header</text>
        <text x="440" y="16" class="svg-fig-sub" text-anchor="middle">TCP/IP &amp; Devices</text>

        <rect x="30" y="24" width="170" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="115" y="38" class="svg-lbl-accent" text-anchor="middle">7. Application</text>
        <rect x="30" y="46" width="170" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="115" y="60" class="svg-lbl-accent" text-anchor="middle">6. Presentation</text>
        <rect x="30" y="68" width="170" height="20" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="115" y="82" class="svg-lbl-accent" text-anchor="middle">5. Session</text>
        <rect x="30" y="92" width="170" height="20" rx="3" class="svg-comp" stroke="var(--red)"/><text x="115" y="106" class="svg-lbl-red" text-anchor="middle">4. Transport (TCP/UDP)</text>
        <rect x="30" y="116" width="170" height="20" rx="3" class="svg-comp" stroke="var(--primary)"/><text x="115" y="130" class="svg-lbl-accent" text-anchor="middle">3. Network (IP/ICMP)</text>
        <rect x="30" y="140" width="170" height="20" rx="3" class="svg-comp" stroke="var(--primary)"/><text x="115" y="154" class="svg-lbl" text-anchor="middle">2. Data Link (MAC/Eth)</text>
        <rect x="30" y="164" width="170" height="20" rx="3" class="svg-tri-fill" stroke="var(--red)"/><text x="115" y="178" class="svg-lbl-red" text-anchor="middle">1. Physical (Bits/Volt)</text>

        <!-- PDUs -->
        <rect x="218" y="24" width="114" height="64" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="275" y="60" class="svg-lbl-accent" text-anchor="middle">Data / Message</text>
        <rect x="218" y="92" width="114" height="20" rx="4" class="svg-comp" stroke="var(--red)"/><text x="275" y="106" class="svg-lbl-red" text-anchor="middle">Segment / Dgram</text>
        <rect x="218" y="116" width="114" height="20" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="275" y="130" class="svg-lbl-accent" text-anchor="middle">Packet (IP)</text>
        <rect x="218" y="140" width="114" height="20" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="275" y="154" class="svg-lbl" text-anchor="middle">Frame (Hdr+FCS)</text>
        <rect x="218" y="164" width="114" height="20" rx="4" class="svg-tri-fill" stroke="var(--red)"/><text x="275" y="178" class="svg-lbl-red" text-anchor="middle">Bits (0 / 1)</text>

        <!-- TCP/IP & Devices -->
        <rect x="350" y="24" width="184" height="64" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="442" y="50" class="svg-lbl-accent" text-anchor="middle">Application Layer</text><text x="442" y="68" class="svg-lbl-muted" text-anchor="middle">Gateway / Proxy / WAF</text>
        <rect x="350" y="92" width="184" height="20" rx="4" class="svg-comp" stroke="var(--red)"/><text x="442" y="106" class="svg-lbl-red" text-anchor="middle">Transport (Ports)</text>
        <rect x="350" y="116" width="184" height="20" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="442" y="130" class="svg-lbl-accent" text-anchor="middle">Internet • Router (L3)</text>
        <rect x="350" y="140" width="184" height="44" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="442" y="158" class="svg-lbl" text-anchor="middle">Link / Net Access</text><text x="442" y="174" class="svg-lbl-muted" text-anchor="middle">Switch (L2) • Hub/Repeater (L1)</text>
      </svg>`
    },

    'fig-net-arq-crc': {
      caption: 'Fig. NT2.1: Sliding Window ARQ Efficiency (Stop-and-Wait 1/(1+2a), GBN W≤2ᵏ−1, SR W≤2ᵏ⁻¹) & CRC Modulo-2 Checksum',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Sliding Window ARQ Efficiency and CRC">
        <!-- Left: Stop and Wait vs Sliding Window -->
        <text x="145" y="18" class="svg-fig-sub" text-anchor="middle">(a) ARQ Timeline (a = T_p / T_t)</text>
        <line x1="60" y1="32" x2="60" y2="148" class="svg-wire" stroke-width="2"/>
        <line x1="220" y1="32" x2="220" y2="148" class="svg-wire" stroke-width="2"/>
        <text x="60" y="28" class="svg-lbl-accent" text-anchor="middle">Sender</text>
        <text x="220" y="28" class="svg-lbl-red" text-anchor="middle">Receiver</text>

        <rect x="52" y="38" width="16" height="22" class="svg-tri-fill" stroke="var(--primary)"/>
        <line x1="68" y1="38" x2="220" y2="74" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="68" y1="60" x2="220" y2="96" class="svg-wire-accent" stroke-width="1.8"/>
        <text x="144" y="64" class="svg-lbl-accent" text-anchor="middle">Data (T_t)</text>
        <line x1="220" y1="98" x2="60" y2="132" stroke="var(--red)" stroke-width="1.8" stroke-dasharray="4 2"/>
        <text x="144" y="128" class="svg-lbl-red" text-anchor="middle">ACK (T_p)</text>
        <text x="140" y="168" class="svg-lbl" text-anchor="middle">S&amp;W η = 1 / (1 + 2a)  |  a = T_p / T_t</text>

        <line x1="268" y1="14" x2="268" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Window Sizes & CRC -->
        <text x="414" y="18" class="svg-fig-sub" text-anchor="middle">(b) Window Limits &amp; Error Control</text>
        <rect x="288" y="30" width="250" height="34" rx="5" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="413" y="45" class="svg-lbl-accent" text-anchor="middle">Go-Back-N (k-bit seq): W_s ≤ 2ᵏ − 1</text>
        <text x="413" y="58" class="svg-lbl-muted" text-anchor="middle">W_r = 1 | Resend whole window on loss</text>

        <rect x="288" y="70" width="250" height="34" rx="5" class="svg-comp" stroke="var(--red)"/>
        <text x="413" y="85" class="svg-lbl-red" text-anchor="middle">Selective Repeat: W_s = W_r ≤ 2ᵏ⁻¹</text>
        <text x="413" y="98" class="svg-lbl-muted" text-anchor="middle">Buffers out-of-order; resend lost only</text>

        <rect x="288" y="110" width="250" height="34" rx="5" class="svg-comp" stroke="var(--primary)"/>
        <text x="413" y="125" class="svg-lbl" text-anchor="middle">CRC (deg r): Append r zeros, XOR div</text>
        <text x="413" y="138" class="svg-lbl-muted" text-anchor="middle">Rem = 0 ⇒ No Error | Detects burst ≤ r</text>

        <rect x="288" y="150" width="250" height="24" rx="5" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="413" y="166" class="svg-lbl-accent" text-anchor="middle">Hamming: 2ʳ ≥ m + r + 1 (d_min ≥ 2t+1)</text>
      </svg>`
    },

    'fig-net-csmacd-vlan': {
      caption: 'Fig. NT2.2: Ethernet 802.3 Frame Format (64–1518 B), CSMA/CD Min Frame (L ≥ 2·T_p·B = 512 b) & 802.1Q VLAN Tag',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Ethernet Frame and CSMA/CD Minimum Frame">
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) IEEE 802.3 Ethernet Frame Structure (64 – 1518 Bytes)</text>
        <rect x="18" y="32" width="58" height="44" class="svg-comp" stroke="var(--primary)"/><text x="47" y="51" class="svg-lbl-muted" text-anchor="middle">Pre+SFD</text><text x="47" y="66" class="svg-lbl-muted" text-anchor="middle">7+1 B</text>
        <rect x="76" y="32" width="66" height="44" class="svg-tri-fill" stroke="var(--primary)"/><text x="109" y="51" class="svg-lbl-accent" text-anchor="middle">Dst MAC</text><text x="109" y="66" class="svg-lbl-muted" text-anchor="middle">6 B</text>
        <rect x="142" y="32" width="66" height="44" class="svg-tri-fill" stroke="var(--primary)"/><text x="175" y="51" class="svg-lbl-accent" text-anchor="middle">Src MAC</text><text x="175" y="66" class="svg-lbl-muted" text-anchor="middle">6 B</text>
        <rect x="208" y="32" width="58" height="44" class="svg-comp" stroke="var(--red)" stroke-dasharray="3 2"/><text x="237" y="51" class="svg-lbl-red" text-anchor="middle">802.1Q</text><text x="237" y="66" class="svg-lbl-muted" text-anchor="middle">4 B*</text>
        <rect x="266" y="32" width="50" height="44" class="svg-comp" stroke="var(--primary)"/><text x="291" y="51" class="svg-lbl" text-anchor="middle">Type</text><text x="291" y="66" class="svg-lbl-muted" text-anchor="middle">2 B</text>
        <rect x="316" y="32" width="164" height="44" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/><text x="398" y="51" class="svg-lbl-accent" text-anchor="middle">Payload (Data + Pad)</text><text x="398" y="66" class="svg-lbl-muted" text-anchor="middle">46 – 1500 Bytes (MTU)</text>
        <rect x="480" y="32" width="62" height="44" class="svg-comp" stroke="var(--red)"/><text x="511" y="51" class="svg-lbl-red" text-anchor="middle">FCS/CRC</text><text x="511" y="66" class="svg-lbl-muted" text-anchor="middle">4 B</text>

        <rect x="26" y="92" width="248" height="78" rx="6" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="150" y="112" class="svg-lbl-accent" text-anchor="middle">CSMA/CD Collision Condition</text>
        <text x="150" y="131" class="svg-lbl-red" text-anchor="middle">T_t ≥ 2 · T_p  ⇒  L_min = 2 · T_p · B</text>
        <text x="150" y="149" class="svg-lbl-muted" text-anchor="middle">10 Mbps Ethernet ⇒ 64 B = 512 bits</text>
        <text x="150" y="162" class="svg-lbl-muted" text-anchor="middle">Binary Exponential Backoff on collision</text>

        <rect x="288" y="92" width="250" height="78" rx="6" class="svg-comp" stroke="var(--red)"/>
        <text x="413" y="112" class="svg-lbl-red" text-anchor="middle">ALOHA, CSMA/CA &amp; STP</text>
        <text x="413" y="130" class="svg-lbl" text-anchor="middle">Pure ALOHA: S_max = 18.4% (G=0.5)</text>
        <text x="413" y="146" class="svg-lbl" text-anchor="middle">Slotted ALOHA: S_max = 36.8% (G=1)</text>
        <text x="413" y="162" class="svg-lbl-muted" text-anchor="middle">Wi-Fi: CSMA/CA (RTS/CTS) • STP 802.1D</text>
      </svg>`
    },

    'fig-net-ipv4-cidr': {
      caption: 'Fig. NT3.1: IPv4 CIDR /n Subnetting (Usable Hosts = 2³²⁻ⁿ − 2), VLSM Blocks & RFC 1918 Private Address Ranges',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="IPv4 CIDR Subnetting and Private Ranges">
        <!-- 32-bit IPv4 split bar -->
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) 32-Bit IPv4 Address with CIDR /n Prefix</text>
        <rect x="34" y="28" width="318" height="36" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="193" y="50" class="svg-lbl-accent" text-anchor="middle">Network Prefix (n bits) — Fixed</text>
        <rect x="352" y="28" width="174" height="36" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="439" y="50" class="svg-lbl-red" text-anchor="middle">Host ID (h = 32 − n bits)</text>

        <text x="193" y="79" class="svg-lbl-muted" text-anchor="middle">e.g. /26 ⇒ Mask 255.255.255.192</text>
        <text x="439" y="79" class="svg-lbl-red" text-anchor="middle">Block=64 | Usable=62 hosts</text>

        <!-- Private RFC 1918 Box -->
        <rect x="34" y="96" width="244" height="78" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="156" y="114" class="svg-lbl-accent" text-anchor="middle">RFC 1918 Private Ranges (NAT)</text>
        <text x="156" y="131" class="svg-lbl" text-anchor="middle">10.0.0.0 / 8  (16.7M IPs)</text>
        <text x="156" y="146" class="svg-lbl" text-anchor="middle">172.16.0.0 / 12  (172.16–172.31)</text>
        <text x="156" y="161" class="svg-lbl" text-anchor="middle">192.168.0.0 / 16  (65,536 IPs)</text>

        <!-- Key IPv4/IPv6 Facts Box -->
        <rect x="292" y="96" width="234" height="78" rx="6" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="409" y="114" class="svg-lbl-red" text-anchor="middle">Subnet Formulas &amp; IPv6</text>
        <text x="409" y="131" class="svg-lbl" text-anchor="middle">Usable Hosts = 2³²⁻ⁿ − 2</text>
        <text x="409" y="146" class="svg-lbl-muted" text-anchor="middle">Loopback: 127.0.0.1 | APIPA: 169.254/16</text>
        <text x="409" y="161" class="svg-lbl-accent" text-anchor="middle">IPv6: 128-bit • 40 B Fixed Header</text>
      </svg>`
    },

    'fig-net-routing-ospf': {
      caption: 'Fig. NT4.1: Routing Protocols — RIP (Distance-Vector), OSPF (Link-State Dijkstra SPF) & BGP (Path-Vector Between AS)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="RIP OSPF and BGP Routing Protocols">
        <rect x="18" y="28" width="166" height="106" rx="7" class="svg-comp" stroke="var(--primary)" stroke-width="1.7"/>
        <text x="101" y="50" class="svg-fig-sub" text-anchor="middle">RIP (IGP)</text>
        <text x="101" y="68" class="svg-lbl-accent" text-anchor="middle">Distance-Vector</text>
        <text x="101" y="86" class="svg-lbl-muted" text-anchor="middle">Bellman-Ford Algo</text>
        <text x="101" y="102" class="svg-lbl-red" text-anchor="middle">Max Hop = 15 (16=∞)</text>
        <text x="101" y="118" class="svg-lbl-muted" text-anchor="middle">UDP 520 • AD = 120</text>

        <rect x="197" y="28" width="166" height="106" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="280" y="50" class="svg-fig-sub" text-anchor="middle">OSPF (IGP)</text>
        <text x="280" y="68" class="svg-lbl-accent" text-anchor="middle">Link-State (LSDB)</text>
        <text x="280" y="86" class="svg-lbl-muted" text-anchor="middle">Dijkstra SPF Tree</text>
        <text x="280" y="102" class="svg-lbl-accent" text-anchor="middle">Cost = RefBW / BW</text>
        <text x="280" y="118" class="svg-lbl-muted" text-anchor="middle">IP Proto 89 • AD = 110</text>

        <rect x="376" y="28" width="166" height="106" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="459" y="50" class="svg-fig-sub" text-anchor="middle">BGP-4 (EGP)</text>
        <text x="459" y="68" class="svg-lbl-red" text-anchor="middle">Path-Vector (AS)</text>
        <text x="459" y="86" class="svg-lbl-muted" text-anchor="middle">Policy + AS_PATH</text>
        <text x="459" y="102" class="svg-lbl-red" text-anchor="middle">Backbone of Internet</text>
        <text x="459" y="118" class="svg-lbl-muted" text-anchor="middle">TCP 179 • eBGP AD=20</text>

        <rect x="18" y="146" width="524" height="28" rx="6" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="280" y="164" class="svg-lbl" text-anchor="middle">Longest Prefix Match Wins!  |  SDN separates Control Plane (Controller) from Data Plane (OpenFlow)</text>
      </svg>`
    },

    'fig-net-tcp-handshake': {
      caption: 'Fig. NT5.1: TCP 3-Way Handshake (SYN → SYN-ACK → ACK) & Congestion Control Sawtooth (Slow Start, AIMD, Fast Recovery)',
      svg: `<svg viewBox="0 0 560 190" class="eee-svg" role="img" aria-label="TCP 3-Way Handshake and Congestion Control Sawtooth">
        <!-- Left: 3-Way Handshake -->
        <text x="128" y="17" class="svg-fig-sub" text-anchor="middle">(a) TCP 3-Way Handshake</text>
        <line x1="56" y1="30" x2="56" y2="156" class="svg-wire" stroke-width="2"/>
        <line x1="200" y1="30" x2="200" y2="156" class="svg-wire" stroke-width="2"/>
        <text x="56" y="27" class="svg-lbl-accent" text-anchor="middle">Client</text>
        <text x="200" y="27" class="svg-lbl-red" text-anchor="middle">Server</text>

        <line x1="56" y1="44" x2="200" y2="70" class="svg-wire-accent" stroke-width="2"/>
        <text x="128" y="48" class="svg-lbl-accent" text-anchor="middle">1. SYN (seq=x)</text>
        <line x1="200" y1="78" x2="56" y2="106" stroke="var(--red)" stroke-width="2"/>
        <text x="128" y="88" class="svg-lbl-red" text-anchor="middle">2. SYN-ACK (y, x+1)</text>
        <line x1="56" y1="116" x2="200" y2="142" class="svg-wire-accent" stroke-width="2"/>
        <text x="128" y="124" class="svg-lbl-accent" text-anchor="middle">3. ACK (ack=y+1)</text>
        <text x="128" y="174" class="svg-lbl-muted" text-anchor="middle">Teardown: 4-Way FIN • TIME_WAIT=2MSL</text>

        <line x1="252" y1="14" x2="252" y2="182" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Congestion Sawtooth -->
        <text x="406" y="17" class="svg-fig-sub" text-anchor="middle">(b) TCP cwnd Congestion Sawtooth</text>
        <line x1="280" y1="150" x2="538" y2="150" class="svg-wire" stroke-width="1.6"/>
        <line x1="280" y1="30" x2="280" y2="150" class="svg-wire" stroke-width="1.6"/>
        <text x="274" y="34" class="svg-lbl-muted" text-anchor="end">cwnd</text>
        <text x="530" y="164" class="svg-lbl-muted" text-anchor="end">RTT</text>

        <!-- ssthresh dashed line -->
        <line x1="280" y1="88" x2="532" y2="88" stroke="var(--red)" stroke-dasharray="4 3"/>
        <text x="285" y="83" class="svg-lbl-red">ssthresh</text>

        <!-- Curve: Slow start exp -> AIMD linear -> drop -> 3 dupACK half -> AIMD -->
        <path d="M 280 148 Q 320 140 340 88 L 415 38 L 415 92 L 495 44 L 495 148" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="314" y="128" class="svg-lbl-accent">SS (×2)</text>
        <text x="372" y="54" class="svg-lbl-accent">AIMD (+1)</text>
        <text x="444" y="42" class="svg-lbl-red">3-DupACK: /2</text>
        <text x="506" y="120" class="svg-lbl-red">TO→1</text>
        <text x="406" y="176" class="svg-lbl-muted" text-anchor="middle">Reno: Fast Recovery | Tahoe: always cwnd=1</text>
      </svg>`
    },

    'fig-net-dns-http': {
      caption: 'Fig. NT6.1: DNS Resolution Hierarchy (Root → TLD → Authoritative, Port 53) & Core Application Protocols (HTTP/SMTP/IMAP/FTP)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="DNS Resolution Hierarchy and Application Ports">
        <!-- DNS flow -->
        <text x="155" y="18" class="svg-fig-sub" text-anchor="middle">(a) DNS Hierarchy (UDP/TCP 53)</text>
        <rect x="20" y="66" width="66" height="36" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="53" y="88" class="svg-lbl-accent" text-anchor="middle">Client</text>
        <rect x="112" y="66" width="76" height="36" rx="5" class="svg-comp" stroke="var(--red)"/><text x="150" y="82" class="svg-lbl-red" text-anchor="middle">Resolver</text><text x="150" y="95" class="svg-lbl-muted" text-anchor="middle">(Cache)</text>

        <line x1="86" y1="84" x2="112" y2="84" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="188" y1="74" x2="218" y2="42" class="svg-wire-accent"/>
        <line x1="188" y1="84" x2="218" y2="84" class="svg-wire-accent"/>
        <line x1="188" y1="94" x2="218" y2="126" class="svg-wire-accent"/>

        <rect x="218" y="28" width="90" height="28" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="263" y="46" class="svg-lbl-accent" text-anchor="middle">Root (.)</text>
        <rect x="218" y="70" width="90" height="28" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="263" y="88" class="svg-lbl" text-anchor="middle">TLD (.com/.bd)</text>
        <rect x="218" y="112" width="90" height="28" rx="4" class="svg-comp" stroke="var(--red)"/><text x="263" y="130" class="svg-lbl-red" text-anchor="middle">Auth NS</text>
        <text x="164" y="168" class="svg-lbl-muted" text-anchor="middle">A (IPv4) • AAAA (IPv6) • MX • CNAME • PTR</text>

        <line x1="322" y1="14" x2="322" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Ports card -->
        <text x="440" y="18" class="svg-fig-sub" text-anchor="middle">(b) Essential Ports</text>
        <rect x="336" y="28" width="208" height="142" rx="7" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="350" y="50" class="svg-lbl-accent">• HTTP / HTTPS: 80 / 443</text>
        <text x="350" y="70" class="svg-lbl">• HTTP/3: QUIC over UDP 443</text>
        <text x="350" y="90" class="svg-lbl-red">• SMTP (Push): 25 / 587</text>
        <text x="350" y="110" class="svg-lbl">• POP3 / IMAP: 110 / 143</text>
        <text x="350" y="130" class="svg-lbl">• FTP Ctrl / Data: 21 / 20</text>
        <text x="350" y="150" class="svg-lbl-accent">• SSH: 22  •  SNMP: 161/162</text>
      </svg>`
    },

    'fig-net-crypto-rsa': {
      caption: 'Fig. NT7.1: Asymmetric RSA Encryption & Digital Signature Flow (Encrypt: Public Key; Sign: Private Key) + AES/SHA',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="RSA Encryption and Digital Signature Flow">
        <!-- Confidentiality -->
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) Confidentiality (RSA Encryption: C = Mᵉ mod n)</text>
        <rect x="28" y="30" width="90" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="73" y="50" class="svg-lbl-accent" text-anchor="middle">Plaintext M</text>
        <line x1="118" y1="46" x2="152" y2="46" class="svg-wire-accent" stroke-width="2"/>
        <rect x="152" y="28" width="110" height="36" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="207" y="44" class="svg-lbl-accent" text-anchor="middle">Encrypt</text><text x="207" y="57" class="svg-lbl-muted" text-anchor="middle">Bob Public (e, n)</text>
        <line x1="262" y1="46" x2="296" y2="46" class="svg-wire-accent" stroke-width="2"/>
        <rect x="296" y="28" width="112" height="36" rx="5" class="svg-comp" stroke="var(--red)"/><text x="352" y="44" class="svg-lbl-red" text-anchor="middle">Decrypt</text><text x="352" y="57" class="svg-lbl-muted" text-anchor="middle">Bob Private (d, n)</text>
        <line x1="408" y1="46" x2="442" y2="46" class="svg-wire-accent" stroke-width="2"/>
        <rect x="442" y="30" width="90" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="487" y="50" class="svg-lbl-accent" text-anchor="middle">Plaintext M</text>

        <!-- Digital Signature -->
        <text x="280" y="90" class="svg-fig-sub" text-anchor="middle">(b) Integrity &amp; Non-Repudiation (Digital Signature)</text>
        <rect x="28" y="102" width="90" height="32" rx="5" class="svg-tri-fill" stroke="var(--red)"/><text x="73" y="122" class="svg-lbl-red" text-anchor="middle">SHA-256(M)</text>
        <line x1="118" y1="118" x2="152" y2="118" stroke="var(--red)" stroke-width="2"/>
        <rect x="152" y="100" width="110" height="36" rx="5" class="svg-comp" stroke="var(--red)"/><text x="207" y="116" class="svg-lbl-red" text-anchor="middle">Sign</text><text x="207" y="129" class="svg-lbl-muted" text-anchor="middle">Alice Private Key</text>
        <line x1="262" y1="118" x2="296" y2="118" stroke="var(--red)" stroke-width="2"/>
        <rect x="296" y="100" width="112" height="36" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="352" y="116" class="svg-lbl-accent" text-anchor="middle">Verify</text><text x="352" y="129" class="svg-lbl-muted" text-anchor="middle">Alice Public Key</text>
        <line x1="408" y1="118" x2="442" y2="118" class="svg-wire-accent" stroke-width="2"/>
        <rect x="442" y="102" width="90" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="487" y="122" class="svg-lbl-accent" text-anchor="middle">Valid ✓</text>

        <rect x="28" y="148" width="504" height="26" rx="5" class="svg-comp" stroke="var(--primary)"/>
        <text x="280" y="165" class="svg-lbl" text-anchor="middle">AES: 128b block (10/12/14 rounds)  |  DH: gᵃᵇ mod p  |  Birthday Attack: 2ⁿ/² ops</text>
      </svg>`
    },

    'fig-net-tls-pki': {
      caption: 'Fig. NT8.1: TLS 1.3 1-RTT Handshake (ECDHE Forward Secrecy) & X.509 PKI CA Chain of Trust + IPsec Tunnel Mode',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="TLS 1.3 Handshake and PKI CA Chain">
        <!-- Left: TLS 1.3 -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) TLS 1.3 (1-RTT + PFS)</text>
        <line x1="56" y1="30" x2="56" y2="144" class="svg-wire" stroke-width="2"/>
        <line x1="224" y1="30" x2="224" y2="144" class="svg-wire" stroke-width="2"/>
        <line x1="56" y1="44" x2="224" y2="66" class="svg-wire-accent" stroke-width="2"/>
        <text x="140" y="48" class="svg-lbl-accent" text-anchor="middle">ClientHello + KeyShare</text>
        <line x1="224" y1="74" x2="56" y2="96" stroke="var(--red)" stroke-width="2"/>
        <text x="140" y="80" class="svg-lbl-red" text-anchor="middle">ServerHello + Cert + Fin</text>
        <line x1="56" y1="106" x2="224" y2="128" class="svg-wire-accent" stroke-width="2"/>
        <text x="140" y="112" class="svg-lbl-accent" text-anchor="middle">Finished + App Data!</text>
        <text x="140" y="162" class="svg-lbl-muted" text-anchor="middle">ECDHE ⇒ Perfect Forward Secrecy</text>
        <text x="140" y="176" class="svg-lbl-muted" text-anchor="middle">No RSA key transport / RC4 / SHA-1</text>

        <line x1="274" y1="14" x2="274" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: X.509 Chain -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) X.509 PKI &amp; IPsec</text>
        <rect x="334" y="28" width="168" height="28" rx="5" class="svg-tri-fill" stroke="var(--red)"/><text x="418" y="46" class="svg-lbl-red" text-anchor="middle">Root CA (Self-Signed)</text>
        <line x1="418" y1="56" x2="418" y2="68" class="svg-wire-accent"/>
        <rect x="334" y="68" width="168" height="28" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="418" y="86" class="svg-lbl-accent" text-anchor="middle">Intermediate CA</text>
        <line x1="418" y1="96" x2="418" y2="108" class="svg-wire-accent"/>
        <rect x="334" y="108" width="168" height="28" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="418" y="126" class="svg-lbl" text-anchor="middle">Server Leaf Cert (OCSP)</text>
        <rect x="294" y="144" width="248" height="30" rx="5" class="svg-comp" stroke="var(--primary)"/>
        <text x="418" y="163" class="svg-lbl-muted" text-anchor="middle">IPsec: ESP (Enc+Auth) | Tunnel = New IP Hdr</text>
      </svg>`
    },

    'fig-net-firewall-cloud': {
      caption: 'Fig. NT9.1: Defense-in-Depth DMZ Architecture (Firewall, WAF, IDS/IPS) & Cloud IaaS / PaaS / SaaS Shared Responsibility',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Defense in Depth DMZ and Cloud Shared Responsibility">
        <!-- Left: DMZ -->
        <text x="165" y="18" class="svg-fig-sub" text-anchor="middle">(a) Defense-in-Depth DMZ</text>
        <rect x="18" y="56" width="58" height="44" rx="6" class="svg-comp" stroke="var(--red)"/><text x="47" y="82" class="svg-lbl-red" text-anchor="middle">Internet</text>
        <line x1="76" y1="78" x2="92" y2="78" stroke="var(--red)" stroke-width="2"/>
        <rect x="92" y="42" width="44" height="72" rx="4" class="svg-tri-fill" stroke="var(--red)"/><text x="114" y="72" class="svg-lbl-red" text-anchor="middle">Ext</text><text x="114" y="87" class="svg-lbl-red" text-anchor="middle">FW</text>
        <line x1="136" y1="78" x2="152" y2="78" class="svg-wire-accent"/>
        <rect x="152" y="34" width="76" height="88" rx="6" class="svg-comp" stroke="var(--primary)" stroke-dasharray="4 2"/>
        <text x="190" y="52" class="svg-lbl-accent" text-anchor="middle">DMZ</text>
        <text x="190" y="72" class="svg-lbl" text-anchor="middle">WAF / Web</text>
        <text x="190" y="90" class="svg-lbl-muted" text-anchor="middle">DNS / Mail</text>
        <text x="190" y="108" class="svg-lbl-muted" text-anchor="middle">IPS Inline</text>
        <line x1="228" y1="78" x2="242" y2="78" class="svg-wire-accent"/>
        <rect x="242" y="42" width="42" height="72" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="263" y="72" class="svg-lbl-accent" text-anchor="middle">Int</text><text x="263" y="87" class="svg-lbl-accent" text-anchor="middle">FW</text>
        <line x1="284" y1="78" x2="298" y2="78" class="svg-wire-accent"/>
        <rect x="298" y="52" width="44" height="52" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="320" y="82" class="svg-lbl-accent" text-anchor="middle">DB</text>
        <text x="178" y="148" class="svg-lbl-muted" text-anchor="middle">IDS: Passive Alert | IPS: Inline Block</text>
        <text x="178" y="164" class="svg-lbl-red" text-anchor="middle">Zero Trust: "Never Trust, Always Verify"</text>

        <line x1="354" y1="14" x2="354" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Right: Cloud Responsibility -->
        <text x="456" y="18" class="svg-fig-sub" text-anchor="middle">(b) Cloud Service Models</text>
        <rect x="370" y="34" width="54" height="106" rx="4" class="svg-comp" stroke="var(--primary)"/>
        <text x="397" y="52" class="svg-lbl-accent" text-anchor="middle">IaaS</text>
        <rect x="372" y="60" width="50" height="44" fill="var(--red)" opacity="0.22"/><text x="397" y="86" class="svg-lbl-red" text-anchor="middle">You</text>
        <rect x="372" y="106" width="50" height="32" fill="var(--primary)" opacity="0.22"/><text x="397" y="126" class="svg-lbl-accent" text-anchor="middle">CSP</text>

        <rect x="430" y="34" width="54" height="106" rx="4" class="svg-comp" stroke="var(--primary)"/>
        <text x="457" y="52" class="svg-lbl-accent" text-anchor="middle">PaaS</text>
        <rect x="432" y="60" width="50" height="24" fill="var(--red)" opacity="0.22"/><text x="457" y="76" class="svg-lbl-red" text-anchor="middle">You</text>
        <rect x="432" y="86" width="50" height="52" fill="var(--primary)" opacity="0.22"/><text x="457" y="116" class="svg-lbl-accent" text-anchor="middle">CSP</text>

        <rect x="490" y="34" width="54" height="106" rx="4" class="svg-comp" stroke="var(--primary)"/>
        <text x="517" y="52" class="svg-lbl-accent" text-anchor="middle">SaaS</text>
        <rect x="492" y="60" width="50" height="14" fill="var(--red)" opacity="0.22"/>
        <rect x="492" y="76" width="50" height="62" fill="var(--primary)" opacity="0.22"/><text x="517" y="112" class="svg-lbl-accent" text-anchor="middle">CSP</text>

        <text x="456" y="158" class="svg-lbl-muted" text-anchor="middle">99.99% = 52.6 min/yr downtime</text>
        <text x="456" y="172" class="svg-lbl-accent" text-anchor="middle">RPO (data loss) | RTO (recovery time)</text>
      </svg>`
    },

    // =========================================================================
    // IT & CSE BOOK 4: OS, ARCHITECTURE, SOFTWARE ENGG & WEB TECH (10 SVGs)
    // =========================================================================
    'fig-os-process-states': {
      caption: 'Fig. OS1.1: 5-State Process State Machine (New → Ready ⇄ Running → Terminated, Waiting) & PCB / Thread Sharing',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Five State Process State Machine">
        <rect x="20" y="54" width="76" height="34" rx="16" class="svg-comp" stroke="var(--primary)" stroke-width="1.7"/><text x="58" y="75" class="svg-lbl" text-anchor="middle">New</text>
        <line x1="96" y1="71" x2="132" y2="71" class="svg-wire-accent" stroke-width="2"/>
        <text x="114" y="63" class="svg-lbl-muted" text-anchor="middle">admit</text>

        <rect x="132" y="54" width="88" height="34" rx="16" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/><text x="176" y="75" class="svg-lbl-accent" text-anchor="middle">Ready</text>
        <line x1="220" y1="64" x2="278" y2="64" class="svg-wire-accent" stroke-width="2"/>
        <text x="249" y="56" class="svg-lbl-accent" text-anchor="middle">dispatch</text>
        <line x1="278" y1="78" x2="220" y2="78" stroke="var(--red)" stroke-width="1.8"/>
        <text x="249" y="92" class="svg-lbl-red" text-anchor="middle">preempt</text>

        <rect x="278" y="54" width="96" height="34" rx="16" class="svg-comp" stroke="var(--red)" stroke-width="2.2"/><text x="326" y="75" class="svg-lbl-red" text-anchor="middle">Running</text>
        <line x1="374" y1="71" x2="418" y2="71" class="svg-wire-accent" stroke-width="2"/>
        <text x="396" y="63" class="svg-lbl-muted" text-anchor="middle">exit</text>

        <rect x="418" y="54" width="118" height="34" rx="16" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="477" y="75" class="svg-lbl-accent" text-anchor="middle">Terminated</text>

        <!-- Waiting state below -->
        <line x1="326" y1="88" x2="294" y2="122" stroke="var(--red)" stroke-width="1.8"/>
        <text x="336" y="110" class="svg-lbl-muted">I/O wait</text>
        <rect x="196" y="118" width="112" height="32" rx="15" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/><text x="252" y="138" class="svg-lbl" text-anchor="middle">Waiting / Block</text>
        <line x1="210" y1="118" x2="176" y2="88" class="svg-wire-accent" stroke-width="1.8"/>
        <text x="160" y="110" class="svg-lbl-muted">I/O done</text>

        <rect x="20" y="158" width="520" height="22" rx="5" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="280" y="173" class="svg-lbl-muted" text-anchor="middle">Threads share: Code, Data, Heap, Open Files  |  Private per Thread: Stack, Registers, PC</text>
      </svg>`
    },

    'fig-os-cpu-gantt': {
      caption: 'Fig. OS2.1: CPU Scheduling Gantt Chart (Round Robin q = 2) & Core Formulas (TAT = CT − AT, WT = TAT − BT)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="CPU Scheduling Gantt Chart and Formulas">
        <text x="280" y="20" class="svg-fig-sub" text-anchor="middle">Example Round Robin (q = 2) Gantt Chart</text>
        <!-- Gantt Bars -->
        <rect x="34" y="40" width="80" height="44" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="74" y="66" class="svg-lbl-accent" text-anchor="middle">P₁ (2)</text>
        <rect x="114" y="40" width="80" height="44" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/><text x="154" y="66" class="svg-lbl-red" text-anchor="middle">P₂ (2)</text>
        <rect x="194" y="40" width="80" height="44" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="234" y="66" class="svg-lbl-accent" text-anchor="middle">P₃ (2)</text>
        <rect x="274" y="40" width="80" height="44" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="314" y="66" class="svg-lbl-accent" text-anchor="middle">P₁ (2)</text>
        <rect x="354" y="40" width="44" height="44" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/><text x="376" y="66" class="svg-lbl-red" text-anchor="middle">P₂</text>
        <rect x="398" y="40" width="128" height="44" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="462" y="66" class="svg-lbl-accent" text-anchor="middle">P₁ (done)</text>

        <!-- Timeline numbers -->
        <text x="34" y="100" class="svg-lbl-muted" text-anchor="middle">0</text>
        <text x="114" y="100" class="svg-lbl-muted" text-anchor="middle">2</text>
        <text x="194" y="100" class="svg-lbl-muted" text-anchor="middle">4</text>
        <text x="274" y="100" class="svg-lbl-muted" text-anchor="middle">6</text>
        <text x="354" y="100" class="svg-lbl-muted" text-anchor="middle">8</text>
        <text x="398" y="100" class="svg-lbl-muted" text-anchor="middle">9</text>
        <text x="526" y="100" class="svg-lbl-muted" text-anchor="middle">12</text>

        <rect x="34" y="114" width="492" height="58" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="280" y="135" class="svg-lbl-accent" text-anchor="middle">TAT = CT − AT   •   WT = TAT − BT   •   RT = First Start − AT</text>
        <text x="280" y="157" class="svg-lbl-muted" text-anchor="middle">FCFS: Convoy Effect | SJF/SRTF: Min Avg WT | Priority: Aging fixes Starvation</text>
      </svg>`
    },

    'fig-os-deadlock-rag': {
      caption: 'Fig. OS3.1: Resource Allocation Graph (RAG Cycle) & Banker’s Safety Algorithm (Need = Max − Allocation)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Resource Allocation Graph and Bankers Algorithm">
        <text x="145" y="18" class="svg-fig-sub" text-anchor="middle">(a) RAG Cycle (Single Instance = Deadlock!)</text>
        <!-- P1 & P2 circles -->
        <circle cx="80" cy="86" r="22" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/><text x="80" y="91" class="svg-lbl-accent" text-anchor="middle">P₁</text>
        <circle cx="212" cy="86" r="22" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/><text x="212" y="91" class="svg-lbl-red" text-anchor="middle">P₂</text>
        <!-- R1 & R2 rects -->
        <rect x="128" y="30" width="36" height="28" rx="3" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/><circle cx="146" cy="44" r="3.5" fill="var(--primary)"/>
        <rect x="128" y="114" width="36" height="28" rx="3" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/><circle cx="146" cy="128" r="3.5" fill="var(--red)"/>
        <!-- Edges forming cycle -->
        <line x1="98" y1="70" x2="128" y2="48" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="164" y1="48" x2="194" y2="70" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="194" y1="102" x2="164" y2="124" stroke="var(--red)" stroke-width="1.8"/>
        <line x1="128" y1="124" x2="98" y2="102" stroke="var(--red)" stroke-width="1.8"/>
        <text x="146" y="166" class="svg-lbl-red" text-anchor="middle">Multi-Instance Cycle ⇒ Necessary, NOT Sufficient</text>

        <line x1="286" y1="14" x2="286" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) 4 Coffman &amp; Banker’s</text>
        <rect x="304" y="32" width="234" height="68" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="421" y="50" class="svg-lbl-accent" text-anchor="middle">1. Mutual Exclusion  •  2. Hold &amp; Wait</text>
        <text x="421" y="70" class="svg-lbl-accent" text-anchor="middle">3. No Preemption  •  4. Circular Wait</text>
        <text x="421" y="88" class="svg-lbl-muted" text-anchor="middle">Break ANY 1 ⇒ Deadlock Impossible</text>

        <rect x="304" y="110" width="234" height="58" rx="6" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="421" y="130" class="svg-lbl-red" text-anchor="middle">Banker’s: Need = Max − Allocation</text>
        <text x="421" y="148" class="svg-lbl" text-anchor="middle">Safe if Need_i ≤ Work ⇒ Work += Alloc_i</text>
        <text x="421" y="162" class="svg-lbl-muted" text-anchor="middle">Unsafe ≠ Guaranteed Deadlock</text>
      </svg>`
    },

    'fig-os-paging-tlb': {
      caption: 'Fig. OS4.1: Paging Address Translation via TLB & Page Table ((p, d) → (f, d)) & Effective Access Time (EAT)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Paging Address Translation with TLB">
        <!-- Logical Addr -->
        <rect x="20" y="42" width="118" height="32" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <line x1="79" y1="42" x2="79" y2="74" class="svg-wire"/>
        <text x="49" y="62" class="svg-lbl-accent" text-anchor="middle">Page p</text>
        <text x="108" y="62" class="svg-lbl" text-anchor="middle">Offset d</text>
        <text x="79" y="34" class="svg-lbl-muted" text-anchor="middle">Logical Addr</text>

        <!-- TLB -->
        <line x1="138" y1="54" x2="178" y2="54" class="svg-wire-accent" stroke-width="2"/>
        <rect x="178" y="28" width="114" height="52" rx="5" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="235" y="49" class="svg-lbl-red" text-anchor="middle">TLB (Fast)</text>
        <text x="235" y="66" class="svg-lbl-muted" text-anchor="middle">Hit α: t_TLB + t_m</text>

        <!-- Page Table (Miss) -->
        <line x1="235" y1="80" x2="235" y2="100" stroke="var(--red)" stroke-dasharray="3 2"/>
        <rect x="178" y="100" width="114" height="44" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="235" y="120" class="svg-lbl-accent" text-anchor="middle">Page Table</text>
        <text x="235" y="135" class="svg-lbl-muted" text-anchor="middle">Miss: t_TLB + 2t_m</text>

        <!-- Physical Addr -->
        <line x1="292" y1="54" x2="352" y2="66" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="292" y1="122" x2="352" y2="80" class="svg-wire"/>
        <rect x="352" y="54" width="118" height="32" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="2"/>
        <line x1="411" y1="54" x2="411" y2="86" class="svg-wire"/>
        <text x="381" y="74" class="svg-lbl-accent" text-anchor="middle">Frame f</text>
        <text x="440" y="74" class="svg-lbl" text-anchor="middle">Offset d</text>
        <text x="411" y="44" class="svg-lbl-muted" text-anchor="middle">Physical Addr</text>
        <rect x="484" y="42" width="56" height="58" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="512" y="74" class="svg-lbl-accent" text-anchor="middle">RAM</text>

        <rect x="20" y="152" width="520" height="24" rx="5" class="svg-comp" stroke="var(--primary)"/>
        <text x="280" y="168" class="svg-lbl" text-anchor="middle">EAT = α(t_TLB + t_m) + (1 − α)(t_TLB + 2t_m)  |  FIFO has Belady’s Anomaly; LRU/OPT do NOT</text>
      </svg>`
    },

    'fig-os-disk-raid': {
      caption: 'Fig. OS5.1: Disk Scheduling (SSTF / SCAN / C-SCAN), RAID Levels (0 / 1 / 5 / 6 / 10) & Unix Inode Block Pointers',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="RAID Levels and Unix Inode">
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">(a) RAID Comparison (N Disks, Size S)</text>
        <rect x="20" y="28" width="256" height="26" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="148" y="45" class="svg-lbl" text-anchor="middle">RAID 0 (Stripe): Cap N·S • Fault Tol = 0</text>
        <rect x="20" y="58" width="256" height="26" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="148" y="75" class="svg-lbl-accent" text-anchor="middle">RAID 1 (Mirror): Cap N·S/2 • Tol = 1/pair</text>
        <rect x="20" y="88" width="256" height="26" rx="4" class="svg-comp" stroke="var(--red)"/><text x="148" y="105" class="svg-lbl-red" text-anchor="middle">RAID 5 (Dist Parity): (N−1)S • Tol = 1</text>
        <rect x="20" y="118" width="256" height="26" rx="4" class="svg-comp" stroke="var(--red)"/><text x="148" y="135" class="svg-lbl-red" text-anchor="middle">RAID 6 (Dual Parity): (N−2)S • Tol = 2</text>
        <rect x="20" y="148" width="256" height="26" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="148" y="165" class="svg-lbl-accent" text-anchor="middle">RAID 10 (1+0): N·S/2 • Best DB Perf</text>

        <line x1="292" y1="14" x2="292" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="424" y="18" class="svg-fig-sub" text-anchor="middle">(b) Unix Inode Structure</text>
        <rect x="312" y="28" width="224" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="424" y="48" class="svg-lbl-accent" text-anchor="middle">12 Direct Ptrs → 12 × B</text>
        <rect x="312" y="66" width="224" height="32" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="424" y="86" class="svg-lbl" text-anchor="middle">1 Single Indir → k × B</text>
        <rect x="312" y="104" width="224" height="32" rx="5" class="svg-comp" stroke="var(--red)"/><text x="424" y="124" class="svg-lbl-red" text-anchor="middle">1 Double Indir → k² × B</text>
        <rect x="312" y="142" width="224" height="32" rx="5" class="svg-tri-fill" stroke="var(--red)"/><text x="424" y="162" class="svg-lbl-red" text-anchor="middle">1 Triple Indir → k³ × B  (k=B/P)</text>
      </svg>`
    },

    'fig-coa-pipeline-cache': {
      caption: 'Fig. OS6.1: 5-Stage RISC CPU Pipeline (IF → ID → EX → MEM → WB) & Cache Address Fields (Tag | Index | Offset)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Five Stage CPU Pipeline and Cache Address">
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) 5-Stage RISC Pipeline (Speedup ≈ k in Ideal Steady State)</text>
        <rect x="26" y="30" width="90" height="38" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="71" y="53" class="svg-lbl-accent" text-anchor="middle">IF (Fetch)</text>
        <line x1="116" y1="49" x2="132" y2="49" class="svg-wire-accent"/>
        <rect x="132" y="30" width="90" height="38" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/><text x="177" y="53" class="svg-lbl" text-anchor="middle">ID (Decode)</text>
        <line x1="222" y1="49" x2="238" y2="49" class="svg-wire-accent"/>
        <rect x="238" y="30" width="90" height="38" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/><text x="283" y="53" class="svg-lbl-red" text-anchor="middle">EX (ALU)</text>
        <line x1="328" y1="49" x2="344" y2="49" class="svg-wire-accent"/>
        <rect x="344" y="30" width="90" height="38" rx="5" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/><text x="389" y="53" class="svg-lbl" text-anchor="middle">MEM</text>
        <line x1="434" y1="49" x2="450" y2="49" class="svg-wire-accent"/>
        <rect x="450" y="30" width="90" height="38" rx="5" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="495" y="53" class="svg-lbl-accent" text-anchor="middle">WB</text>

        <text x="280" y="88" class="svg-lbl-muted" text-anchor="middle">Hazards: Structural • Data (RAW/WAR/WAW → Forwarding) • Control (Branch Pred.)</text>

        <!-- Cache Address Split -->
        <text x="280" y="112" class="svg-fig-sub" text-anchor="middle">(b) Cache Memory Physical Address Split</text>
        <rect x="40" y="120" width="220" height="30" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/><text x="150" y="139" class="svg-lbl-red" text-anchor="middle">TAG (remaining bits)</text>
        <rect x="260" y="120" width="140" height="30" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/><text x="330" y="139" class="svg-lbl-accent" text-anchor="middle">INDEX (log₂ S)</text>
        <rect x="400" y="120" width="120" height="30" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="460" y="139" class="svg-lbl" text-anchor="middle">OFFSET (log₂ B)</text>

        <text x="280" y="170" class="svg-lbl-accent" text-anchor="middle">AMAT = HitTime + MissRate × MissPenalty  |  Amdahl: S = 1 / [(1 − P) + P/N]</text>
      </svg>`
    },

    'fig-se-sdlc-agile': {
      caption: 'Fig. SE7.1: Waterfall / V-Model SDLC vs Agile Scrum Sprint Cycle (Backlog → Sprint → Daily Scrum → Increment)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="SDLC Waterfall vs Agile Scrum Cycle">
        <!-- Waterfall -->
        <text x="132" y="18" class="svg-fig-sub" text-anchor="middle">(a) Waterfall (Sequential)</text>
        <rect x="20" y="28" width="90" height="22" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="65" y="43" class="svg-lbl-accent" text-anchor="middle">Req / SRS</text>
        <rect x="52" y="54" width="90" height="22" rx="3" class="svg-comp" stroke="var(--primary)"/><text x="97" y="69" class="svg-lbl" text-anchor="middle">Design</text>
        <rect x="84" y="80" width="90" height="22" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="129" y="95" class="svg-lbl-accent" text-anchor="middle">Coding</text>
        <rect x="116" y="106" width="90" height="22" rx="3" class="svg-comp" stroke="var(--red)"/><text x="161" y="121" class="svg-lbl-red" text-anchor="middle">Testing</text>
        <rect x="148" y="132" width="90" height="22" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="193" y="147" class="svg-lbl" text-anchor="middle">Deploy</text>
        <text x="132" y="172" class="svg-lbl-muted" text-anchor="middle">Best for fixed, stable requirements</text>

        <line x1="262" y1="14" x2="262" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Agile Scrum -->
        <text x="412" y="18" class="svg-fig-sub" text-anchor="middle">(b) Agile Scrum Sprint (2–4 wks)</text>
        <circle cx="412" cy="92" r="52" fill="none" stroke="var(--primary)" stroke-width="2.4" stroke-dasharray="6 3"/>
        <rect x="282" y="76" width="76" height="32" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="320" y="96" class="svg-lbl-accent" text-anchor="middle">Backlog</text>
        <text x="412" y="54" class="svg-lbl-red" text-anchor="middle">Daily Scrum (15m)</text>
        <text x="412" y="96" class="svg-lbl-accent" text-anchor="middle">SPRINT</text>
        <text x="412" y="132" class="svg-lbl-muted" text-anchor="middle">Review &amp; Retro</text>
        <rect x="466" y="76" width="76" height="32" rx="5" class="svg-tri-fill" stroke="var(--red)"/><text x="504" y="96" class="svg-lbl-red" text-anchor="middle">Increment</text>
        <text x="412" y="172" class="svg-lbl-muted" text-anchor="middle">Roles: PO • Scrum Master • Dev Team</text>
      </svg>`
    },

    'fig-se-uml-patterns': {
      caption: 'Fig. SE8.1: UML 2.5 Class Relationships (Inheritance, Aggregation ◇, Composition ◆) & SOLID / GoF Design Pattern Map',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="UML Relationships and SOLID Design Patterns">
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) UML 2.5 Class Relationships</text>
        <rect x="28" y="30" width="244" height="28" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="150" y="48" class="svg-lbl-accent" text-anchor="middle">Inheritance (IS-A):  ───▷</text>
        <rect x="288" y="30" width="244" height="28" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="410" y="48" class="svg-lbl" text-anchor="middle">Realization (Interface):  - - -▷</text>
        <rect x="28" y="64" width="244" height="28" rx="4" class="svg-comp" stroke="var(--red)"/><text x="150" y="82" class="svg-lbl-red" text-anchor="middle">Aggregation (HAS-A, weak):  ◇───</text>
        <rect x="288" y="64" width="244" height="28" rx="4" class="svg-tri-fill" stroke="var(--red)"/><text x="410" y="82" class="svg-lbl-red" text-anchor="middle">Composition (Strong, owns):  ◆───</text>

        <rect x="28" y="106" width="504" height="66" rx="7" class="svg-comp" stroke="var(--primary)"/>
        <text x="280" y="126" class="svg-fig-sub" text-anchor="middle">SOLID Principles &amp; GoF Pattern Families</text>
        <text x="280" y="145" class="svg-lbl" text-anchor="middle">S (SRP) • O (OCP) • L (LSP) • I (ISP) • D (DIP — Depend on Abstractions)</text>
        <text x="280" y="162" class="svg-lbl-muted" text-anchor="middle">Creational: Singleton/Factory/Builder | Structural: Adapter/Facade | Behavioral: Observer/Strategy</text>
      </svg>`
    },

    'fig-se-testing-git': {
      caption: 'Fig. SE9.1: Software Testing Pyramid, McCabe Cyclomatic Complexity V(G) = E − N + 2 & Git 4-Stage Workflow',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Testing Pyramid and Git Workflow">
        <!-- Pyramid -->
        <text x="135" y="18" class="svg-fig-sub" text-anchor="middle">(a) Testing Pyramid</text>
        <polygon points="135,30 85,72 185,72" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="135" y="64" class="svg-lbl-red" text-anchor="middle">E2E / UAT</text>
        <polygon points="85,72 56,112 214,112 185,72" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="135" y="96" class="svg-lbl-accent" text-anchor="middle">Integration</text>
        <polygon points="56,112 28,152 242,152 214,112" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="135" y="137" class="svg-lbl-accent" text-anchor="middle">Unit Tests (Fast, Many)</text>
        <text x="135" y="172" class="svg-lbl-muted" text-anchor="middle">V(G) = E − N + 2 = P + 1  |  BVA: 4n + 1</text>

        <line x1="270" y1="14" x2="270" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Git Workflow -->
        <text x="414" y="18" class="svg-fig-sub" text-anchor="middle">(b) Git 4-Stage Workflow</text>
        <rect x="288" y="38" width="112" height="34" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="344" y="59" class="svg-lbl" text-anchor="middle">Working Dir</text>
        <line x1="400" y1="55" x2="424" y2="55" class="svg-wire-accent"/>
        <text x="412" y="47" class="svg-lbl-muted" text-anchor="middle">add</text>
        <rect x="424" y="38" width="112" height="34" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="480" y="59" class="svg-lbl-accent" text-anchor="middle">Staging Area</text>

        <line x1="480" y1="72" x2="480" y2="104" class="svg-wire-accent"/>
        <text x="502" y="92" class="svg-lbl-muted">commit</text>
        <rect x="424" y="104" width="112" height="34" rx="5" class="svg-comp" stroke="var(--red)"/><text x="480" y="125" class="svg-lbl-red" text-anchor="middle">Local Repo</text>
        <line x1="424" y1="121" x2="400" y2="121" stroke="var(--red)" stroke-width="1.8"/>
        <text x="412" y="113" class="svg-lbl-muted" text-anchor="middle">push</text>
        <rect x="288" y="104" width="112" height="34" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="344" y="125" class="svg-lbl-accent" text-anchor="middle">Remote (GitHub)</text>
        <text x="414" y="168" class="svg-lbl-muted" text-anchor="middle">git pull = fetch + merge | rebase = linear</text>
      </svg>`
    },

    'fig-web-dom-eventloop': {
      caption: 'Fig. WB10.1: JavaScript Single-Threaded Event Loop (Call Stack → Web APIs → Microtask Priority → Macrotask) & CSS Box Model',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="JavaScript Event Loop and CSS Box Model">
        <!-- Event Loop -->
        <text x="155" y="18" class="svg-fig-sub" text-anchor="middle">(a) JavaScript Event Loop Priority</text>
        <rect x="24" y="34" width="94" height="90" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="71" y="72" class="svg-lbl-accent" text-anchor="middle">Call Stack</text>
        <text x="71" y="90" class="svg-lbl-muted" text-anchor="middle">(Sync LIFO)</text>

        <rect x="148" y="34" width="132" height="38" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="214" y="57" class="svg-lbl-red" text-anchor="middle">Web APIs (Timers/Fetch)</text>

        <rect x="148" y="84" width="132" height="32" rx="6" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="214" y="104" class="svg-lbl-red" text-anchor="middle">1. Microtasks (Promise)</text>

        <rect x="148" y="124" width="132" height="32" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="214" y="144" class="svg-lbl-accent" text-anchor="middle">2. Macrotasks (Timeout)</text>

        <text x="152" y="175" class="svg-lbl-muted" text-anchor="middle">Sync → ALL Microtasks → Next Macrotask</text>

        <line x1="298" y1="14" x2="298" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- CSS Box Model -->
        <text x="430" y="18" class="svg-fig-sub" text-anchor="middle">(b) CSS Box Model</text>
        <rect x="322" y="32" width="216" height="126" rx="5" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 2"/>
        <text x="430" y="46" class="svg-lbl-red" text-anchor="middle">Margin (outside)</text>
        <rect x="344" y="54" width="172" height="86" rx="4" class="svg-comp" stroke="var(--primary)" stroke-width="2"/>
        <text x="430" y="68" class="svg-lbl-accent" text-anchor="middle">Border</text>
        <rect x="366" y="76" width="128" height="48" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="430" y="96" class="svg-lbl" text-anchor="middle">Padding</text>
        <text x="430" y="114" class="svg-lbl-accent" text-anchor="middle">Content</text>
        <text x="430" y="175" class="svg-lbl-muted" text-anchor="middle">box-sizing: border-box includes pad+bdr</text>
      </svg>`
    },

    // =========================================================================
    // BANK & IBA BOOK 1: BANK MATH MASTER — ENGLISH MEDIUM (8 SVGs)
    // =========================================================================
    'fig-bm-number-div': {
      caption: 'Fig. BM1.1: Number System, Cyclicity (2, 3, 7, 8 → Period 4), LCM × HCF = a × b & Fraction LCM/HCF Rules',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Number Properties Cyclicity and LCM HCF">
        <rect x="20" y="24" width="252" height="68" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="146" y="44" class="svg-fig-sub" text-anchor="middle">LCM × HCF Identity</text>
        <text x="146" y="64" class="svg-lbl-accent" text-anchor="middle">LCM(a,b) × HCF(a,b) = a × b</text>
        <text x="146" y="81" class="svg-lbl-muted" text-anchor="middle">Only valid for TWO positive integers!</text>

        <rect x="288" y="24" width="252" height="68" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="414" y="44" class="svg-fig-sub" text-anchor="middle">Fraction LCM &amp; HCF</text>
        <text x="414" y="63" class="svg-lbl-red" text-anchor="middle">LCM = LCM(Num) / HCF(Den)</text>
        <text x="414" y="80" class="svg-lbl" text-anchor="middle">HCF = HCF(Num) / LCM(Den)</text>

        <rect x="20" y="106" width="520" height="66" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="280" y="126" class="svg-fig-sub" text-anchor="middle">Unit Digit Cyclicity (Divide Exponent by Cycle)</text>
        <text x="280" y="145" class="svg-lbl" text-anchor="middle">Cycle 1: {0, 1, 5, 6}  •  Cycle 2: {4 → 4,6;  9 → 9,1}  •  Cycle 4: {2, 3, 7, 8}</text>
        <text x="280" y="162" class="svg-lbl-red" text-anchor="middle">Trailing zeros in n! = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...  |  72 = 8×9,  88 = 8×11</text>
      </svg>`
    },

    'fig-bm-pct-chain': {
      caption: 'Fig. BM2.1: Fraction ↔ Percentage Speed Ladder & Successive % Change (Net = x + y + xy/100)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Fraction to Percentage Speed Ladder">
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">High-Speed Fraction ↔ Percentage Benchmarks (BB AD Essential)</text>
        <rect x="22" y="30" width="98" height="44" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="71" y="49" class="svg-lbl-accent" text-anchor="middle">1/2 = 50%</text><text x="71" y="65" class="svg-lbl-muted" text-anchor="middle">1/4 = 25%</text>
        <rect x="128" y="30" width="98" height="44" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="177" y="49" class="svg-lbl" text-anchor="middle">1/3 = 33.33%</text><text x="177" y="65" class="svg-lbl-muted" text-anchor="middle">2/3 = 66.67%</text>
        <rect x="234" y="30" width="98" height="44" rx="5" class="svg-tri-fill" stroke="var(--red)"/><text x="283" y="49" class="svg-lbl-red" text-anchor="middle">1/6 = 16.67%</text><text x="283" y="65" class="svg-lbl-muted" text-anchor="middle">5/6 = 83.33%</text>
        <rect x="340" y="30" width="98" height="44" rx="5" class="svg-comp" stroke="var(--red)"/><text x="389" y="49" class="svg-lbl-red" text-anchor="middle">1/8 = 12.5%</text><text x="389" y="65" class="svg-lbl-muted" text-anchor="middle">3/8 = 37.5%</text>
        <rect x="446" y="30" width="94" height="44" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="493" y="49" class="svg-lbl-accent" text-anchor="middle">1/7 = 14.28%</text><text x="493" y="65" class="svg-lbl-muted" text-anchor="middle">1/9 = 11.11%</text>

        <rect x="22" y="88" width="252" height="82" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="148" y="109" class="svg-lbl-accent" text-anchor="middle">Successive % Change</text>
        <text x="148" y="129" class="svg-lbl-red" text-anchor="middle">Net % = x + y + (x × y) / 100</text>
        <text x="148" y="148" class="svg-lbl-muted" text-anchor="middle">+x% then −x% ⇒ Always −(x²/100)%</text>
        <text x="148" y="162" class="svg-lbl-muted" text-anchor="middle">Use multiplier: 1.20 × 0.85 = 1.02 (+2%)</text>

        <rect x="288" y="88" width="252" height="82" rx="6" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="414" y="109" class="svg-lbl-red" text-anchor="middle">Base Shifting (Consumption)</text>
        <text x="414" y="129" class="svg-lbl" text-anchor="middle">Price +R% ⇒ Cut = R/(100+R) × 100%</text>
        <text x="414" y="148" class="svg-lbl-muted" text-anchor="middle">+25% (1/4) ⇒ −20% (1/5) to stay same</text>
        <text x="414" y="162" class="svg-lbl-muted" text-anchor="middle">Election: Track Total vs Valid Votes!</text>
      </svg>`
    },

    'fig-bm-ratio-mix': {
      caption: 'Fig. BM5.1: Partnership Capital × Time Ratio & Repeated Replacement Formula (Pure Remaining = V × (1 − x / V)ⁿ)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Partnership Ratio and Repeated Replacement">
        <rect x="22" y="26" width="248" height="142" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.7"/>
        <text x="146" y="48" class="svg-fig-sub" text-anchor="middle">(a) Partnership Profit Split</text>
        <text x="146" y="74" class="svg-lbl-accent" text-anchor="middle">P₁ : P₂ = (C₁ × T₁) : (C₂ × T₂)</text>
        <line x1="42" y1="88" x2="250" y2="88" class="svg-wire" opacity="0.4"/>
        <text x="146" y="108" class="svg-lbl-muted" text-anchor="middle">• Active Partner salary deducted FIRST</text>
        <text x="146" y="126" class="svg-lbl-muted" text-anchor="middle">• Mid-year change: split into monthly</text>
        <text x="146" y="141" class="svg-lbl-muted" text-anchor="middle">  capital-month blocks &amp; sum</text>
        <text x="146" y="159" class="svg-lbl-red" text-anchor="middle">Always use SAME time unit (months)</text>

        <rect x="290" y="26" width="248" height="142" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.7"/>
        <text x="414" y="48" class="svg-fig-sub" text-anchor="middle">(b) Repeated Replacement</text>
        <rect x="364" y="60" width="100" height="44" rx="5" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="414" y="79" class="svg-lbl-red" text-anchor="middle">Draw x L</text>
        <text x="414" y="95" class="svg-lbl-muted" text-anchor="middle">Replace × n times</text>
        <text x="414" y="126" class="svg-lbl-accent" text-anchor="middle">Pure Left = V × (1 − x / V)ⁿ</text>
        <text x="414" y="145" class="svg-lbl-muted" text-anchor="middle">Ratio Pure/Total = (1 − x / V)ⁿ</text>
        <text x="414" y="160" class="svg-lbl-muted" text-anchor="middle">Adding water only ⇒ Milk stays FIXED</text>
      </svg>`
    },

    'fig-bm-work-pipes': {
      caption: 'Fig. BM6.1: Time & Work LCM Unit Method (Total Work = LCM(A, B)), MDH Chain Rule & Pipes (+Inlet / −Outlet)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Time and Work LCM Method and Pipes">
        <!-- Tank with inlet and outlet -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) Pipes &amp; Cisterns (+ / − Rate)</text>
        <line x1="60" y1="48" x2="108" y2="48" class="svg-wire-accent" stroke-width="3"/>
        <text x="54" y="44" class="svg-lbl-accent" text-anchor="end">In +1/x</text>
        <rect x="108" y="38" width="106" height="92" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="161" y="80" class="svg-fig-sub" text-anchor="middle">LCM Units</text>
        <text x="161" y="99" class="svg-lbl-muted" text-anchor="middle">Net = +1/x − 1/y</text>
        <line x1="214" y1="116" x2="256" y2="116" stroke="var(--red)" stroke-width="3"/>
        <text x="234" y="108" class="svg-lbl-red" text-anchor="middle">Out −1/y</text>
        <text x="146" y="156" class="svg-lbl" text-anchor="middle">Positive = Fill  |  Negative = Empty/Leak</text>
        <text x="146" y="172" class="svg-lbl-muted" text-anchor="middle">Total Work = LCM(time₁, time₂)</text>

        <line x1="286" y1="14" x2="286" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) MDH &amp; Efficiency Laws</text>
        <rect x="304" y="32" width="234" height="42" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="421" y="50" class="svg-lbl-accent" text-anchor="middle">MDH Chain Rule</text>
        <text x="421" y="66" class="svg-lbl" text-anchor="middle">(M₁·D₁·H₁) / W₁ = (M₂·D₂·H₂) / W₂</text>

        <rect x="304" y="84" width="234" height="40" rx="6" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="421" y="101" class="svg-lbl-red" text-anchor="middle">Efficiency ∝ 1 / Time</text>
        <text x="421" y="116" class="svg-lbl-muted" text-anchor="middle">Eff 5:4 ⇒ Time 4:5 (Inverse!)</text>

        <rect x="304" y="132" width="234" height="40" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="421" y="149" class="svg-lbl" text-anchor="middle">Wages ∝ Work Done (not days!)</text>
        <text x="421" y="164" class="svg-lbl-muted" text-anchor="middle">Alternate Days: compute 2-day cycle</text>
      </svg>`
    },

    'fig-bm-train-circular': {
      caption: 'Fig. BM7.1: Relative Speed (Opposite: S₁+S₂, Same: ∣S₁−S₂∣), Train Crossing Distance & Circular Track Meetings',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Train Relative Speed and Circular Track">
        <text x="160" y="18" class="svg-fig-sub" text-anchor="middle">(a) Train Crossing Distances</text>
        <!-- Opposite trains -->
        <rect x="26" y="34" width="110" height="24" rx="4" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="81" y="50" class="svg-lbl-accent" text-anchor="middle">Train L₁ → S₁</text>
        <rect x="176" y="34" width="110" height="24" rx="4" class="svg-comp" stroke="var(--red)"/>
        <text x="231" y="50" class="svg-lbl-red" text-anchor="middle">S₂ ← Train L₂</text>
        <text x="156" y="74" class="svg-lbl" text-anchor="middle">Opposite: T = (L₁ + L₂) / (S₁ + S₂)</text>

        <!-- Same direction -->
        <rect x="26" y="90" width="110" height="24" rx="4" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="81" y="106" class="svg-lbl-accent" text-anchor="middle">L₁ → S₁</text>
        <rect x="176" y="90" width="110" height="24" rx="4" class="svg-comp" stroke="var(--primary)"/>
        <text x="231" y="106" class="svg-lbl" text-anchor="middle">L₂ → S₂</text>
        <text x="156" y="130" class="svg-lbl-red" text-anchor="middle">Same Dir: T = (L₁ + L₂) / ∣S₁ − S₂∣</text>

        <rect x="26" y="144" width="260" height="28" rx="5" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="156" y="162" class="svg-lbl-muted" text-anchor="middle">km/h × (5/18) = m/s  |  Pole: L  |  Bridge: L+B</text>

        <line x1="306" y1="14" x2="306" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="434" y="18" class="svg-fig-sub" text-anchor="middle">(b) Circular Track (Len C)</text>
        <circle cx="434" cy="82" r="46" fill="none" stroke="var(--primary)" stroke-width="2.2"/>
        <circle cx="434" cy="36" r="4.5" fill="var(--red)"/>
        <text x="434" y="54" class="svg-lbl-red" text-anchor="middle">Start</text>
        <text x="434" y="80" class="svg-lbl-accent" text-anchor="middle">1st Meet:</text>
        <text x="434" y="96" class="svg-lbl" text-anchor="middle">C / S_rel</text>
        <text x="434" y="148" class="svg-lbl" text-anchor="middle">Meet at Start = LCM(C/S₁, C/S₂)</text>
        <text x="434" y="166" class="svg-lbl-muted" text-anchor="middle">Early/Late: D = [S₁S₂ / ∣S₁−S₂∣] × Δt</text>
      </svg>`
    },

    'fig-bm-algebra-age': {
      caption: 'Fig. BM8.1: Age Difference Invariant Timeline (t − k → t → t + k), Two-Digit Numbers & Vieta’s Quadratic Roots',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Age Timeline and Quadratic Vieta Formulas">
        <text x="280" y="18" class="svg-fig-sub" text-anchor="middle">(a) Ages Timeline (Difference (A − B) NEVER Changes!)</text>
        <line x1="56" y1="54" x2="504" y2="54" class="svg-wire-accent" stroke-width="2.4"/>
        <circle cx="112" cy="54" r="6" fill="var(--primary)"/><text x="112" y="40" class="svg-lbl-muted" text-anchor="middle">k yrs ago (t − k)</text>
        <circle cx="280" cy="54" r="7" fill="var(--red)"/><text x="280" y="40" class="svg-lbl-red" text-anchor="middle">Present (t)</text>
        <circle cx="448" cy="54" r="6" fill="var(--primary)"/><text x="448" y="40" class="svg-lbl-muted" text-anchor="middle">k yrs hence (t + k)</text>
        <text x="280" y="75" class="svg-lbl-accent" text-anchor="middle">Equalize ratio gap!  (A − B) stays constant across ALL years</text>

        <rect x="24" y="96" width="248" height="74" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="148" y="116" class="svg-lbl-accent" text-anchor="middle">Two-Digit Word Problem</text>
        <text x="148" y="135" class="svg-lbl" text-anchor="middle">N = 10x + y  •  Reversed = 10y + x</text>
        <text x="148" y="154" class="svg-lbl-muted" text-anchor="middle">Sum = 11(x+y)  |  Diff = 9∣x − y∣</text>

        <rect x="288" y="96" width="248" height="74" rx="6" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="412" y="116" class="svg-lbl-red" text-anchor="middle">Quadratic ax² + bx + c = 0</text>
        <text x="412" y="135" class="svg-lbl" text-anchor="middle">α + β = −b/a   •   αβ = c/a</text>
        <text x="412" y="154" class="svg-lbl-muted" text-anchor="middle">Roots: (−b ± √(b² − 4ac)) / (2a)</text>
      </svg>`
    },

    'fig-bm-geom-mens': {
      caption: 'Fig. BM9.1: Rectangular Garden Path Area, Inscribed Circle in Square (d = a) & 3D Melting / Recasting Volume Conservation',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Garden Path Inscribed Circle and Volume Conservation">
        <!-- Garden Path -->
        <text x="98" y="18" class="svg-fig-sub" text-anchor="middle">(a) Path Width w</text>
        <rect x="30" y="34" width="136" height="92" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <rect x="50" y="54" width="96" height="52" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="98" y="84" class="svg-lbl-accent" text-anchor="middle">L × B</text>
        <text x="98" y="47" class="svg-lbl-red" text-anchor="middle">w</text>
        <text x="98" y="148" class="svg-lbl" text-anchor="middle">Out: 2w(L + B + 2w)</text>
        <text x="98" y="164" class="svg-lbl-muted" text-anchor="middle">In: 2w(L + B − 2w)</text>

        <!-- Inscribed Circle -->
        <text x="278" y="18" class="svg-fig-sub" text-anchor="middle">(b) Square + Circle</text>
        <rect x="232" y="34" width="92" height="92" class="svg-comp" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="278" cy="80" r="46" class="svg-tri-fill" stroke="var(--red)" stroke-width="2"/>
        <text x="278" y="84" class="svg-lbl-red" text-anchor="middle">d = a</text>
        <text x="278" y="148" class="svg-lbl" text-anchor="middle">In-circle: r = a/2</text>
        <text x="278" y="164" class="svg-lbl-muted" text-anchor="middle">Circum-circle: R = a√2 / 2</text>

        <!-- Melting Conservation -->
        <text x="458" y="18" class="svg-fig-sub" text-anchor="middle">(c) Melt &amp; Recast</text>
        <circle cx="406" cy="80" r="28" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="406" y="84" class="svg-lbl-accent" text-anchor="middle">V_old</text>
        <text x="452" y="84" class="svg-lbl-red" text-anchor="middle">→</text>
        <rect x="470" y="54" width="54" height="52" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="2"/>
        <text x="497" y="84" class="svg-lbl-red" text-anchor="middle">n·V_new</text>
        <text x="458" y="148" class="svg-lbl-accent" text-anchor="middle">n = V_big / V_small</text>
        <text x="458" y="164" class="svg-lbl-muted" text-anchor="middle">Total Volume CONSERVED!</text>
      </svg>`
    },

    'fig-bm-prob-di': {
      caption: 'Fig. BM10.1: Data Interpretation Pie Chart (360° ↔ 100% ⇒ 1% = 3.6°), YoY Growth % & Complementary Probability P(≥1) = 1 − P(0)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Pie Chart Conversion and Complementary Probability">
        <!-- Pie chart -->
        <text x="145" y="18" class="svg-fig-sub" text-anchor="middle">(a) DI Pie Chart (360° = 100%)</text>
        <circle cx="145" cy="88" r="54" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <path d="M 145 88 L 145 34 A 54 54 0 0 1 197 102 Z" fill="var(--red)" opacity="0.30" stroke="var(--red)" stroke-width="1.6"/>
        <path d="M 145 88 L 197 102 A 54 54 0 0 1 110 129 Z" fill="var(--primary)" opacity="0.26" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="168" y="72" class="svg-lbl-red" text-anchor="middle">30%</text>
        <text x="158" y="120" class="svg-lbl-accent" text-anchor="middle">35%</text>
        <text x="114" y="84" class="svg-lbl" text-anchor="middle">35%</text>
        <text x="145" y="162" class="svg-lbl-accent" text-anchor="middle">1% = 3.6°   •   10% = 36°   •   25% = 90°</text>
        <text x="145" y="176" class="svg-lbl-muted" text-anchor="middle">YoY % = [(New − Old) / Old] × 100%</text>

        <line x1="274" y1="14" x2="274" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Counting &amp; Probability Rules</text>
        <rect x="292" y="30" width="248" height="36" rx="5" class="svg-comp" stroke="var(--primary)"/>
        <text x="416" y="46" class="svg-lbl-accent" text-anchor="middle">P(at least one) = 1 − P(none)</text>
        <text x="416" y="59" class="svg-lbl-muted" text-anchor="middle">Fastest hack for Bank Prob MCQs!</text>

        <rect x="292" y="74" width="248" height="36" rx="5" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="416" y="90" class="svg-lbl-red" text-anchor="middle">Word Arrange: n! / (p! · q! · r!)</text>
        <text x="416" y="103" class="svg-lbl-muted" text-anchor="middle">Vowels Together ⇒ tie into 1 super-letter</text>

        <rect x="292" y="118" width="248" height="50" rx="5" class="svg-comp" stroke="var(--primary)"/>
        <text x="416" y="137" class="svg-lbl" text-anchor="middle">Handshakes = n(n − 1) / 2 = ⁿC₂</text>
        <text x="416" y="155" class="svg-lbl-muted" text-anchor="middle">Circular Arr: (n−1)!  |  Necklace: (n−1)!/2</text>
      </svg>`
    },

    // =========================================================================
    // BANK & IBA BOOK 2: IBA & BANK ANALYTICAL ABILITY — ENGLISH (8 SVGs)
    // =========================================================================
    'fig-iba-ds-grid': {
      caption: 'Fig. IB1.1: GMAT/IBA Data Sufficiency AD/BCE Decision Grid & Yes/No Rule ("Definite NO" Is 100% Sufficient!)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="GMAT Data Sufficiency AD BCE Grid">
        <text x="150" y="18" class="svg-fig-sub" text-anchor="middle">(a) AD / BCE Elimination Grid</text>
        <rect x="24" y="30" width="252" height="58" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="150" y="50" class="svg-lbl-accent" text-anchor="middle">Test Statement (1) ALONE</text>
        <text x="88" y="72" class="svg-lbl-accent" text-anchor="middle">YES ⇒ Keep A, D</text>
        <text x="212" y="72" class="svg-lbl-red" text-anchor="middle">NO ⇒ Keep B, C, E</text>

        <rect x="24" y="98" width="122" height="68" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="85" y="118" class="svg-lbl-accent" text-anchor="middle">Then (2) alone:</text>
        <text x="85" y="137" class="svg-lbl" text-anchor="middle">YES ⇒ D (Both)</text>
        <text x="85" y="154" class="svg-lbl-muted" text-anchor="middle">NO ⇒ A ((1) only)</text>

        <rect x="154" y="98" width="122" height="68" rx="6" class="svg-comp" stroke="var(--red)"/>
        <text x="215" y="118" class="svg-lbl-red" text-anchor="middle">Then (2) alone:</text>
        <text x="215" y="137" class="svg-lbl" text-anchor="middle">YES ⇒ B ((2) only)</text>
        <text x="215" y="154" class="svg-lbl-muted" text-anchor="middle">NO ⇒ Test (1)+(2)→C/E</text>

        <line x1="294" y1="14" x2="294" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="424" y="18" class="svg-fig-sub" text-anchor="middle">(b) Golden DS Rules &amp; Traps</text>
        <rect x="310" y="30" width="228" height="44" rx="6" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="424" y="49" class="svg-lbl-red" text-anchor="middle">Yes/No DS: Definite "NO" = SUFFICIENT!</text>
        <text x="424" y="65" class="svg-lbl-muted" text-anchor="middle">Only "Maybe (Yes &amp; No)" is Insufficient</text>

        <rect x="310" y="82" width="228" height="42" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="424" y="100" class="svg-lbl-accent" text-anchor="middle">Forget (1) when testing (2)!</text>
        <text x="424" y="116" class="svg-lbl-muted" text-anchor="middle">Avoid the famous C-Trap</text>

        <rect x="310" y="132" width="228" height="36" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="424" y="154" class="svg-lbl-muted" text-anchor="middle">Test: 0, 1, −1, 1/2, −1/2, Non-integers!</text>
      </svg>`
    },

    'fig-iba-linear-circular': {
      caption: 'Fig. IB2.1: Linear Slot Ordering vs Circular Seating (Facing Center vs Facing Outward Left/Right Flip)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Linear and Circular Seating Puzzle Layouts">
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">(a) Linear Slots (Left → Right)</text>
        <rect x="24" y="44" width="44" height="36" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="46" y="66" class="svg-lbl-accent" text-anchor="middle">1</text>
        <rect x="72" y="44" width="44" height="36" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="94" y="66" class="svg-lbl" text-anchor="middle">2</text>
        <rect x="120" y="44" width="44" height="36" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="142" y="66" class="svg-lbl" text-anchor="middle">3</text>
        <rect x="168" y="44" width="44" height="36" rx="4" class="svg-comp" stroke="var(--red)"/><text x="190" y="66" class="svg-lbl-red" text-anchor="middle">4</text>
        <rect x="216" y="44" width="44" height="36" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="238" y="66" class="svg-lbl-accent" text-anchor="middle">5</text>
        <text x="142" y="100" class="svg-lbl-muted" text-anchor="middle">Rank from Left + Rank from Right − 1 = N</text>
        <rect x="24" y="114" width="236" height="54" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="142" y="135" class="svg-lbl-accent" text-anchor="middle">Start with FIXED Anchor Clues!</text>
        <text x="142" y="154" class="svg-lbl-muted" text-anchor="middle">Chain "next to" / "between" blocks second</text>

        <line x1="280" y1="14" x2="280" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Circular Table Orientation</text>
        <circle cx="418" cy="86" r="46" fill="var(--primary)" opacity="0.08" stroke="var(--primary)" stroke-width="2.2"/>
        <circle cx="418" cy="40" r="9" fill="var(--red)"/><text x="418" y="29" class="svg-lbl-red" text-anchor="middle">A</text>
        <text x="352" y="76" class="svg-lbl-accent" text-anchor="middle">CW = Left*</text>
        <text x="484" y="76" class="svg-lbl-accent" text-anchor="middle">CCW = Right*</text>
        <text x="418" y="88" class="svg-lbl-muted" text-anchor="middle">*Facing</text>
        <text x="418" y="102" class="svg-lbl-muted" text-anchor="middle">CENTER</text>
        <rect x="298" y="140" width="240" height="32" rx="5" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="418" y="160" class="svg-lbl-red" text-anchor="middle">Facing OUTWARD ⇒ Swap Left &amp; Right!</text>
      </svg>`
    },

    'fig-iba-grouping-sched': {
      caption: 'Fig. IB3.1: Grouping Logic Rules (Contrapositive P → Q ≡ ¬Q → ¬P, Mutual Exclusion) & Scheduling Chains',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Grouping Contrapositive and Scheduling Rules">
        <rect x="22" y="24" width="248" height="142" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="146" y="46" class="svg-fig-sub" text-anchor="middle">(a) Grouping Symbol Shorthand</text>
        <text x="40" y="72" class="svg-lbl-accent">• If A, then B:    A → B   ≡   ¬B → ¬A</text>
        <text x="40" y="96" class="svg-lbl-red">• Neither / Nor:   A ↔ ¬B  (1 in, 1 out)</text>
        <text x="40" y="120" class="svg-lbl">• Together:        [A = B]  (block pair)</text>
        <text x="40" y="144" class="svg-lbl-muted">• Only if A, B:    B → A   (NOT A → B!)</text>

        <rect x="290" y="24" width="248" height="142" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="414" y="46" class="svg-fig-sub" text-anchor="middle">(b) Split / Chain Strategy</text>
        <rect x="314" y="64" width="60" height="28" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="344" y="82" class="svg-lbl-accent" text-anchor="middle">In Group</text>
        <text x="414" y="82" class="svg-lbl-red" text-anchor="middle">vs</text>
        <rect x="454" y="64" width="60" height="28" rx="4" class="svg-comp" stroke="var(--red)"/><text x="484" y="82" class="svg-lbl-red" text-anchor="middle">Out</text>
        <text x="414" y="114" class="svg-lbl" text-anchor="middle">Count Minimums FIRST (k In, n−k Out)</text>
        <text x="414" y="135" class="svg-lbl-muted" text-anchor="middle">Build contrapositive of EVERY rule</text>
        <text x="414" y="153" class="svg-lbl-muted" text-anchor="middle">Check floaters (unrestricted items) last</text>
      </svg>`
    },

    'fig-iba-cr-structure': {
      caption: 'Fig. IB4.1: Critical Reasoning Argument Anatomy (Premise + Hidden Assumption → Conclusion) & Negation Test',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Critical Reasoning Argument Anatomy">
        <rect x="24" y="34" width="144" height="58" rx="7" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="96" y="58" class="svg-fig-sub" text-anchor="middle">Premise(s)</text>
        <text x="96" y="76" class="svg-lbl-muted" text-anchor="middle">Facts / Evidence</text>

        <text x="184" y="68" class="svg-lbl-accent" text-anchor="middle">+</text>

        <rect x="200" y="34" width="156" height="58" rx="7" class="svg-tri-fill" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="278" y="58" class="svg-lbl-red" text-anchor="middle">Assumption (Gap)</text>
        <text x="278" y="76" class="svg-lbl-muted" text-anchor="middle">Unstated Necessary Link</text>

        <line x1="356" y1="63" x2="390" y2="63" class="svg-wire-accent" stroke-width="2.4"/>
        <polygon points="390,58 398,63 390,68" fill="var(--primary)"/>

        <rect x="398" y="34" width="138" height="58" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="467" y="58" class="svg-fig-sub" text-anchor="middle">Conclusion</text>
        <text x="467" y="76" class="svg-lbl-muted" text-anchor="middle">Author’s Main Claim</text>

        <rect x="24" y="108" width="164" height="60" rx="6" class="svg-comp" stroke="var(--red)"/>
        <text x="106" y="128" class="svg-lbl-red" text-anchor="middle">Negation Test</text>
        <text x="106" y="145" class="svg-lbl-muted" text-anchor="middle">Negate option → if</text>
        <text x="106" y="159" class="svg-lbl-muted" text-anchor="middle">conclusion breaks ⇒ ANS!</text>

        <rect x="198" y="108" width="164" height="60" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="280" y="128" class="svg-lbl-accent" text-anchor="middle">Weaken Attack</text>
        <text x="280" y="145" class="svg-lbl-muted" text-anchor="middle">Alt cause • Reverse cause</text>
        <text x="280" y="159" class="svg-lbl-muted" text-anchor="middle">Biased sample • No baseline</text>

        <rect x="372" y="108" width="164" height="60" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="454" y="128" class="svg-lbl-accent" text-anchor="middle">Strengthen</text>
        <text x="454" y="145" class="svg-lbl-muted" text-anchor="middle">Eliminate alt cause</text>
        <text x="454" y="159" class="svg-lbl-muted" text-anchor="middle">Add control group / data</text>
      </svg>`
    },

    'fig-iba-logic-syllogism': {
      caption: 'Fig. IB6.1: Categorical Syllogism Venn Diagrams (All A are B + Some B are C ≠ Some A are C!) & Propositional Logic',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Syllogism Venn Diagram and Propositional Logic">
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">(a) Classic "All + Some" Trap</text>
        <circle cx="110" cy="86" r="46" fill="var(--primary)" opacity="0.12" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="96" cy="86" r="24" fill="var(--primary)" opacity="0.24" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="176" cy="86" r="34" fill="var(--red)" opacity="0.18" stroke="var(--red)" stroke-width="2"/>
        <text x="96" y="90" class="svg-lbl-accent" text-anchor="middle">A</text>
        <text x="132" y="64" class="svg-lbl-accent" text-anchor="middle">B</text>
        <text x="184" y="90" class="svg-lbl-red" text-anchor="middle">C</text>
        <text x="148" y="152" class="svg-lbl-red" text-anchor="middle">No definite A–C link!</text>
        <text x="148" y="168" class="svg-lbl-muted" text-anchor="middle">Minimum-overlap Venn defeats false traps</text>

        <line x1="278" y1="14" x2="278" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Formal Logic Equivalences</text>
        <rect x="296" y="30" width="244" height="138" rx="7" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="312" y="54" class="svg-lbl-accent">• P only if Q      ≡   P → Q</text>
        <text x="312" y="76" class="svg-lbl-accent">• P unless Q       ≡   ¬Q → P</text>
        <text x="312" y="98" class="svg-lbl-red">• Contrapositive:  P → Q ≡ ¬Q → ¬P</text>
        <text x="312" y="120" class="svg-lbl">• ¬(P ∧ Q)         ≡   ¬P ∨ ¬Q</text>
        <text x="312" y="142" class="svg-lbl">• ¬(P ∨ Q)         ≡   ¬P ∧ ¬Q</text>
        <text x="312" y="160" class="svg-lbl-muted">Converse (Q→P) is NOT always valid!</text>
      </svg>`
    },

    'fig-iba-blood-direction': {
      caption: 'Fig. IB7.1: 8-Point Compass Direction & Pythagoras Distance + Family Tree Blood-Relation Notations (□ Male, ○ Female)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Compass Direction Sense and Blood Relation Tree">
        <!-- Compass -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) Compass &amp; Shadow Rule</text>
        <line x1="140" y1="36" x2="140" y2="136" class="svg-wire-accent" stroke-width="2"/>
        <line x1="88" y1="86" x2="192" y2="86" class="svg-wire-accent" stroke-width="2"/>
        <line x1="104" y1="50" x2="176" y2="122" class="svg-wire" stroke-dasharray="3 2"/>
        <line x1="176" y1="50" x2="104" y2="122" class="svg-wire" stroke-dasharray="3 2"/>
        <text x="140" y="32" class="svg-lbl-red" text-anchor="middle">N</text>
        <text x="140" y="149" class="svg-lbl-accent" text-anchor="middle">S</text>
        <text x="200" y="90" class="svg-lbl-accent">E</text>
        <text x="76" y="90" class="svg-lbl-accent" text-anchor="end">W</text>
        <text x="184" y="48" class="svg-lbl-muted">NE</text><text x="90" y="48" class="svg-lbl-muted" text-anchor="end">NW</text>
        <text x="140" y="168" class="svg-lbl-muted" text-anchor="middle">Morning shadow → W | Evening shadow → E</text>

        <line x1="274" y1="14" x2="274" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Family Tree -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Family Tree Shorthand</text>
        <rect x="348" y="36" width="38" height="32" rx="3" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/><text x="367" y="57" class="svg-lbl-accent" text-anchor="middle">□ M</text>
        <line x1="386" y1="49" x2="438" y2="49" stroke="var(--red)" stroke-width="1.6"/>
        <line x1="386" y1="55" x2="438" y2="55" stroke="var(--red)" stroke-width="1.6"/>
        <circle cx="458" cy="52" r="18" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/><text x="458" y="57" class="svg-lbl-red" text-anchor="middle">○ F</text>
        <line x1="412" y1="55" x2="412" y2="92" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="368" y1="92" x2="458" y2="92" class="svg-wire-accent" stroke-width="1.8"/>
        <rect x="350" y="100" width="36" height="28" rx="3" class="svg-tri-fill" stroke="var(--primary)"/><text x="368" y="118" class="svg-lbl" text-anchor="middle">Son</text>
        <circle cx="458" cy="114" r="16" class="svg-comp" stroke="var(--red)"/><text x="458" y="118" class="svg-lbl" text-anchor="middle">Dau</text>
        <text x="418" y="152" class="svg-lbl-accent" text-anchor="middle">═ Married  •  ─ Sibling  •  │ Next Gen</text>
        <text x="418" y="168" class="svg-lbl-muted" text-anchor="middle">Reverse A↔Z sum = 27 (e.g. C=3, X=24)</text>
      </svg>`
    },

    'fig-iba-clock-calendar': {
      caption: 'Fig. IB8.1: Clock Hand Angle (θ = ∣30H − 5.5M∣) & Calendar Century Odd-Days (400-Yr = 0 Odd Days)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Clock Angle Formula and Calendar Odd Days">
        <!-- Clock -->
        <text x="140" y="18" class="svg-fig-sub" text-anchor="middle">(a) Clock Angle Formula</text>
        <circle cx="140" cy="84" r="48" class="svg-comp" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="140" y="50" class="svg-lbl-muted" text-anchor="middle">12</text>
        <text x="178" y="88" class="svg-lbl-muted" text-anchor="middle">3</text>
        <text x="140" y="124" class="svg-lbl-muted" text-anchor="middle">6</text>
        <text x="102" y="88" class="svg-lbl-muted" text-anchor="middle">9</text>
        <line x1="140" y1="84" x2="140" y2="54" stroke="var(--red)" stroke-width="2.6"/>
        <line x1="140" y1="84" x2="170" y2="92" class="svg-wire-accent" stroke-width="2.2"/>
        <text x="140" y="150" class="svg-lbl-red" text-anchor="middle">θ = ∣30H − 5.5M∣  (min(θ, 360°−θ))</text>
        <text x="140" y="168" class="svg-lbl-muted" text-anchor="middle">12h: 11×0° • 11×180° • 22×90°</text>

        <line x1="274" y1="14" x2="274" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <!-- Calendar Odd Days -->
        <text x="418" y="18" class="svg-fig-sub" text-anchor="middle">(b) Century Odd Days</text>
        <rect x="296" y="30" width="114" height="36" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="353" y="52" class="svg-lbl-accent" text-anchor="middle">100 yrs = 5 odd</text>
        <rect x="424" y="30" width="114" height="36" rx="5" class="svg-comp" stroke="var(--primary)"/><text x="481" y="52" class="svg-lbl" text-anchor="middle">200 yrs = 3 odd</text>
        <rect x="296" y="74" width="114" height="36" rx="5" class="svg-comp" stroke="var(--red)"/><text x="353" y="96" class="svg-lbl-red" text-anchor="middle">300 yrs = 1 odd</text>
        <rect x="424" y="74" width="114" height="36" rx="5" class="svg-tri-fill" stroke="var(--red)"/><text x="481" y="96" class="svg-lbl-red" text-anchor="middle">400 yrs = 0 odd</text>

        <rect x="296" y="120" width="242" height="48" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="417" y="140" class="svg-lbl-accent" text-anchor="middle">Painted Cube (n×n×n):</text>
        <text x="417" y="157" class="svg-lbl-muted" text-anchor="middle">3-face=8 • 2=12(n−2) • 1=6(n−2)² • 0=(n−2)³</text>
      </svg>`
    },

    'fig-iba-rc-sc-map': {
      caption: 'Fig. IB9.1: GMAT/IBA Sentence Correction 5-Error Checklist & Reading Comprehension Passage Map',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Sentence Correction Checklist and Reading Comprehension Map">
        <rect x="22" y="24" width="248" height="142" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="146" y="46" class="svg-fig-sub" text-anchor="middle">(a) SC 5-Point Scan Order</text>
        <text x="40" y="72" class="svg-lbl-accent">1. Subject–Verb Agreement (SVA)</text>
        <text x="40" y="94" class="svg-lbl">2. Modifiers (No Dangling Opening!)</text>
        <text x="40" y="116" class="svg-lbl-red">3. Parallelism (not only X but also Y)</text>
        <text x="40" y="138" class="svg-lbl">4. Pronoun Clarity &amp; Tense</text>
        <text x="40" y="158" class="svg-lbl-muted">5. Comparisons (like vs as, that of)</text>

        <rect x="290" y="24" width="248" height="142" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="414" y="46" class="svg-fig-sub" text-anchor="middle">(b) RC Active Passage Map</text>
        <rect x="308" y="60" width="212" height="24" rx="4" class="svg-tri-fill" stroke="var(--primary)"/><text x="414" y="76" class="svg-lbl-accent" text-anchor="middle">¶1: Topic + Author’s Thesis/View</text>
        <rect x="308" y="90" width="212" height="24" rx="4" class="svg-comp" stroke="var(--primary)"/><text x="414" y="106" class="svg-lbl" text-anchor="middle">¶2–3: Evidence / Contrast Pivot</text>
        <rect x="308" y="120" width="212" height="24" rx="4" class="svg-tri-fill" stroke="var(--red)"/><text x="414" y="136" class="svg-lbl-red" text-anchor="middle">¶4: Conclusion &amp; Tone (Measured!)</text>
        <text x="414" y="159" class="svg-lbl-muted" text-anchor="middle">Eliminate extreme ("always/never") traps</text>
      </svg>`
    },

    // =========================================================================
    // BANK & IBA BOOK 3 (25TH & FINAL BOOK): BANKING & FINANCE (8 SVGs)
    // =========================================================================
    'fig-bf-financial-sys': {
      caption: 'Fig. BF1.1: Bangladesh Financial System & 4 Core Regulators (Bangladesh Bank, BSEC, IDRA & MRA)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Bangladesh Financial System and Regulators">
        <rect x="170" y="14" width="220" height="32" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="280" y="34" class="svg-fig-sub" text-anchor="middle">Bangladesh Financial System</text>

        <line x1="280" y1="46" x2="280" y2="62" class="svg-wire"/>
        <line x1="76" y1="62" x2="484" y2="62" class="svg-wire"/>
        <line x1="76" y1="62" x2="76" y2="76" class="svg-wire"/>
        <line x1="212" y1="62" x2="212" y2="76" class="svg-wire"/>
        <line x1="348" y1="62" x2="348" y2="76" class="svg-wire"/>
        <line x1="484" y1="62" x2="484" y2="76" class="svg-wire"/>

        <rect x="14" y="76" width="124" height="72" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="76" y="96" class="svg-lbl-accent" text-anchor="middle">Bangladesh Bank</text>
        <text x="76" y="112" class="svg-lbl-muted" text-anchor="middle">Banks, NBFIs, MFS</text>
        <text x="76" y="126" class="svg-lbl-muted" text-anchor="middle">FX, Money Market</text>
        <text x="76" y="140" class="svg-lbl-red" text-anchor="middle">BB Order 1972</text>

        <rect x="150" y="76" width="124" height="72" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="212" y="96" class="svg-lbl-red" text-anchor="middle">BSEC</text>
        <text x="212" y="112" class="svg-lbl-muted" text-anchor="middle">Capital Market</text>
        <text x="212" y="126" class="svg-lbl-muted" text-anchor="middle">DSE • CSE • CDBL</text>
        <text x="212" y="140" class="svg-lbl-muted" text-anchor="middle">Est. 1993</text>

        <rect x="286" y="76" width="124" height="72" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="348" y="96" class="svg-lbl-accent" text-anchor="middle">IDRA</text>
        <text x="348" y="112" class="svg-lbl-muted" text-anchor="middle">Life &amp; Non-Life</text>
        <text x="348" y="126" class="svg-lbl-muted" text-anchor="middle">Insurance Cos.</text>
        <text x="348" y="140" class="svg-lbl-muted" text-anchor="middle">Act 2010</text>

        <rect x="422" y="76" width="124" height="72" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="484" y="96" class="svg-lbl-accent" text-anchor="middle">MRA</text>
        <text x="484" y="112" class="svg-lbl-muted" text-anchor="middle">Microfinance</text>
        <text x="484" y="126" class="svg-lbl-muted" text-anchor="middle">(NGO-MFIs)</text>
        <text x="484" y="140" class="svg-lbl-muted" text-anchor="middle">Act 2006</text>

        <text x="280" y="172" class="svg-lbl-muted" text-anchor="middle">Scheduled Banks: SOCBs • PCBs (Conv + Islamic) • FCBs • Specialized Banks (SBs)</text>
      </svg>`
    },

    'fig-bf-monetary-irc': {
      caption: 'Fig. BF2.1: Bangladesh Bank Interest Rate Corridor (SDF Floor → Policy Repo → SLF Ceiling) & Monetary Policy Tools',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Interest Rate Corridor and Monetary Policy Tools">
        <text x="155" y="18" class="svg-fig-sub" text-anchor="middle">(a) Interest Rate Corridor (IRC)</text>
        <!-- Vertical band -->
        <line x1="60" y1="36" x2="256" y2="36" stroke="var(--red)" stroke-width="2.6"/>
        <text x="158" y="31" class="svg-lbl-red" text-anchor="middle">SLF Ceiling (Upper Bound)</text>

        <line x1="60" y1="84" x2="256" y2="84" stroke="var(--primary)" stroke-width="2.6" stroke-dasharray="6 3"/>
        <text x="158" y="78" class="svg-lbl-accent" text-anchor="middle">Policy Rate (Repo — Target)</text>

        <!-- Call money wave -->
        <path d="M 66 94 Q 100 66 135 88 T 205 78 T 250 92" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <text x="158" y="109" class="svg-lbl-muted" text-anchor="middle">Interbank Call Money Rate</text>

        <line x1="60" y1="132" x2="256" y2="132" stroke="var(--primary)" stroke-width="2.6"/>
        <text x="158" y="148" class="svg-lbl-accent" text-anchor="middle">SDF Floor (Reverse Repo Lower)</text>
        <text x="158" y="168" class="svg-lbl-muted" text-anchor="middle">Check latest BB MPS for live bps!</text>

        <line x1="282" y1="14" x2="282" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) Quantitative vs Qualitative</text>
        <rect x="300" y="30" width="238" height="72" rx="6" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="419" y="49" class="svg-lbl-accent" text-anchor="middle">Quantitative (General)</text>
        <text x="419" y="67" class="svg-lbl" text-anchor="middle">• CRR (Cash at BB) &amp; SLR (Liquid)</text>
        <text x="419" y="83" class="svg-lbl" text-anchor="middle">• Repo / SDF / SLF / Bank Rate</text>
        <text x="419" y="97" class="svg-lbl-muted" text-anchor="middle">• Open Market Operations (OMO)</text>

        <rect x="300" y="110" width="238" height="58" rx="6" class="svg-comp" stroke="var(--red)"/>
        <text x="419" y="129" class="svg-lbl-red" text-anchor="middle">Qualitative (Selective)</text>
        <text x="419" y="147" class="svg-lbl-muted" text-anchor="middle">Margin Req • Credit Rationing</text>
        <text x="419" y="161" class="svg-lbl-muted" text-anchor="middle">Moral Suasion • Direct Action</text>
      </svg>`
    },

    'fig-bf-lc-trade': {
      caption: 'Fig. BF4.1: Documentary Letter of Credit (UCP 600) 4-Party Flow & Incoterms 2020 Risk Transfer',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Letter of Credit Four Party Flow">
        <rect x="20" y="28" width="110" height="44" rx="6" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="75" y="48" class="svg-lbl-accent" text-anchor="middle">Importer</text>
        <text x="75" y="62" class="svg-lbl-muted" text-anchor="middle">(Applicant)</text>

        <rect x="430" y="28" width="110" height="44" rx="6" class="svg-tri-fill" stroke="var(--red)" stroke-width="1.8"/>
        <text x="485" y="48" class="svg-lbl-red" text-anchor="middle">Exporter</text>
        <text x="485" y="62" class="svg-lbl-muted" text-anchor="middle">(Beneficiary)</text>

        <line x1="130" y1="44" x2="430" y2="44" class="svg-wire" stroke-dasharray="5 3"/>
        <text x="280" y="38" class="svg-lbl-muted" text-anchor="middle">1. Sales Contract &amp; Shipment (Bill of Lading)</text>

        <rect x="20" y="102" width="142" height="44" rx="6" class="svg-comp" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="91" y="122" class="svg-lbl-accent" text-anchor="middle">Issuing Bank</text>
        <text x="91" y="136" class="svg-lbl-muted" text-anchor="middle">(Buyer’s Bank)</text>

        <rect x="398" y="102" width="142" height="44" rx="6" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="469" y="122" class="svg-lbl-red" text-anchor="middle">Advising / Confirm</text>
        <text x="469" y="136" class="svg-lbl-muted" text-anchor="middle">(Seller’s Bank)</text>

        <line x1="75" y1="72" x2="75" y2="102" class="svg-wire-accent" stroke-width="1.8"/>
        <line x1="485" y1="72" x2="485" y2="102" stroke="var(--red)" stroke-width="1.8"/>
        <line x1="162" y1="118" x2="398" y2="118" class="svg-wire-accent" stroke-width="2"/>
        <text x="280" y="112" class="svg-lbl-accent" text-anchor="middle">2. LC via SWIFT MT700</text>
        <line x1="398" y1="134" x2="162" y2="134" stroke="var(--red)" stroke-width="2"/>
        <text x="280" y="149" class="svg-lbl-red" text-anchor="middle">3. Docs (B/L, Inv, COO) ⇄ Payment</text>

        <text x="280" y="174" class="svg-lbl-muted" text-anchor="middle">UCP 600: Banks deal in DOCUMENTS only, not goods!  •  Incoterms: EXW → FOB → CFR → CIF → DDP</text>
      </svg>`
    },

    'fig-bf-basel-camels': {
      caption: 'Fig. BF5.1: Basel III Capital Stack (CRAR 10% + CCB 2.5% = 12.5%, LCR ≥ 100%, NSFR > 100%) & CAMELS Rating',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Basel III Capital Stack and CAMELS">
        <text x="150" y="18" class="svg-fig-sub" text-anchor="middle">(a) Basel III Capital Stack (BD / RWA)</text>
        <rect x="44" y="30" width="212" height="28" rx="4" class="svg-comp" stroke="var(--red)" stroke-width="1.8"/>
        <text x="150" y="48" class="svg-lbl-red" text-anchor="middle">CCB Buffer: +2.5% (Total 12.5%)</text>
        <rect x="44" y="62" width="212" height="28" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="150" y="80" class="svg-lbl-accent" text-anchor="middle">Tier-2 Capital: up to 4.0%</text>
        <rect x="44" y="94" width="212" height="26" rx="4" class="svg-comp" stroke="var(--primary)"/>
        <text x="150" y="111" class="svg-lbl" text-anchor="middle">AT1 (Tier-1 Min Total = 6.0%)</text>
        <rect x="44" y="124" width="212" height="32" rx="4" class="svg-tri-fill" stroke="var(--primary)" stroke-width="2"/>
        <text x="150" y="144" class="svg-lbl-accent" text-anchor="middle">CET1 Core Equity: Min 4.5%</text>
        <text x="150" y="174" class="svg-lbl-muted" text-anchor="middle">LCR ≥ 100% (30d)  •  NSFR &gt; 100% (1yr)</text>

        <line x1="280" y1="14" x2="280" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) CAMELS Rating (1 = Best, 5 = Worst)</text>
        <rect x="300" y="30" width="238" height="106" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="318" y="50" class="svg-lbl-accent">C — Capital Adequacy (CRAR)</text>
        <text x="318" y="67" class="svg-lbl-red">A — Asset Quality (NPL Ratio)</text>
        <text x="318" y="84" class="svg-lbl">M — Management Efficiency</text>
        <text x="318" y="101" class="svg-lbl">E — Earnings (ROA, ROE, NIM)</text>
        <text x="318" y="118" class="svg-lbl-accent">L — Liquidity (ADR, LCR, NSFR)</text>
        <text x="318" y="132" class="svg-lbl-muted">S — Sensitivity to Market Risk</text>
        <rect x="300" y="144" width="238" height="26" rx="5" class="svg-tri-fill" stroke="var(--red)"/>
        <text x="419" y="161" class="svg-lbl-red" text-anchor="middle">NPL = SS + DF + BL (excludes SMA)</text>
      </svg>`
    },

    'fig-bf-money-mult': {
      caption: 'Fig. BF3.1: Fractional Reserve Money Multiplier (m = 1 / CRR) & Commercial Bank Balance Sheet Identity',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Money Multiplier and Commercial Bank Balance Sheet">
        <!-- Multiplier chain -->
        <text x="150" y="18" class="svg-fig-sub" text-anchor="middle">(a) Credit Creation (e.g. CRR = 10%)</text>
        <rect x="24" y="34" width="76" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="62" y="54" class="svg-lbl-accent" text-anchor="middle">Dep 1000</text>
        <line x1="100" y1="50" x2="118" y2="50" class="svg-wire-accent"/>
        <rect x="118" y="34" width="72" height="32" rx="5" class="svg-comp" stroke="var(--red)"/><text x="154" y="54" class="svg-lbl-red" text-anchor="middle">Res 100</text>
        <line x1="190" y1="50" x2="206" y2="50" class="svg-wire-accent"/>
        <rect x="206" y="34" width="66" height="32" rx="5" class="svg-tri-fill" stroke="var(--primary)"/><text x="239" y="54" class="svg-lbl-accent" text-anchor="middle">Loan 900</text>

        <rect x="24" y="82" width="248" height="84" rx="6" class="svg-comp" stroke="var(--primary)"/>
        <text x="148" y="106" class="svg-lbl-accent" text-anchor="middle">Simple Multiplier: m = 1 / CRR</text>
        <text x="148" y="128" class="svg-lbl-red" text-anchor="middle">Total Deposits = 1000 × (1 / 0.10) = 10,000</text>
        <text x="148" y="150" class="svg-lbl-muted" text-anchor="middle">With cash drain c: m = (1 + c) / (CRR + c)</text>

        <line x1="286" y1="14" x2="286" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) Bank Balance Sheet</text>
        <rect x="302" y="34" width="114" height="106" rx="5" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="359" y="52" class="svg-lbl-accent" text-anchor="middle">ASSETS</text>
        <text x="359" y="72" class="svg-lbl-muted" text-anchor="middle">• Cash / CRR</text>
        <text x="359" y="90" class="svg-lbl-muted" text-anchor="middle">• T-Bills (SLR)</text>
        <text x="359" y="108" class="svg-lbl-red" text-anchor="middle">• Loans &amp; Adv.</text>
        <text x="359" y="126" class="svg-lbl-muted" text-anchor="middle">• Fixed Assets</text>

        <rect x="422" y="34" width="118" height="106" rx="5" class="svg-comp" stroke="var(--red)"/>
        <text x="481" y="52" class="svg-lbl-red" text-anchor="middle">LIAB. + EQUITY</text>
        <text x="481" y="72" class="svg-lbl-muted" text-anchor="middle">• Deposits (CASA)</text>
        <text x="481" y="90" class="svg-lbl-muted" text-anchor="middle">• Term / FDR</text>
        <text x="481" y="108" class="svg-lbl-muted" text-anchor="middle">• Borrowings</text>
        <text x="481" y="126" class="svg-lbl-accent" text-anchor="middle">• Equity / Capital</text>

        <text x="422" y="162" class="svg-lbl-accent" text-anchor="middle">Deposits = Bank’s LIABILITY | Loans = ASSET</text>
      </svg>`
    },

    'fig-bf-capital-bond': {
      caption: 'Fig. BF6.1: Inverse Bond Price–Yield Curve (Discount vs Par vs Premium) & Money Market vs Capital Market',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Bond Price Yield Inverse Curve">
        <text x="148" y="18" class="svg-fig-sub" text-anchor="middle">(a) Bond Price vs Yield (Inverse!)</text>
        <line x1="48" y1="146" x2="256" y2="146" class="svg-wire" stroke-width="1.8"/>
        <line x1="48" y1="30" x2="48" y2="146" class="svg-wire" stroke-width="1.8"/>
        <text x="260" y="150" class="svg-lbl-muted">YTM</text>
        <text x="42" y="34" class="svg-lbl-muted" text-anchor="end">Price</text>
        <!-- Convex curve -->
        <path d="M 60 40 Q 112 96 248 134" fill="none" stroke="var(--red)" stroke-width="2.6"/>
        <circle cx="122" cy="88" r="4.5" fill="var(--primary)"/>
        <text x="132" y="84" class="svg-lbl-accent">Par (YTM=C%)</text>
        <text x="64" y="36" class="svg-lbl-red">Premium</text>
        <text x="184" y="126" class="svg-lbl-muted">Discount</text>
        <text x="150" y="172" class="svg-lbl-muted" text-anchor="middle">Rate ↑ ⇒ Bond Price ↓ (Convexity)</text>

        <line x1="282" y1="14" x2="282" y2="178" class="svg-wire" stroke-dasharray="4 3" opacity="0.5"/>

        <text x="422" y="18" class="svg-fig-sub" text-anchor="middle">(b) Key Valuation Formulas</text>
        <rect x="298" y="30" width="242" height="138" rx="7" class="svg-tri-fill" stroke="var(--primary)"/>
        <text x="312" y="54" class="svg-lbl-accent">• Money Mkt (&lt;1 yr): T-Bill, Call, Repo</text>
        <text x="312" y="75" class="svg-lbl-red">• Capital Mkt (&gt;1 yr): Stock, Bond, IPO</text>
        <text x="312" y="97" class="svg-lbl">• CAPM: E(R) = R_f + β(R_m − R_f)</text>
        <text x="312" y="119" class="svg-lbl">• Current Yield = Coupon / Price</text>
        <text x="312" y="141" class="svg-lbl-accent">• P/E Ratio = Price / EPS</text>
        <text x="312" y="160" class="svg-lbl-muted">NPV &gt; 0 ⇒ Accept Project</text>
      </svg>`
    },

    'fig-bf-macro-bop': {
      caption: 'Fig. BF7.1: Macro GDP Expenditure Identity (Y = C + I + G + (X − M)), Fisher Equation & Balance of Payments Structure',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="GDP Identity and Balance of Payments">
        <rect x="20" y="24" width="248" height="142" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="144" y="46" class="svg-fig-sub" text-anchor="middle">(a) GDP &amp; Inflation Equations</text>
        <text x="144" y="72" class="svg-lbl-accent" text-anchor="middle">GDP = C + I + G + (X − M)</text>
        <text x="144" y="96" class="svg-lbl" text-anchor="middle">GNP = GDP + NFIA (Remittances)</text>
        <text x="144" y="120" class="svg-lbl-red" text-anchor="middle">Deflator = (Nom / Real GDP) × 100</text>
        <text x="144" y="144" class="svg-lbl-muted" text-anchor="middle">Fisher: Real r ≈ Nominal i − Inflation π</text>

        <rect x="292" y="24" width="248" height="142" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="416" y="46" class="svg-fig-sub" text-anchor="middle">(b) Balance of Payments (BoP)</text>
        <text x="310" y="72" class="svg-lbl-accent">1. Current Account: Trade + Remit.</text>
        <text x="310" y="96" class="svg-lbl">2. Capital Account: Grants / Transfers</text>
        <text x="310" y="120" class="svg-lbl-red">3. Financial Account: FDI, Loans, Port.</text>
        <text x="310" y="144" class="svg-lbl-muted">CA + KA + FA + ΔReserves = 0</text>
        <text x="310" y="159" class="svg-lbl-muted">BD LDC Graduation: Nov 2026</text>
      </svg>`
    },

    'fig-bf-islamic-fintech': {
      caption: 'Fig. BF8.1: Islamic Finance Modes (Riba-Free Asset-Backed) & Bangladesh National Payment Rails (BACH / RTGS / NPSB / MFS)',
      svg: `<svg viewBox="0 0 560 185" class="eee-svg" role="img" aria-label="Islamic Banking Modes and Payment Rails">
        <rect x="20" y="24" width="248" height="142" rx="7" class="svg-tri-fill" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="144" y="45" class="svg-fig-sub" text-anchor="middle">(a) Islamic Banking Core Modes</text>
        <text x="38" y="68" class="svg-lbl-accent">• Mudaraba: Capital + Skill (PLS)</text>
        <text x="38" y="88" class="svg-lbl-accent">• Musharaka: Joint Equity &amp; Risk</text>
        <text x="38" y="108" class="svg-lbl">• Murabaha: Cost + Disclosed Markup</text>
        <text x="38" y="128" class="svg-lbl">• Ijara: Lease  •  Sukuk: Asset Bond</text>
        <text x="38" y="148" class="svg-lbl-red">Zero Riba • No Gharar • No Maysir</text>

        <rect x="292" y="24" width="248" height="142" rx="7" class="svg-comp" stroke="var(--red)" stroke-width="1.6"/>
        <text x="416" y="45" class="svg-fig-sub" text-anchor="middle">(b) Payment Rails &amp; AML / BFIU</text>
        <text x="310" y="68" class="svg-lbl-accent">• BACH: BACPS (Cheque) + BEFTN</text>
        <text x="310" y="88" class="svg-lbl-red">• BD-RTGS: Large Real-Time (≥1L)</text>
        <text x="310" y="108" class="svg-lbl">• NPSB: Interbank ATM/POS/Card</text>
        <text x="310" y="128" class="svg-lbl">• BanglaQR • MFS • SWIFT (Cross)</text>
        <text x="310" y="148" class="svg-lbl-muted">AML: Placement→Layering→Integration</text>
      </svg>`
    }
  };

  window.EEEDiagrams = {
    getSvg: (id) => DIAGRAMS[id] || null,
    listIds: () => Object.keys(DIAGRAMS)
  };
})();
