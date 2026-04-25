import { Award, GraduationCap, ExternalLink } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "TSIA Star Awards Winner 2025 — AI in Professional Services",
    sub: "Official use-case document",
    href: "https://cdn.prod.website-files.com/65932a5f2ab5244b61f0cc94/68cb3255276700e287572fdc_A-1814%20Cisco%20Systems%202025%20AI%20Excellence%20in%20Professional%20Services.pdf",
  },
  {
    icon: Award,
    title: "Databricks Credential",
    sub: "Verified wallet",
    href: "https://credentials.databricks.com/profile/kushagrasahu166788/wallet",
  },
  {
    icon: GraduationCap,
    title: "B.Tech, Computer Science",
    sub: "LNCT, Bhopal · CGPA 8.5",
  },
];

const Credentials = () => (
  <section id="credentials" className="py-24">
    <div className="container">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">05 — Credentials</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Recognized & <span className="text-primary">verified</span>.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {items.map((i) => {
          const Inner = (
            <>
              <div className="neu-inset w-12 h-12 rounded-full flex items-center justify-center text-primary mb-4">
                <i.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-base font-semibold mb-1">{i.title}</h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {i.sub} {i.href && <ExternalLink className="w-3 h-3" />}
              </p>
            </>
          );
          return i.href ? (
            <a
              key={i.title}
              href={i.href}
              target="_blank"
              rel="noreferrer"
              className="neu p-6 transition-transform hover:-translate-y-1"
            >
              {Inner}
            </a>
          ) : (
            <div key={i.title} className="neu p-6">{Inner}</div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Credentials;
