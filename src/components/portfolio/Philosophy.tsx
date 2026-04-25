import { FlowChartGlow } from "@/components/motifs/Motifs";

const Philosophy = () => (
  <section className="py-24">
    <div className="container">
      <div className="neu p-10 md:p-14 grid md:grid-cols-[1fr_auto] gap-10 items-center">
        <blockquote>
          <p className="text-xs uppercase tracking-[0.25em] text-primary mb-5">Operating principle</p>
          <p className="font-display text-2xl md:text-4xl font-semibold leading-tight">
            Reason from first principles, understand the system,{" "}
            <span className="text-primary">ship what survives reality</span>.
          </p>
          <footer className="mt-6 text-sm text-muted-foreground">— how I reason through ambiguity and ship AI</footer>
        </blockquote>
        <div className="neu-inset p-6 w-48 text-muted-foreground">
          <FlowChartGlow className="w-full h-auto" />
          <p className="text-[10px] uppercase tracking-widest mt-3 text-center">principles → systems</p>
        </div>
      </div>
    </div>
  </section>
);

export default Philosophy;
