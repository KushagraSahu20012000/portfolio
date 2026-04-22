import { SVMargin } from "@/components/motifs/Motifs";

const Philosophy = () => (
  <section className="py-24">
    <div className="container">
      <div className="neu p-10 md:p-14 grid md:grid-cols-[1fr_auto] gap-10 items-center">
        <blockquote>
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-5">Operating principle</p>
          <p className="font-display text-2xl md:text-4xl font-semibold leading-tight">
            "Monitor logs, listen to feedback,{" "}
            <span className="text-primary">let falsifiable hypotheses decide</span>."
          </p>
          <footer className="mt-6 text-sm text-muted-foreground">— how I run experiments and ship AI</footer>
        </blockquote>
        <div className="neu-inset p-6 w-48 text-muted-foreground">
          <SVMargin className="w-full h-auto" />
          <p className="text-[10px] uppercase tracking-widest mt-3 text-center">decision boundary</p>
        </div>
      </div>
    </div>
  </section>
);

export default Philosophy;
