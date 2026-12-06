'use client';
import React, { useEffect, useId, useRef, useState } from 'react';
import { addUserMeta } from '@/helpers/firebaseHelpers';
import { validateEmail } from '@/helpers/utils';
import { sendInquiry } from '@/app/actions/sendInquiry';
import './ProjectInquiry.css';

/**
 * Self-contained project inquiry section. Drop <ProjectInquiry /> into any
 * page to add it; delete the line (and this file + its .module.css) to remove
 * it. Submissions are saved to the Firestore `leads` collection with
 * `source: 'project-inquiry'`.
 */

const CONTACT_EMAIL = 'yawar.uet@gmail.com';

const PROJECT_TYPES = [
  'New web application',
  'New mobile app (iOS / Android)',
  'Existing app — new features',
  'Existing app — fixes / performance',
  'Website / landing page',
  'Something else',
];

const SERVICES = [
  'Frontend',
  'Backend & APIs',
  'Full stack',
  'Mobile (React Native)',
  'UI / UX design',
  'Consulting',
];

const BUDGETS = [
  'Under $2,000',
  '$2,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
];

const TIMELINES = [
  'As soon as possible',
  'Within 1 month',
  '1 – 3 months',
  '3+ months',
  'Flexible',
];

/* ---------- Dropdown ---------- */

