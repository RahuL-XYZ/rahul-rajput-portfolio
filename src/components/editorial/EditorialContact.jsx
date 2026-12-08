import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Download, Check, ArrowUpRight } from 'lucide-react';
import { contactDraftUrl, contactEmail } from '../../utils/contactDraft';
import { downloadTextResume } from '../../utils/downloadResume';

export default function EditorialContact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const phone = '+91 7000036929';
  const linkedinUrl = 'https://www.linkedin.com/in/rahul-rajput-155616188';

  const handleSubmit = (event) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    window.location.href = contactDraftUrl(fields, 'Portfolio inquiry from');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      window.location.href = `tel:${phone}`;
    }
  };

  return (
    <section className="ed-section contact-sec" id="contact">
      <div className="section-head reveal-ready">
        <span className="section-kicker">WORK WITH ME</span>
        <h2>Have an ambitious mobile product?<br /><span className="accent-text">Tell me about it.</span></h2>
      </div>

      <div className="contact-grid">
        <div className="contact-info-col reveal-ready reveal-delay-1">
          <p className="contact-lead">
            I help teams launch dual-store mobile apps, migrate existing codebases to Clean Architecture, and build reliable real-time Firebase and Stripe integrations. Let's discuss your project.
          </p>

          <div className="contact-direct-actions">
            <button type="button" className="contact-pill-btn" onClick={copyEmail}>
              <Mail size={15} />
              <span>{copiedEmail ? 'Email copied!' : contactEmail}</span>
              {copiedEmail ? <Check size={14} /> : <ArrowUpRight size={14} />}
            </button>

            <button type="button" className="contact-pill-btn" onClick={copyPhone}>
              <Phone size={15} />
              <span>{copiedPhone ? 'Phone copied!' : phone}</span>
              {copiedPhone ? <Check size={14} /> : <ArrowUpRight size={14} />}
            </button>

            <button type="button" className="contact-pill-btn download-btn" onClick={downloadTextResume}>
              <Download size={15} />
              <span>Download Official Resume (.txt)</span>
            </button>
          </div>

          <div className="social-row">
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="social-link">
              <Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} />
            </a>
            <a href="https://github.com/RahuL-XYZ" target="_blank" rel="noreferrer" className="social-link">
              <Github size={15} /> GitHub <ArrowUpRight size={12} />
            </a>
            <span className="location-pill">
              <MapPin size={13} /> Korba, Chhattisgarh, India
            </span>
          </div>
        </div>

        <div className="contact-form-col reveal-ready reveal-delay-2">
          <form className="ed-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="e.g. Meena or David"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">What are you building, and what needs to ship?</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="A couple of sentences about the mobile app, target stores, and key timeline..."
              />
            </div>

            <button type="submit" className="btn-primary form-submit-btn">
              Open email draft
            </button>
            <p className="form-note">
              Review and send the draft from your email app.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
