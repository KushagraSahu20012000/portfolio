const skillGroups = [
  {
    title: "Methods",
    items: [
      "Machine Learning",
      "NLP",
      "Time Series",
      "GenAI / RAG",
      "Prompt Engineering",
      "Evaluation",
      "System Design",
      "AI Native",
      "Statistics",
    ],
  },
  { title: "Stack", items: ["Python", "Langchain", "LLM", "TensorFlow", "scikit-learn", "PySpark", "SQL"] },
  { title: "Platform", items: ["Azure Synapse", "Databricks", "Weaviate", "Streamlit", "Docker", "Git"] },
];

const Skills = () => (
  <section id="skills" className="py-24">
    <div className="container">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">02 — Skills</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Methods, tools, and systems thinking, used <span className="text-primary">on purpose</span>.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {skillGroups.map((g) => (
          <div key={g.title} className="neu p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">{g.title}</p>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="neu-chip px-3 py-1.5 text-xs text-foreground">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
