import React from 'react';

/**
 * Crisp CAD / engineering blueprint SVG drawings for static assessment previews,
 * discipline cards, and candidate work samples.
 */

function TitleBlock({ drawingNo, title, scale = '1:2', standard = 'IS / ISO' }) {
  return (
    <g transform="translate(360, 224)">
      <rect x="0" y="0" width="228" height="44" fill="#FFFFFF" stroke="#142B4A" strokeWidth="1" />
      <line x1="0" y1="22" x2="228" y2="22" stroke="#142B4A" strokeWidth="0.7" />
      <line x1="142" y1="22" x2="142" y2="44" stroke="#142B4A" strokeWidth="0.7" />
      <text x="6" y="14" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
        {title}
      </text>
      <text x="6" y="36" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">
        DWG: {drawingNo} · {standard}
      </text>
      <text x="148" y="36" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#142B4A">
        SCALE {scale}
      </text>
    </g>
  );
}

export function ShaftCouplingDiagram({ compact = false }) {
  return (
    <svg
      viewBox="0 0 600 280"
      className={`w-full h-auto block ${compact ? 'rounded' : 'rounded-md border border-[#CBD3DF]'}`}
      role="img"
      aria-label="Rigid flange coupling assembly technical drawing showing section view and bolt circle end view"
    >
      <defs>
        <pattern id="hatchA" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#142B4A" strokeWidth="0.7" strokeOpacity="0.45" />
        </pattern>
        <pattern id="hatchB" width="8" height="8" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#2B4B75" strokeWidth="0.7" strokeOpacity="0.4" />
        </pattern>
        <pattern id="gridSmall" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#142B4A" strokeWidth="0.4" strokeOpacity="0.08" />
        </pattern>
      </defs>

      <rect width="600" height="280" fill="#F8FAFC" />
      <rect width="600" height="280" fill="url(#gridSmall)" />
      <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />

      {/* Center axis */}
      <line x1="36" y1="138" x2="340" y2="138" stroke="#142B4A" strokeWidth="0.75" strokeDasharray="14 4 3 4" />

      {/* Section A-A: Left & Right Flange Coupling */}
      <g>
        {/* Left Hub + Flange */}
        <path d="M 96 92 L 154 92 L 154 58 L 182 58 L 182 218 L 154 218 L 154 184 L 96 184 Z" fill="url(#hatchA)" stroke="#0B1B30" strokeWidth="1.4" />
        {/* Right Hub + Flange */}
        <path d="M 184 58 L 212 58 L 212 92 L 270 92 L 270 184 L 212 184 L 212 218 L 184 218 Z" fill="url(#hatchB)" stroke="#0B1B30" strokeWidth="1.4" />
        {/* Shaft cutout */}
        <rect x="52" y="118" width="262" height="40" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.4" />
        {/* Shaft end breaks */}
        <line x1="52" y1="118" x2="52" y2="158" stroke="#0B1B30" strokeWidth="1.4" />
        <line x1="314" y1="118" x2="314" y2="158" stroke="#0B1B30" strokeWidth="1.4" />
        {/* Shaft center line hatching hint */}
        <rect x="150" y="110" width="66" height="8" fill="#F2C94C" fillOpacity="0.6" stroke="#0B1B30" strokeWidth="1" />
        <line x1="183" y1="110" x2="183" y2="118" stroke="#0B1B30" strokeWidth="1" />

        {/* Bolts top & bottom */}
        <rect x="148" y="69" width="70" height="10" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.1" />
        <rect x="143" y="65" width="7" height="18" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.1" />
        <rect x="216" y="65" width="7" height="18" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.1" />

        <rect x="148" y="197" width="70" height="10" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.1" />
        <rect x="143" y="193" width="7" height="18" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.1" />
        <rect x="216" y="193" width="7" height="18" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.1" />

        {/* Protective rim lip */}
        <rect x="154" y="48" width="58" height="10" fill="none" stroke="#142B4A" strokeWidth="1" strokeDasharray="3 2" />
        <rect x="154" y="218" width="58" height="10" fill="none" stroke="#142B4A" strokeWidth="1" strokeDasharray="3 2" />

        {/* Section Label */}
        <text x="128" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          SECTION A-A (RIGID FLANGE)
        </text>
      </g>

      {/* Dimension lines */}
      <g stroke="#2B4B75" strokeWidth="0.8" fill="#142B4A" fontFamily="JetBrains Mono, monospace" fontSize="8">
        {/* Shaft Ø35 */}
        <line x1="68" y1="118" x2="68" y2="158" />
        <rect x="17" y="124" width="32" height="26" rx="2" fill="#F8FAFC" stroke="none" />
        <text x="20" y="135" stroke="none" fontWeight="600">Ø35</text>
        <text x="19" y="146" stroke="none" fontSize="7" fill="#536073">H7/k6</text>

        {/* PCD */}
        <line x1="286" y1="74" x2="286" y2="202" />
        <line x1="218" y1="74" x2="292" y2="74" strokeDasharray="2 2" />
        <line x1="218" y1="202" x2="292" y2="202" strokeDasharray="2 2" />
        <rect x="289" y="114" width="44" height="14" rx="2" fill="#F8FAFC" stroke="none" />
        <text x="291" y="124" stroke="none" fontWeight="600">PCD 105</text>

        {/* Hub length */}
        <line x1="96" y1="242" x2="182" y2="242" />
        <line x1="96" y1="184" x2="96" y2="247" strokeDasharray="2 2" />
        <line x1="182" y1="218" x2="182" y2="247" strokeDasharray="2 2" />
        <text x="121" y="253" stroke="none">L = 52 mm</text>
      </g>

      {/* Callout: Key */}
      <g>
        <line x1="196" y1="110" x2="255" y2="48" stroke="#0B1B30" strokeWidth="0.8" />
        <circle cx="196" cy="110" r="2" fill="#0B1B30" />
        <text x="259" y="45" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          IS 2048 KEY 10×8×50
        </text>
        <text x="259" y="55" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#536073">
          C45 STEEL · 186.5 N·m
        </text>
      </g>

      {/* End View (Right Side) */}
      <g transform="translate(468, 128)">
        <line x1="-88" y1="0" x2="88" y2="0" stroke="#142B4A" strokeWidth="0.7" strokeDasharray="12 3 2 3" />
        <line x1="0" y1="-88" x2="0" y2="88" stroke="#142B4A" strokeWidth="0.7" strokeDasharray="12 3 2 3" />
        <circle cx="0" cy="0" r="76" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.4" />
        <circle cx="0" cy="0" r="54" fill="none" stroke="#2B4B75" strokeWidth="0.9" strokeDasharray="7 3 2 3" />
        <circle cx="0" cy="0" r="34" fill="#F0F4F8" stroke="#0B1B30" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.3" />
        {/* Keyway notch */}
        <rect x="-5" y="-23" width="10" height="7" fill="#F2C94C" stroke="#0B1B30" strokeWidth="1" />
        {/* 4x M10 Bolt circles */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const cx = Math.cos(rad) * 54;
          const cy = Math.sin(rad) * 54;
          return (
            <g key={deg} transform={`translate(${cx}, ${cy})`}>
              <circle r="8.5" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1" />
              <circle r="5" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1" />
            </g>
          );
        })}
        <text x="-50" y="-92" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          END VIEW (4× M10 GR 8.8)
        </text>
      </g>

      <TitleBlock drawingNo="ME-204-GA" title="PROTECTED RIGID FLANGE COUPLING" scale="1:2" standard="IS 2048" />
    </svg>
  );
}

