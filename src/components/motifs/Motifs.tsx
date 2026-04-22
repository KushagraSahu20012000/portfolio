// Tiny SVG motifs — subtle scientific accents. All use currentColor or `text-primary`.

type MotifProps = { className?: string };

export const RegressionScatter = ({ className }: MotifProps) => (
  <svg viewBox="0 0 120 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="8" y1="72" x2="112" y2="72" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
    <line x1="8" y1="8" x2="8" y2="72" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
    {[
      [16, 60], [24, 58], [32, 52], [40, 50], [48, 44], [56, 40],
      [64, 36], [72, 30], [80, 28], [88, 22], [96, 18], [104, 14],
      [28, 62], [44, 56], [60, 46], [76, 38], [92, 26],
      [20, 66], [50, 54], [70, 42], [86, 32], [100, 20],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2" className="fill-primary" opacity="0.7" />
    ))}
    <line x1="10" y1="68" x2="110" y2="14" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="3 2" />
  </svg>
);

export const GaussianCurve = ({ className }: MotifProps) => (
  <svg viewBox="0 0 120 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="6" y1="52" x2="114" y2="52" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
    <path
      d="M 6 52 Q 30 52 40 48 Q 52 42 60 12 Q 68 42 80 48 Q 90 52 114 52"
      stroke="hsl(var(--primary))"
      strokeWidth="1.5"
      fill="hsl(var(--primary) / 0.12)"
    />
    <line x1="60" y1="12" x2="60" y2="52" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 2" />
  </svg>
);

export const Sparkline = ({ className }: MotifProps) => (
  <svg viewBox="0 0 120 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M 4 28 L 16 24 L 28 30 L 40 18 L 52 22 L 64 12 L 76 16 L 88 8 L 100 14 L 116 4"
      stroke="hsl(var(--primary))"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="116" cy="4" r="2.5" fill="hsl(var(--primary))" />
  </svg>
);

export const ConfusionMatrix = ({ className }: MotifProps) => (
  <svg viewBox="0 0 60 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="24" height="24" rx="2" fill="hsl(var(--primary) / 0.55)" />
    <rect x="32" y="4" width="24" height="24" rx="2" fill="hsl(var(--primary) / 0.15)" />
    <rect x="4" y="32" width="24" height="24" rx="2" fill="hsl(var(--primary) / 0.15)" />
    <rect x="32" y="32" width="24" height="24" rx="2" fill="hsl(var(--primary) / 0.6)" />
    <text x="16" y="20" textAnchor="middle" className="fill-primary-foreground" fontSize="9" fontWeight="600">TP</text>
    <text x="44" y="20" textAnchor="middle" className="fill-foreground" fontSize="8" opacity="0.6">FP</text>
    <text x="16" y="48" textAnchor="middle" className="fill-foreground" fontSize="8" opacity="0.6">FN</text>
    <text x="44" y="48" textAnchor="middle" className="fill-primary-foreground" fontSize="9" fontWeight="600">TN</text>
  </svg>
);

export const SVMargin = ({ className }: MotifProps) => (
  <svg viewBox="0 0 120 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="10" y1="70" x2="110" y2="10" stroke="hsl(var(--primary))" strokeWidth="1.5" />
    <line x1="10" y1="58" x2="110" y2="-2" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
    <line x1="10" y1="82" x2="110" y2="22" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
    {[[20, 65], [30, 70], [42, 64], [22, 50], [38, 56]].map(([x, y], i) => (
      <circle key={`a${i}`} cx={x} cy={y} r="2.5" className="fill-primary" opacity="0.8" />
    ))}
    {[[78, 22], [92, 18], [104, 12], [86, 30], [100, 26]].map(([x, y], i) => (
      <circle key={`b${i}`} cx={x} cy={y} r="2.5" stroke="currentColor" strokeWidth="1.2" />
    ))}
  </svg>
);

export const NeuralNet = ({ className }: MotifProps) => {
  const layers = [
    [16, 36, 56],
    [10, 26, 42, 58],
    [16, 36, 56],
    [26, 46],
  ];
  const xs = [10, 40, 70, 100];
  return (
    <svg viewBox="0 0 110 70" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {xs.slice(0, -1).map((x, li) =>
        layers[li].map((y1, i) =>
          layers[li + 1].map((y2, j) => (
            <line
              key={`l${li}-${i}-${j}`}
              x1={x}
              y1={y1}
              x2={xs[li + 1]}
              y2={y2}
              stroke="hsl(var(--primary))"
              strokeOpacity="0.25"
              strokeWidth="0.6"
            />
          )),
        ),
      )}
      {layers.map((layer, li) =>
        layer.map((y, i) => (
          <circle
            key={`n${li}-${i}`}
            cx={xs[li]}
            cy={y}
            r="3"
            className="fill-primary"
            opacity={0.5 + (li / 6)}
          />
        )),
      )}
    </svg>
  );
};

export const AIRobot = ({ className }: MotifProps) => (
  <svg viewBox="0 0 120 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {/* antenna */}
    <line x1="60" y1="20" x2="60" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="60" cy="6" r="3" className="fill-primary animate-pulse-glow" />
    {/* head */}
    <rect x="30" y="20" width="60" height="48" rx="10" stroke="currentColor" strokeWidth="1.5" />
    {/* eyes */}
    <circle cx="46" cy="42" r="4" className="fill-primary" />
    <circle cx="74" cy="42" r="4" className="fill-primary" />
    {/* mouth speaker */}
    <line x1="46" y1="56" x2="74" y2="56" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    <line x1="50" y1="60" x2="70" y2="60" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    {/* neck */}
    <line x1="60" y1="68" x2="60" y2="76" stroke="currentColor" strokeWidth="1.5" />
    {/* body */}
    <rect x="22" y="76" width="76" height="50" rx="8" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="60" cy="100" r="6" className="fill-primary" opacity="0.6" />
    <line x1="36" y1="116" x2="84" y2="116" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    {/* arms */}
    <line x1="22" y1="86" x2="10" y2="100" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="98" y1="86" x2="110" y2="100" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
