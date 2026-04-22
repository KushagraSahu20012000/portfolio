import { Sparkline, ConfusionMatrix, GaussianCurve, RegressionScatter } from "@/components/motifs/Motifs";

const stats = [
  { label: "Years in Data Science", value: "4+", motif: <Sparkline className="w-full h-auto text-muted-foreground" /> },
  { label: "TSIA AI Award", value: "2025", motif: <ConfusionMatrix className="w-12 h-12 mx-auto text-muted-foreground" /> },
  { label: "Pipeline Recall", value: "~80%", motif: <GaussianCurve className="w-full h-auto text-muted-foreground" /> },
  { label: "Projects / month", value: "200–400", motif: <RegressionScatter className="w-full h-auto text-muted-foreground" /> },
];

const Stats = () => (
  <section className="py-16">
    <div className="container">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="neu p-6 flex flex-col gap-4">
            <div className="neu-inset p-4 h-20 flex items-center justify-center">
              {s.motif}
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-primary text-glow">{s.value}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
