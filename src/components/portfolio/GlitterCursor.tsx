import { useEffect, useRef, useState } from "react";

type CursorPoint = {
  x: number;
  y: number;
};

type TrailPoint = {
  id: number;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  age: number;
  life: number;
};

type Sparkle = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  rotation: number;
  spin: number;
  scale: number;
  opacity: number;
  size: number;
};

const MAX_TRAIL_POINTS = 10;

const GlitterCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursor, setCursor] = useState<CursorPoint>({ x: 0, y: 0 });
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const frameRef = useRef<number | null>(null);
  const idRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("glitter-cursor-active");

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const display = { x: pointer.x, y: pointer.y };
    const lastPlacement = { x: pointer.x, y: pointer.y };
    const previous = { x: pointer.x, y: pointer.y };
    const visibility = { current: false };
    let lastSparkleTime = 0;
    let lastFrameTime = performance.now();
    let liveTrail: TrailPoint[] = [];
    let liveSparkles: Sparkle[] = [];

    const emitSparkles = (dx: number, dy: number, speed: number) => {
      const count = speed > 18 ? 3 : speed > 8 ? 2 : 1;
      const baseAngle = Math.atan2(dy, dx) + Math.PI;
      for (let index = 0; index < count; index += 1) {
        const spread = 4 + Math.random() * 6;
        const angle = baseAngle + (Math.random() - 0.5) * 0.9;
        const velocity = 0.45 + Math.random() * 0.9;
        liveSparkles.push({
          id: (idRef.current += 1),
          x: display.x + (Math.random() - 0.5) * spread,
          y: display.y + (Math.random() - 0.5) * spread,
          vx: Math.cos(angle) * velocity + (Math.random() - 0.5) * 0.3,
          vy: Math.sin(angle) * velocity + (Math.random() - 0.5) * 0.3,
          age: 0,
          life: 180 + Math.random() * 160,
          rotation: Math.random() * 180,
          spin: (Math.random() - 0.5) * 28,
          scale: 1,
          opacity: 1,
          size: 5 + Math.random() * 4,
        });
      }
    };

    const show = () => {
      if (!visibility.current) {
        visibility.current = true;
        setVisible(true);
      }
    };

    const hide = () => {
      visibility.current = false;
      liveTrail = [];
      liveSparkles = [];
      setVisible(false);
      setTrail([]);
      setSparkles([]);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (!visibility.current) {
        display.x = event.clientX;
        display.y = event.clientY;
        lastPlacement.x = event.clientX;
        lastPlacement.y = event.clientY;
        previous.x = event.clientX;
        previous.y = event.clientY;
      }

      show();
    };

    const onPointerOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        hide();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        hide();
      }
    };

    const tick = (now: number) => {
      const delta = Math.min(now - lastFrameTime, 32);
      lastFrameTime = now;

      display.x += (pointer.x - display.x) * 0.3;
      display.y += (pointer.y - display.y) * 0.3;
      setCursor({ x: display.x, y: display.y });

      const dx = pointer.x - previous.x;
      const dy = pointer.y - previous.y;
      const speed = Math.hypot(dx, dy);
      previous.x = pointer.x;
      previous.y = pointer.y;

      const distance = Math.hypot(display.x - lastPlacement.x, display.y - lastPlacement.y);
      if (visibility.current && speed > 0.75 && distance > 8) {
        lastPlacement.x = display.x;
        lastPlacement.y = display.y;
        liveTrail = [
          {
            id: (idRef.current += 1),
            x: display.x,
            y: display.y,
            scale: 1,
            opacity: 0.55,
            age: 0,
            life: 180,
          },
          ...liveTrail.slice(0, MAX_TRAIL_POINTS - 1),
        ];
      }

      liveTrail = liveTrail
        .map((point, index) => {
          const age = point.age + delta;
          const progress = Math.min(age / point.life, 1);
          const baseScale = Math.max(0.36, 0.95 - index * 0.09);
          const baseOpacity = Math.max(0, 0.5 - index * 0.08);

          return {
            ...point,
            age,
            scale: Math.max(0.2, baseScale * (1 - progress * 0.35)),
            opacity: Math.max(0, baseOpacity * (1 - progress)),
          };
        })
        .filter((point) => point.age < point.life && point.opacity > 0.02);

      if (visibility.current && speed > 1.5 && now - lastSparkleTime > 34) {
        lastSparkleTime = now;
        emitSparkles(dx, dy, speed);
      }

      liveSparkles = liveSparkles
        .map((sparkle) => {
          const age = sparkle.age + delta;
          const progress = age / sparkle.life;

          return {
            ...sparkle,
            age,
            x: sparkle.x + sparkle.vx * (delta / 10),
            y: sparkle.y + sparkle.vy * (delta / 10),
            vx: sparkle.vx * 0.97,
            vy: sparkle.vy * 0.97,
            rotation: sparkle.rotation + sparkle.spin * (delta / 16),
            opacity: Math.max(0, 1 - progress),
            scale: Math.max(0.3, 1 - progress * 0.35),
          };
        })
        .filter((sparkle) => sparkle.age < sparkle.life);

      setTrail([...liveTrail]);
      setSparkles([...liveSparkles]);

      frameRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mouseout", onPointerOut);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", onVisibilityChange);

    frameRef.current = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("glitter-cursor-active");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mouseout", onPointerOut);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div className="cursor-trail-layer" aria-hidden="true">
      <div
        className={`cursor-glow ${visible ? "is-visible" : ""}`}
        style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
      >
        <span className="cursor-glow-ring" />
        <span className="cursor-glow-core" />
      </div>

      {trail.map((point) => (
        <span
          key={point.id}
          className="cursor-trail-dot"
          style={{
            transform: `translate3d(${point.x}px, ${point.y}px, 0) scale(${point.scale})`,
            opacity: visible ? point.opacity : 0,
          }}
        />
      ))}

      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          className="cursor-sparkle"
          style={{
            width: sparkle.size,
            height: sparkle.size,
            transform: `translate3d(${sparkle.x}px, ${sparkle.y}px, 0) rotate(${sparkle.rotation}deg) scale(${sparkle.scale})`,
            opacity: visible ? sparkle.opacity : 0,
          }}
        />
      ))}
    </div>
  );
};

export default GlitterCursor;