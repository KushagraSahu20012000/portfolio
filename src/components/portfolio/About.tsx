import { GaussianCurve } from "@/components/motifs/Motifs";

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">01 — About</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            I turn ambiguity <span className="text-primary">into</span> signal.
          </h2>
        </div>

        <div className="grid md:grid-cols-[minmax(0,18rem)_1fr] gap-12 items-start">
          <div>
            <div className="neu-sm p-4 w-full max-w-xs text-muted-foreground mx-auto md:mx-0">
              <GaussianCurve className="w-full h-auto" />
              <p className="text-[10px] uppercase tracking-widest mt-2 text-center">priors → posteriors</p>
            </div>
          </div>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Hi, this is Kushagra, a data scientist at core: a polymath and first-principles
              thinker who builds AI systems where messy problems can be made measurable. The
              instinct for patterns, logic, and systems started early for me, and it still shapes
              how I think and build.
            </p>
            <p>
              My method is simple: start with a falsifiable hypothesis, instrument the system,
              derive insights from its behavior, and let evidence outrank intuition. Most of what
              looks like magic in production AI is disciplined measurement, fast iteration, and the
              willingness to be wrong quickly.
            </p>
            <p>
              I do my best work where domain ambiguity meets quantitative rigor, turning tribal
              knowledge into measurable signals, clear evaluation frameworks, and decisions people
              can trust.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-4">
              {[
                "First-principles",
                "Falsification",
                "Polymath",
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
