import { useEffect, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Hero() {
  const { hero, socials, availabilityBadge } = SITE_CONFIG;
  const roles = hero.roles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayText(roles[0]);
      return;
    }

    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = displayText.length + (isDeleting ? -1 : 1);
      const speed = isDeleting ? 42 : 76;
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, nextLength));
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{availabilityBadge}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">{hero.greeting}</span>
            <span className="animated-gradient-text">{hero.name}</span>
          </h1>

          <div className="hero-typing" aria-live="polite">
            <span className="typing-prefix">&gt;_</span>
            <span>{displayText}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-tagline">{hero.tagline}</p>

          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
              <ArrowRight size={17} />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-secondary">
              <Mail size={17} />
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
              aria-label="GitHub profile"
            >
              <GithubIcon size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={17} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span>Scroll</span>
      </a>
    </section>
  );
}
