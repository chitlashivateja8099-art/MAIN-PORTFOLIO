import {
  Activity,
  ExternalLink,
  Rocket,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GithubIcon } from './SocialIcons';

const ICON_MAP = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  activity: Activity,
  sprout: Sprout,
};

export function FeaturedProjects({ onNotify }) {
  const { featuredProjects } = SITE_CONFIG;
  const [sectionRef, isVisible] = useScrollReveal();

  const handlePlaceholderClick = (e, url, label, title) => {
    if (!url || url === '#') {
      e.preventDefault();
      if (onNotify) {
        onNotify({
          title: `${label} link coming soon`,
          message: `Replace the placeholder ${label} URL for "${title}" in src/config/portfolio.js.`,
        });
      }
    }
  };

  return (
    <section id="projects" className="section" ref={sectionRef}>
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {featuredProjects.eyebrow}
          </span>
          <h2 className="section-title">{featuredProjects.title}</h2>
          <p className="section-subtitle">{featuredProjects.subtitle}</p>
        </div>

        <div className="featured-grid">
          {featuredProjects.items.map((project, idx) => {
            const Icon = ICON_MAP[project.icon] || Rocket;
            const isInProgress = project.status.toLowerCase().includes('progress');

            const cardContent = (
              <article
                className={`glass-card project-card ${project.accent === 'violet' ? 'project-card--violet' : ''}`}
              >
                {project.isMilestone && <div className="milestone-aura" aria-hidden="true" />}

                <div className="project-badges">
                  <div className="badge-group">
                    <span className="badge badge-featured">
                      <Star size={12} fill="currentColor" />
                      Featured
                    </span>
                    {project.isMilestone && (
                      <span className="badge badge-milestone">
                        <Rocket size={12} />
                        {project.milestoneLabel || 'Major Milestone'}
                      </span>
                    )}
                  </div>

                  <span
                    className={`badge badge-status ${isInProgress ? 'badge-status--progress' : ''}`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="project-title-row">
                  <div className="project-icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    {project.subtitle && (
                      <div className="project-subtitle-label">{project.subtitle}</div>
                    )}
                  </div>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                    onClick={(e) =>
                      handlePlaceholderClick(e, project.liveUrl, 'Live Demo', project.title)
                    }
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) =>
                      handlePlaceholderClick(e, project.githubUrl, 'GitHub', project.title)
                    }
                  >
                    <GithubIcon size={15} />
                    GitHub
                  </a>
                </div>
              </article>
            );

            if (project.isMilestone) {
              return (
                <div
                  key={project.id}
                  className={`milestone-shell reveal reveal-delay-${Math.min(idx + 1, 4)} ${isVisible ? 'is-visible' : ''}`}
                >
                  {cardContent}
                </div>
              );
            }

            return (
              <div
                key={project.id}
                className={`reveal reveal-delay-${Math.min(idx + 1, 4)} ${isVisible ? 'is-visible' : ''}`}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