export function StructuralLoadDiagram({ compact = false }) {
  return (
    <svg
      viewBox="0 0 600 280"
      className={`w-full h-auto block ${compact ? 'rounded' : 'rounded-md border border-[#CBD3DF]'}`}
      role="img"
      aria-label="Continuous 2-span RCC beam loading diagram with bending moment envelope and cross-section"
    >
      <defs>
        <pattern id="gridCivil" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#142B4A" strokeWidth="0.4" strokeOpacity="0.08" />
        </pattern>
      </defs>
      <rect width="600" height="280" fill="#F8FAFC" />
      <rect width="600" height="280" fill="url(#gridCivil)" />
      <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />

      <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
        CONTINUOUS RCC BEAM B2 — FACTORED UDL & BMD (IS 456:2000)
      </text>

      {/* UDL arrows */}
      <g>
        <rect x="44" y="64" width="320" height="24" fill="#FDF6DC" stroke="#B89012" strokeWidth="0.9" />
        {Array.from({ length: 17 }).map((_, i) => {
          const x = 44 + i * 20;
          return (
            <g key={i}>
              <line x1={x} y1="64" x2={x} y2="95" stroke="#142B4A" strokeWidth="0.9" />
              <path d={`M ${x - 2.5} 91 L ${x} 96 L ${x + 2.5} 91`} fill="none" stroke="#142B4A" strokeWidth="0.9" />
            </g>
          );
        })}
        <text x="148" y="59" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          wu = 48.6 kN/m (1.5 × [DL + LL])
        </text>
      </g>

      {/* Beam body */}
      <rect x="44" y="98" width="320" height="16" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.4" />
      {/* Supports A, B, C */}
      {[44, 210, 364].map((x, idx) => (
        <g key={x}>
          <polygon points={`${x},114 ${x - 9},129 ${x + 9},129`} fill="#142B4A" />
          <line x1={x - 13} y1="129" x2={x + 13} y2="129" stroke="#0B1B30" strokeWidth="1.2" />
          <text x={x - 3} y="141" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
            {['A', 'B', 'C'][idx]}
          </text>
        </g>
      ))}
      <text x="110" y="138" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">5.2 m</text>
      <text x="275" y="138" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">4.8 m</text>

      {/* Bending Moment Diagram */}
      <g transform="translate(0, 42)">
        <text x="44" y="128" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#142B4A">
          BMD (kN·m)
        </text>
        <line x1="44" y1="164" x2="364" y2="164" stroke="#0B1B30" strokeWidth="1" />
        {/* Hogging at B */}
        <path
          d="M 44 164 Q 127 218 188 164 L 210 132 L 234 164 Q 300 210 364 164 Z"
          fill="#142B4A"
          fillOpacity="0.16"
          stroke="#142B4A"
          strokeWidth="1.4"
        />
        <text x="214" y="135" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          -146.2 kN·m
        </text>
        <text x="98" y="203" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#142B4A">
          +112.4 kN·m
        </text>
        <text x="266" y="198" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#142B4A">
          +98.1 kN·m
        </text>
      </g>

      {/* Beam Cross-Section on Right */}
      <g transform="translate(398, 56)">
        <text x="12" y="-12" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          SECTION 300×500 (M25)
        </text>
        <rect x="20" y="0" width="94" height="142" fill="#EFF2F6" stroke="#0B1B30" strokeWidth="1.5" />
        {/* Stirrup */}
        <rect x="30" y="10" width="74" height="122" rx="4" fill="none" stroke="#142B4A" strokeWidth="1.4" />
        {/* Top hanger bars */}
        <circle cx="38" cy="18" r="4" fill="#0B1B30" />
        <circle cx="96" cy="18" r="4" fill="#0B1B30" />
        {/* Bottom main bars */}
        <circle cx="39" cy="123" r="5" fill="#142B4A" />
        <circle cx="57" cy="123" r="5" fill="#142B4A" />
        <circle cx="77" cy="123" r="5" fill="#142B4A" />
        <circle cx="95" cy="123" r="5" fill="#142B4A" />
        <circle cx="52" cy="106" r="3.8" fill="#F2C94C" stroke="#0B1B30" strokeWidth="0.9" />
        <circle cx="82" cy="106" r="3.8" fill="#F2C94C" stroke="#0B1B30" strokeWidth="0.9" />
        <text x="121" y="72" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">500</text>
        <text x="58" y="155" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">300</text>
        <text x="121" y="118" fontSize="6.7" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">4-Ø16 +</text>
        <text x="121" y="128" fontSize="6.7" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">2-Ø12</text>
        <text x="121" y="138" fontSize="6.5" fontFamily="JetBrains Mono, monospace" fill="#536073">Fe500D</text>
      </g>

      <TitleBlock drawingNo="CE-202-STR" title="RCC BEAM B2 LOAD & BMD SHEET" scale="NTS" standard="IS 456" />
    </svg>
  );
}

