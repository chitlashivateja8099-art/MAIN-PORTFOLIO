import { BrainCircuit, Code2, Database, Palette, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  code: Code2,
  palette: Palette,
  terminal: Terminal,
  database: Database,
  brain: BrainCircuit,
};

export function Skills() {
  const { skills } = SITE_CONFIG;
  const [sectionRef, isVisible] = useScrollReveal();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {skills.eyebrow}
          </span>
          <h2 className="section-title">{skills.title}</h2>
          <p className="section-subtitle">{skills.subtitle}</p>
        </div>

        <div className="skills-grid">
          {skills.items.map((skill, idx) => {
            const Icon = ICON_MAP[skill.icon] || Code2;
            const accentClass =
              skill.accent === 'violet'
                ? 'skill-card--violet'
                : skill.accent === 'gradient'
                  ? 'skill-card--gradient'
                  : '';

            return (
              <article
                key={skill.name}
                className={`glass-card skill-card ${accentClass} reveal reveal-delay-${Math.min(idx + 1, 5)} ${isVisible ? 'is-visible' : ''}`}
                onMouseMove={handleMouseMove}
              >
                <div className="skill-top">
                  <div className="skill-icon-box">
                    <Icon size={24} />
                  </div>
                  <span className="skill-category">{skill.category}</span>
                </div>

                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-desc">{skill.description}</p>

                <div className="skill-meter" aria-label={`Proficiency level ${skill.level}%`}>
                  <div className="skill-meter-track">
                    <div
                      className="skill-meter-fill"
                      style={{ '--target-width': `${skill.level}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
