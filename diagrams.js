(function () {
  'use strict';

  const WRAP = (title, body, extraHtml) => `
    <div class="svg-diagram-box">
      <div class="svg-diagram-cap">⚙️ ${title} <span class="diag-live-pill">LIVE</span></div>
      <svg viewBox="0 0 360 198" xmlns="http://www.w3.org/2000/svg" class="eng-svg">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
          </marker>
        </defs>
        ${body}
      </svg>
      ${extraHtml || ''}
      <div class="diag-tip-bar" data-diag-tip style="display:none;"></div>
    </div>`;

  const HOT = (cx, cy, tip, label, fill) => `
    <g class="diag-hotspot" data-tip="${tip.replace(/"/g, '&quot;')}" style="cursor:pointer;">
      <circle cx="${cx}" cy="${cy}" r="11" fill="${fill || '#dc2626'}" opacity="0.22" class="svg-pulse"/>
      <circle cx="${cx}" cy="${cy}" r="5.5" fill="${fill || '#dc2626'}" stroke="#fff" stroke-width="1.6"/>
      ${label ? `<text x="${cx}" y="${cy - 10}" text-anchor="middle" font-size="8.8" font-weight="bold" fill="${fill || '#dc2626'}">${label}</text>` : ''}
    </g>`;

  const DIAGRAMS = {
    rankine: () => WRAP('Animated Rankine Cycle (Tap Points to Inspect)', `
      <rect x="14" y="24" width="66" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="47" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">BOILER</text>
      <polygon points="118,22 164,14 164,64 118,56" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="141" y="43" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">TURBINE</text>
      <rect x="104" y="132" width="70" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="139" y="152" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#075985">CONDENSER</text>
      <circle cx="47" cy="148" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="47" y="152" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">PUMP</text>
      <!-- Animated Steam & Water Flow -->
      <g stroke="#2563eb" stroke-width="2.4" fill="none" stroke-dasharray="6 5" class="svg-flow">
        <path d="M 80 40 L 116 40"/>
        <path d="M 141 62 L 141 130"/>
        <path d="M 104 148 L 66 148"/>
        <path d="M 47 130 L 47 60"/>
      </g>
      <!-- Right T-s Diagram -->
      <line x1="205" y1="168" x2="345" y2="168" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="205" y1="168" x2="205" y2="20" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="196" y="26" font-size="11" font-weight="bold" fill="currentColor">T</text>
      <text x="342" y="182" font-size="11" font-weight="bold" fill="currentColor">s</text>
      <path d="M 222 156 Q 272 28 326 156" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 232 142 L 232 126 L 252 68 L 296 68 L 314 38 L 314 142 Z" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.2"/>
      ${HOT(314, 38, 'Point 1 (Turbine Inlet): Superheated Steam — Max T & h1! Boiler Pressure badhane se Efficiency badhti hai.', '1 (Max T)', '#dc2626')}
      ${HOT(314, 142, 'Point 2 (Condenser Inlet): 1-2 Isentropic Expansion (s = C). Condenser pressure ghatane se Wnet aur η badhti hai!', '2', '#2563eb')}
      ${HOT(232, 142, 'Point 3 (Pump Inlet): Saturated Liquid (x=0). Yahan se Pump sirf paani compress karta hai, isliye Wp bahut kam hota hai!', '3', '#16a34a')}
    `, `<div class="diag-hint">👆 Red/Blue/Green dots par tap karke exam facts dekho</div>`),

    thermal_plant: () => WRAP('Live Thermal Power Plant (Flue Gas + Steam Flow)', `
      <rect x="12" y="20" width="76" height="36" rx="6" fill="#334155"/>
      <text x="50" y="36" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#fff">Coal Mill</text>
      <text x="50" y="49" text-anchor="middle" font-size="8.5" fill="#cbd5e1">Pulverizer</text>
      <rect x="114" y="18" width="90" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="159" y="36" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">BOILER +</text>
      <text x="159" y="50" text-anchor="middle" font-size="9" font-weight="bold" fill="#b45309">Superheater</text>
      <!-- Spinning Turbine Rotor -->
      <rect x="232" y="20" width="54" height="40" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <g class="svg-spin" style="transform-origin:259px 40px;">
        <line x1="259" y1="26" x2="259" y2="54" stroke="#1d4ed8" stroke-width="2.5"/>
        <line x1="245" y1="40" x2="273" y2="40" stroke="#1d4ed8" stroke-width="2.5"/>
      </g>
      <circle cx="326" cy="40" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="326" y="44" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">GEN⚡</text>
      <rect x="218" y="114" width="84" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="260" y="135" text-anchor="middle" font-size="10" font-weight="bold" fill="#075985">Condenser</text>
      <rect x="112" y="114" width="78" height="34" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="151" y="135" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#5b21b6">Economizer</text>
      <rect x="14" y="114" width="74" height="34" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="51" y="129" text-anchor="middle" font-size="9" font-weight="bold" fill="#991b1b">ESP +</text>
      <text x="51" y="141" text-anchor="middle" font-size="9" font-weight="bold" fill="#991b1b">Chimney</text>
      <g stroke="#ef4444" stroke-width="2.2" fill="none" stroke-dasharray="6 4" class="svg-flow">
        <path d="M 88 38 L 112 38"/>
        <path d="M 204 38 L 230 38"/>
        <path d="M 286 40 L 304 40"/>
        <path d="M 260 60 L 260 112"/>
        <path d="M 218 131 L 192 131"/>
        <path d="M 151 114 L 151 64"/>
        <path d="M 114 55 L 68 112"/>
      </g>
      ${HOT(51, 131, 'ESP (Electrostatic Precipitator): Flue gas se 99% Fly Ash (udne wali raakh) hatata hai — MPPGCL ka fixed MCQ!', '', '#dc2626')}
      ${HOT(260, 131, 'Condenser: Plant mein SABSE ZYADA Heat Loss (~50%) yahin hoti hai (latent heat rejection)!', '', '#0284c7')}
      <text x="180" y="176" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#0f766e">Flue Gas Order: Boiler → Superheater → Economizer → Air Preheater → ESP → Chimney</text>
    `, `<div class="diag-hint">👆 Red/Blue dots tap karo • Turbine live ghoom rahi hai!</div>`),

    boiler: () => WRAP('Fire-Tube vs Water-Tube Boiler (Live Heat Flow)', `
      <rect x="16" y="24" width="148" height="140" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="90" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">FIRE-TUBE (Cochran)</text>
      <rect x="30" y="64" width="120" height="16" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
      <rect x="30" y="92" width="120" height="16" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="34" y1="72" x2="146" y2="72" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="8 6" class="svg-flow"/>
      <line x1="34" y1="100" x2="146" y2="100" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="8 6" class="svg-flow"/>
      <text x="90" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#0c4a6e">Water Outside • P &lt; 25 bar</text>
      <text x="90" y="148" text-anchor="middle" font-size="8.8" fill="#475569">Cochran, Lancashire, Locomotive</text>

      <rect x="196" y="24" width="148" height="140" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#991b1b">WATER-TUBE (Babcock)</text>
      <rect x="210" y="64" width="120" height="16" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="210" y="92" width="120" height="16" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="214" y1="72" x2="326" y2="72" stroke="#1e3a8a" stroke-width="2.5" stroke-dasharray="8 6" class="svg-flow"/>
      <line x1="214" y1="100" x2="326" y2="100" stroke="#1e3a8a" stroke-width="2.5" stroke-dasharray="8 6" class="svg-flow"/>
      <text x="270" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#7f1d1d">Hot Gas Outside • High P</text>
      <text x="270" y="148" text-anchor="middle" font-size="8.8" fill="#475569">Babcock, Benson (No Drum!)</text>
    `),

    turbine_impulse_reaction: () => WRAP('Impulse (R=0) vs Parsons Reaction (R=0.5)', `
      <text x="90" y="20" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">IMPULSE (De-Laval)</text>
      <rect x="34" y="30" width="38" height="44" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>
      <text x="53" y="55" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Nozzle</text>
      <rect x="86" y="30" width="42" height="44" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="107" y="55" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">Moving</text>
      <line x1="20" y1="168" x2="165" y2="168" stroke="currentColor" stroke-width="1.5"/>
      <path d="M 26 98 L 72 152 L 145 152" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <path d="M 26 152 L 72 95 L 136 146" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" class="svg-flow"/>
      <text x="148" y="155" font-size="9" font-weight="bold" fill="#dc2626">P=Const</text>

      <text x="268" y="20" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">REACTION (Parsons R=0.5)</text>
      <rect x="210" y="30" width="38" height="44" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/>
      <text x="229" y="55" text-anchor="middle" font-size="9" font-weight="bold" fill="#065f46">Fixed</text>
      <rect x="262" y="30" width="42" height="44" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="283" y="55" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">Moving</text>
      <line x1="196" y1="168" x2="345" y2="168" stroke="currentColor" stroke-width="1.5"/>
      <path d="M 202 96 L 252 126 L 325 158" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <path d="M 202 148 L 248 106 L 315 144" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" class="svg-flow"/>
      <text x="295" y="164" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#dc2626">P drops in both!</text>
    `),

    condenser: () => WRAP('Surface Condenser & Hyperbolic Cooling Tower', `
      <rect x="24" y="36" width="138" height="96" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="93" y="55" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">SURFACE CONDENSER</text>
      <line x1="34" y1="74" x2="152" y2="74" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="8 5" class="svg-flow"/>
      <line x1="34" y1="92" x2="152" y2="92" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="8 5" class="svg-flow"/>
      <line x1="34" y1="110" x2="152" y2="110" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="8 5" class="svg-flow"/>
      <text x="93" y="126" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#075985">Steam &amp; Water DO NOT MIX</text>
      <path d="M 93 12 L 93 33" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr)"/>
      <text x="102" y="24" font-size="9" font-weight="bold" fill="#dc2626">Exhaust Steam</text>
      <path d="M 244 150 Q 262 95 252 38 L 312 38 Q 302 95 320 150 Z" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
      <text x="282" y="96" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e293b">COOLING</text>
      <text x="282" y="110" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e293b">TOWER</text>
      <path d="M 162 74 L 248 74" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow"/>
      <path d="M 248 110 L 165 110" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="6 4" class="svg-flow"/>
      <text x="180" y="176" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">Pure Condensate → Reused in Boiler (High Vacuum)</text>
    `),

    thermo_laws: () => WRAP('Heat Engine, Refrigerator & Heat Pump (2nd Law)', `
      <rect x="20" y="16" width="84" height="24" rx="4" fill="#fee2e2" stroke="#dc2626"/>
      <text x="62" y="32" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#991b1b">Source (T1)</text>
      <circle cx="62" cy="86" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="62" y="90" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">HE</text>
      <rect x="20" y="136" width="84" height="24" rx="4" fill="#dbeafe" stroke="#2563eb"/>
      <text x="62" y="152" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">Sink (T2)</text>
      <g stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3" class="svg-flow">
        <line x1="62" y1="40" x2="62" y2="62"/>
        <line x1="62" y1="108" x2="62" y2="133"/>
        <line x1="84" y1="86" x2="118" y2="86"/>
      </g>
      <text x="104" y="80" font-size="9" font-weight="bold" fill="#16a34a">W out</text>
      <text x="62" y="178" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1d4ed8">η = 1 - T2/T1 (Kelvin!)</text>

      <rect x="202" y="16" width="110" height="24" rx="4" fill="#fee2e2" stroke="#dc2626"/>
      <text x="257" y="32" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#991b1b">Hot Space (T1)</text>
      <circle cx="257" cy="86" r="24" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="257" y="89" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">R / HP</text>
      <rect x="202" y="136" width="110" height="24" rx="4" fill="#dbeafe" stroke="#2563eb"/>
      <text x="257" y="152" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">Cold Space (T2)</text>
      <g stroke="#059669" stroke-width="2" stroke-dasharray="5 3" class="svg-flow">
        <line x1="257" y1="136" x2="257" y2="112"/>
        <line x1="257" y1="62" x2="257" y2="42"/>
        <line x1="196" y1="86" x2="232" y2="86"/>
      </g>
      <text x="257" y="178" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#059669">(COP)HP = (COP)Ref + 1</text>
    `),

    carnot_otto_diesel: () => WRAP('Otto & Diesel P-V Cycles + Live Efficiency Slider!', `
      <line x1="24" y1="158" x2="162" y2="158" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="24" y1="158" x2="24" y2="24" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="15" y="30" font-size="10" font-weight="bold" fill="currentColor">P</text>
      <text x="158" y="172" font-size="10" font-weight="bold" fill="currentColor">V</text>
      <path d="M 52 95 L 52 40 Q 94 78 140 112 L 140 144 Q 90 132 52 95 Z" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2.2"/>
      <text x="95" y="182" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">OTTO (Petrol • V=C)</text>

      <line x1="200" y1="158" x2="342" y2="158" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="200" y1="158" x2="200" y2="24" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="191" y="30" font-size="10" font-weight="bold" fill="currentColor">P</text>
      <text x="338" y="172" font-size="10" font-weight="bold" fill="currentColor">V</text>
      <path d="M 228 54 L 268 54 Q 296 92 322 114 L 322 144 Q 268 130 228 54 Z" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="2.2"/>
      <text x="272" y="182" text-anchor="middle" font-size="10" font-weight="bold" fill="#059669">DIESEL (P=C Heat Add)</text>
    `, `
      <div class="otto-slider-box">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;color:#1e3a8a;">
          <span>🎛️ Live Otto Compression Ratio (r): <b data-otto-r>8</b></span>
          <span style="color:#059669;">η = <b data-otto-eta>56.5%</b></span>
        </div>
        <input type="range" min="4" max="14" step="0.5" value="8" class="otto-range" data-otto-slider />
      </div>
    `),

    fluid_types: () => WRAP('Newtonian & Non-Newtonian Fluids (Tap Curve Points)', `
      <line x1="48" y1="164" x2="334" y2="164" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="48" y1="164" x2="48" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="28" y="26" font-size="11" font-weight="bold" fill="currentColor">τ</text>
      <text x="308" y="180" font-size="10" font-weight="bold" fill="currentColor">du/dy</text>
      <line x1="48" y1="112" x2="210" y2="30" stroke="#7c3aed" stroke-width="2.2"/>
      <path d="M 48 164 Q 110 80 250 56" fill="none" stroke="#059669" stroke-width="2.2"/>
      <line x1="48" y1="164" x2="255" y2="86" stroke="#2563eb" stroke-width="2.6"/>
      <path d="M 48 164 Q 175 154 252 114" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      ${HOT(180, 46, 'Bingham Plastic (Toothpaste, Sewage Sludge): Pehle Yield Stress τ0 chahiye, tab behna shuru hoga!', 'Bingham', '#7c3aed')}
      ${HOT(220, 62, 'Pseudoplastic (Blood, Milk, Paint, n < 1): Shear-Thinning — jitna tez hilao utna patla!', 'Pseudoplastic', '#059669')}
      ${HOT(230, 96, 'Newtonian (Water, Air, Petrol, n = 1): τ = μ(du/dy) — seedhi line origin se!', 'Newtonian', '#2563eb')}
      ${HOT(230, 128, 'Dilatant (Quicksand, Starch, n > 1): Shear-Thickening — tez maarne par aur gaadha!', 'Dilatant', '#dc2626')}
    `, `<div class="diag-hint">👆 Kisi bhi coloured dot par tap karo example jaanne ke liye</div>`),

    bernoulli: () => WRAP('Live Flowing Venturimeter (Bernoulli Theorem)', `
      <path d="M 24 44 L 100 44 L 154 74 L 194 74 L 274 44 L 336 44" fill="none" stroke="#1e293b" stroke-width="2.5"/>
      <path d="M 24 134 L 100 134 L 154 104 L 194 104 L 274 134 L 336 134" fill="none" stroke="#1e293b" stroke-width="2.5"/>
      <path d="M 24 46 L 100 46 L 154 76 L 194 76 L 274 46 L 336 46 L 336 132 L 274 132 L 194 102 L 154 102 L 100 132 L 24 132 Z" fill="rgba(14,165,233,0.18)"/>
      <line x1="30" y1="89" x2="330" y2="89" stroke="#0284c7" stroke-width="3" stroke-dasharray="10 6" class="svg-flow"/>
      <rect x="64" y="14" width="10" height="32" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="168" y="34" width="10" height="42" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
      ${HOT(173, 89, 'Throat: Area sabse kam ⇒ Velocity MAX (V2↑) aur Pressure MIN (P2↓)! Cavitation yahin ho sakta hai.', 'THROAT', '#dc2626')}
      <text x="69" y="11" text-anchor="middle" font-size="9" font-weight="bold" fill="#0369a1">P1 High</text>
      <text x="242" y="152" text-anchor="middle" font-size="9" fill="#475569">Diverging (5°–7°: No Separation)</text>
      <text x="180" y="178" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#1d4ed8">P/ρg + V²/2g + Z = Constant • Cd = 0.98</text>
    `),

    pumps: () => WRAP('Live Spinning Centrifugal Pump (Impeller & Volute)', `
      <circle cx="145" cy="96" r="56" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="145" cy="96" r="36" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
      <!-- Spinning Backward Curved Impeller -->
      <g class="svg-spin" style="transform-origin:145px 96px;">
        <path d="M 145 85 Q 162 72 175 84" fill="none" stroke="#1e3a8a" stroke-width="2.6"/>
        <path d="M 156 96 Q 168 112 156 126" fill="none" stroke="#1e3a8a" stroke-width="2.6"/>
        <path d="M 145 107 Q 128 120 115 108" fill="none" stroke="#1e3a8a" stroke-width="2.6"/>
        <path d="M 134 96 Q 122 80 134 66" fill="none" stroke="#1e3a8a" stroke-width="2.6"/>
        <circle cx="145" cy="96" r="10" fill="#1e3a8a"/>
      </g>
      <rect x="188" y="20" width="22" height="62" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
      <line x1="199" y1="74" x2="199" y2="24" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 4" class="svg-flow"/>
      <text x="278" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">Delivery (High P)</text>
      <text x="278" y="72" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#1e40af">Volute: KE → Pressure</text>
      <text x="278" y="92" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#059669">Priming zaroori hai!</text>
      <text x="278" y="112" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#b45309">Cavitation at Suction</text>
      <text x="278" y="132" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#7c3aed">Series=Head | Parallel=Q</text>
      ${HOT(145, 96, 'Impeller Eye (Suction): Yahan pressure sabse kam hota hai — isliye Cavitation yahin hota hai!', '', '#dc2626')}
    `),

    hydro_turbines: () => WRAP('Hydraulic Turbines: Pelton, Francis & Kaplan', `
      <rect x="12" y="22" width="104" height="150" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="64" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#92400e">PELTON</text>
      <g class="svg-spin" style="transform-origin:64px 78px;">
        <circle cx="64" cy="78" r="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <line x1="44" y1="78" x2="84" y2="78" stroke="#92400e" stroke-width="2"/>
        <line x1="64" y1="58" x2="64" y2="98" stroke="#92400e" stroke-width="2"/>
      </g>
      <line x1="18" y1="100" x2="62" y2="100" stroke="#0284c7" stroke-width="3" stroke-dasharray="6 4" class="svg-flow"/>
      <text x="64" y="124" text-anchor="middle" font-size="9" font-weight="bold" fill="#78350f">Impulse • Tangential</text>
      <text x="64" y="140" text-anchor="middle" font-size="9" fill="#92400e">High Head (&gt;250m)</text>
      <text x="64" y="156" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">Ns: 10 – 60</text>

      <rect x="128" y="22" width="104" height="150" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="180" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e40af">FRANCIS</text>
      <g class="svg-spin-slow" style="transform-origin:180px 78px;">
        <circle cx="180" cy="78" r="20" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6 3"/>
        <circle cx="180" cy="78" r="8" fill="#fff" stroke="#1d4ed8"/>
      </g>
      <text x="180" y="124" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">Reaction • Mixed</text>
      <text x="180" y="140" text-anchor="middle" font-size="9" fill="#1e40af">Med Head (60–250m)</text>
      <text x="180" y="156" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">Ns: 60 – 300</text>

      <rect x="244" y="22" width="104" height="150" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="296" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">KAPLAN</text>
      <g class="svg-spin" style="transform-origin:296px 78px;">
        <ellipse cx="282" cy="78" rx="14" ry="5" fill="#4ade80" stroke="#15803d"/>
        <ellipse cx="310" cy="78" rx="14" ry="5" fill="#4ade80" stroke="#15803d"/>
        <circle cx="296" cy="78" r="5" fill="#166534"/>
      </g>
      <text x="296" y="124" text-anchor="middle" font-size="9" font-weight="bold" fill="#14532d">Reaction • Axial</text>
      <text x="296" y="140" text-anchor="middle" font-size="9" fill="#166534">Low Head (&lt;60m)</text>
      <text x="296" y="156" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">Ns: 300 – 1000</text>
    `),

    stress_strain: () => WRAP('Mild Steel Stress-Strain Curve (Tap Points A–F!)', `
      <line x1="40" y1="166" x2="338" y2="166" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="40" y1="166" x2="40" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="20" y="28" font-size="11" font-weight="bold" fill="currentColor">σ</text>
      <text x="322" y="182" font-size="11" font-weight="bold" fill="currentColor">ε</text>
      <path d="M 40 166 L 86 92 L 95 78 L 106 88 L 136 88 Q 198 30 242 40 Q 276 48 302 82" fill="none" stroke="#2563eb" stroke-width="2.6"/>
      ${HOT(86, 92, 'Point A (Proportional Limit): Hooke\'s Law (σ = E·ε) THEEK yahin tak valid hai — Exam Trap Alert!', 'A', '#dc2626')}
      ${HOT(106, 88, 'Point C\' (Lower Yield): Ductile material ka FOS isi Yield Stress par design hota hai!', 'Yield', '#d97706')}
      ${HOT(242, 40, 'Point E (Ultimate σu): Max load jhelne ki shamta — iske baad Necking (patla hona) shuru!', 'Ultimate', '#dc2626')}
      ${HOT(302, 82, 'Point F (Fracture): Mild Steel 45° Cup & Cone toot' + "'" + 'ta hai! Brittle Cast Iron bina warning 90° par toot jata hai.', 'Fracture', '#7c3aed')}
    `, `<div class="diag-hint">👆 Points A, Yield, Ultimate & Fracture par tap karo!</div>`),

    sfd_bmd: () => WRAP('Simply Supported Beam — SFD & BMD (Center Load W)', `
      <line x1="44" y1="42" x2="316" y2="42" stroke="#1e293b" stroke-width="4"/>
      <polygon points="44,44 34,58 54,58" fill="#64748b"/>
      <polygon points="316,44 306,58 326,58" fill="#64748b"/>
      <line x1="180" y1="10" x2="180" y2="38" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr)"/>
      <text x="190" y="24" font-size="10.5" font-weight="bold" fill="#dc2626">W</text>
      <text x="16" y="96" font-size="9.5" font-weight="bold" fill="#0284c7">SFD</text>
      <line x1="44" y1="95" x2="316" y2="95" stroke="#94a3b8" stroke-width="1.2"/>
      <rect x="44" y="72" width="136" height="23" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.8"/>
      <rect x="180" y="95" width="136" height="23" fill="rgba(220,38,38,0.2)" stroke="#dc2626" stroke-width="1.8"/>
      <text x="112" y="87" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">+W/2</text>
      <text x="248" y="111" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#b91c1c">-W/2</text>
      <text x="14" y="162" font-size="9.5" font-weight="bold" fill="#059669">BMD</text>
      <polygon points="44,174 180,132 316,174" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="2"/>
      ${HOT(180, 132, 'Jahan Shear Force (SFD) 0 hota ya sign badalta hai, wahan BM MAXIMUM = WL/4 hota hai!', 'Max BM', '#059669')}
    `),

    mohr_circle: () => WRAP("Interactive Mohr's Circle (Tap σ1, σ2 & τmax)", `
      <line x1="36" y1="110" x2="334" y2="110" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="76" y1="176" x2="76" y2="20" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="326" y="126" font-size="10.5" font-weight="bold" fill="currentColor">σ</text>
      <text x="64" y="28" font-size="10.5" font-weight="bold" fill="currentColor">τ</text>
      <circle cx="196" cy="110" r="60" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="196" y1="110" x2="196" y2="50" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      ${HOT(256, 110, 'Major Principal Stress (σ1): Principal Plane par Shear Stress hamesha ZERO (τ = 0) hota hai!', 'σ1', '#dc2626')}
      ${HOT(136, 110, 'Minor Principal Stress (σ2): Hydrostatic state (σ1=σ2) mein Mohr Circle sirf ek POINT ban jata hai!', 'σ2', '#059669')}
      ${HOT(196, 50, 'Radius R = τmax = (σ1 − σ2)/2! Max Shear plane, Principal plane se 45° (Mohr circle mein 90°) par hota hai.', 'τmax', '#d97706')}
      <text x="196" y="186" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1d4ed8">Center C = ((σx+σy)/2, 0) • Pure Shear: Center at (0,0)</text>
    `),

    columns: () => WRAP("Euler's Column End Conditions (Effective Length Le)", `
      <line x1="54" y1="36" x2="54" y2="132" stroke="#2563eb" stroke-width="3.5"/>
      <circle cx="54" cy="36" r="5" fill="#fff" stroke="#2563eb" stroke-width="2"/>
      <circle cx="54" cy="132" r="5" fill="#fff" stroke="#2563eb" stroke-width="2"/>
      <text x="54" y="152" text-anchor="middle" font-size="9.2" font-weight="bold" fill="currentColor">Both Hinged</text>
      <text x="54" y="166" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">Le = L (1×)</text>

      <path d="M 138 132 Q 138 80 154 36" fill="none" stroke="#dc2626" stroke-width="3.5"/>
      <rect x="122" y="132" width="32" height="7" fill="#475569"/>
      <text x="138" y="152" text-anchor="middle" font-size="9.2" font-weight="bold" fill="currentColor">Fixed-Free</text>
      <text x="138" y="166" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">Le = 2L (¼×)</text>

      <path d="M 222 132 Q 222 92 232 64 Q 228 45 222 36" fill="none" stroke="#d97706" stroke-width="3.5"/>
      <rect x="206" y="132" width="32" height="7" fill="#475569"/>
      <circle cx="222" cy="36" r="5" fill="#fff" stroke="#d97706" stroke-width="2"/>
      <text x="222" y="152" text-anchor="middle" font-size="9.2" font-weight="bold" fill="currentColor">Fixed-Hinged</text>
      <text x="222" y="166" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">Le = L/√2 (2×)</text>

      <path d="M 306 132 C 306 100 318 100 318 84 C 318 68 306 68 306 36" fill="none" stroke="#059669" stroke-width="3.5"/>
      <rect x="290" y="132" width="32" height="7" fill="#475569"/>
      <rect x="290" y="29" width="32" height="7" fill="#475569"/>
      <text x="306" y="152" text-anchor="middle" font-size="9.2" font-weight="bold" fill="currentColor">Both Fixed</text>
      <text x="306" y="166" text-anchor="middle" font-size="10" font-weight="bold" fill="#059669">Le = L/2 (4×)</text>
    `),

    grashof: () => WRAP("Live 4-Bar Linkage & Grashof's Law (s + l ≤ p + q)", `
      <line x1="66" y1="142" x2="294" y2="142" stroke="#475569" stroke-width="5"/>
      <!-- Animated Crank Rotation Hint -->
      <circle cx="88" cy="142" r="42" fill="none" stroke="#fca5a5" stroke-width="1.4" stroke-dasharray="4 3"/>
      <g class="svg-rock" style="transform-origin:88px 142px;">
        <line x1="88" y1="142" x2="112" y2="104" stroke="#dc2626" stroke-width="4.5"/>
        <circle cx="112" cy="104" r="5.5" fill="#fff" stroke="#dc2626" stroke-width="2"/>
      </g>
      <line x1="112" y1="104" x2="246" y2="54" stroke="#2563eb" stroke-width="4"/>
      <line x1="246" y1="54" x2="280" y2="142" stroke="#059669" stroke-width="4.5"/>
      <circle cx="88" cy="142" r="6" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="246" cy="54" r="6" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="280" cy="142" r="6" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="64" y="92" font-size="10" font-weight="bold" fill="#dc2626">s (Crank)</text>
      <text x="178" y="62" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563eb">p (Coupler)</text>
      <text x="296" y="98" font-size="10" font-weight="bold" fill="#059669">q (Rocker)</text>
      <text x="180" y="166" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">4 Links, 4 Turning Pairs • N(I-Centres) = 6</text>
      <text x="180" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="#b45309">S-Fixed: Double Crank | Adj: Crank-Rocker | Opp: Double Rocker</text>
    `),

    flywheel_governor: () => WRAP('Flywheel (Within Cycle) vs Watt Governor (Load)', `
      <line x1="18" y1="145" x2="174" y2="145" stroke="currentColor" stroke-width="1.5"/>
      <line x1="18" y1="145" x2="18" y2="26" stroke="currentColor" stroke-width="1.5"/>
      <line x1="18" y1="88" x2="170" y2="88" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 18 118 Q 56 34 94 88 T 168 88" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <text x="60" y="76" font-size="9.5" font-weight="bold" fill="#059669">+ΔE</text>
      <text x="128" y="114" font-size="9.5" font-weight="bold" fill="#dc2626">-ΔE</text>
      <text x="94" y="168" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">FLYWHEEL (ΔE = Iω²Cs)</text>

      <line x1="274" y1="24" x2="274" y2="150" stroke="#334155" stroke-width="3.5"/>
      <g class="svg-breathe" style="transform-origin:274px 36px;">
        <line x1="274" y1="36" x2="232" y2="84" stroke="#2563eb" stroke-width="2.5"/>
        <line x1="274" y1="36" x2="316" y2="84" stroke="#2563eb" stroke-width="2.5"/>
        <line x1="232" y1="84" x2="274" y2="124" stroke="#059669" stroke-width="2"/>
        <line x1="316" y1="84" x2="274" y2="124" stroke="#059669" stroke-width="2"/>
        <circle cx="232" cy="84" r="10" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
        <circle cx="316" cy="84" r="10" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
        <rect x="262" y="116" width="24" height="16" rx="3" fill="#94a3b8" stroke="#1e293b"/>
      </g>
      <text x="274" y="168" text-anchor="middle" font-size="10" font-weight="bold" fill="#059669">GOVERNOR (h = 895/N²)</text>
    `),

    gears: () => WRAP('Live Meshing Spur Gears + Tooth Nomenclature', `
      <!-- Left: Two Live Counter-Rotating Gears -->
      <g class="svg-spin" style="transform-origin:66px 88px;">
        <circle cx="66" cy="88" r="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="6" stroke-dasharray="8 6"/>
        <circle cx="66" cy="88" r="9" fill="#1e3a8a"/>
      </g>
      <g class="svg-spin-rev" style="transform-origin:138px 88px;">
        <circle cx="138" cy="88" r="40" fill="#fef3c7" stroke="#d97706" stroke-width="6" stroke-dasharray="8 6"/>
        <circle cx="138" cy="88" r="11" fill="#92400e"/>
      </g>
      <text x="102" y="152" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1d4ed8">N1/N2 = T2/T1</text>

      <!-- Right: Tooth Profile -->
      <path d="M 196 140 L 222 140 L 234 56 Q 258 46 282 56 L 294 140 L 320 140" fill="rgba(37,99,235,0.14)" stroke="#1e293b" stroke-width="2.4"/>
      <line x1="194" y1="92" x2="348" y2="92" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="318" y="60" font-size="8.8" font-weight="bold" fill="#059669">Add = 1m</text>
      <text x="318" y="88" font-size="8.8" font-weight="bold" fill="#dc2626">Pitch</text>
      <text x="318" y="136" font-size="8.8" font-weight="bold" fill="#7c3aed">Ded = 1.25m</text>
      <text x="180" y="180" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#1e40af">Module m = D/T • 20° Full Depth Min Teeth = 18</text>
    `),

    belt_clutch: () => WRAP('Live Open Belt Drive & Single Plate Clutch', `
      <g class="svg-spin" style="transform-origin:52px 86px;">
        <circle cx="52" cy="86" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="10 4"/>
      </g>
      <g class="svg-spin-slow" style="transform-origin:154px 86px;">
        <circle cx="154" cy="86" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="12 5"/>
      </g>
      <line x1="52" y1="62" x2="154" y2="50" stroke="#475569" stroke-width="2.5" stroke-dasharray="8 4" class="svg-flow"/>
      <line x1="52" y1="110" x2="154" y2="122" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 4" class="svg-flow"/>
      <text x="102" y="142" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">Tight Side (T1)</text>
      <text x="102" y="168" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1d4ed8">Max Power: Tc = Tmax/3</text>

      <rect x="228" y="42" width="14" height="90" fill="#64748b"/>
      <rect x="246" y="48" width="12" height="78" fill="#f59e0b" stroke="#92400e"/>
      <rect x="262" y="42" width="14" height="90" fill="#3b82f6"/>
      <line x1="204" y1="87" x2="228" y2="87" stroke="#1e293b" stroke-width="5"/>
      <line x1="276" y1="87" x2="316" y2="87" stroke="#1e293b" stroke-width="5"/>
      <text x="272" y="154" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#059669">Single Plate Clutch (n=2)</text>
      <text x="272" y="172" text-anchor="middle" font-size="9" fill="#475569">New=Pressure | Old=Wear</text>
    `),

    joints_springs: () => WRAP('Riveted Joint & Animated Compression Spring', `
      <rect x="20" y="54" width="110" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
      <rect x="66" y="76" width="110" height="22" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
      <rect x="92" y="48" width="14" height="56" rx="4" fill="#dc2626"/>
      <text x="98" y="132" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">Riveted Lap Joint</text>
      <text x="98" y="148" text-anchor="middle" font-size="9" fill="#475569">Unwin: d = 6√t (mm)</text>
      <text x="98" y="164" text-anchor="middle" font-size="9" fill="#475569">Fillet Throat = 0.707 s</text>

      <g class="svg-spring" style="transform-origin:276px 138px;">
        <path d="M 244 36 L 308 50 L 244 68 L 308 86 L 244 104 L 308 122 L 244 138" fill="none" stroke="#059669" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <line x1="276" y1="12" x2="276" y2="30" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr)"/>
      <text x="276" y="158" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#065f46">Spring Index C = D/d</text>
      <text x="276" y="174" text-anchor="middle" font-size="9" fill="#475569">Cut in 2 halves ⇒ k doubles (2k)!</text>
    `),

    bearings: () => WRAP('Live Ball Bearing (L10 Life) vs Journal Bearing', `
      <circle cx="92" cy="88" r="46" fill="none" stroke="#334155" stroke-width="6"/>
      <circle cx="92" cy="88" r="24" fill="none" stroke="#1d4ed8" stroke-width="6"/>
      <g class="svg-spin-slow" style="transform-origin:92px 88px;">
        <circle cx="92" cy="53" r="7" fill="#f59e0b"/><circle cx="92" cy="123" r="7" fill="#f59e0b"/>
        <circle cx="57" cy="88" r="7" fill="#f59e0b"/><circle cx="127" cy="88" r="7" fill="#f59e0b"/>
        <circle cx="67" cy="63" r="7" fill="#f59e0b"/><circle cx="117" cy="63" r="7" fill="#f59e0b"/>
        <circle cx="67" cy="113" r="7" fill="#f59e0b"/><circle cx="117" cy="113" r="7" fill="#f59e0b"/>
      </g>
      <text x="92" y="158" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">Ball Bearing (k = 3)</text>
      <text x="92" y="174" text-anchor="middle" font-size="9" fill="#475569">Load Half ⇒ Life 8×!</text>

      <circle cx="268" cy="88" r="46" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>
      <g class="svg-spin" style="transform-origin:274px 94px;">
        <circle cx="274" cy="94" r="30" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5" stroke-dasharray="14 6"/>
      </g>
      <text x="274" y="97" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f172a">Journal</text>
      <text x="268" y="158" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Hydrodynamic Oil Film</text>
      <text x="268" y="174" text-anchor="middle" font-size="9" fill="#475569">Sommerfeld No. • Turbines</text>
    `),

    ic_engine: () => WRAP('Live Moving IC Engine Piston + 4-Stroke Cycle', `
      <!-- Left: Animated Piston & Crank Cylinder -->
      <rect x="26" y="24" width="68" height="100" rx="5" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
      <rect x="55" y="14" width="10" height="14" fill="#dc2626"/>
      <text x="60" y="11" text-anchor="middle" font-size="8" font-weight="bold" fill="#dc2626">Spark⚡</text>
      <g class="svg-piston">
        <rect x="32" y="54" width="56" height="26" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="60" y1="80" x2="60" y2="146" stroke="#2563eb" stroke-width="4.5"/>
      </g>
      <circle cx="60" cy="150" r="16" fill="none" stroke="#d97706" stroke-width="3" stroke-dasharray="8 4" class="svg-spin"/>
      <text x="60" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e293b">Live Piston</text>

      <!-- Right: 4 Strokes Summary -->
      ${[
        ['1. SUCTION', '#dbeafe', '#1d4ed8', 'Piston ↓ • IV Open'],
        ['2. COMP.', '#fef3c7', '#d97706', 'Piston ↑ • Both Close'],
        ['3. POWER', '#fee2e2', '#dc2626', 'Piston ↓ • Spark/Fuel'],
        ['4. EXHAUST', '#dcfce7', '#059669', 'Piston ↑ • EV Open']
      ].map((s, i) => `
        <rect x="112" y="${18 + i * 38}" width="234" height="31" rx="7" fill="${s[1]}" stroke="${s[2]}" stroke-width="1.6"/>
        <text x="124" y="${38 + i * 38}" font-size="10" font-weight="bold" fill="${s[2]}">${s[0]}</text>
        <text x="336" y="${38 + i * 38}" text-anchor="end" font-size="9.5" font-weight="bold" fill="#1e293b">${s[3]}</text>
      `).join('')}
      <text x="228" y="182" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">4-Stroke = 720° (2 Crank Rev) per 1 Power Stroke</text>
    `),

    vcr_cycle: () => WRAP('Live Vapour Compression Refrigeration (VCR) Loop', `
      <rect x="130" y="16" width="100" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="180" y="36" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">CONDENSER (Qout)</text>
      <rect x="130" y="132" width="100" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="180" y="152" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">EVAPORATOR (RE)</text>
      <polygon points="274,64 316,74 316,108 274,118" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="295" y="94" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">COMP</text>
      <polygon points="46,72 80,72 63,91 80,110 46,110 63,91" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="63" y="124" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#166534">Throttle (h=C)</text>
      <g stroke="#0284c7" stroke-width="2.4" fill="none" stroke-dasharray="7 5" class="svg-flow">
        <path d="M 230 148 L 295 148 L 295 118"/>
        <path d="M 295 66 L 295 32 L 234 32"/>
        <path d="M 130 32 L 63 32 L 63 68"/>
        <path d="M 63 112 L 63 148 L 126 148"/>
      </g>
      ${HOT(63, 91, 'Capillary / Expansion Valve: Isenthalpic Throttling (h3 = h4, Irreversible)! Pressure girta hai.', '', '#16a34a')}
      <text x="180" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="#059669">COP = (h1 − h4)/(h2 − h1)  •  1 TR = 3.5 kW</text>
    `),

    iron_carbon: () => WRAP('Interactive Iron-Carbon (Fe-Fe3C) Phase Diagram', `
      <line x1="42" y1="162" x2="338" y2="162" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="42" y1="162" x2="42" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="18" y="28" font-size="10" font-weight="bold" fill="currentColor">°C</text>
      <text x="306" y="178" font-size="10" font-weight="bold" fill="currentColor">% C</text>
      <line x1="42" y1="110" x2="322" y2="110" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="136" y1="68" x2="322" y2="68" stroke="#dc2626" stroke-width="1.8"/>
      <path d="M 42 36 L 136 68 L 244 68 L 322 36" fill="none" stroke="#d97706" stroke-width="2"/>
      <path d="M 42 86 L 96 110 L 136 68" fill="none" stroke="#059669" stroke-width="2"/>
      ${HOT(96, 110, 'Eutectoid Point (0.8% C, 727°C): Austenite → Pearlite (Ferrite + Cementite)! Sabse zyada poochha jane wala point.', '0.8% C (727°C)', '#2563eb')}
      ${HOT(244, 68, 'Eutectic Point (4.3% C, 1147°C): Liquid → Ledeburite (Austenite + Cementite)! Cast Iron ka melting point minimum.', '4.3% C (1147°C)', '#dc2626')}
      <text x="164" y="155" font-size="9" font-weight="bold" fill="#059669">← Steel (&lt;2% C) | Cast Iron (2–6.67% C) →</text>
    `, `<div class="diag-hint">👆 Blue (Eutectoid) & Red (Eutectic) dots par tap karo!</div>`),

    limits_fits: () => WRAP('Hole Basis System: Clearance, Transition & Interference', `
      <line x1="20" y1="126" x2="340" y2="126" stroke="#1e293b" stroke-width="2"/>
      <text x="336" y="120" text-anchor="end" font-size="9" font-weight="bold" fill="#475569">Zero Line</text>
      <rect x="44" y="72" width="32" height="54" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <rect x="82" y="136" width="32" height="32" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="80" y="34" text-anchor="middle" font-size="10" font-weight="bold" fill="#059669">CLEARANCE (a–h)</text>
      <rect x="150" y="72" width="32" height="54" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <rect x="188" y="96" width="32" height="44" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="186" y="34" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">TRANSITION (j–n)</text>
      <rect x="256" y="72" width="32" height="54" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <rect x="294" y="36" width="32" height="30" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
      <text x="292" y="24" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">INTERFERENCE (p–z)</text>
    `),

    welding_casting: () => WRAP('Sand Casting Gating System & Live Arc Welding', `
      <rect x="16" y="34" width="154" height="122" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
      <path d="M 46 34 L 54 116 L 122 116 L 122 80 L 146 80 L 146 134 L 44 134 L 38 34 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.5"/>
      <rect x="128" y="34" width="12" height="48" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>
      <text x="48" y="26" text-anchor="middle" font-size="9" font-weight="bold" fill="#9a3412">Sprue</text>
      <text x="134" y="26" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">Riser</text>
      <text x="94" y="176" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#92400e">Riser = Shrinkage Compensation</text>

      <rect x="196" y="128" width="144" height="24" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
      <line x1="268" y1="36" x2="268" y2="108" stroke="#1e293b" stroke-width="7"/>
      <circle cx="268" cy="118" r="11" fill="#fde047" stroke="#f97316" stroke-width="2" class="svg-pulse"/>
      <text x="268" y="26" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e293b">Electrode (DCEN: -ve)</text>
      <text x="268" y="174" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#1d4ed8">DCEN: 2/3 Heat at Workpiece (+)</text>
    `),

    mp_power_map: () => WRAP('Interactive MPPGCL Power Plants Map (Tap Red Dots!)', `
      <rect x="14" y="16" width="332" height="162" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="180" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">MADHYA PRADESH POWER PLANTS (MPPGCL)</text>
      ${HOT(80, 134, 'Shri Singaji Thermal (SSTPP): Dongaliya, Khandwa — 2520 MW, Supercritical 660 MW units (Indira Sagar water)!', 'Singaji', '#dc2626')}
      ${HOT(176, 142, 'Satpura Thermal (STPS): Sarni, Betul — Est. 1967 (USA help), Tawa/Satpura Dam!', 'Satpura', '#dc2626')}
      ${HOT(280, 124, 'Amarkantak Thermal (ATPS): Chachai, Anuppur — Est. 1965, Son River & Sohagpur Coal!', 'Amarkantak', '#dc2626')}
      ${HOT(266, 70, 'Sanjay Gandhi Thermal (SGTPS): Birsinghpur, Umaria — 1340 MW, Johila River!', 'Sanjay Gandhi', '#dc2626')}
      ${HOT(102, 70, 'Gandhi Sagar Hydro: Mandsaur, Chambal River — MP ka PEHLA Hydro Plant (1960)!', 'Gandhi Sagar', '#0284c7')}
      ${HOT(186, 98, 'MPPGCL HQ: Shakti Bhawan, Rampur, Jabalpur! (Energy Capital of MP = Singrauli)', 'HQ Jabalpur', '#7c3aed')}
    `, `<div class="diag-hint">👆 Kisi bhi plant dot par tap karo poori details ke liye!</div>`)
  };

  window.renderTopicDiagram = function (key) {
    if (!key || !DIAGRAMS[key]) return '';
    return DIAGRAMS[key]();
  };

  window.bindDiagramInteractions = function (rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.diag-hotspot').forEach(hs => {
      hs.addEventListener('click', (e) => {
        e.stopPropagation();
        const box = hs.closest('.svg-diagram-box');
        const bar = box && box.querySelector('[data-diag-tip]');
        if (bar) {
          bar.textContent = '💡 ' + hs.dataset.tip;
          bar.style.display = 'block';
        }
        if (window.playProSfx) window.playProSfx('tap');
      });
    });

    rootEl.querySelectorAll('[data-otto-slider]').forEach(sl => {
      sl.addEventListener('input', () => {
        const r = parseFloat(sl.value);
        const eta = (1 - 1 / Math.pow(r, 0.4)) * 100;
        const wrap = sl.closest('.otto-slider-box');
        wrap.querySelector('[data-otto-r]').textContent = r.toFixed(1);
        wrap.querySelector('[data-otto-eta]').textContent = eta.toFixed(1) + '%';
      });
    });
  };
})();
