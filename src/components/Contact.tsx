import { FormEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { PROJECT_TYPES, STUDIO_INFO, STUDIO_LOCATION } from '../data/studioData';

interface ContactProps {
  preselectedProjectType: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  description?: string;
}

export default function Contact({ preselectedProjectType }: ContactProps) {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    projectType: PROJECT_TYPES[0],
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [fallbackActive, setFallbackActive] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedProjectType) return;
    const matched = PROJECT_TYPES.find((item) =>
      item.toLowerCase().includes(preselectedProjectType.toLowerCase().split(' ')[0])
    );
    if (matched) {
      setValues((prev) => ({ ...prev, projectType: matched }));
    }
  }, [preselectedProjectType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!values.projectType) {
      nextErrors.projectType = 'Please select a project category.';
    }
    if (values.description.trim().length < 15) {
      nextErrors.description =
        'Please share a short project overview (at least 15 characters).';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${values.projectType} — ${values.name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${values.name.trim()}`,
        `Email: ${values.email.trim()}`,
        `Phone: ${values.phone.trim()}`,
        `Project Type: ${values.projectType}`,
        '',
        'Project Description:',
        values.description.trim(),
      ].join('\n')
    );
    return `mailto:${STUDIO_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setFallbackActive(false);
      return;
    }

    setFallbackActive(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyBrief = async () => {
    const briefText = [
      `To: ${STUDIO_INFO.email}`,
      `Subject: Project Inquiry: ${values.projectType} — ${values.name.trim()}`,
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Project Type: ${values.projectType}`,
      `Description: ${values.description.trim()}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#182038]/10 bg-[#FAF7F2] py-20 text-[#182038] sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Warm Glow Behind Frosted Panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_30%,rgba(184,125,20,0.08),transparent_50%),radial-gradient(ellipse_at_85%_75%,rgba(24,32,56,0.06),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Block */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#182038]/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B87D14]">
              Contact &amp; Studio Visit
            </p>
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 font-display text-[clamp(2.1rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-tight text-balance"
            >
              Have an Idea? Let&apos;s Create Something{' '}
              <span className="font-editorial italic font-semibold text-[#B87D14]">
                Extraordinary.
              </span>
            </motion.h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#4C5366]">
            {STUDIO_INFO.contactSubheadline}
          </p>
        </div>

        {/* Detailed Contact Layout: Interactive Location & Map (Left) + Studio Brief Form (Right) */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Detailed Direct Contact & Clickable Google Map Location */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Clickable Bengaluru Studio Address & Direct Actions */}
            <div className="glass-panel-light rounded-2xl border border-white/85 p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-[#182038]/10 pb-5">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B87D14]">
                    Design Studio · Bengaluru
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#182038]">
                    Aakar Studios Office
                  </h3>
                </div>
                <img
                  src={STUDIO_INFO.logo}
                  alt="Aakar Studios"
                  className="h-8 w-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Clickable Address Block */}
              <a
                href={STUDIO_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 block rounded-xl border border-[#182038]/12 bg-white/75 p-4 transition-colors duration-200 hover:border-[#B87D14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B87D14]"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#182038] group-hover:text-[#B87D14]">
                      {STUDIO_LOCATION.addressLine1}
                    </p>
                    <p className="mt-0.5 text-sm text-[#4C5366]">
                      {STUDIO_LOCATION.landmark}
                    </p>
                    <p className="mt-0.5 text-sm text-[#4C5366]">
                      {STUDIO_LOCATION.cityState}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#182038] group-hover:text-[#B87D14]">
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Click to Open Location in Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>

              {/* Embedded Interactive Location Map Frame */}
              <div className="mt-5 overflow-hidden rounded-xl border border-[#182038]/15 bg-[#EAE3D6]">
                <iframe
                  title="Aakar Studios Bengaluru Location Map"
                  src={STUDIO_LOCATION.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full border-0"
                />
                <div className="flex items-center justify-between border-t border-[#182038]/10 bg-white/85 px-4 py-2.5 text-xs">
                  <span className="text-[#4C5366]">
                    Mico Layout, Stage 2 · Bengaluru
                  </span>
                  <a
                    href={STUDIO_LOCATION.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#B87D14] hover:text-[#182038] hover:underline"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Phone & Email Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="glass-panel-light group flex flex-col justify-between rounded-2xl border border-white/85 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B87D14]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#5B6275]">
                    Direct Email
                  </span>
                  <Mail className="h-4 w-4 text-[#B87D14]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-base font-semibold text-[#182038] break-all group-hover:text-[#B87D14]">
                  {STUDIO_INFO.email}
                </p>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="glass-panel-light group flex flex-col justify-between rounded-2xl border border-white/85 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B87D14]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#5B6275]">
                    Phone Desk
                  </span>
                  <Phone className="h-4 w-4 text-[#B87D14]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-base font-semibold tabular-nums text-[#182038] group-hover:text-[#B87D14]">
                  {STUDIO_INFO.phoneDisplay}
                </p>
              </a>
            </div>
          </div>

          {/* Right Column: Detailed Frosted Project Brief Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel-light rounded-2xl border border-white/85 p-6 sm:p-9"
            >
              <div className="border-b border-[#182038]/10 pb-5">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B87D14]">
                  Project Brief
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#182038]">
                  Tell Us What You&apos;re Building
                </h3>
              </div>

              {/* Interactive Project Type Visual Selector */}
              <div className="mt-6">
                <span className="block text-xs font-semibold tracking-wider uppercase text-[#5B6275]">
                  Select Service Category
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => {
                    const selected = values.projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setValues((prev) => ({ ...prev, projectType: type }))
                        }
                        className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                          selected
                            ? 'border-[#182038] bg-[#182038] text-[#FAF7F2]'
                            : 'border-[#182038]/15 bg-white/75 text-[#4C5366] hover:border-[#B87D14] hover:text-[#182038]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#5B6275]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-[#182038]/15 bg-white/85 px-4 py-3 text-sm text-[#182038] placeholder:text-[#5B6275]/60 focus:border-[#B87D14] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs font-medium text-[#9A5B13]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#5B6275]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-lg border border-[#182038]/15 bg-white/85 px-4 py-3 text-sm text-[#182038] placeholder:text-[#5B6275]/60 focus:border-[#B87D14] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs font-medium text-[#9A5B13]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#5B6275]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    placeholder="+91 ..."
                    className="mt-2 w-full rounded-lg border border-[#182038]/15 bg-white/85 px-4 py-3 text-sm tabular-nums text-[#182038] placeholder:text-[#5B6275]/60 focus:border-[#B87D14] focus:outline-none"
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#9A5B13]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#5B6275]"
                  >
                    Project Category
                  </label>
                  <select
                    id="contact-project-type"
                    value={values.projectType}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, projectType: e.target.value }))
                    }
                    className="mt-2 w-full rounded-lg border border-[#182038]/15 bg-white/85 px-4 py-3 text-sm text-[#182038] focus:border-[#B87D14] focus:outline-none"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-white text-[#182038]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-description"
                  className="block text-xs font-semibold tracking-wider uppercase text-[#5B6275]"
                >
                  Project Scope &amp; Details
                </label>
                <textarea
                  id="contact-description"
                  rows={5}
                  value={values.description}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, description: e.target.value }));
                    if (errors.description)
                      setErrors((prev) => ({ ...prev, description: undefined }));
                  }}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'error-description' : undefined}
                  placeholder="Share your goals, target deliverables (animation, walkthrough, web app, branding), and preferred timeline..."
                  className="mt-2 w-full resize-y rounded-lg border border-[#182038]/15 bg-white/85 px-4 py-3 text-sm text-[#182038] placeholder:text-[#5B6275]/60 focus:border-[#B87D14] focus:outline-none"
                />
                {errors.description && (
                  <p id="error-description" className="mt-1.5 text-xs font-medium text-[#9A5B13]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#182038] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(24,32,56,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#273459] hover:text-[#F0B44B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182038]"
                >
                  <span>Prepare Email Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <span className="text-xs text-[#5B6275]">
                  Opens a pre-filled draft to {STUDIO_INFO.email}
                </span>
              </div>

              {fallbackActive && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#B87D14]/45 bg-white/95 p-5 text-sm"
                >
                  <p className="font-semibold text-[#182038]">
                    Email Client Fallback Triggered — Backend Mail Server Not Connected
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C5366]">
                    Your inquiry is validated and prepared for your default mail application. Automated server-side form delivery requires configuring an SMTP or email API backend integration. If your mail app did not open, copy the brief below or email{' '}
                    <a
                      href={buildMailtoHref()}
                      className="font-semibold text-[#B87D14] underline underline-offset-4 hover:text-[#182038]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                    .
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#182038]/20 bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#182038] hover:border-[#B87D14]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Launch Email Draft</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#182038]/20 bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#182038] hover:border-[#B87D14]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#B87D14]" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Inquiry Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