export function BracketDiagram() {
  return (
    <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="Cast aluminium sensor mounting bracket orthographic drawing">
      <rect width="600" height="280" fill="#F8FAFC" />
      <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
      <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
        ORTHOGRAPHIC PROJECTION — SENSOR MOUNTING BRACKET (AlSi10Mg)
      </text>
      {/* Side L-profile */}
      <g transform="translate(80, 62)">
        <path d="M 0 0 L 22 0 L 22 118 L 160 118 L 160 140 L 0 140 Z" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.5" />
        {/* Gusset rib */}
        <polygon points="22,28 134,118 22,118" fill="#FDF6DC" fillOpacity="0.85" stroke="#0B1B30" strokeWidth="1.2" />
        {/* Load arrow */}
        <line x1="138" y1="62" x2="138" y2="115" stroke="#0B1B30" strokeWidth="1.6" />
        <polygon points="138,117 133,107 143,107" fill="#0B1B30" />
        <text x="102" y="54" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">F = 4.2 kN</text>
        <text x="-8" y="158" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">SIDE VIEW · 6.5 mm WALL</text>
        <text x="58" y="104" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#5B4506">GUSSET R6</text>
      </g>
      {/* Front view */}
      <g transform="translate(320, 62)">
        <rect x="0" y="0" width="144" height="140" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.4" />
        <line x1="0" y1="118" x2="144" y2="118" stroke="#0B1B30" strokeWidth="1.2" />
        {/* Slotted holes */}
        {[[26, 28], [118, 28], [26, 88], [118, 88]].map(([x, y], i) => (
          <rect key={i} x={x - 11} y={y - 6} width="22" height="12" rx="6" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.1" />
        ))}
        {/* Gusset hidden line */}
        <rect x="66" y="28" width="12" height="90" fill="#FDF6DC" stroke="#142B4A" strokeWidth="0.9" strokeDasharray="3 2" />
        <text x="20" y="158" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">FRONT VIEW · 90×60 DATUM</text>
      </g>
      <TitleBlock drawingNo="ME-112-OP" title="CAST BRACKET ORTHOGRAPHIC" scale="1:1.5" standard="ISO 128" />
    </svg>
  );
}

