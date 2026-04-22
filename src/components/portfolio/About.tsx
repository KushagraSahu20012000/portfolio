import { GaussianCurve } from "@/components/motifs/Motifs";

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <div className="grid md:grid-cols-[1fr_1.6fr] gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">01 — About</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              I see data <span className="text-primary">before</span> I see opinions.
            </h2>
            <div className="neu-sm p-4 w-full max-w-xs text-muted-foreground">
              <GaussianCurve className="w-full h-auto" />
              <p className="text-[10px] uppercase tracking-widest mt-2 text-center">priors → posteriors</p>
            </div>
          </div>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm a Data Scientist at core — a polymath and first-principles thinker who happens to
              build AI systems because that's where demand and opportunity have converged.
            </p>
            <p>
              My method is unfashionably simple: form a falsifiable hypothesis, instrument the system,
              read the logs, and let evidence override intuition. Most "magic" in production AI is
              just careful measurement and a willingness to be wrong fast.
            </p>
            <p>
              I work best where domain ambiguity meets quantitative rigor — translating tribal
              knowledge into measurable signals, and convincing stakeholders with data instead of
              decibels.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-4">
              {[
                "First-principles",
                "Falsification > opinion",
                "Polymath toolbox",
              ].map((tag) => (
                <div key={tag} className="neu-sm px-4 py-3 text-xs text-center text-foreground">
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
