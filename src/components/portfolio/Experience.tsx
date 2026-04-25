const roles = [
  {
    company: "Persistent Systems",
    title: "Senior Software Engineer — Data Science",
    period: "Jul 2024 — Present",
    body: "Leading design and evaluation of LLM chains and orchestration pipelines for enterprise clients. Owns metric definition, evaluation harnesses, and architectural decisions. Contributed to a TSIA-award-winning AI product.",
  },
  {
    company: "Persistent Systems",
    title: "Software Engineer — Data Science",
    period: "Jul 2022 — Jul 2024",
    body: "Worked on CKD analysis across large-scale healthcare data using PySpark and Azure Synapse, focusing on quality-checked signals and population-level insights. Also contributed through internal trainings, rapid POCs, internal projects, and hackathons across data and AI themes.",
  },
];

const Experience = () => (
  <section id="experience" className="py-24">
    <div className="container">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">04 — Experience</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Production systems, <span className="text-primary">real constraints</span>.
        </h2>
      </div>

      <div className="relative pl-8">
        <div className="absolute left-2 top-2 bottom-2 w-px bg-border" />
        {roles.map((r) => (
          <div key={r.title + r.period} className="relative mb-8 last:mb-0">
            <div className="absolute -left-[26px] top-3 w-3 h-3 rounded-full bg-primary shadow-[0_0_0_4px_hsl(var(--background)),0_0_20px_hsl(var(--primary)/0.5)]" />
            <div className="neu p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display text-lg font-bold">{r.title}</h3>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{r.period}</span>
              </div>
              <p className="text-sm text-primary mb-3">{r.company}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
