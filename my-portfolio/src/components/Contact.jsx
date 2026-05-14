import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import githubSVG from "../assets/icons/github-brands-solid-full.svg";
import linkedinSVG from "../assets/icons/linkedin.svg";
import "./Contact.css";

import { CONTACT_INFO, SOCIALS } from "../data/contactData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function renderContactIcon(key) {
    if (key === "mail") return <Mail size={18} />;
    if (key === "phone") return <Phone size={18} />;
    if (key === "location") return <MapPin size={18} />;
    return null;
  }

  function renderSocialIcon(key, label) {
    const src = key === "linkedin" ? linkedinSVG : githubSVG;
    return <img src={src} alt={label} className="social-icon-img" />;
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
    if (!endpoint) {
      setLoading(false);
      setError(
        "Contact form isn't configured yet. Create a Formspree form that forwards to nourokbi1@gmail.com, then set VITE_FORMSPREE_ENDPOINT in your .env/.env.local.",
      );
      return;
    }

    try {
      const body = new FormData();
      body.append("name", form.name);
      body.append("email", form.email);
      body.append("message", form.message);
      body.append("_subject", `Portfolio message from ${form.name || "Someone"}`);

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError(
        "Sorry — something went wrong sending your message. Please try again, or email me directly.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-section">
      <div className="contact-inner">
        {/* ── LEFT ── */}
        <div className="contact-left">
          <div className="section-header">
            <span className="section-eyebrow">Let's work together</span>
            <h2 className="section-title">Get In Touch</h2>
            <div className="section-line" />
          </div>

          <p className="contact-intro">
            Whether you have a project in mind, a role you think I'd be a great
            fit for, or just want to talk shop — my inbox is always open. I'll
            do my best to get back to you quickly.
          </p>

          <a className="contact-cv-btn" href="/cv/Nour_Okbi_CV.pdf" download>
            Download CV
          </a>

          <div className="contact-details">
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="contact-detail-row">
                <span className="detail-icon">
                  {renderContactIcon(item.icon)}
                </span>
                <div>
                  <p className="detail-label">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="detail-value link">
                      {item.value}
                    </a>
                  ) : (
                    <p className="detail-value">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="contact-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
              >
                <span className="social-icon">
                  {renderSocialIcon(s.icon, s.label)}
                </span>
                <div>
                  <p className="social-label">{s.label}</p>
                  <p className="social-handle">@{s.handle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── RIGHT: FORM ── */}
        <div className="contact-right">
          {sent ? (
            <div className="sent-state">
              <CheckCircle size={48} className="sent-icon" />
              <h3 className="sent-title">Message sent!</h3>
              <p className="sent-sub">
                Thanks for reaching out. I'll get back to you soon.
              </p>
              <button
                className="btn-ghost-sm"
                onClick={() => {
                  setSent(false);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Tell me about your project or idea..."
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-send" disabled={loading}>
                {loading ? (
                  <span className="spinner" />
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>

              {error && <p className="form-error">{error}</p>}
            </form>
          )}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <p>
          <span className="footer-line">Built with React &amp; Vite</span>
          <span className="footer-line">
            Designed by Nour Okbi {"\u00b7"} {new Date().getFullYear()}
          </span>
        </p>
      </footer>
    </section>
  );
}
