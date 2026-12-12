const nodes = [
  [60, 80], [180, 40], [320, 70], [400, 180], [350, 320], [210, 380], [70, 300], [30, 190],
] as const;

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />
      <svg viewBox="0 0 430 430" className="relative h-full w-full">
        <defs>
          <linearGradient id="shield" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--sky)" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
        </defs>
        <circle cx="215" cy="215" r="170" fill="none" stroke="var(--sky)" strokeOpacity="0.18" />
        <circle cx="215" cy="215" r="120" fill="none" stroke="var(--sky)" strokeOpacity="0.25" strokeDasharray="4 8" className="animate-dash" />
        {nodes.map(([x, y], i) => {
          const next = nodes[(i + 3) % nodes.length] ?? nodes[0];
          return (
            <g key={i}>
              <line x1={x} y1={y} x2="215" y2="215" stroke="var(--sky)" strokeOpacity="0.22" />
              <line x1={x} y1={y} x2={next[0]} y2={next[1]} stroke="var(--sky)" strokeOpacity="0.1" />
              <circle cx={x} cy={y} r="5" fill="var(--sky)" className="animate-pulse-dot" style={{ animationDelay: `${i * 0.3}s` }} />
            </g>
          );
        })}
        <g className="animate-float" style={{ transformOrigin: "215px 215px" }}>
          <path d="M215 120 L285 148 V210 C285 258 255 292 215 310 C175 292 145 258 145 210 V148 Z" fill="var(--navy-soft)" stroke="url(#shield)" strokeWidth="3" />
          <rect x="192" y="200" width="46" height="38" rx="6" fill="url(#shield)" />
          <path d="M200 200 V188 a15 15 0 0 1 30 0 V200" fill="none" stroke="url(#shield)" strokeWidth="5" />
          <circle cx="215" cy="217" r="4.5" fill="var(--navy)" />
          <rect x="213" y="219" width="4" height="9" rx="2" fill="var(--navy)" />
        </g>
      </svg>
      <div className="absolute bottom-6 left-0 rounded-xl border border-navy-foreground/10 bg-navy-soft/80 px-4 py-2 font-mono text-xs text-sky shadow-lift backdrop-blur">
        $ status --learning <span className="text-navy-foreground">active</span>
      </div>
      <div className="absolute right-0 top-10 rounded-xl border border-navy-foreground/10 bg-navy-soft/80 px-4 py-2 font-mono text-xs text-navy-foreground/80 shadow-lift backdrop-blur">
        TLS 1.3 · <span className="text-sky">secure</span>
      </div>
    </div>
  );
}