type DropdownProps = {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

function Dropdown({ label, placeholder, options, value, onChange }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  const openMenu = () => {
    setFocused(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };

  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocused((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocused((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (focused >= 0) choose(options[focused]);
    }
  };

  return (
    <div className="pi-field">
      <span className="pi-label" id={`${id}-label`}>
        {label}
      </span>
      <div
        ref={rootRef}
        className={`pi-dropdown ${open ? 'pi-dropdownOpen' : ''}`}
      >
        <button
          type="button"
          className="pi-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={open && focused >= 0 ? `${id}-${focused}` : undefined}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={onKeyDown}
        >
          <span className={value ? '' : 'pi-placeholder'}>
            {value || placeholder}
          </span>
          <svg className="pi-chevron" viewBox="0 0 12 8" aria-hidden="true">
            <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </button>
        {open && (
          <ul className="pi-menu" role="listbox" aria-labelledby={`${id}-label`}>
            {options.map((option, i) => (
              <li
                key={option}
                id={`${id}-${i}`}
                role="option"
                aria-selected={option === value}
                className={[
                  'pi-option',
                  i === focused ? 'pi-optionFocused' : '',
                  option === value ? 'pi-optionSelected' : '',
                ].join(' ')}
                onMouseEnter={() => setFocused(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(option)}
              >
                {option}
                {option === value && <CheckIcon />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
    <path d="M2 6.5l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.6" fill="none" />
  </svg>
);

/* ---------- Section ---------- */

type Status = 'idle' | 'sending' | 'sent';

function ProjectInquiry() {
  const [projectType, setProjectType] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const toggleService = (service: string) =>
    setServices((current) =>
      current.includes(service)
        ? current.filter((s) => s !== service)
        : [...current, service]
    );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (!projectType || !budget || !timeline) {
      setError('Please choose a project type, budget and timeline.');
      return;
    }
    if (services.length === 0) {
      setError('Please pick at least one service.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    const inquiry = {
      projectType,
      services,
      budget,
      timeline,
      name: name.trim(),
      email: email.trim(),
      website: website.trim(),
      message: message.trim(),
    };

    // Email me (server, via Resend) and keep a copy in Firestore, in parallel.
    // Skip the Firestore copy for bots that filled the honeypot.
    const [emailResult, savedId] = await Promise.all([
      sendInquiry({ ...inquiry, company }).catch(
        () => ({ ok: false, error: 'Could not send your message. Please try again.' }) as const
      ),
      company ? Promise.resolve(null) : addUserMeta({ source: 'project-inquiry', ...inquiry }),
    ]);

    // The email is what reaches me; the Firestore copy is a backup record.
    if (emailResult.ok) {
      setStatus('sent');
    } else if (savedId) {
      // Email failed but the inquiry is stored, so it isn't lost.
      setStatus('sent');
    } else {
      setStatus('idle');
      setError(emailResult.error);
    }
  };

  return (
    <section className="contact section-padding pi-section bord-top-grd">
      <div className="container">
        <div className="row">
          {/* Left: information */}
          <div className="col-lg-5">
            <div className="pi-intro">
              <h6 className="sub-title main-color mb-10">Start a Project</h6>
              <h4 className="mb-30">
                Need a full stack developer? Let&apos;s build something.
              </h4>
              <p>
                Tell me a little about what you&apos;re building. The more I
                know up front, the better I can shape the right budget,
                timeline and approach for you.
              </p>
              <ul className="pi-steps">
                <li>
                  <span className="pi-stepNum">01</span>
                  <span>Share your project details using the form.</span>
                </li>
                <li>
                  <span className="pi-stepNum">02</span>
                  <span>I review them and reply within 1–2 business days.</span>
                </li>
                <li>
                  <span className="pi-stepNum">03</span>
                  <span>We hop on a call to plan scope, timeline and cost.</span>
                </li>
              </ul>
              <p className="pi-direct">
                Prefer email?{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="col-lg-6 offset-lg-1">
            {status === 'sent' ? (
              <div className="pi-success">
                <h4 className="mb-15">
                  Thanks, {name.trim().split(' ')[0]}! 🎉
                </h4>
                <p>
                  I&apos;ve got your project details and will reply to {email}{' '}
                  soon.
                </p>
              </div>
            ) : (
              <form className="form2" onSubmit={handleSubmit} noValidate>
                <Dropdown
                  label="What type of project is it?"
                  placeholder="Select project type"
                  options={PROJECT_TYPES}
                  value={projectType}
                  onChange={setProjectType}
                />

                <div className="pi-field">
                  <span className="pi-label">
                    Which services do you need?{' '}
                    <span className="pi-optional">(pick all that apply)</span>
                  </span>
                  <div className="pi-chips">
                    {SERVICES.map((s) => {
                      const active = services.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={active}
                          className={`pi-chip ${active ? 'pi-chipActive' : ''}`}
                          onClick={() => toggleService(s)}
                        >
                          {active && <CheckIcon />}
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <Dropdown
                      label="Budget"
                      placeholder="Select budget"
                      options={BUDGETS}
                      value={budget}
                      onChange={setBudget}
                    />
                  </div>
                  <div className="col-md-6">
                    <Dropdown
                      label="Timeline"
                      placeholder="Select timeline"
                      options={TIMELINES}
                      value={timeline}
                      onChange={setTimeline}
                    />
                  </div>
                </div>

                <div className="row">
                  <div className={`col-md-6 pi-field`}>
                    <label className="pi-label" htmlFor="pi-name">
                      Full name
                    </label>
                    <input
                      id="pi-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      autoComplete="name"
                    />
                  </div>
                  <div className={`col-md-6 pi-field`}>
                    <label className="pi-label" htmlFor="pi-email">
                      Email
                    </label>
                    <input
                      id="pi-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="pi-field">
                  <label className="pi-label" htmlFor="pi-website">
                    Website URL <span className="pi-optional">(optional)</span>
                  </label>
                  <input
                    id="pi-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://"
                  />
                </div>

                <div className="pi-field">
                  <label className="pi-label" htmlFor="pi-message">
                    Your message
                  </label>
                  <textarea
                    id="pi-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, goals and anything I should know."
                    rows={5}
                  />
                </div>

                {/* Honeypot: invisible to people, bots fill it in. */}
                <div className="pi-hp" aria-hidden="true">
                  <label htmlFor="pi-company">Company</label>
                  <input
                    id="pi-company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                {error && (
                  <p className="pi-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="butn butn-full butn-bord radius-30"
                  disabled={status === 'sending'}
                >
                  <span className="text">
                    {status === 'sending' ? 'Sending…' : 'Send Project Details'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectInquiry;
