import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  FolderGit2,
  RefreshCw,
  Star,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GithubIcon } from './SocialIcons';

const LANGUAGE_COLORS = {
  Python: '#38bdf8',
  JavaScript: '#facc15',
  TypeScript: '#60a5fa',
  HTML: '#fb7185',
  CSS: '#a78bfa',
  SQL: '#34d399',
  'Jupyter Notebook': '#fb923c',
  Java: '#f97316',
  C: '#94a3b8',
  'C++': '#f472b6',
  Go: '#22d3ee',
  Rust: '#fdba74',
  Shell: '#4ade80',
};

const ACRONYMS = new Set([
  'ai',
  'ml',
  'ui',
  'ux',
  'api',
  'sql',
  'css',
  'html',
  'sih',
  'iot',
  'tcs',
  'ipl',
  'faq',
  'c',
]);

function formatRepoName(name) {
  if (/^farmhappy$/i.test(name)) return 'FarmHappy';
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) {
        return lower.toUpperCase();
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function GitHubProjects() {
  const { github } = SITE_CONFIG;
  const [sectionRef, isVisible] = useScrollReveal();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const fetchRepos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(github.apiUrl, {
        headers: { Accept: 'application/vnd.github+json' },
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error(
            'GitHub API rate limit reached for now. Please try again in a little while or visit my GitHub profile directly.'
          );
        }
        throw new Error(
          `Couldn't load repositories right now (HTTP ${response.status}). Please try again.`
        );
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Received unexpected data from GitHub.');
      }

      const ownRepos = data.filter((repo) => !repo.fork);
      setRepos(ownRepos);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "We couldn't reach GitHub right now. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }, [github.apiUrl]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  const languageCounts = useMemo(() => {
    const counts = new Map();
    repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [repos]);

  const filters = useMemo(
    () => [
      { label: 'All', count: repos.length },
      ...languageCounts.map(([lang, count]) => ({ label: lang, count })),
    ],
    [repos.length, languageCounts]
  );

  const filteredRepos = useMemo(() => {
    if (activeFilter === 'All') return repos;
    return repos.filter((repo) => repo.language === activeFilter);
  }, [repos, activeFilter]);

  const handleCardMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;

    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    card.style.transform = `translateY(-5px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="github-projects" className="section" ref={sectionRef}>
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {github.eyebrow}
          </span>
          <h2 className="section-title">{github.title}</h2>
          <p className="section-subtitle">{github.subtitle}</p>
        </div>

        {loading && (
          <div className="repos-grid" aria-busy="true" aria-label="Loading GitHub repositories">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="glass-card skeleton-card">
                <div className="skeleton-bar skeleton-icon" />
                <div className="skeleton-bar skeleton-title" />
                <div className="skeleton-bar skeleton-line" />
                <div className="skeleton-bar skeleton-line skeleton-line--short" />
                <div className="skeleton-bar skeleton-footer" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="glass-card state-card">
            <div className="state-icon">
              <AlertCircle size={26} />
            </div>
            <h3>Unable to fetch GitHub repos</h3>
            <p className="state-text">{error}</p>
            <div className="project-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={fetchRepos}>
                <RefreshCw size={15} />
                Retry
              </button>
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GithubIcon size={15} />
                Open GitHub
              </a>
            </div>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="glass-card state-card">
            <div className="state-icon">
              <FolderGit2 size={26} />
            </div>
            <h3>No public repositories yet</h3>
            <p className="state-text">
              New projects are on the way! Check back soon or follow my GitHub profile for updates.
            </p>
            <a
              href={github.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GithubIcon size={15} />
              Visit GitHub
            </a>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <>
            <div
              className="filter-bar"
              role="tablist"
              aria-label="Filter GitHub repositories by language"
            >
              {filters.map((filter) => (
                <button
                  key={filter.label}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.label}
                  className={`filter-btn ${activeFilter === filter.label ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter.label)}
                >
                  <span>{filter.label}</span>
                  <span className="filter-count">{filter.count}</span>
                </button>
              ))}
            </div>

            <div className="repos-grid">
              {filteredRepos.map((repo) => {
                const langColor = LANGUAGE_COLORS[repo.language] || 'var(--cyan)';
                return (
                  <article
                    key={repo.id}
                    className="glass-card repo-card"
                    onMouseMove={handleCardMove}
                    onMouseLeave={handleCardLeave}
                  >
                    <div className="repo-top">
                      <div className="repo-folder-icon">
                        <FolderGit2 size={19} />
                      </div>
                      <span className="repo-stars" title={`${repo.stargazers_count} stars`}>
                        <Star size={13} fill="currentColor" />
                        {repo.stargazers_count}
                      </span>
                    </div>

                    <h3 className="repo-name">{formatRepoName(repo.name)}</h3>
                    <p className="repo-desc">
                      {repo.description && repo.description.trim().length > 0
                        ? repo.description
                        : 'No description provided'}
                    </p>

                    <div className="repo-footer">
                      <span className="repo-lang">
                        <span
                          className="lang-dot"
                          style={{
                            backgroundColor: repo.language ? langColor : 'var(--text-muted)',
                            color: repo.language ? langColor : 'var(--text-muted)',
                          }}
                        />
                        {repo.language || 'Unknown'}
                      </span>

                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        View Code
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="github-cta-wrap">
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GithubIcon size={18} />
                Explore more on GitHub
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
