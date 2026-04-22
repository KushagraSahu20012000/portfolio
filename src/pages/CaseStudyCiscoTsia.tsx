import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Award, ExternalLink, Github, Linkedin } from "lucide-react";
import { NeuralNet, ConfusionMatrix, Sparkline, GaussianCurve, RegressionScatter } from "@/components/motifs/Motifs";

const decisions = [
  {
    title: "Retrieval pivot — PDF → targeted HTML pages",
    hypothesis: "Storing/searching full PDFs would be the simplest source of truth for network-systems docs.",
    evidence: "Indexing & loading PDFs was slow and noisy; chunk quality varied; latency hurt feedback loops.",
    outcome: "Switched to targeted HTML page retrieval — higher precision, lower latency, simpler ingestion.",
  },
  {
    title: "Anti-hallucination pivot — more context → better context",
    hypothesis: "Client believed feeding more context to the LLM would lift answer quality.",
    evidence: "Logged hallucination rate climbed with context size; ablation showed retrieval quality dominated.",
    outcome: "Moved to Weaviate HNSW embeddings — fewer, better chunks. Convinced stakeholders with data.",
  },
];

const CaseStudyCiscoTsia = () => {
  useEffect(() => {
    document.title = "Case Study — Cisco AI for Professional Services (TSIA 2025) · Kushagra Sahu";
    const desc = "How a multi-LLM retrieval pipeline won TSIA 2025: pivoting from PDF to HTML retrieval and from more-context to Weaviate HNSW embeddings — measured at ~80% recall.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      {/* top bar */}
      <div className="container pt-8">
        <Link to="/" className="neu-pressable inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to portfolio
        </Link>
      </div>

      {/* Header */}
      <section className="container pt-12 pb-16">
        <div className="inline-flex items-center gap-2 neu-chip px-4 py-2 mb-6 text-[10px] uppercase tracking-widest text-primary">
          <Award className="w-3 h-3" /> TSIA 2025 · Best AI in Professional Services
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] mb-6 max-w-4xl">
          Cisco AI for Professional Services
          <span className="block text-primary text-glow mt-2">a multi-LLM retrieval pipeline, measured.</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
          Live in production with 200–400 projects per month and thousands of defects, achieving
          ~80% recall on a domain-heavy, multi-LLM pipeline.
        </p>

        <div className="mt-10 grid md:grid-cols-4 gap-4">
          {[
            { k: "Role", v: "Sr. SE — Data Science" },
            { k: "Year", v: "2024 — Present" },
            { k: "Recall", v: "~80%" },
            { k: "Volume", v: "200–400 / mo" },
          ].map((m) => (
            <div key={m.k} className="neu p-5">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{m.k}</p>
              <p className="font-display text-xl font-bold mt-1">{m.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://cdn.prod.website-files.com/65932a5f2ab5244b61f0cc94/68cb3255276700e287572fdc_A-1814%20Cisco%20Systems%202025%20AI%20Excellence%20in%20Professional%20Services.pdf"
            target="_blank"
            rel="noreferrer"
            className="neu-pressable inline-flex items-center gap-2 px-5 py-2.5 text-sm text-primary"
          >
            <Award className="w-4 h-4" /> Award PDF <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <span className="neu-chip px-4 py-2 text-xs text-muted-foreground">Stack · Python · Weaviate · LLMs · HNSW · RAG</span>
        </div>
      </section>

      {/* Context */}
      <section className="container py-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">01 — Context</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">Two real constraints, not the obvious ones.</h2>
          </div>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <div className="neu p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-2">Tribal knowledge</h3>
              <p>Network-systems domain knowledge wasn't well-documented or segregated — it lived
              inside individual engineers' experience, fragmented and inconsistent across teams.</p>
            </div>
            <div className="neu p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-2">Validation as a bottleneck</h3>
              <p>Result validation depended on already-busy network engineers. Every hypothesis had
              to be cheap to test and obvious to defend — or it never got reviewed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="container py-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">02 — My role</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">Decisions, metrics, and not redoing work.</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Decision ownership to avoid future rework",
              "Defining and measuring the right metrics",
              "Designing efficient solutions that actually shipped",
              "Reviewing results & feedback passionately",
              "Proposing creative alternatives when defaults failed",
              "Collaborating across busy domain experts",
            ].map((r) => (
              <div key={r} className="neu p-5 text-sm text-muted-foreground">{r}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Decisions */}
      <section className="container py-12">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">03 — Key decisions</p>
          <h2 className="font-display text-2xl md:text-4xl font-bold">
            Hypothesis → evidence → <span className="text-primary">outcome</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {decisions.map((d, i) => (
            <article key={d.title} className="neu p-7 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg md:text-xl font-bold">{d.title}</h3>
                <div className="neu-inset w-10 h-10 rounded-full flex items-center justify-center text-primary text-sm font-display font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="space-y-3 text-sm">
                {[
                  { label: "Hypothesis", text: d.hypothesis },
                  { label: "Evidence", text: d.evidence },
                  { label: "Outcome", text: d.outcome },
                ].map((row) => (
                  <div key={row.label} className="neu-inset p-4">
                    <p className="text-[10px] uppercase tracking-widest text-primary mb-1">{row.label}</p>
                    <p className="text-muted-foreground leading-relaxed">{row.text}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Unique contribution */}
      <section className="container py-12">
        <div className="neu p-8 md:p-12 grid md:grid-cols-[2fr_1fr] gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">04 — Unique contribution</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">
              Data-first over opinion-first.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              As a data scientist at core, I read systems through their data. Monitoring logs and
              actual outputs surfaced root causes that conversations couldn't. Treating filtered,
              targeted human feedback as a prioritization signal — not noise — let us spend
              expert time on the issues that actually moved the metric.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The deliverable wasn't a model. It was a defensible chain of evidence behind every
              architectural decision.
            </p>
          </div>
          <div className="neu-inset p-6 text-muted-foreground">
            <NeuralNet className="w-full h-auto" />
            <p className="text-[10px] uppercase tracking-widest mt-3 text-center">multi-llm, evaluated</p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="container py-12">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">05 — Results</p>
          <h2 className="font-display text-2xl md:text-4xl font-bold">
            Live, measured, <span className="text-primary">recognized</span>.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { v: "TSIA 2025", k: "AI in Professional Services", motif: <ConfusionMatrix className="w-12 h-12 mx-auto text-muted-foreground" /> },
            { v: "~80%", k: "Pipeline recall", motif: <GaussianCurve className="w-full h-auto text-muted-foreground" /> },
            { v: "200–400", k: "Projects per month", motif: <Sparkline className="w-full h-auto text-muted-foreground" /> },
            { v: "1000s", k: "Defects processed", motif: <RegressionScatter className="w-full h-auto text-muted-foreground" /> },
          ].map((s) => (
            <div key={s.k} className="neu p-6 flex flex-col gap-4">
              <div className="neu-inset p-4 h-20 flex items-center justify-center">{s.motif}</div>
              <div>
                <div className="font-display text-2xl md:text-3xl font-bold text-primary text-glow">{s.v}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.k}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What I'd do differently */}
      <section className="container py-12">
        <div className="neu p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">06 — What I'd do differently</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">
            Invest deeper, sooner, in <span className="text-primary">domain & product vision</span>.
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            Looking back, the single highest-leverage move would have been to spend more time
            up-front internalizing the network-systems domain and product vision. My estimate:
            roughly <span className="text-foreground font-medium">90% of wasted iterations</span>{" "}
            could have been avoided by aligning on the right questions before reaching for the
            right tools.
          </p>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="container pt-12">
        <div className="flex flex-wrap items-center justify-between gap-6 neu p-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to portfolio
          </Link>
          <div className="flex gap-3">
            <a href="https://github.com/KushagraSahu20012000" target="_blank" rel="noreferrer" className="neu-pressable w-10 h-10 inline-flex items-center justify-center text-muted-foreground hover:text-primary"><Github className="w-4 h-4" /></a>
            <a href="https://www.linkedin.com/in/kushagra-sahu-425548183" target="_blank" rel="noreferrer" className="neu-pressable w-10 h-10 inline-flex items-center justify-center text-muted-foreground hover:text-primary"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CaseStudyCiscoTsia;