export function ManufacturingProcessDiagram() {
  const steps = [
    { n: 'OP 10', name: 'HPDC', sub: 'ADC12 Forming' },
    { n: 'OP 20', name: 'Trim & Shot', sub: 'Ra 6.3 µm' },
    { n: 'OP 30', name: 'VMC Mill', sub: 'Datum Pad A/B' },
    { n: 'OP 40', name: 'Fine Bore', sub: 'Ø52 H7 · Ra 1.6' },
    { n: 'OP 50', name: 'CMM Audit', sub: '±0.015 mm' },
  ];
  return (
    <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="Manufacturing process routing flow for automotive gear housing">
      <rect width="600" height="280" fill="#F8FAFC" />
      <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
      <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
        PROCESS ROUTING SHEET — GEAR HOUSING (25,000 UNITS / YEAR)
      </text>
      {steps.map((s, idx) => {
        const x = 32 + idx * 110;
        return (
          <g key={s.n} transform={`translate(${x}, 76)`}>
            <rect width="92" height="90" rx="4" fill={idx === 3 ? '#142B4A' : '#FFFFFF'} stroke="#142B4A" strokeWidth="1.2" />
            <rect width="92" height="22" rx="4" fill={idx === 3 ? '#F2C94C' : '#EFF2F6'} />
            <text x="10" y="15" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#0B1B30">{s.n}</text>
            <text x="10" y="50" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600" fill={idx === 3 ? '#FFFFFF' : '#0B1B30'}>{s.name}</text>
            <text x="10" y="68" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill={idx === 3 ? '#DCE4EE' : '#536073'}>{s.sub}</text>
            {idx < steps.length - 1 && (
              <g>
                <line x1="92" y1="45" x2="108" y2="45" stroke="#142B4A" strokeWidth="1.3" />
                <polygon points="110,45 103,41 103,49" fill="#142B4A" />
              </g>
            )}
          </g>
        );
      })}
      <rect x="32" y="188" width="310" height="58" rx="3" fill="#FFFFFF" stroke="#CBD3DF" />
      <text x="44" y="206" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">TOLERANCE CAPABILITY NOTE</text>
      <text x="44" y="222" fontSize="7.5" fontFamily="Inter, sans-serif" fill="#536073">Primary HPDC holds ±0.15 mm; CNC fine boring achieves</text>
      <text x="44" y="234" fontSize="7.5" fontFamily="Inter, sans-serif" fill="#536073">Ø52 H7 (±0.015 mm) concentricity within a single setup.</text>
      <TitleBlock drawingNo="ME-215-RT" title="GEAR HOUSING PROCESS ROUTE" scale="NTS" standard="ISO 9001" />
    </svg>
  );
}

