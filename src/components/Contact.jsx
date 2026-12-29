import { useState } from 'react';
import { Copy, Mail, Phone, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Contact({ onNotify }) {
  const { contact } = SITE_CONFIG;
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onNotify({
        title: 'Please complete all fields',
        message: 'Name, email, and message are required before sending.',
      });
      return;
    }

    onNotify({
      title: 'Message sent!',
      message: `Thanks, ${formData.name.trim()}! Your message has been received. I'll get back to you soon.`,
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleCopy = async (e, value, label) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      onNotify({
        title: `${label} copied`,
        message: value,
      });
    } catch {
      onNotify({
        title: `Couldn't copy ${label.toLowerCase()}`,
        message: value,
      });
    }
  };

  return (
    <section id="contact" className="section" ref={sectionRef}>
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {contact.eyebrow}
          </span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className={`glass-card contact-form-card reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project, idea, or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={17} />
                  Send Message
                </button>
              </div>
            </form>
          </div>

          <aside className={`glass-card contact-info-card reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}>
            <div>
              <h3 className="contact-info-heading">Direct Contact</h3>
              <p className="contact-info-sub">
                Reach out directly via phone, email, or connect on LinkedIn &amp; GitHub.
              </p>
            </div>

            <div className="contact-list">
              <a href={contact.phoneHref} className="contact-item">
                <span className="contact-item-icon">
                  <Phone size={18} />
                </span>
                <span className="contact-item-body">
                  <span className="contact-item-label" style={{ display: 'block' }}>
                    Phone
                  </span>
                  <span className="contact-item-value" style={{ display: 'block' }}>
                    {contact.phone}
                  </span>
                </span>
                <button
                  type="button"
                  className="copy-mini-btn"
                  aria-label="Copy phone number"
                  onClick={(e) => handleCopy(e, contact.phone, 'Phone number')}
                >
                  <Copy size={14} />
                </button>
              </a>

              <a href={contact.emailHref} className="contact-item">
                <span className="contact-item-icon contact-item-icon--violet">
                  <Mail size={18} />
                </span>
                <span className="contact-item-body">
                  <span className="contact-item-label" style={{ display: 'block' }}>
                    Email
                  </span>
                  <span className="contact-item-value" style={{ display: 'block' }}>
                    {contact.email}
                  </span>
                </span>
                <button
                  type="button"
                  className="copy-mini-btn"
                  aria-label="Copy email address"
                  onClick={(e) => handleCopy(e, contact.email, 'Email address')}
                >
                  <Copy size={14} />
                </button>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-icon">
                  <LinkedinIcon size={18} />
                </span>
                <span className="contact-item-body">
                  <span className="contact-item-label" style={{ display: 'block' }}>
                    LinkedIn
                  </span>
                  <span className="contact-item-value" style={{ display: 'block' }}>
                    in/chitla-shivateja-reddy
                  </span>
                </span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-icon contact-item-icon--violet">
                  <GithubIcon size={18} />
                </span>
                <span className="contact-item-body">
                  <span className="contact-item-label" style={{ display: 'block' }}>
                    GitHub
                  </span>
                  <span className="contact-item-value" style={{ display: 'block' }}>
                    @{SITE_CONFIG.github.username}
                  </span>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
