import { Github, Linkedin, Mail, Award, MapPin } from "lucide-react";

const Contact = () => (
  <section id="contact" className="py-24">
    <div className="container">
      <div className="neu p-10 md:p-16 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-5">Let's talk</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
          Have a hard problem worth <span className="text-primary">measuring</span>?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          I'm best at the messy intersection of domain ambiguity and quantitative rigor.
          If that sounds like your problem, let's run an experiment.
        </p>

        <a
          href="mailto:kushagrasahu166@gmail.com"
          className="neu-pressable inline-flex items-center gap-2 px-7 py-4 text-primary font-medium"
        >
          <Mail className="w-4 h-4" /> kushagrasahu166@gmail.com
        </a>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-muted-foreground text-sm">
          <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Indore, India</span>
          <span className="opacity-30">·</span>
          {[
            { icon: Github, href: "https://github.com/KushagraSahu20012000", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/kushagra-sahu-425548183", label: "LinkedIn" },
            { icon: Award, href: "https://credentials.databricks.com/profile/kushagrasahu166788/wallet", label: "Databricks" },
          ].map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
              <Icon className="w-3.5 h-3.5" /> {label}
            </a>
          ))}
        </div>
      </div>

      <footer className="mt-12 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Kushagra Sahu — Designed & built with first principles.
      </footer>
    </div>
  </section>
);

export default Contact;
