import { useEffect, useRef, useState } from "react";
import "./Hero.css";

import { NAV_LINKS, TITLES } from "../data/heroData";
import useTyping from "../hooks/useTyping";

function EmberCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const cvs = ref.current;
    const ctx = cvs.getContext("2d");
    let animId;
    const colors = [
      "rgba(217,119,6,",
      "rgba(252,211,77,",
      "rgba(245,158,11,",
      "rgba(180,70,0,",
    ];
    function makeParticle(W, H, randomY = false) {
      return {
        x: Math.random() * W,
        y: randomY ? Math.random() * H : H + 10,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(Math.random() * 0.8 + 0.3),
        r: Math.random() * 2 + 0.5,
        life: 0,
        maxLife: Math.random() * 200 + 100,
        c: colors[Math.floor(Math.random() * colors.length)],
      };
    }
    let W = (cvs.width = window.innerWidth);
    let H = (cvs.height = window.innerHeight);
    let pts = Array.from({ length: 60 }, () => {
      const p = makeParticle(W, H, true);
      p.life = Math.random() * p.maxLife;
      return p;
    });
    function resize() {
      W = cvs.width = window.innerWidth;
      H = cvs.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        const progress = p.life / p.maxLife;
        const alpha =
          progress < 0.2
            ? progress / 0.2
            : progress > 0.8
              ? (1 - progress) / 0.2
              : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = p.c + alpha * 0.55 + ")";
        ctx.fill();
        if (p.life >= p.maxLife) pts[i] = makeParticle(W, H);
      });
      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="particles" />;
}

export default function Hero() {
  const typedText = useTyping(TITLES);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  // Scroll-spy
  useEffect(() => {
    const container =
      document.querySelector(".app") || document.documentElement;
    function onScroll() {
      const sections = NAV_LINKS.map((l) =>
        document.getElementById(l.toLowerCase()),
      ).filter(Boolean);
      let current = "Home";
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45) {
          current = sec.id.charAt(0).toUpperCase() + sec.id.slice(1);
        }
      });
      setActive(current);
    }
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTo(link) {
    document
      .getElementById(link.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setActive(link);
    setMenuOpen(false);
  }

  return (
    <>
      <EmberCanvas />
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      {/* Desktop vertical nav */}
      <nav className="sidebar">
        <div className="nav-logo">
          <span className="logo-name">Nour Okbi</span>
          <small>Full-Stack Developer</small>
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link} className={active === link ? "active" : ""}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link);
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a className="nav-cv-btn" href="/cv/Nour_Okbi_CV.pdf" download>
            Download CV
          </a>
        </div>
        <div className="nav-bottom">
          <p>Cairo, Egypt</p>
        </div>
      </nav>

      {/* Mobile topbar */}
      <div className="topbar">
        <span className="topbar-logo">NEO</span>
        <button
          className={`burger-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div className={`mob-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(link);
            }}
          >
            {link}
          </a>
        ))}
        <a
          className="mob-cv-btn"
          href="/cv/Nour_Okbi_CV.pdf"
          download
          onClick={() => setMenuOpen(false)}
        >
          Download CV
        </a>
      </div>

      {/* Hero content */}
      <main className="hero-main">
        <div className="hero">
          <p className="hero-eyebrow">Welcome to my portfolio</p>
          <h1 className="hero-name">
            {["Nour", "Eldeen", "Okbi"].map((word, i) => (
              <span key={word} className="word" style={{ "--i": i }}>
                <span>{word}</span>
              </span>
            ))}
          </h1>
          <div className="hero-titles">
            <span className="title-prefix">I am a</span>
            <span className="typing-wrap">
              {typedText}
              <span className="cursor" />
            </span>
          </div>
          <div className="hero-divider" />
          <p className="hero-summary">
            Full-stack developer crafting complete web experiences — from{" "}
            <strong>pixel-perfect React interfaces</strong> to robust{" "}
            <strong>.NET &amp; Node.js backends</strong>. I build scalable
            applications with clean architecture, real-time data, and geospatial
            capabilities that bring complex information to life.
          </p>
          <div className="hero-cta">
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("Projects");
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("Contact");
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </main>

      <div className="deco-line">
        <div className="deco-line-bar" />
        <span>Portfolio 2026</span>
        <div className="deco-line-bar" />
      </div>
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-dot" />
      </div>
    </>
  );
}
