import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          Designed &amp; built by <span>{SITE_CONFIG.name}</span> &copy; {SITE_CONFIG.copyrightYear}
        </p>

        <button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={15} />
          Back to top
        </button>
      </div>
    </footer>
  );
}