export function FloorPlanDiagram() {
  return (
    <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="12m by 18m building floor plan with structural column grid and setbacks">
      <rect width="600" height="280" fill="#F8FAFC" />
      <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
      <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
        GROUND FLOOR COLUMN GRID — 12.0 m × 18.0 m PLOT (BBMP SETBACKS)
      </text>
      {/* Plot outer boundary */}
      <g transform="translate(46, 52)">
        <rect width="290" height="196" fill="#EFF2F6" stroke="#142B4A" strokeWidth="1.2" strokeDasharray="6 3" />
        {/* Built-up envelope */}
        <rect x="26" y="22" width="238" height="150" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.8" />
        {/* Rooms */}
        <line x1="114" y1="22" x2="114" y2="172" stroke="#142B4A" strokeWidth="1" />
        <line x1="194" y1="22" x2="194" y2="172" stroke="#142B4A" strokeWidth="1" />
        <line x1="26" y1="98" x2="264" y2="98" stroke="#142B4A" strokeWidth="1" />
        {/* Staircase core */}
        <rect x="194" y="22" width="70" height="52" fill="#FDF6DC" stroke="#0B1B30" strokeWidth="1" />
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1={202 + i * 9} y1="22" x2={202 + i * 9} y2="74" stroke="#5B4506" strokeWidth="0.7" />
        ))}
        {/* Columns */}
        {[26, 114, 194, 264].map((x) =>
          [22, 98, 172].map((y) => (
            <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="#142B4A" />
          ))
        )}
        <text x="48" y="64" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">LIVING</text>
        <text x="132" y="64" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">DINING</text>
        <text x="44" y="140" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">BEDROOM 1</text>
        <text x="130" y="140" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">KITCHEN</text>
        <text x="208" y="140" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">UTILITY</text>
        <text x="108" y="15" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#536073">2.0m FRONT SETBACK</text>
        <text x="116" y="187" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#536073">1.5m REAR SETBACK</text>
      </g>
      <g transform="translate(362, 62)" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#142B4A">
        <text y="12" fontWeight="700">SCHEDULE SUMMARY</text>
        <line x1="0" y1="20" x2="210" y2="20" stroke="#CBD3DF" />
        <text y="38" fill="#536073">Plot Area: 216.0 m²</text>
        <text y="56" fill="#536073">Columns: 12 Nos (230×450)</text>
        <text y="74" fill="#536073">Max Span: 4.4 m c/c</text>
        <text y="92" fill="#536073">Opening Ratio: 18.4% ✓</text>
        <text y="110" fill="#536073">Staircase: 1.0 m width</text>
      </g>
      <TitleBlock drawingNo="CE-118-AR" title="RESIDENTIAL GRID & FLOOR PLAN" scale="1:100" standard="NBC / BBMP" />
    </svg>
  );
}

