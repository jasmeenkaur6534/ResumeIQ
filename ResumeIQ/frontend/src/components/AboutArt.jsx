export default function AboutArt() {
  return (
    <svg className="about-art" viewBox="0 0 560 440" role="img" aria-label="Illustration of a resume being checked by ResumeIQ">
      <rect x="1" y="1" width="558" height="438" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />

      <g>
        <rect x="64" y="44" width="270" height="352" fill="#fff" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="106" cy="92" r="22" fill="#1E3A8A" />
        <rect x="140" y="78" width="130" height="12" fill="#1E293B" />
        <rect x="140" y="98" width="86" height="8" fill="#94A3B8" />
        <rect x="88" y="136" width="64" height="8" fill="#2563EB" />
        {[156, 172, 188].map((y, i) => (
          <rect key={y} x="88" y={y} width={[210, 190, 150][i]} height="7" fill="#E2E8F0" />
        ))}
        <rect x="88" y="222" width="64" height="8" fill="#2563EB" />
        {[242, 258, 274, 290].map((y, i) => (
          <rect key={y} x="88" y={y} width={[200, 176, 208, 120][i]} height="7" fill="#E2E8F0" />
        ))}
        <rect x="88" y="318" width="64" height="8" fill="#2563EB" />
        {[338, 354].map((y, i) => (
          <rect key={y} x="88" y={y} width={[180, 140][i]} height="7" fill="#E2E8F0" />
        ))}

        <rect x="84" y="236" width="214" height="18" fill="#DBEAFE" opacity="0.75" />
      </g>

      <g>
        <rect x="372" y="44" width="164" height="150" fill="#fff" stroke="#1E293B" strokeWidth="2" />
        <circle cx="454" cy="104" r="36" fill="none" stroke="#E2E8F0" strokeWidth="9" />
        <circle cx="454" cy="104" r="36" fill="none" stroke="#10B981" strokeWidth="9" strokeLinecap="round" strokeDasharray="226" strokeDashoffset="52" transform="rotate(-90 454 104)" />
        <text x="454" y="113" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="28" fill="#0F172A">78</text>
        <text x="454" y="168" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="13" fill="#047857">Strong match</text>
        <text x="454" y="184" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="10" fill="#64748B">Sample score</text>
      </g>

      <g fontFamily="Inter, Arial, sans-serif" fontWeight="600" fontSize="12">
        <rect x="372" y="216" width="68" height="26" fill="#D1FAE5" /><text x="406" y="233" textAnchor="middle" fill="#047857">Python</text>
        <rect x="448" y="216" width="60" height="26" fill="#D1FAE5" /><text x="478" y="233" textAnchor="middle" fill="#047857">React</text>
        <rect x="372" y="250" width="54" height="26" fill="#FEE2E2" /><text x="399" y="267" textAnchor="middle" fill="#B91C1C">SQL</text>
        <rect x="434" y="250" width="72" height="26" fill="#FEE2E2" /><text x="470" y="267" textAnchor="middle" fill="#B91C1C">Docker</text>
      </g>

      <g>
        <path d="M368 372l56 56" stroke="#1E3A8A" strokeWidth="16" strokeLinecap="round" transform="translate(30 -20)" />
        <circle cx="352" cy="330" r="64" fill="#fff" stroke="#1E3A8A" strokeWidth="11" />
        <text x="352" y="348" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="46" fill="#1E3A8A">IQ</text>
      </g>

      <path d="M520 300c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z" fill="#3B5BDB" />
      <path d="M40 410c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill="#3B5BDB" />
    </svg>
  );
}
