import { Award, ArrowUpRight, ExternalLink } from "lucide-react";
import { Sparkline, ConfusionMatrix, NeuralNet } from "@/components/motifs/Motifs";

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
      <a
        href="/case-study/cisco-tsia"
        className="block neu p-8 md:p-10 mb-8 group transition-transform hover:-translate-y-1"
      >
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
          <div>
            <div className="inline-flex items-center gap-2 neu-chip px-3 py-1.5 mb-5 text-[10px] uppercase tracking-widest text-primary">
              <Award className="w-3 h-3" /> TSIA Award · 2025 · Featured
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Cisco AI for Professional Services
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              A multi-LLM, retrieval-grounded pipeline for network-systems defect resolution —
              live with hundreds of projects monthly.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-3"><span className="text-primary">●</span> Pivoted PDF→targeted HTML retrieval for higher quality, lower latency.</li>
              <li className="flex gap-3"><span className="text-primary">●</span> Replaced "more context" with Weaviate HNSW — fewer, better chunks.</li>
              <li className="flex gap-3"><span className="text-primary">●</span> ~80% recall across a domain-heavy, multi-LLM pipeline.</li>
            </ul>
          </div>
          <div className="neu-inset p-5 w-full md:w-56">
            <NeuralNet className="w-full h-auto text-muted-foreground" />
            <p className="text-[10px] uppercase tracking-widest mt-3 text-center text-muted-foreground">multi-llm pipeline</p>
          </div>
        </div>
        <div className="mt-8 inline-flex items-center gap-2 text-primary text-sm font-medium">
          Read full case study
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </a>

      {/* Other projects */}
      <div className="grid md:grid-cols-2 gap-6">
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
              <h3 className="font-display text-xl font-bold mb-2">Healthcare Big Data Pipeline</h3>
              <p className="text-sm text-muted-foreground">
                ~400M records processed end-to-end on PySpark + Azure Synapse, with quality
                gates and downstream analytical models.
              </p>
            </div>
            <div className="neu-inset p-3 w-20 h-20 shrink-0 flex items-center justify-center text-muted-foreground">
              <ConfusionMatrix className="w-12 h-12" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["PySpark", "Azure Synapse", "ETL", "ML"].map((t) => (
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
