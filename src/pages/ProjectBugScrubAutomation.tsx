import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Award, ExternalLink, Github, Linkedin } from "lucide-react";
import { NeuralNet } from "@/components/motifs/Motifs";

const decisions = [
  {
    title: "Built from scratch - architecture first",
    hypothesis: "An end-to-end architecture designed in-house would reduce rework and keep delivery velocity high.",
    evidence: "Indexing and loading PDFs was slow and noisy, chunk quality varied, and latency hurt feedback loops.",
    outcome: "Established the full AI pipeline foundation and pivoted to targeted HTML retrieval for higher precision and lower latency.",
  },
  {
    title: "Anti-hallucination pivot - more context to better context",
    hypothesis: "Feeding more context to the model would lift answer quality.",
    evidence: "Logged hallucination rate climbed with context size, and ablation showed retrieval quality dominated.",
    outcome: "Moved to Weaviate HNSW embeddings with fewer, better chunks and a measurable quality lift.",
  },
];

const useCases = [
  {
    title: "Data Extraction",
    body: "Pulling structured signals out of email chains, service requests, engineer notes, and defect workflows.",
  },
  {
    title: "Gen AI Powered Text Data Classification",
    body: "Classifying information across multiple sources, layers, and targeted system components like Feature, Hardware, and Version.",
  },
  {
    title: "Web-based and Big-data RAG",
    body: "Grounding responses across targeted web retrieval and large-scale configuration data.",
  },
  {
    title: "Dynamic Template-based Summary",
    body: "Generating consistent summaries with templates that adapt to the underlying defect context.",
  },
];

const ProjectBugScrubAutomation = () => {
  useEffect(() => {
    document.title = "Project - Bug Scrub Automation (TSIA 2025) | Kushagra Sahu";
    const desc = "Bug Scrub Automation: an LLM chain/orchestration pipeline that won TSIA Star Awards 2025 for AI in Professional Services.";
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
      <div className="container pt-8">
        <Link to="/" className="neu-pressable inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to portfolio
        </Link>
      </div>

      <section className="container pt-12 pb-16">
        <div className="inline-flex items-center gap-2 neu-chip px-4 py-2 mb-6 text-[10px] uppercase tracking-widest text-primary">
          <Award className="w-3 h-3" />
          <span>
            TSIA Star Awards <span className="font-semibold text-foreground">Winner</span> 2025 · AI in Professional Services
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] mb-6 max-w-4xl">
          Bug Scrub Automation
          <span className="block text-primary text-glow mt-2">Production-grade LLM orchestration across extraction, classification, retrieval, and summary.</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
          Major contributor to an AI system for a Fortune 500 enterprise, now live in production
          with 200-400 projects per month and thousands of bugs being processed, achieving 80%
          recall on domain-heavy classification over large-scale configuration data.
        </p>

        <div className="mt-10 grid md:grid-cols-4 gap-4">
          {[
            { k: "Role", v: "AI Engineer" },
            { k: "Year", v: "2024-2026" },
            { k: "Recall", v: "~80%" },
            { k: "Volume", v: "200-400 / mo" },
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
            <Award className="w-4 h-4" /> TSIA use-case document <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <span className="neu-chip px-4 py-2 text-xs text-muted-foreground">Python - Langchain/Langgraph - Weaviate/FAISS - HuggingFace - GPT - Streamlit</span>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">01 - Context</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">Two real constraints, not the obvious ones.</h2>
          </div>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <div className="neu p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-2">Tribal knowledge</h3>
              <p>
                Network-systems domain knowledge was fragmented across teams and lived inside individual
                engineer experience.
              </p>
            </div>
            <div className="neu p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-2">Validation bottleneck</h3>
              <p>
                Result validation depended on already-busy experts, so every hypothesis had to be cheap
                to test and easy to defend.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">02 - Major use cases</p>
          <h2 className="font-display text-2xl md:text-4xl font-bold">
            Where the system <span className="text-primary">earned its keep</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase) => (
            <article key={useCase.title} className="neu p-6">
              <h3 className="font-display text-lg md:text-xl font-bold mb-3">{useCase.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{useCase.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">03 - Key decisions</p>
          <h2 className="font-display text-2xl md:text-4xl font-bold">
            Hypothesis to evidence to <span className="text-primary">outcome</span>.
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

      <section className="container py-12">
        <div className="neu p-8 md:p-12 grid md:grid-cols-[2fr_1fr] gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">04 - Unique contribution</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">Instrument, evaluate, decide.</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The highest leverage came from instrumenting the system, deriving insight from its
              behavior, and treating filtered expert feedback as a prioritization signal.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The deliverable was not just a model, but a defensible chain of evidence behind each
              architectural decision.
            </p>
          </div>
          <div className="neu-inset p-6 text-muted-foreground">
            <NeuralNet className="w-full h-auto" />
            <p className="text-[10px] uppercase tracking-widest mt-3 text-center">llm chain/orchestration</p>
          </div>
        </div>
      </section>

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

export default ProjectBugScrubAutomation;
