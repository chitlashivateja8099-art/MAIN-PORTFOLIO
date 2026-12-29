import { Cpu, Rocket } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function About() {
  const { about, avatarUrl, name, initials } = SITE_CONFIG;
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {about.eyebrow}
          </span>
          <h2 className="section-title">{about.title}</h2>
        </div>

        <div className="about-grid">
          <div className={`avatar-stage reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
            <div className="avatar-ring-wrap">
              <div className="avatar-ring-glow" aria-hidden="true" />
              <div className="avatar-inner">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} className="avatar-photo" />
                ) : (
                  <div className="avatar-placeholder" role="img" aria-label={`Stylized avatar placeholder for ${name}`}>
                    <span className="avatar-monogram">{initials}</span>
                    <span className="avatar-caption">Your Photo Here</span>
                  </div>
                )}
              </div>
            </div>

            <div className="avatar-float-chip avatar-float-chip--top">
              <Cpu size={14} style={{ color: 'var(--cyan)' }} />
              <span>ML &amp; Data</span>
            </div>
            <div className="avatar-float-chip avatar-float-chip--bottom">
              <Rocket size={14} style={{ color: 'var(--violet-bright)' }} />
              <span>Startup Builder</span>
            </div>
          </div>

          <div
            className={`glass-card about-content reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}
          >
            {about.paragraphs.map((text, idx) => (
              <p key={idx} className="about-text">
                {text}
              </p>
            ))}

            <div className="about-highlights">
              {about.highlights.map((item) => (
                <div key={item.label} className="highlight-stat">
                  <div className="highlight-value">{item.value}</div>
                  <div className="highlight-label">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="about-facts">
              {about.quickFacts.map((fact) => (
                <span key={fact.label} className="fact-pill">
                  <strong>{fact.label}:</strong> {fact.value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
