import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND, SERVICES } from '../data/content';
import { EDITORIAL_EASE, GoldRule, Reveal } from './MotionPrimitives';

interface FormState {
  name: string;
  venue: string;
  venueType: string;
  email: string;
  phone: string;
  selectedServices: string[];
  message: string;
}

interface FormErrors {
  name?: string;
  venue?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  venue: '',
  venueType: 'Independent café',
  email: '',
  phone: '',
  selectedServices: ['Food photography'],
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (serviceTitle: string) => {
    setForm((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(serviceTitle)
        ? prev.selectedServices.filter((s) => s !== serviceTitle)
        : [...prev.selectedServices, serviceTitle],
    }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (form.venue.trim().length < 2) {
      next.venue = 'Please enter your café or restaurant name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a few words about your place and goals.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const buildSummaryText = () => {
    const servicesText =
      form.selectedServices.length > 0 ? form.selectedServices.join(', ') : 'General enquiry';
    return `Hello GUESTFORM STUDIO,\n\nName: ${form.name}\nVenue: ${form.venue} (${form.venueType})\nEmail: ${form.email}\nPhone: ${form.phone}\nServices of interest: ${servicesText}\n\nProject details:\n${form.message}`;
  };

  const prefilledMailto = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Enquiry from ${form.venue || form.name} — GUESTFORM STUDIO`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const prefilledWhatsApp = `https://wa.me/918169264293?text=${encodeURIComponent(
    buildSummaryText()
  )}`;

  return (
    <footer
      id="contact"
      className="relative bg-[#141413] text-[#F6F2E9] pt-24 md:pt-36 pb-10 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C2A97D] mb-8 md:mb-10">
            {BRAND.name}
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.9rem,6.5vw,5.6rem)] leading-[1.02] tracking-[-0.02em] text-[#F6F2E9] max-w-4xl">
            Your place has a story.
            <br />
            <span className="italic">Let&apos;s make people feel it.</span>
          </h2>
        </Reveal>

        <GoldRule className="w-24 my-12 md:my-16" delay={0.18} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-14 items-start">
          {/* Direct Brand Contact Column (Faithful to Slide 9) */}
          <Reveal delay={0.12} className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C2A97D] mb-8">
                LET&apos;S CREATE TOGETHER
              </p>

              <div className="space-y-6">
                <a
                  href={BRAND.phoneHref}
                  className="group flex items-center gap-4 text-2xl sm:text-3xl font-light text-[#F6F2E9] hover:text-[#C2A97D] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#C2A97D] shrink-0" strokeWidth={1.4} />
                  <span className="tabular-nums tracking-[0.02em]">{BRAND.phoneDisplay}</span>
                </a>

                <a
                  href={BRAND.emailHref}
                  className="group flex items-center gap-4 text-xl sm:text-2xl font-light text-[#F6F2E9] hover:text-[#C2A97D] transition-colors break-all"
                >
                  <Mail className="w-5 h-5 text-[#C2A97D] shrink-0" strokeWidth={1.4} />
                  <span>{BRAND.email}</span>
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#C2A97D] text-[#141413] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#F6F2E9] transition-colors duration-300"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                  <span>Message on WhatsApp</span>
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F6F2E9]/25 text-[#F6F2E9] text-[11px] uppercase tracking-[0.22em] hover:border-[#C2A97D] hover:text-[#C2A97D] transition-colors duration-300"
                >
                  <span>Call Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-[#F6F2E9]/10">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C2A97D] mb-1.5">
                {BRAND.pillarsLine}
              </p>
              <p className="font-serif italic text-2xl text-[#F6F2E9]/90">{BRAND.tagline}</p>
            </div>
          </Reveal>

          {/* Editorial Enquiry Form */}
          <Reveal delay={0.22} className="lg:col-span-7">
            <div className="bg-[#1B1A18] border border-[#F6F2E9]/10 p-7 sm:p-10 md:p-12">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="enquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-7"
                  >
                    <div className="flex items-baseline justify-between border-b border-[#F6F2E9]/10 pb-4">
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F6F2E9]">
                        Start an enquiry
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#BEB7AB]">
                        Project Brief
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-2"
                        >
                          Your Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Full name"
                          className={`w-full bg-transparent border-b py-3 text-[15px] text-[#F6F2E9] placeholder:text-[#BEB7AB]/45 focus:outline-none transition-colors ${
                            errors.name
                              ? 'border-red-400'
                              : 'border-[#F6F2E9]/20 focus:border-[#C2A97D]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-2 text-xs text-red-300" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="venue"
                          className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-2"
                        >
                          Café / Restaurant Name *
                        </label>
                        <input
                          id="venue"
                          type="text"
                          value={form.venue}
                          onChange={(e) => setForm({ ...form, venue: e.target.value })}
                          placeholder="Venue name"
                          className={`w-full bg-transparent border-b py-3 text-[15px] text-[#F6F2E9] placeholder:text-[#BEB7AB]/45 focus:outline-none transition-colors ${
                            errors.venue
                              ? 'border-red-400'
                              : 'border-[#F6F2E9]/20 focus:border-[#C2A97D]'
                          }`}
                        />
                        {errors.venue && (
                          <p className="mt-2 text-xs text-red-300" role="alert">
                            {errors.venue}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@venue.com"
                          className={`w-full bg-transparent border-b py-3 text-[15px] text-[#F6F2E9] placeholder:text-[#BEB7AB]/45 focus:outline-none transition-colors ${
                            errors.email
                              ? 'border-red-400'
                              : 'border-[#F6F2E9]/20 focus:border-[#C2A97D]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-2 text-xs text-red-300" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="10-digit mobile number"
                          className={`w-full bg-transparent border-b py-3 text-[15px] text-[#F6F2E9] placeholder:text-[#BEB7AB]/45 focus:outline-none transition-colors ${
                            errors.phone
                              ? 'border-red-400'
                              : 'border-[#F6F2E9]/20 focus:border-[#C2A97D]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-2 text-xs text-red-300" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="venueType"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-2"
                      >
                        Hospitality Type
                      </label>
                      <select
                        id="venueType"
                        value={form.venueType}
                        onChange={(e) => setForm({ ...form, venueType: e.target.value })}
                        className="w-full bg-[#1B1A18] border-b border-[#F6F2E9]/20 py-3 text-[15px] text-[#F6F2E9] focus:border-[#C2A97D] focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="Independent café">Independent café</option>
                        <option value="Restaurant & bistro">Restaurant &amp; bistro</option>
                        <option value="New opening & launch">New opening &amp; launch</option>
                        <option value="Established hospitality brand">
                          Established hospitality brand
                        </option>
                      </select>
                    </div>

                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-3">
                        Services of Interest
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {SERVICES.map((service) => {
                          const active = form.selectedServices.includes(service.title);
                          return (
                            <button
                              key={service.number}
                              type="button"
                              onClick={() => toggleService(service.title)}
                              className={`px-3.5 py-2 text-[11px] tracking-[0.08em] border transition-all duration-300 cursor-pointer ${
                                active
                                  ? 'border-[#C2A97D] bg-[#C2A97D] text-[#141413] font-medium'
                                  : 'border-[#F6F2E9]/18 text-[#BEB7AB] hover:border-[#C2A97D]/60 hover:text-[#F6F2E9]'
                              }`}
                            >
                              {service.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-2"
                      >
                        Tell Us About Your Place *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share your concept, launch timeline or what you'd like to create together..."
                        className={`w-full bg-transparent border-b py-3 text-[15px] text-[#F6F2E9] placeholder:text-[#BEB7AB]/45 focus:outline-none transition-colors resize-none ${
                          errors.message
                            ? 'border-red-400'
                            : 'border-[#F6F2E9]/20 focus:border-[#C2A97D]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-2 text-xs text-red-300" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F6F2E9] text-[#141413] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#C2A97D] transition-colors duration-300 cursor-pointer"
                      >
                        <span>Prepare Enquiry</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.6}
                        />
                      </button>
                      <p className="text-[11px] text-[#BEB7AB]/70">
                        Direct response via email or WhatsApp.
                      </p>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="enquiry-success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="py-6 space-y-6"
                  >
                    <div className="w-12 h-12 rounded-full border border-[#C2A97D] flex items-center justify-center text-[#C2A97D]">
                      <Check className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#F6F2E9]">
                      Your brief is ready to send.
                    </h3>
                    <p className="text-[15px] font-light leading-[1.7] text-[#BEB7AB] max-w-lg">
                      Thank you, <span className="text-[#F6F2E9]">{form.name}</span>. Choose how
                      you&apos;d like to share your enquiry for{' '}
                      <span className="text-[#F6F2E9]">{form.venue}</span> directly with GUESTFORM
                      STUDIO:
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <a
                        href={prefilledWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#C2A97D] text-[#141413] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#F6F2E9] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={prefilledMailto}
                        className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#F6F2E9]/25 text-[#F6F2E9] text-[11px] uppercase tracking-[0.22em] hover:border-[#C2A97D] hover:text-[#C2A97D] transition-colors"
                      >
                        <Mail className="w-4 h-4" strokeWidth={1.5} />
                        <span>Send via Email</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm(INITIAL_FORM);
                      }}
                      className="block pt-4 text-[11px] uppercase tracking-[0.22em] text-[#BEB7AB] hover:text-[#C2A97D] transition-colors cursor-pointer"
                    >
                      Edit or submit another enquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Bottom Architectural Footer */}
        <div className="mt-20 md:mt-28 pt-6 border-t border-[#F6F2E9]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#BEB7AB]/70">
          <div className="flex items-center gap-3">
            <span>GUESTFORM STUDIO</span>
            <span className="text-[#C2A97D]">/</span>
            <span>CONTACT</span>
          </div>
          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} GUESTFORM STUDIO</span>
            <span className="tabular-nums text-[#C2A97D]">09</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
