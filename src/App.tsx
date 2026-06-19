import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type LinkItem = {
  label: string;
  href: string;
};

const LINKS: LinkItem[] = [
  {
    label: "FALE COMIGO",
    href: "https://wa.me/5511970190146?text=Ol%C3%A1,%20vim%20do%20Instagram%20e%20quero%20saber%20mais.",
  },
  {
    label: "E-BOOK LAVADORIA",
    href: "https://pay.hotmart.com/D98931847Y",
  },
  {
    label: "E-BOOK PASSADORIA",
    href: "https://pay.hotmart.com/G98932074C",
  },
  {
    label: "SITE",
    href: "https://lucianareisorganizer.com/",
  },
];

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const particles = useRef<HTMLDivElement>(null);
  const shimmer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // ---- ambient gold particles -------------------------------------
      const dust: HTMLSpanElement[] = [];
      if (particles.current && !reduce) {
        for (let i = 0; i < 26; i++) {
          const s = document.createElement("span");
          s.className = "dust";
          const size = gsap.utils.random(2, 5);
          gsap.set(s, {
            width: size,
            height: size,
            left: `${gsap.utils.random(0, 100)}%`,
            top: `${gsap.utils.random(0, 100)}%`,
            opacity: gsap.utils.random(0.05, 0.4),
          });
          particles.current.appendChild(s);
          dust.push(s);
        }
        dust.forEach((d) => {
          gsap.to(d, {
            y: gsap.utils.random(-60, 60),
            x: gsap.utils.random(-40, 40),
            opacity: gsap.utils.random(0.1, 0.55),
            duration: gsap.utils.random(4, 9),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: gsap.utils.random(0, 4),
          });
        });
      }

      // ---- intro reveal timeline --------------------------------------
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(aura.current, { opacity: 0, scale: 0.6, duration: 1.4, ease: "power2.out" }, 0)
        .from(
          hero.current,
          {
            opacity: 0,
            scale: 1.08,
            yPercent: -4,
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.3,
            ease: "power4.out",
          },
          0.15
        )
        .from(
          ".title-line",
          { opacity: 0, scaleX: 0, duration: 0.9, ease: "power2.out" },
          "-=0.5"
        )
        .from(
          ".link-btn",
          {
            opacity: 0,
            y: 34,
            scale: 0.92,
            duration: 0.85,
            ease: "back.out(1.7)",
            stagger: 0.12,
          },
          "-=0.7"
        )
        .from(".credit", { opacity: 0, y: 12, duration: 0.6 }, "-=0.3");

      // ---- one-off shimmer sweep, looping over the gold logo ----------
      if (shimmer.current && !reduce) {
        gsap.fromTo(
          shimmer.current,
          { xPercent: -130 },
          {
            xPercent: 130,
            duration: 1.6,
            ease: "power1.inOut",
            repeat: -1,
            repeatDelay: 4.5,
            delay: 1.6,
          }
        );
      }

      // ---- ambient breathing on aura + hero ---------------------------
      if (!reduce) {
        gsap.to(aura.current, {
          scale: 1.12,
          rotate: 8,
          duration: 9,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(hero.current, {
          scale: 1.012,
          duration: 6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      // ---- subtle scroll parallax (for taller mobile viewports) -------
      if (!reduce) {
        gsap.to(aura.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // ---- mouse / device parallax ------------------------------------
      if (!reduce) {
        const xHero = gsap.quickTo(hero.current, "x", { duration: 0.8, ease: "power3" });
        const yHero = gsap.quickTo(hero.current, "y", { duration: 0.8, ease: "power3" });
        const xAura = gsap.quickTo(aura.current, "xPercent", { duration: 1.2, ease: "power3" });
        const yAura = gsap.quickTo(aura.current, "yPercent", { duration: 1.2, ease: "power3" });
        const xDust = gsap.quickTo(particles.current, "x", { duration: 1.5, ease: "power3" });
        const yDust = gsap.quickTo(particles.current, "y", { duration: 1.5, ease: "power3" });

        const onMove = (e: PointerEvent) => {
          const cx = (e.clientX / window.innerWidth - 0.5) * 2;
          const cy = (e.clientY / window.innerHeight - 0.5) * 2;
          xHero(cx * 10);
          yHero(cy * 8);
          xAura(cx * 6);
          yAura(cy * 6);
          xDust(cx * 22);
          yDust(cy * 22);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      }
    },
    { scope: root }
  );

  // ---- per-button hover micro-interactions --------------------------
  const onEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    gsap.to(el, { y: -4, scale: 1.035, duration: 0.4, ease: "power3.out" });
    gsap.fromTo(
      el.querySelector(".btn-shine"),
      { xPercent: -120 },
      { xPercent: 120, duration: 0.7, ease: "power2.out" }
    );
  };

  const onLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { y: 0, scale: 1, duration: 0.5, ease: "power3.out" });
  };

  const onDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { scale: 0.96, duration: 0.12, ease: "power2.out" });
  };
  const onUp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { scale: 1.035, duration: 0.25, ease: "back.out(3)" });
  };

  return (
    <div className="page" ref={root}>
      <div className="aura" ref={aura} />
      <div className="watermark" />
      <div className="particles" ref={particles} />

      <main className="card">
        <div className="hero" ref={hero}>
          <img
            className="hero-img"
            src={`${import.meta.env.BASE_URL}hero.png`}
            alt="Luciana Reis — Personal Organizer"
          />
          <div className="shimmer" ref={shimmer} />
        </div>

        <div className="title-line" />

        <nav className="links" aria-label="Links da Luciana Reis">
          {LINKS.map((l) => (
            <a
              key={l.label}
              className="link-btn"
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
              onMouseDown={onDown}
              onMouseUp={onUp}
            >
              <span className="btn-label">{l.label}</span>
              <span className="btn-shine" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <footer className="credit">
          <span>© {new Date().getFullYear()} Luciana Reis · Personal Organizer</span>
        </footer>
      </main>
    </div>
  );
}
