import { Github, Linkedin, Mail, Award, ArrowDown } from "lucide-react";
import { RegressionScatter, AIRobot } from "@/components/motifs/Motifs";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-24 pb-16">
      <div className="container relative z-10">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 neu-chip px-4 py-2 mb-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
              Available for collaboration
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
              Data Scientist <span className="text-primary text-glow">at core.</span>
              <br />
              <span className="text-muted-foreground font-medium">AI engineer by demand.</span>
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Polymath · First-principles thinker · Driving decisions through{" "}
              <span className="text-foreground">falsification</span>, not opinion.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="/case-study/cisco-tsia" className="neu-pressable px-6 py-3 inline-flex items-center gap-2 text-sm font-medium text-primary">
                <Award className="w-4 h-4" />
                View TSIA case study
              </a>
              <a href="#contact" className="neu-pressable px-6 py-3 inline-flex items-center gap-2 text-sm font-medium">
                Get in touch
              </a>
            </div>

            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com/KushagraSahu20012000", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/kushagra-sahu-425548183", label: "LinkedIn" },
                { icon: Mail, href: "mailto:kushagrasahu166@gmail.com", label: "Email" },
                { icon: Award, href: "https://credentials.databricks.com/profile/kushagrasahu166788/wallet", label: "Databricks" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="neu-pressable w-11 h-11 inline-flex items-center justify-center text-muted-foreground hover:text-primary"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-center gap-6">
            <div className="relative">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full neu flex items-center justify-center">
                <div className="w-44 h-44 md:w-52 md:h-52 rounded-full neu-inset flex items-center justify-center">
                  <span className="font-display text-6xl md:text-7xl font-bold text-primary text-glow">KS</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-6 neu-sm p-3 w-28 text-muted-foreground">
                <RegressionScatter className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-6 -left-8 neu-sm p-2 text-muted-foreground/70 hidden sm:block">
                <AIRobot className="w-14 h-auto" />
              </div>
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Kushagra Sahu · Indore, IN
            </p>
          </div>
        </div>

        <div className="mt-20 flex justify-center">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2 text-xs uppercase tracking-widest">
            Scroll
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>

      {/* ambient grid */}
      <div className="absolute inset-0 accent-grid opacity-[0.06] pointer-events-none" />
    </section>
  );
};

export default Hero;
