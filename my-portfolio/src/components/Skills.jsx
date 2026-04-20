import "./Skills.css";

import { SKILLS } from "../data/skillsData";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">
        <div className="section-header">
          <span className="section-eyebrow">What I work with</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <div className="section-line" />
        </div>

        <div className="skill-grid">
          {SKILLS.map((skill, si) => (
            <div key={skill.name} className="skill-card" style={{ "--si": si }}>
              {skill.img ? (
                <img
                  className="skill-icon-img"
                  src={skill.img}
                  alt={skill.name}
                  loading="lazy"
                />
              ) : (
                <i className={`skill-icon ${skill.icon}`} />
              )}
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
