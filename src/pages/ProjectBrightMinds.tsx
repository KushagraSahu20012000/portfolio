import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  ExternalLink,
  Github,
  Languages,
  Sparkles,
} from "lucide-react";

const pillars = [
  {
    title: "Intent-led product",
    body: "Built to help children and curious adults become better thinkers in a world where knowledge is abundant but cognition is still scarce.",
  },
  {
    title: "AI-native workflow",
    body: "A full-stack, vibe-coded build shaped with Copilot, GPT-5.3 Codex, GPT-5.4, and Claude Sonnet 4.6 in an intention-first development loop.",
  },
  {
    title: "Inclusive by default",
    body: "Supports Hindi and neurodivergent-friendly reading paths so the product feels usable, not just technically impressive.",
  },
];

const capabilities = [
  "Explore sample books generated with state-of-the-art models.",
  "Create custom books around your own interests.",
  "Request upgrades and leave feedback directly in product.",
  "Generate audio-enhanced pages and say hi to Brainy, the robo-mascot.",
];

const stack = [
  "Lovable",
  "React + Vite + TypeScript",
  "Express + Socket.IO",
  "FastAPI AI layer",
  "LangChain / LangGraph",
  "MongoDB",
  "Vercel",
  "Hugging Face Spaces",
];

const generation = [
  "GPT-OSS-120B via Groq for live generation",
  "Orpheus for audio",
  "Stock-image fallback for current live flows",
  "Sample books created with GPT-5.3 Instant, GPT Image 2, Microsoft Copilot, and Wavespeed",
];

const ProjectBrightMinds = () => {
  useEffect(() => {
    document.title = "Project - Bright Minds | Kushagra Sahu";
    const desc = "Bright Minds is an AI-native interactive book platform for curious minds, built as a proudly vibe-coded full-stack product and now live on the web.";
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
        <Link
          to="/"
          className="neu-pressable inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to portfolio
        </Link>
      </div>

      <section className="container pt-12 pb-16">
        <div className="inline-flex items-center gap-2 neu-chip px-4 py-2 mb-6 text-[10px] uppercase tracking-widest text-primary">
          <Sparkles className="w-3 h-3" /> Live now · AI-native learning product
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] mb-6 max-w-4xl">
          Bright Minds
          <span className="block text-primary text-glow mt-2">
            Interactive books shaped by intention, built for better thinking.
          </span>
        </h1>
        <p className="text-muted-foreground max-w-3xl text-lg leading-relaxed">
          A full-stack, proudly vibe-coded interactive book platform built to make custom books free and accessible for
          young minds and adults who are still curious at heart. The idea took years to clarify,
          months to think through, weeks to plan, and 48 hours to ship.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://bright-minds-ai.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="neu-pressable inline-flex items-center gap-2 px-5 py-2.5 text-sm text-primary"
          >
            Live project <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://github.com/KushagraSahu20012000/interactive_book"
            target="_blank"
            rel="noreferrer"
            className="neu-pressable inline-flex items-center gap-2 px-5 py-2.5 text-sm text-muted-foreground hover:text-primary"
          >
            GitHub <Github className="w-3.5 h-3.5" />
          </a>
          <span className="neu-chip px-4 py-2 text-xs text-muted-foreground">
            Free to use · Hindi support · Neurodivergent-friendly
          </span>
        </div>

        <div className="mt-10 grid md:grid-cols-4 gap-4">
          {[
            { k: "Role", v: "Full-stack AI-native builder" },
            { k: "Workflow", v: "Copilot + frontier models" },
            { k: "Architecture", v: "React + LangChain/LangGraph" },
            { k: "Status", v: "Live now" },
          ].map((item) => (
            <div key={item.k} className="neu p-5">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{item.k}</p>
              <p className="font-display text-xl font-bold mt-1">{item.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">01 - Why it exists</p>
          <h2 className="font-display text-2xl md:text-4xl font-bold">
            If knowledge is a commodity, <span className="text-primary">cognition becomes the edge</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="neu p-6">
              <h3 className="font-display text-lg font-bold mb-3">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">02 - What you can do</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Create, explore, <span className="text-primary">iterate</span>.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {capabilities.map((capability) => (
              <div key={capability} className="neu p-5 text-sm text-muted-foreground leading-relaxed">
                {capability}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="neu p-8 md:p-12 grid md:grid-cols-[1.15fr_1fr] gap-10 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">03 - Architecture</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">
              Full-stack by design, <span className="text-primary">AI-native by default</span>.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bright Minds runs as a real product, not a static demo: a React frontend, an Express
              backend with live updates, and a FastAPI AI layer for orchestration, async jobs, and
              generation flows.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The UI originated in Lovable, deployment spans Vercel and Hugging Face Spaces, and the
              core workflow reflects an AI-native mindset: instructions for models, intention for
              product direction.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="neu-inset p-5">
              <div className="inline-flex items-center gap-2 text-primary mb-3">
                <BookOpen className="w-4 h-4" />
                <p className="text-[10px] uppercase tracking-widest">Core stack</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span key={item} className="neu-chip px-3 py-1 text-[11px] text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="neu-inset p-5">
              <div className="inline-flex items-center gap-2 text-primary mb-3">
                <Bot className="w-4 h-4" />
                <p className="text-[10px] uppercase tracking-widest">Generation layer</p>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                {generation.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-primary">●</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="neu p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">04 - Product intent</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">
              Built free first, then <span className="text-primary">learn from real use</span>.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The current goal is straightforward: watch how people use it, see what they are
              willing to pay for, and learn how much can be improved while the free version remains
              generous.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              That makes Bright Minds both a real product and a live experiment in AI-native product
              building.
            </p>
          </div>
          <div className="neu-inset p-6 text-muted-foreground w-full md:w-64">
            <div className="flex items-center justify-center h-24">
              <Languages className="w-14 h-14 text-primary text-glow" strokeWidth={1.5} />
            </div>
            <p className="text-[10px] uppercase tracking-widest mt-3 text-center">
              Hindi support · Brainy · accessible by design
            </p>
          </div>
        </div>
      </section>

      <section className="container pt-12">
        <div className="flex flex-wrap items-center justify-between gap-6 neu p-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to portfolio
          </Link>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://bright-minds-ai.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="neu-pressable px-4 py-2 inline-flex items-center gap-2 text-sm text-primary"
            >
              Live <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/KushagraSahu20012000/interactive_book"
              target="_blank"
              rel="noreferrer"
              className="neu-pressable px-4 py-2 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              GitHub <Github className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectBrightMinds;