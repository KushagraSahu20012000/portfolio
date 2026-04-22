import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-4 left-0 right-0 z-50 transition-all ${scrolled ? "top-3" : "top-6"}`}>
      <div className="container flex justify-center">
        <nav className={`neu px-3 py-2 flex items-center gap-1 transition-all ${scrolled ? "scale-[0.97]" : ""}`}>
          <a href="/" className="px-4 py-2 font-display font-bold text-sm text-primary">KS<span className="text-foreground">.</span></a>
          <span className="w-px h-5 bg-border" />
          <ul className="hidden md:flex items-center">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-3 py-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/case-study/cisco-tsia"
            className="ml-1 neu-pressable px-4 py-2 text-xs uppercase tracking-widest text-primary"
          >
            Case study
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