export function GenericEngineeringDiagram({ type }) {
  if (type === 'shaft-coupling') return <ShaftCouplingDiagram />;
  if (type === 'structural-load') return <StructuralLoadDiagram />;
  if (type === 'bracket-drawing') return <BracketDiagram />;
  if (type === 'manufacturing-process') return <ManufacturingProcessDiagram />;
  if (type === 'floor-plan') return <FloorPlanDiagram />;

  if (type === 'bbs-estimation') {
    return (
      <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="Isolated footing and pedestal reinforcement detail">
        <rect width="600" height="280" fill="#F8FAFC" />
        <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
        <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          ISOLATED FOOTING F1 — 2200×1800×450 (M25 / Fe500D)
        </text>
        {/* Footing cross section */}
        <g transform="translate(60, 72)">
          <rect x="92" y="0" width="46" height="86" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.4" />
          <rect x="0" y="86" width="230" height="58" fill="#EFF2F6" stroke="#0B1B30" strokeWidth="1.5" />
          <rect x="-12" y="144" width="254" height="16" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1" />
          {/* Rebar mat */}
          <path d="M 14 114 L 14 134 L 216 134 L 216 114" fill="none" stroke="#142B4A" strokeWidth="2.2" />
          {[36, 62, 88, 114, 140, 166, 192].map((cx) => (
            <circle key={cx} cx={cx} cy="129" r="3" fill="#0B1B30" />
          ))}
          <text x="72" y="176" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">2200 mm · 100mm PCC</text>
        </g>
        <g transform="translate(352, 72)" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#142B4A">
          <text y="12" fontWeight="700">BOQ SNAPSHOT (IS 1200)</text>
          <line x1="0" y1="20" x2="215" y2="20" stroke="#CBD3DF" />
          <text y="40" fill="#536073">Excavation:     6.48 m³</text>
          <text y="58" fill="#536073">PCC (1:4:8):    0.46 m³</text>
          <text y="76" fill="#536073">RCC M25:        1.78 m³</text>
          <text y="94" fill="#536073">Shuttering:     3.60 m²</text>
          <text y="112" fill="#0B1B30" fontWeight="600">Main Steel:    84.6 kg</text>
        </g>
        <TitleBlock drawingNo="CE-209-QS" title="FOOTING F1 & BBS TAKEOFF" scale="1:25" standard="IS 1200" />
      </svg>
    );
  }

  if (type === 'tolerance-stack') {
    return (
      <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="Axial tolerance stack-up loop schematic">
        <rect width="600" height="280" fill="#F8FAFC" />
        <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
        <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          1D AXIAL TOLERANCE STACK-UP — BEARING HOUSING ASSEMBLY
        </text>
        <g transform="translate(56, 78)">
          <rect x="0" y="0" width="90" height="86" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.3" />
          <rect x="90" y="12" width="120" height="62" fill="#FFFFFF" stroke="#0B1B30" strokeWidth="1.3" />
          <rect x="210" y="0" width="76" height="86" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.3" />
          <rect x="286" y="18" width="130" height="50" fill="#FDF6DC" stroke="#0B1B30" strokeWidth="1.3" />
          <rect x="416" y="0" width="60" height="86" fill="#DCE4EE" stroke="#0B1B30" strokeWidth="1.3" />
          {/* Gap highlight */}
          <rect x="404" y="18" width="12" height="50" fill="#F2C94C" stroke="#0B1B30" strokeWidth="1" />
          <text x="20" y="48" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">A±0.05</text>
          <text x="122" y="48" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">B±0.08</text>
          <text x="225" y="48" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">C±0.04</text>
          <text x="322" y="48" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">D±0.06</text>
          <text x="366" y="108" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
            GAP G (0.04 – 0.35 mm)
          </text>
          <line x1="410" y1="70" x2="410" y2="96" stroke="#142B4A" strokeWidth="1" />
        </g>
        <text x="56" y="216" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#536073">
          Worst-Case ±0.23 mm · RSS ±0.12 mm · ΔT = 65°C (Steel vs Aluminium)
        </text>
        <TitleBlock drawingNo="ME-301-TD" title="AXIAL STACK-UP & GD&T" scale="1:1" standard="ISO 1101" />
      </svg>
    );
  }

  if (type === 'heat-exchanger') {
    return (
      <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="1-2 shell and tube heat exchanger schematic">
        <rect width="600" height="280" fill="#F8FAFC" />
        <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
        <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          1-2 SHELL & TUBE HYDRAULIC OIL COOLER SCHEMATIC
        </text>
        <g transform="translate(80, 76)">
          <rect x="40" y="18" width="320" height="104" rx="18" fill="#EFF2F6" stroke="#0B1B30" strokeWidth="1.6" />
          {/* Tubes */}
          {[42, 62, 82, 102].map((y) => (
            <line key={y} x1="12" y1={y} x2="360" y2={y} stroke="#142B4A" strokeWidth="2.2" />
          ))}
          {/* Baffles */}
          {[116, 186, 256, 316].map((x, idx) => (
            <line key={x} x1={x} y1={idx % 2 === 0 ? 18 : 48} x2={x} y2={idx % 2 === 0 ? 94 : 122} stroke="#5B4506" strokeWidth="2" />
          ))}
          {/* Nozzles */}
          <rect x="78" y="0" width="22" height="18" fill="#FDF6DC" stroke="#0B1B30" />
          <rect x="292" y="122" width="22" height="18" fill="#DCE4EE" stroke="#0B1B30" />
          <text x="48" y="-6" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">OIL IN 78°C</text>
          <text x="262" y="156" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">OIL OUT ≤ 55°C</text>
          <text x="-48" y="54" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#142B4A">WATER</text>
          <text x="-48" y="64" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#142B4A">28°C →</text>
        </g>
        <TitleBlock drawingNo="ME-308-TH" title="SHELL & TUBE OIL COOLER" scale="NTS" standard="TEMA-C" />
      </svg>
    );
  }

  if (type === 'concrete-mix') {
    const parts = [
      { label: 'Cement + Fly Ash', value: '390 kg/m³', w: 120, color: '#142B4A' },
      { label: 'Water (w/c 0.42)', value: '164 kg/m³', w: 58, color: '#2B4B75' },
      { label: 'Fine Agg. (Zone II)', value: '662 kg/m³', w: 170, color: '#F2C94C' },
      { label: 'Coarse Agg. (20mm)', value: '1168 kg/m³', w: 204, color: '#CBD3DF' },
    ];
    return (
      <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="M30 pumpable concrete mix proportion chart">
        <rect width="600" height="280" fill="#F8FAFC" />
        <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
        <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
          IS 10262:2019 — M30 PUMPABLE MIX PROPORTIONS (1 m³)
        </text>
        <g transform="translate(36, 70)">
          {parts.map((p, idx) => (
            <g key={p.label} transform={`translate(0, ${idx * 34})`}>
              <text x="0" y="16" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600" fill="#202938">{p.label}</text>
              <rect x="148" y="2" width="280" height="20" rx="2" fill="#EFF2F6" />
              <rect x="148" y="2" width={p.w * 1.25} height="20" rx="2" fill={p.color} />
              <text x="438" y="16" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#0B1B30">{p.value}</text>
            </g>
          ))}
        </g>
        <text x="36" y="226" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#536073">
          Target Mean Strength: 38.25 MPa · Slump: 120 mm · Vol Sum: 1.00 m³
        </text>
        <TitleBlock drawingNo="CE-304-MX" title="M30 MIX DESIGN SHEET" scale="NTS" standard="IS 10262" />
      </svg>
    );
  }

  // Default: gantt-network (Construction Planning)
  const bars = [
    { label: '1. Excavation & Dewater', start: 0, len: 80, critical: true },
    { label: '2. PCC Bed & Marking', start: 80, len: 45, critical: true },
    { label: '3. Footing Rebar & Cast', start: 125, len: 95, critical: true },
    { label: '4. Curing Lag (7d FS)', start: 220, len: 65, critical: false },
    { label: '5. Plinth Beam & Backfill', start: 265, len: 85, critical: true },
  ];
  return (
    <svg viewBox="0 0 600 280" className="w-full h-auto block rounded-md border border-[#CBD3DF]" role="img" aria-label="CPM construction schedule Gantt chart">
      <rect width="600" height="280" fill="#F8FAFC" />
      <rect x="10" y="10" width="580" height="260" fill="none" stroke="#142B4A" strokeWidth="1.2" />
      <text x="28" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0B1B30">
        CPM SCHEDULE — FOUNDATION & PLINTH PACKAGE (58 WORKING DAYS)
      </text>
      <g transform="translate(30, 62)">
        {bars.map((b, i) => (
          <g key={b.label} transform={`translate(0, ${i * 30})`}>
            <text x="0" y="15" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="500" fill="#202938">{b.label}</text>
            <rect x="165" y="4" width="360" height="16" fill="#EFF2F6" />
            <rect
              x={165 + b.start}
              y="4"
              width={b.len}
              height="16"
              rx="2"
              fill={b.critical ? '#142B4A' : '#F2C94C'}
            />
          </g>
        ))}
        <text x="165" y="168" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#536073">
          DAY 0                DAY 20               DAY 40               DAY 60
        </text>
      </g>
      <TitleBlock drawingNo="CE-311-PM" title="SUBSTRUCTURE CPM SCHEDULE" scale="NTS" standard="CPM" />
    </svg>
  );
}
