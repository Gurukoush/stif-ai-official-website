import React, { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { COMPANY } from '../data/company';
import { INDUSTRIES } from '../data/industries';
import './ContactSection.css';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  solution: string;
  description: string;
}

interface ContactSectionProps {
  headingLevel?: 'h1' | 'h2';
  defaultSolution?: string;
  defaultIndustry?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  headingLevel = 'h2',
  defaultSolution = 'AI for Service',
  defaultIndustry = 'E-commerce',
}) => {
  const HeadingTag = headingLevel;
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: defaultIndustry,
    solution: defaultSolution,
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [handoffMessage, setHandoffMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = 'Please describe what you want to automate (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedBody = (): string => {
    return [
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim() || 'Not specified'}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || 'Not specified'}`,
      `Industry: ${form.industry}`,
      `Required Solution: ${form.solution}`,
      '',
      'Project Description:',
      form.description.trim(),
    ].join('\n');
  };

  const handleEmailHandoff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      `STIF AI Enquiry — ${form.solution} (${form.company.trim() || form.name.trim()})`
    );
    const body = encodeURIComponent(buildFormattedBody());
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;

    setHandoffMessage(
      `Opening your email client to compose a message to ${COMPANY.email}. Because this site has no server-side form backend, please send the drafted email directly from your mail app.`
    );
  };

  const handleWhatsAppHandoff = () => {
    if (!validate()) return;
    const text = encodeURIComponent(`Hello STIF AI,\n\n${buildFormattedBody()}`);
    window.open(`${COMPANY.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
    setHandoffMessage(
      `Opened WhatsApp chat with ${COMPANY.phone} pre-filled with your enquiry details. Press Send inside WhatsApp to deliver your message.`
    );
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section className="section-block" id="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div className="image-frame contact-visual">
            <img
              src={ASSETS.contact.src}
              alt={ASSETS.contact.alt}
              width={ASSETS.contact.width}
              height={ASSETS.contact.height}
              loading="lazy"
              style={{ objectPosition: ASSETS.contact.objectPosition }}
            />
          </div>

          <div>
            <span className="eyebrow">CONTACT</span>
            <HeadingTag id="contact-heading" className="contact-heading">
              Let&rsquo;s build what comes next.
            </HeadingTag>
            <p className="lead-copy">Tell us what you want to automate.</p>

            <form className="contact-form" onSubmit={handleEmailHandoff} noValidate>
              <div className="contact-form__row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="contact-input"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    required
                  />
                  {errors.name && <span className="contact-error">{errors.name}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    type="text"
                    className="contact-input"
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="Company or organization"
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-field">
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="contact-input"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    required
                  />
                  {errors.email && <span className="contact-error">{errors.email}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone (optional)</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="contact-input"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 ..."
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-field">
                  <label htmlFor="contact-industry">Industry</label>
                  <select
                    id="contact-industry"
                    className="contact-select"
                    value={form.industry}
                    onChange={(e) => updateField('industry', e.target.value)}
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind.slug} value={ind.name}>
                        {ind.name}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-solution">Solution needed</label>
                  <select
                    id="contact-solution"
                    className="contact-select"
                    value={form.solution}
                    onChange={(e) => updateField('solution', e.target.value)}
                  >
                    <option value="AI for Service">AI for Service</option>
                    <option value="AI for Work">AI for Work</option>
                    <option value="AI for Process">AI for Process</option>
                    <option value="Custom AI Product">Custom AI Product</option>
                    <option value="Safe Circle / FIT LOOP / Product Enquiry">
                      Product Enquiry (Safe Circle / FIT LOOP / Upcoming)
                    </option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-desc">Project description *</label>
                <textarea
                  id="contact-desc"
                  className="contact-textarea"
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Share the workflows, customer channels, or business goals you want to automate..."
                  required
                />
                {errors.description && <span className="contact-error">{errors.description}</span>}
              </div>

              <div className="contact-actions">
                <button type="submit" className="btn-lavender">
                  <Mail size={15} aria-hidden="true" />
                  <span>Send via email</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="btn-ghost-pill"
                  onClick={handleWhatsAppHandoff}
                >
                  <MessageCircle size={15} className="text-violet" aria-hidden="true" />
                  <span>Continue on WhatsApp</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </form>

            {handoffMessage && (
              <div className="contact-handoff-note" role="status">
                {handoffMessage}
              </div>
            )}

            <div className="contact-direct-links">
              <a href={COMPANY.emailHref}>
                <Mail size={14} className="text-violet" aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
              <a href={COMPANY.phoneHref}>
                <Phone size={14} className="text-violet" aria-hidden="true" />
                <span>{COMPANY.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
