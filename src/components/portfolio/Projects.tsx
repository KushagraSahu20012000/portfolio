import { Award, ArrowUpRight, ExternalLink, Database, Sparkles } from "lucide-react";
import { Sparkline, NeuralNet, OpenBookOrbit } from "@/components/motifs/Motifs";

const Projects = () => (
  <section id="projects" className="py-24">
    <div className="container">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">03 — Selected work</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Built, measured, <span className="text-primary">shipped</span>.
        </h2>
      </div>

      {/* Featured */}
      <article className="neu p-8 md:p-10 mb-8 group transition-transform hover:-translate-y-1">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
          <div>
            <div className="inline-flex items-center gap-2 neu-chip px-3 py-1.5 mb-5 text-[10px] uppercase tracking-widest text-primary">
              <Award className="w-3 h-3" />
              <span>
                TSIA Star Awards <span className="font-semibold text-foreground">Winner</span> 2025 · AI in Professional Services
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Bug Scrub Automation
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              An LLM chain/orchestration pipeline for defect resolution and triage,
              running live at enterprise scale.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-3"><span className="text-primary">●</span> Built from scratch and designed the end-to-end AI architecture, from retrieval to evaluation.</li>
              <li className="flex gap-3"><span className="text-primary">●</span> Replaced "more context" with Weaviate HNSW — fewer, better chunks.</li>
              <li className="flex gap-3"><span className="text-primary">●</span> ~80% recall across a domain-heavy LLM chain/orchestration pipeline.</li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Won TSIA Star Awards in 2025 for AI in Professional Services.
            </p>
          </div>
          <div className="neu-inset p-5 w-full md:w-56">
            <NeuralNet className="w-full h-auto text-muted-foreground" />
            <p className="text-[10px] uppercase tracking-widest mt-3 text-center text-muted-foreground">llm chain/orchestration</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="/projects/bug-scrub-automation" className="inline-flex items-center gap-2 text-primary text-sm font-medium">
            View project details
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="https://cdn.prod.website-files.com/65932a5f2ab5244b61f0cc94/68cb3255276700e287572fdc_A-1814%20Cisco%20Systems%202025%20AI%20Excellence%20in%20Professional%20Services.pdf"
            target="_blank"
            rel="noreferrer"
            className="neu-pressable px-3 py-1.5 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
          >
            TSIA use-case document <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </article>

      {/* Other projects */}
      <div className="grid md:grid-cols-2 gap-6">
        <article className="neu p-7 flex flex-col gap-5 md:col-span-2 group transition-transform hover:-translate-y-1">
          <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-start">
            <div>
              <div className="inline-flex items-center gap-2 neu-chip px-3 py-1.5 mb-4 text-[10px] uppercase tracking-widest text-primary">
                <Sparkles className="w-3 h-3" /> Live now · AI-native product
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-2">Bright Minds</h3>
              <p className="text-sm text-muted-foreground max-w-3xl">
                A full-stack, proudly vibe-coded interactive book platform for curious minds, built to make
                custom learning books free, inclusive, and AI-native from day one.
              </p>
            </div>
            <div className="neu-inset p-4 w-full lg:w-60 text-muted-foreground">
              <OpenBookOrbit className="w-full h-auto" />
              <p className="text-[10px] uppercase tracking-widest mt-3 text-center">interactive books · ai-native</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-muted-foreground">
            {[
              "100% vibe-coded with Copilot + frontier models",
              "Live generation with GPT-OSS-120B via Groq",
              "Hindi support and neurodivergent-friendly design",
              "Free-to-use product with live books, feedback, and upgrades",
            ].map((item) => (
              <div key={item} className="neu-inset p-4 leading-relaxed">
                {item}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Lovable",
              "Vercel",
              "Hugging Face Spaces",
              "LangChain/LangGraph",
            ].map((t) => (
              <span key={t} className="neu-chip px-3 py-1 text-[11px] text-muted-foreground">{t}</span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/projects/bright-minds" className="inline-flex items-center gap-2 text-primary text-sm font-medium">
              View project details
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://bright-minds-ai.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="neu-pressable px-3 py-1.5 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
            >
              Live <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/KushagraSahu20012000/interactive_book"
              target="_blank"
              rel="noreferrer"
              className="neu-pressable px-3 py-1.5 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
            >
              GitHub <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </article>

        <article className="neu p-7 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold mb-2">Market Intelligence System</h3>
              <p className="text-sm text-muted-foreground">
                Time-series forecasting + NLP-driven sentiment to surface short-horizon signals
                in an interactive Streamlit cockpit.
              </p>
            </div>
            <div className="neu-inset p-3 w-24 shrink-0 text-muted-foreground">
              <Sparkline className="w-full h-auto" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Time Series", "NLP", "Streamlit", "Python"].map((t) => (
              <span key={t} className="neu-chip px-3 py-1 text-[11px] text-muted-foreground">{t}</span>
            ))}
          </div>
        </article>

        <article className="neu p-7 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold mb-2">CKD Big Data Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Chronic kidney disease identification across ~400M rows of U.S. patient data,
                analyzed through PySpark + Azure Synapse to derive quality-checked signals and
                population-level insights.
              </p>
            </div>
            <div className="neu-inset p-3 w-20 h-20 shrink-0 flex items-center justify-center text-muted-foreground">
              <Database className="w-9 h-9" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["PySpark", "Azure Synapse", "SQL"].map((t) => (
              <span key={t} className="neu-chip px-3 py-1 text-[11px] text-muted-foreground">{t}</span>
            ))}
          </div>
        </article>
      </div>

      <a
        href="https://github.com/KushagraSahu20012000"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        More on GitHub <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  </section>
);

export default Projects;
