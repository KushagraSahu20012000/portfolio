
# Kushagra Sahu — Personal Portfolio

A dark neumorphic, single-page portfolio with one dedicated case-study page. Identity-first ("Data Scientist at core"), with subtle scientific micro-graphics as section accents.

## Visual Direction
- **Theme:** Dark neumorphism. Deep slate base (~#1E2128) with soft inset/outset shadows (dual highlight + shadow), single restrained accent (cool cyan).
- **Typography:** Clean sans (Inter / Space Grotesk) for body, slightly heavier display weight for the identity quote. Generous whitespace.
- **Motifs (tiny SVG accents, never loud):** regression scatter + fit line, normal/Gaussian curve, 2×2 confusion matrix, sparkline, support-vector margin diagram, mini neural-network nodes, a small line-art "AI robot" mascot used once near the hero/about.
- **Components:** Neumorphic cards, pill buttons, inset chips for skills, soft-glow icons. No flashy gradients.

## Page 1 — Single-page Scroll (`/`)

**1. Hero — Identity-first**
- Big quote: *"Data Scientist at core. AI engineer by demand."*
- Subline: *Polymath · First-principles thinker · Driving decisions through falsification, not opinion.*
- Soft neumorphic avatar disc with initials "KS"; tiny regression scatter motif beside it.
- Quiet CTAs: *View case study* · *Get in touch*. Social row: GitHub, LinkedIn, Email, Databricks credential.

**2. About**
- Short narrative: who you are, how you think (scientific method, data over intuition), why AI engineering followed naturally.
- Side accent: small Gaussian curve.

**3. Signal Stats (neumorphic stat tiles)**
- 4+ yrs experience · TSIA Award 2025 · ~80% recall · 200–400 projects/month
- Each tile inset with a tiny relevant motif (sparkline, confusion matrix, etc.).

**4. Core Skills**
- Grouped neumorphic chips: ML · NLP · Time Series · GenAI/RAG · Evaluation · Data Eng.
- Tools row: Python, PyTorch, TF, scikit-learn, PySpark, Azure Synapse, Weaviate, Streamlit, Docker.

**5. Featured Project — TSIA Award 2025 (teaser card)**
- Award badge, headline, 3 bullets (problem, decision, result), "Read full case study →" linking to `/case-study/cisco-tsia`.

**6. Other Projects**
- **Market Intelligence System** — Time Series + NLP, Streamlit. Mini sparkline motif.
- **Healthcare Big Data** — ~400M records, PySpark, Azure Synapse. Mini matrix motif.
- Each as a neumorphic card with stack chips and short outcomes.

**7. Experience Timeline**
- Persistent Systems: Senior SE – Data Science (Jul 2024–Present), SE – Data Science (Jul 2022–Jul 2024). Compact vertical neumorphic timeline.

**8. Credentials & Recognition**
- Databricks credential (link to wallet)
- Cisco / TSIA 2025 award PDF (link)
- B.Tech CSE, LNCT Bhopal (CGPA 8.5)

**9. Philosophy strip**
- Short pull-quote: *"Monitor logs, listen to feedback, let falsifiable hypotheses decide."*
- Tiny SVM-margin motif as accent.

**10. Contact / Footer**
- Email, GitHub, LinkedIn, Databricks, location (Indore). Subtle neumorphic mail button.

## Page 2 — Case Study (`/case-study/cisco-tsia`)

Long-form, narrative-style with neumorphic section panels:

1. **Header** — Project name, Cisco/TSIA 2025 award badge, role, stack, links to award PDF.
2. **Context & Constraints** — Network-systems domain with undocumented "tribal knowledge"; busy network engineers gating validation.
3. **My Responsibilities** — Decision ownership to avoid rework, metric definition, solution design, feedback review, creative alternatives.
4. **Key Decisions (the interesting part)**
   - **Retrieval pivot:** PDF search/save/load → targeted HTML page search. Why: quality + latency.
   - **Anti-hallucination pivot:** Client wanted "more context" → proved with data that retrieval quality > quantity → moved to **Weaviate HNSW** embeddings, fewer/better chunks.
   - Each decision shown as a small "Hypothesis → Evidence → Outcome" block (subtle scientific-method framing).
5. **Unique Contribution** — Data-first decisions, log/error-driven root cause, treating filtered human feedback as a prioritization signal.
6. **Results** — TSIA Award 2025 (best AI in Professional Services), ~80% recall, 200–400 projects/month, thousands of defects, reduced expert validation time. Neumorphic stat tiles.
7. **What I'd Do Differently** — Invest deeper upfront in domain + product vision; estimated ~90% wasted-time reduction.
8. **Back to portfolio** link.

## Tech Notes
- React + Tailwind, design tokens in `index.css` (HSL variables for dark neumorphic surfaces, dual shadows defined as utility classes).
- All micro-graphics as inline SVG components for crispness and theming.
- Routes: `/`, `/case-study/cisco-tsia`, plus existing 404.
- Smooth in-section anchor nav, responsive down to mobile (stacked tiles, simplified shadows).
