import { Sparkline, ConfusionMatrix, NeuralNet, FlowChartGlow } from "@/components/motifs/Motifs";

const stats = [
  { title: "Data Science", meta: "Practicing for 6+ years", motif: <Sparkline className="w-full h-auto text-muted-foreground" /> },
  { title: "Systems Thinker", meta: "End to end", motif: <FlowChartGlow className="w-24 h-auto text-muted-foreground" /> },
  { title: "Evaluation First", meta: "Measure before scale", motif: <ConfusionMatrix className="w-12 h-12 mx-auto text-muted-foreground" /> },
  {
    title: "Gen AI Engineer",
    meta: "2+ years professional/enterprise experience",
    motif: (
      <div className="relative -mt-2 translate-x-1 scale-[1.12]">
        <NeuralNet className="w-24 h-auto text-muted-foreground" />
      </div>
    ),
  },
];

const Stats = () => (
  <section className="py-16">
    <div className="container">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.title} className="neu p-6 flex flex-col gap-4">
            <div className="neu-inset overflow-visible p-4 h-20 flex items-center justify-center">
              {s.motif}
            </div>
            <div>
              <div className="font-display text-2xl md:text-3xl font-bold text-primary text-glow leading-tight">{s.title}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
