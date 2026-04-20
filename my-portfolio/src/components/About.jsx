import { GraduationCap, Award, Code2, Globe } from "lucide-react";
import "./About.css";

import { CERTIFICATES, HIGHLIGHTS } from "../data/aboutData";

export default function About() {
  const highlightIcons = {
    code2: Code2,
    globe: Globe,
    gradcap: GraduationCap,
    award: Award,
  };

  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        {/* ── LEFT: TEXT ── */}
        <div className="about-left">
          <div className="section-header">
            <span className="section-eyebrow">Who I am</span>
            <h2 className="section-title">About Me</h2>
            <div className="section-line" />
          </div>

          <div className="about-body">
            <p>
              I'm <strong>Nour Eldeen Okbi</strong>, a full-stack developer
              based in Cairo, Egypt. I graduated from the Faculty of Computers
              and Artificial Intelligence at Cairo University in 2024 with a
              degree in Computer Science — where I studied everything from
              machine learning and AI to database systems and software
              engineering.
            </p>
            <p>
              What drives me is the satisfaction of building something complete
              — not just a beautiful interface or a clever API, but a product
              that works end-to-end and solves a real problem. I gravitate
              toward clean architecture, maintainable code, and the kind of
              attention to detail that users feel even when they can't name it.
            </p>
            <p>
              Outside of standard web applications, I enjoy working with
              geospatial data — building tools that make complex location-based
              information accessible and meaningful to people who aren't data
              scientists.
            </p>
            <p>
              I'm always looking for interesting problems to work on and people
              to build with. If you have something in mind, I'd love to hear
              about it.
            </p>
          </div>

          {/* stat pills */}
          <div className="about-highlights">
            {HIGHLIGHTS.map((h) => {
              const Icon = highlightIcons[h.icon];
              return (
                <div key={h.label} className="highlight-pill">
                  <span className="highlight-icon">
                    {Icon ? <Icon size={20} /> : null}
                  </span>
                  <div>
                    <p className="highlight-label">{h.label}</p>
                    <p className="highlight-detail">{h.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT: EDUCATION + CERTS ── */}
        <div className="about-right">
          {/* Education */}
          <div className="about-card">
            <div className="card-header">
              <GraduationCap size={18} className="card-icon" />
              <h3 className="card-title">Education</h3>
            </div>
            <div className="edu-item">
              <p className="edu-degree">B.Sc. Computer Science</p>
              <p className="edu-school">
                Faculty of Computers &amp; Artificial Intelligence
              </p>
              <p className="edu-school">Cairo University</p>
              <span className="edu-year">2020 – 2024</span>
              <ul className="edu-bullets">
                <li>
                  Software engineering, database systems &amp; system design
                </li>
                <li>Machine learning, AI &amp; data modelling</li>
                <li>Projects across web, mobile &amp; data-driven apps</li>
              </ul>
            </div>
          </div>

          {/* Experience */}
          <div className="about-card">
            <div className="card-header">
              <Code2 size={18} className="card-icon" />
              <h3 className="card-title">Experience</h3>
            </div>
            <div className="edu-item">
              <p className="edu-degree">Developer Trainee Intern</p>
              <p className="edu-school">
                Information Technology Institute (ITI)
              </p>
              <span className="edu-year">Jul 2025 – Dec 2025</span>
              <ul className="edu-bullets">
                <li>Built responsive web apps with React &amp; TypeScript</li>
                <li>Integrated REST APIs for dynamic, real-time content</li>
                <li>
                  Converted UI designs into reusable component architectures
                </li>
              </ul>
            </div>
          </div>

          {/* Certificates */}
          <div className="about-card">
            <div className="card-header">
              <Award size={18} className="card-icon" />
              <h3 className="card-title">Certificates</h3>
            </div>
            <ul className="cert-list">
              {CERTIFICATES.map((c) => (
                <li key={c.title} className="cert-item">
                  <span className="cert-dot" />
                  <div>
                    <p className="cert-title">{c.title}</p>
                    <p className="cert-issuer">{c.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
