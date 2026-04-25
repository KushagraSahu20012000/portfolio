import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail, Award, ArrowDown } from "lucide-react";
import { AIRobot } from "@/components/motifs/Motifs";

type RobotTrail = {
  id: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
  rotation: number;
  size: number;
};

const ROBOT_ORBIT_DURATION_MS = 760;
const MAX_ROBOT_TRAILS = 18;
const ROBOT_START_ANGLE_DEG = 42;

const pointOnOrbit = (angleDeg: number, radius: number) => {
  const angleRad = (angleDeg * Math.PI) / 180;

  return {
    x: Math.cos(angleRad) * radius,
    y: Math.sin(angleRad) * radius,
  };
};

const Hero = () => {
  const [isLightTheme, setIsLightTheme] = useState(() => {
    if (typeof document === "undefined") {
      return false;
    }

    return document.documentElement.getAttribute("data-theme") === "light";
  });
  const [orbitAngle, setOrbitAngle] = useState(ROBOT_START_ANGLE_DEG);
  const [orbitRadius, setOrbitRadius] = useState(136);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [robotTrails, setRobotTrails] = useState<RobotTrail[]>([]);

  const orbitHostRef = useRef<HTMLDivElement | null>(null);
  const orbitFrameRef = useRef<number | null>(null);
  const orbitStartRef = useRef(0);
  const orbitRadiusRef = useRef(148);
  const trailIdRef = useRef(0);

  useEffect(() => {
    const root = document.documentElement;

    const syncTheme = () => {
      setIsLightTheme(root.getAttribute("data-theme") === "light");
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    return () => observer.disconnect();
  }, []);

  const heroImageSrc = isLightTheme ? "/kushagra-hero-light.png" : "/kushagra-hero.png";

  useEffect(() => {
    orbitRadiusRef.current = orbitRadius;
  }, [orbitRadius]);

  useEffect(() => {
    const host = orbitHostRef.current;
    if (!host) {
      return;
    }

    const updateRadius = () => {
      const width = host.getBoundingClientRect().width;
      const nextRadius = Math.max(96, width / 2 - 8);
      setOrbitRadius(nextRadius);
      orbitRadiusRef.current = nextRadius;
    };

    updateRadius();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateRadius);
      observer.observe(host);

      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(
    () => () => {
      if (orbitFrameRef.current !== null) {
        window.cancelAnimationFrame(orbitFrameRef.current);
      }
    },
    [],
  );

  const triggerRobotOrbit = () => {
    if (isOrbiting) {
      return;
    }

    if (orbitFrameRef.current !== null) {
      window.cancelAnimationFrame(orbitFrameRef.current);
      orbitFrameRef.current = null;
    }

    setIsOrbiting(true);
    setRobotTrails([]);
    orbitStartRef.current = performance.now();

    const step = (timestamp: number) => {
      const elapsed = timestamp - orbitStartRef.current;
      const progress = Math.min(elapsed / ROBOT_ORBIT_DURATION_MS, 1);
      const nextAngle = ROBOT_START_ANGLE_DEG + progress * 360;

      setOrbitAngle(nextAngle);

      const point = pointOnOrbit(nextAngle, orbitRadiusRef.current);

      setRobotTrails((current) => {
        const decayed = current
          .map((trail) => ({
            ...trail,
            opacity: trail.opacity * 0.87,
            scale: trail.scale * 0.975,
            rotation: trail.rotation + 9,
          }))
          .filter((trail) => trail.opacity > 0.035)
          .slice(0, MAX_ROBOT_TRAILS - 1);

        return [
          {
            id: (trailIdRef.current += 1),
            x: point.x,
            y: point.y,
            opacity: 0.78,
            scale: 1,
            rotation: Math.random() * 360,
            size: 3.5 + Math.random() * 4.5,
          },
          ...decayed,
        ];
      });

      if (progress < 1) {
        orbitFrameRef.current = window.requestAnimationFrame(step);
        return;
      }

      setOrbitAngle(ROBOT_START_ANGLE_DEG);
      setIsOrbiting(false);
      setTimeout(() => setRobotTrails([]), 180);
      orbitFrameRef.current = null;
    };

    orbitFrameRef.current = window.requestAnimationFrame(step);
  };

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
              Data Scientist <span className="text-primary text-glow">by foundation.</span>
              <br />
              <span className="text-muted-foreground font-medium">AI engineer in practice.</span>
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Polymath · First-principles thinker · Making decisions by{" "}
              <span className="text-foreground">evidence</span>, not assumption.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="neu-pressable px-6 py-3 inline-flex items-center gap-2 text-sm font-medium text-primary">
                <ArrowDown className="w-4 h-4" />
                View latest projects
              </a>
              <a href="#contact" className="neu-pressable px-6 py-3 inline-flex items-center gap-2 text-sm font-medium">
                Get in touch
              </a>
            </div>

            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com/KushagraSahu20012000", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/kushagra-sahu-425548183", label: "LinkedIn" },
                { icon: Mail, href: "mailto:kush20sahu@gmail.com", label: "Email" },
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
            <div ref={orbitHostRef} className="relative isolate">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full neu flex items-center justify-center">
                <div className="w-44 h-44 md:w-52 md:h-52 rounded-full neu-inset overflow-hidden">
                  <img
                    src={heroImageSrc}
                    alt="Portrait of Kushagra Sahu"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {robotTrails.map((trail) => (
                <span
                  key={trail.id}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-30 hidden sm:block"
                  style={{
                    width: trail.size,
                    height: trail.size,
                    transform: `translate(-50%, -50%) translate3d(${trail.x}px, ${trail.y}px, 0) scale(${trail.scale}) rotate(${trail.rotation}deg)`,
                    opacity: trail.opacity,
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                    background:
                      "linear-gradient(145deg, hsl(var(--primary-glow) / 1) 0%, hsl(var(--primary) / 0.86) 60%, hsl(var(--primary) / 0.4) 100%)",
                    boxShadow:
                      "0 0 10px hsl(var(--primary) / 0.58), 0 0 18px hsl(var(--primary-glow) / 0.42)",
                    filter: "saturate(1.25)",
                  }}
                />
              ))}

              <button
                type="button"
                onClick={triggerRobotOrbit}
                aria-label="Orbit robot around profile image"
                className="absolute top-1/2 left-1/2 z-50 hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-border/55 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/55"
                style={{
                  transform: `translate(-50%, -50%) rotate(${orbitAngle}deg) translateX(${orbitRadius}px) rotate(${-orbitAngle}deg)`,
                  background: "hsl(var(--surface-raised) / 0.98)",
                  boxShadow:
                    "0 6px 14px hsl(var(--neu-dark) / 0.26), -3px -3px 10px hsl(var(--neu-light) / 0.24), inset 0 1px 0 hsl(var(--neu-light) / 0.18)",
                }}
              >
                <span
                  className={`transition-transform duration-200 ${isOrbiting ? "scale-95" : "scale-100"}`}
                >
                  <AIRobot className="w-7 h-auto" />
                </span>
              </button>
            </div>
            <p className="font-display text-lg md:text-2xl font-bold tracking-[0.18em] text-primary text-glow uppercase">
              Kushagra Sahu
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
