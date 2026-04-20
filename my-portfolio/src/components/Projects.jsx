import { useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import githubIconSvg from "../assets/icons/github-brands-solid-full.svg";
import TechIcon from "./TechIcon";
import { PROJECTS } from "../data/projectsData";

import "./Projects.css";

export default function Projects() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-inner">
        <div className="section-header">
          <span className="section-eyebrow">What I've built</span>
          <h2 className="section-title">Projects</h2>
          <div className="section-line" />
        </div>

        <div className="project-list">
          {PROJECTS.map((project, pi) => (
            <article
              key={project.id}
              className={`project-card ${expanded === project.id ? "expanded" : ""}`}
              style={{ "--pi": pi }}
            >
              {/* ── IMAGE PREVIEW ── */}
              <div className="project-image-wrap">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-image"
                  />
                ) : (
                  <div className="project-image-placeholder">
                    <span className="placeholder-label">
                      Drop your screenshot here
                    </span>
                    <span className="placeholder-sub">
                      {/* project.image = "./assets/{your - image}.png" */}
                    </span>
                  </div>
                )}
                {/* overlay links on image */}
                <div className="image-overlay">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overlay-btn"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overlay-btn"
                    >
                      <img src={githubIconSvg} alt="Github Icon" /> GitHub
                    </a>
                  )}
                </div>
              </div>

              {/* ── CONTENT ── */}
              <div className="project-content">
                <div className="project-header">
                  <div>
                    <p className="project-index">0{pi + 1}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                  </div>
                  <div className="project-actions">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn primary"
                      >
                        <ExternalLink size={14} />
                        <span>Live</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn ghost"
                      >
                        <img src={githubIconSvg} alt="Github Icon" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* story — truncated with expand */}
                <div
                  className={`project-story-wrap ${expanded === project.id ? "open" : ""}`}
                >
                  <p className="project-story">{project.story}</p>
                </div>
                <button
                  className="read-more-btn"
                  onClick={() =>
                    setExpanded(expanded === project.id ? null : project.id)
                  }
                >
                  {expanded === project.id ? "Show less" : "Read the story"}
                  <ArrowRight
                    size={13}
                    className={`read-more-arrow ${expanded === project.id ? "flipped" : ""}`}
                  />
                </button>

                {/* tech stack */}
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <TechIcon key={t} name={t} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
