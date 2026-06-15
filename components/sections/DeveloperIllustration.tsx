export default function DeveloperIllustration() {
  return (
    <div className="relative w-full flex items-center justify-center select-none">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-4/5 h-4/5 rounded-full bg-indigo-700/15 blur-3xl" />
      </div>

      <svg
        viewBox="0 0 500 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full max-w-[480px]"
        aria-hidden="true"
      >
        {/* Shadow under scene */}
        <ellipse cx="250" cy="388" rx="188" ry="16" fill="#6366f1" fillOpacity="0.1"/>

        {/* ── DESK ── */}
        <rect x="55" y="278" width="390" height="12" rx="4" fill="#1e1b4b"/>
        <rect x="88" y="290" width="12" height="68" rx="3" fill="#1e1b4b"/>
        <rect x="400" y="290" width="12" height="68" rx="3" fill="#1e1b4b"/>

        {/* ── LEFT MONITOR ── */}
        <rect x="124" y="253" width="9" height="27" rx="3" fill="#312e81"/>
        <rect x="110" y="277" width="37" height="6" rx="3" fill="#312e81"/>
        <rect x="70" y="142" width="118" height="113" rx="8" fill="#1a1a2e"/>
        <rect x="76" y="148" width="106" height="101" rx="5" fill="#020817"/>
        <rect x="76" y="148" width="106" height="16" rx="5" fill="#0f172a"/>
        <circle cx="83" cy="156" r="2.5" fill="#ef4444" fillOpacity="0.9"/>
        <circle cx="90" cy="156" r="2.5" fill="#f59e0b" fillOpacity="0.9"/>
        <circle cx="97" cy="156" r="2.5" fill="#22c55e" fillOpacity="0.9"/>
        <rect x="105" y="152" width="34" height="9" rx="2" fill="#1e1b4b"/>
        <rect x="108" y="155" width="20" height="3" rx="1" fill="#6366f1" fillOpacity="0.45"/>
        {/* Code lines */}
        <rect x="83" y="171" width="16" height="3" rx="1.2" fill="#7c3aed"/>
        <rect x="101" y="171" width="28" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.7"/>
        <rect x="131" y="171" width="12" height="3" rx="1.2" fill="#f59e0b" fillOpacity="0.7"/>
        <rect x="88" y="178" width="22" height="3" rx="1.2" fill="#6366f1" fillOpacity="0.8"/>
        <rect x="112" y="178" width="34" height="3" rx="1.2" fill="#a78bfa" fillOpacity="0.6"/>
        <rect x="83" y="185" width="30" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.7"/>
        <rect x="115" y="185" width="22" height="3" rx="1.2" fill="#7c3aed" fillOpacity="0.9"/>
        <rect x="88" y="192" width="40" height="3" rx="1.2" fill="#a78bfa" fillOpacity="0.6"/>
        <rect x="83" y="199" width="18" height="3" rx="1.2" fill="#7c3aed"/>
        <rect x="103" y="199" width="30" height="3" rx="1.2" fill="#6366f1" fillOpacity="0.8"/>
        <rect x="88" y="206" width="48" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.6"/>
        <rect x="83" y="213" width="25" height="3" rx="1.2" fill="#a78bfa" fillOpacity="0.7"/>
        <rect x="110" y="213" width="36" height="3" rx="1.2" fill="#6366f1" fillOpacity="0.7"/>
        <rect x="83" y="220" width="14" height="3" rx="1.2" fill="#7c3aed"/>
        <rect x="88" y="227" width="55" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.5"/>
        <rect x="83" y="234" width="38" height="3" rx="1.2" fill="#a78bfa" fillOpacity="0.55"/>
        <rect x="83" y="241" width="2" height="8" rx="1" fill="#818cf8" fillOpacity="0.75"/>

        {/* ── RIGHT MONITOR ── */}
        <rect x="338" y="249" width="9" height="31" rx="3" fill="#312e81"/>
        <rect x="324" y="276" width="37" height="6" rx="3" fill="#312e81"/>
        <rect x="285" y="134" width="126" height="146" rx="8" fill="#1a1a2e"/>
        <rect x="291" y="140" width="114" height="134" rx="5" fill="#020817"/>
        <rect x="291" y="140" width="114" height="18" rx="5" fill="#0f172a"/>
        <circle cx="298" cy="149" r="2.5" fill="#ef4444" fillOpacity="0.9"/>
        <circle cx="305" cy="149" r="2.5" fill="#f59e0b" fillOpacity="0.9"/>
        <circle cx="312" cy="149" r="2.5" fill="#22c55e" fillOpacity="0.9"/>
        <rect x="320" y="144" width="80" height="10" rx="3" fill="#1e1b4b"/>
        <rect x="323" y="147" width="46" height="4" rx="1.5" fill="#6366f1" fillOpacity="0.4"/>
        <rect x="297" y="164" width="101" height="3" rx="1.2" fill="#6366f1" fillOpacity="0.85"/>
        <rect x="297" y="174" width="66" height="5" rx="2" fill="#e2e8f0" fillOpacity="0.65"/>
        <rect x="297" y="183" width="82" height="3" rx="1.2" fill="#94a3b8" fillOpacity="0.45"/>
        <rect x="297" y="189" width="72" height="3" rx="1.2" fill="#94a3b8" fillOpacity="0.38"/>
        {/* Cards */}
        <rect x="297" y="199" width="44" height="33" rx="4" fill="#1e1b4b"/>
        <rect x="300" y="202" width="18" height="3" rx="1.2" fill="#6366f1" fillOpacity="0.7"/>
        <rect x="300" y="208" width="32" height="2.5" rx="1" fill="#94a3b8" fillOpacity="0.38"/>
        <rect x="300" y="213" width="28" height="2.5" rx="1" fill="#94a3b8" fillOpacity="0.32"/>
        <rect x="300" y="221" width="22" height="6" rx="2.5" fill="#6366f1" fillOpacity="0.5"/>
        <rect x="348" y="199" width="44" height="33" rx="4" fill="#1e1b4b"/>
        <rect x="351" y="202" width="20" height="3" rx="1.2" fill="#6366f1" fillOpacity="0.7"/>
        <rect x="351" y="208" width="33" height="2.5" rx="1" fill="#94a3b8" fillOpacity="0.38"/>
        <rect x="351" y="213" width="29" height="2.5" rx="1" fill="#94a3b8" fillOpacity="0.32"/>
        <rect x="351" y="221" width="22" height="6" rx="2.5" fill="#6366f1" fillOpacity="0.5"/>
        {/* Progress bar */}
        <rect x="297" y="240" width="96" height="4.5" rx="2" fill="#1e1b4b"/>
        <rect x="297" y="240" width="64" height="4.5" rx="2" fill="#6366f1" fillOpacity="0.7"/>
        {/* Stat labels */}
        <rect x="297" y="251" width="28" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.45"/>
        <rect x="331" y="251" width="28" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.45"/>
        <rect x="365" y="251" width="28" height="3" rx="1.2" fill="#818cf8" fillOpacity="0.45"/>
        <rect x="297" y="257" width="20" height="3" rx="1.2" fill="#94a3b8" fillOpacity="0.3"/>
        <rect x="331" y="257" width="20" height="3" rx="1.2" fill="#94a3b8" fillOpacity="0.3"/>
        <rect x="365" y="257" width="20" height="3" rx="1.2" fill="#94a3b8" fillOpacity="0.3"/>

        {/* ── CHAIR ── */}
        <rect x="218" y="212" width="64" height="46" rx="8" fill="#1e1b4b"/>
        <rect x="210" y="254" width="80" height="12" rx="6" fill="#1e1b4b"/>
        <rect x="206" y="244" width="7" height="23" rx="3.5" fill="#312e81"/>
        <rect x="287" y="244" width="7" height="23" rx="3.5" fill="#312e81"/>
        <rect x="246" y="266" width="8" height="22" rx="4" fill="#312e81"/>
        <ellipse cx="250" cy="288" rx="22" ry="5" fill="#312e81" fillOpacity="0.65"/>

        {/* ── PERSON ── */}
        <ellipse cx="250" cy="234" rx="24" ry="28" fill="#4338ca"/>
        <path d="M239 212 L250 225 L261 212" stroke="#818cf8" strokeWidth="1.5"
              fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M231 226 Q206 250 193 264" stroke="#fcd34d" strokeWidth="9"
              fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M269 226 Q294 250 307 264" stroke="#fcd34d" strokeWidth="9"
              fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <ellipse cx="191" cy="266" rx="7.5" ry="5.5" fill="#fcd34d"/>
        <ellipse cx="309" cy="266" rx="7.5" ry="5.5" fill="#fcd34d"/>
        {/* Head */}
        <ellipse cx="250" cy="189" rx="21" ry="24" fill="#fcd34d"/>
        <ellipse cx="250" cy="168" rx="21" ry="8" fill="#1e1b4b"/>
        <rect x="229" y="168" width="42" height="12" fill="#1e1b4b"/>
        <ellipse cx="229" cy="179" rx="5" ry="8" fill="#1e1b4b"/>
        <ellipse cx="271" cy="179" rx="5" ry="8" fill="#1e1b4b"/>
        <ellipse cx="229" cy="190" rx="4" ry="5" fill="#fcd34d"/>
        <ellipse cx="271" cy="190" rx="4" ry="5" fill="#fcd34d"/>
        <ellipse cx="242" cy="189" rx="2.8" ry="3.2" fill="#1e1b4b"/>
        <ellipse cx="258" cy="189" rx="2.8" ry="3.2" fill="#1e1b4b"/>
        <circle cx="243" cy="188" r="0.9" fill="white" fillOpacity="0.8"/>
        <circle cx="259" cy="188" r="0.9" fill="white" fillOpacity="0.8"/>
        <path d="M244 199 Q250 205 256 199" stroke="#1e1b4b" strokeWidth="1.6"
              fill="none" strokeLinecap="round"/>
        {/* Headphones */}
        <path d="M229 182 Q229 162 250 162 Q271 162 271 182"
              stroke="#6366f1" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <rect x="224" y="180" width="10" height="14" rx="5" fill="#6366f1"/>
        <rect x="266" y="180" width="10" height="14" rx="5" fill="#6366f1"/>
        <rect x="226" y="183" width="6" height="8" rx="3" fill="#4338ca"/>
        <rect x="268" y="183" width="6" height="8" rx="3" fill="#4338ca"/>
        {/* Keyboard */}
        <rect x="193" y="269" width="114" height="10" rx="3" fill="#0f172a"/>
        <rect x="197" y="271" width="18" height="5" rx="1.5" fill="#1e1b4b"/>
        <rect x="217" y="271" width="18" height="5" rx="1.5" fill="#1e1b4b"/>
        <rect x="237" y="271" width="30" height="5" rx="1.5" fill="#1e1b4b"/>
        <rect x="269" y="271" width="18" height="5" rx="1.5" fill="#1e1b4b"/>
        <rect x="289" y="271" width="14" height="5" rx="1.5" fill="#1e1b4b"/>
        {/* Coffee mug */}
        <rect x="421" y="257" width="22" height="22" rx="3.5" fill="#0f172a"/>
        <path d="M443 262 Q451 262 451 268 Q451 274 443 274"
              stroke="#0f172a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        <rect x="423" y="257" width="18" height="6" rx="2" fill="#4338ca" fillOpacity="0.8"/>
        <path d="M427 252 Q425 247 427 243" stroke="#818cf8" strokeWidth="1.5"
              fill="none" strokeLinecap="round" strokeOpacity="0.45"/>
        <path d="M433 250 Q431 245 433 241" stroke="#818cf8" strokeWidth="1.5"
              fill="none" strokeLinecap="round" strokeOpacity="0.45"/>
        <path d="M439 252 Q437 247 439 243" stroke="#818cf8" strokeWidth="1.5"
              fill="none" strokeLinecap="round" strokeOpacity="0.45"/>

        {/* ── FLOATING TECH BUBBLES ── */}
        <g className="animate-float">
          <circle cx="58" cy="87" r="30" fill="#06060f" stroke="#6366f1" strokeWidth="1.5" strokeOpacity="0.4"/>
          <ellipse cx="58" cy="84" rx="13" ry="5.5" stroke="#61DAFB" strokeWidth="1.3" fill="none"/>
          <ellipse cx="58" cy="84" rx="13" ry="5.5" stroke="#61DAFB" strokeWidth="1.3" fill="none" transform="rotate(60 58 84)"/>
          <ellipse cx="58" cy="84" rx="13" ry="5.5" stroke="#61DAFB" strokeWidth="1.3" fill="none" transform="rotate(120 58 84)"/>
          <circle cx="58" cy="84" r="2.5" fill="#61DAFB"/>
          <text x="58" y="106" textAnchor="middle" fill="#61DAFB" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">React</text>
        </g>

        <g className="animate-float-delay-1">
          <circle cx="442" cy="69" r="30" fill="#06060f" stroke="#6366f1" strokeWidth="1.5" strokeOpacity="0.4"/>
          <rect x="430" y="57" width="24" height="24" rx="4" fill="#3178C6"/>
          <text x="442" y="74" textAnchor="middle" fill="white" fontSize="11" fontWeight="800" fontFamily="sans-serif">TS</text>
          <text x="442" y="90" textAnchor="middle" fill="#93c5fd" fontSize="7" fontWeight="500" fontFamily="sans-serif">TypeScript</text>
        </g>

        <g className="animate-float-delay-2">
          <circle cx="465" cy="198" r="30" fill="#06060f" stroke="#6366f1" strokeWidth="1.5" strokeOpacity="0.4"/>
          <circle cx="465" cy="194" r="12" fill="white"/>
          <text x="464" y="199" textAnchor="middle" fill="black" fontSize="14" fontWeight="900" fontFamily="sans-serif">N</text>
          <text x="465" y="217" textAnchor="middle" fill="#e2e8f0" fontSize="7" fontWeight="500" fontFamily="sans-serif">Next.js</text>
        </g>

        {/* Decorative particles */}
        <circle cx="40"  cy="178" r="4.5" fill="#6366f1" fillOpacity="0.28"/>
        <circle cx="28"  cy="208" r="3"   fill="#818cf8" fillOpacity="0.18"/>
        <circle cx="50"  cy="230" r="2"   fill="#6366f1" fillOpacity="0.14"/>
        <circle cx="480" cy="310" r="4.5" fill="#6366f1" fillOpacity="0.28"/>
        <circle cx="493" cy="285" r="3"   fill="#818cf8" fillOpacity="0.18"/>
        <circle cx="468" cy="332" r="2"   fill="#6366f1" fillOpacity="0.14"/>
        <circle cx="158" cy="42"  r="3"   fill="#6366f1" fillOpacity="0.22"/>
        <circle cx="372" cy="34"  r="3.5" fill="#818cf8" fillOpacity="0.18"/>
        <circle cx="422" cy="126" r="2.5" fill="#a78bfa" fillOpacity="0.18"/>
      </svg>
    </div>
  );
}
