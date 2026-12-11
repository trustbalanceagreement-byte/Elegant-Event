import {useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  Phone,
  Send,
  Star,
} from 'lucide-react';
import type {EnquiryConfirmation, EnquiryFormValues} from '../types.ts';
import {BRAND_INFO, BUDGET_OPTIONS, SERVICES_LIST} from '../data/weddingData.ts';
import {LuxuryReveal, TextLineReveal} from '../components/MotionPrimitives.tsx';

interface ContactPageProps {
  preselectedService?: string;
}

const INITIAL_VALUES: EnquiryFormValues = {
  customerName: '',
  phone: '',
  email: '',
  weddingDate: '',
  eventType: SERVICES_LIST[0].title,
  budget: BUDGET_OPTIONS[2],
  message: '',
};

export function ContactPage({preselectedService}: ContactPageProps) {
  const [values, setValues] = useState<EnquiryFormValues>(() => ({
    ...INITIAL_VALUES,
    eventType: preselectedService || INITIAL_VALUES.eventType,
  }));
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof EnquiryFormValues, string>>>(
    {},
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<EnquiryConfirmation | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({...prev, eventType: preselectedService}));
    }
  }, [preselectedService]);

  const validateClient = (form: EnquiryFormValues) => {
    const errors: Partial<Record<keyof EnquiryFormValues, string>> = {};
    if (form.customerName.trim().length < 2) {
      errors.customerName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid 7–15 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.weddingDate) {
      errors.weddingDate = 'Please choose your wedding or event date.';
    }
    if (!form.eventType) {
      errors.eventType = 'Please select an event type.';
    }
    if (!form.budget) {
      errors.budget = 'Please choose an estimated budget range.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please share a few details about your event (at least 10 characters).';
    }
    return errors;
  };

  const handleChange = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({...prev, [field]: undefined}));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const errors = validateClient(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fields && typeof payload.fields === 'object') {
          setFieldErrors(payload.fields);
        }
        setSubmitError(
          payload?.error ||
            'Unable to submit your enquiry right now. Please call us at +91 89102 82491.',
        );
        return;
      }

      setConfirmation({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt,
        customerName: payload.customerName,
        eventType: payload.eventType,
      });
      setValues(INITIAL_VALUES);
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Network error while submitting your enquiry. Please check your connection or call +91 89102 82491.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FBF9F5]">
      {/* Page Hero */}
      <section className="pt-32 pb-16 sm:pb-20 bg-[#120F0E] text-[#FBF9F5] border-b border-[#C6A25E]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <LuxuryReveal>
            <p className="text-xs font-medium tracking-[0.24em] text-[#DFC48C] uppercase">
              Contact &amp; Consultations · Open 24 Hours
            </p>
          </LuxuryReveal>
          <TextLineReveal>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FBF9F5] leading-[1.08] max-w-4xl">
              Let&apos;s Begin Planning Your Celebration
            </h1>
          </TextLineReveal>
          <LuxuryReveal delay={0.12}>
            <p className="mt-5 text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl leading-relaxed">
              Reach our Kalyani planning studio round the clock via telephone or submit your
              celebration brief below.
            </p>
          </LuxuryReveal>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <LuxuryReveal>
              <div className="p-7 sm:p-8 rounded-2xl bg-[#F4EFE6] border border-[#C6A25E]/30 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#9D7A38] uppercase">
                    Studio Information
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-[#141110]">
                    {BRAND_INFO.name}
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#4A1525] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#26211F]/65">Telephone (24-Hour Concierge)</p>
                      <a
                        href={BRAND_INFO.phoneHref}
                        className="mt-0.5 inline-block text-base font-semibold text-[#4A1525] hover:text-[#9D7A38] transition-colors tabular-nums"
                      >
                        {BRAND_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#4A1525] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#26211F]/65">Studio Address</p>
                      <p className="mt-0.5 text-[#141110] leading-relaxed">
                        {BRAND_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#4A1525] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#26211F]/65">Business Hours</p>
                      <p className="mt-0.5 font-medium text-[#141110]">{BRAND_INFO.hours}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#C6A25E]/25 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#26211F]/65">Google Review Rating</p>
                      <p className="mt-0.5 font-serif text-2xl text-[#141110] tabular-nums">
                        5.0 / 5.0 Stars
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#C6A25E]" aria-label="5.0 Stars">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star key={idx} className="w-4 h-4 fill-[#C6A25E] text-[#C6A25E]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </LuxuryReveal>

            {/* Google Maps Embed */}
            <LuxuryReveal delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-[#C6A25E]/30 bg-[#F4EFE6]">
                <div className="aspect-[4/3] w-full bg-[#EAE2D3]">
                  <iframe
                    title="Elegant Event Kalyani Location Map"
                    src={BRAND_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="p-4 flex items-center justify-between text-xs bg-[#FBF9F5] border-t border-[#C6A25E]/20">
                  <span className="text-[#26211F]/75">
                    Near Farm More, Block B, Kalyani
                  </span>
                  <a
                    href={BRAND_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#4A1525] hover:text-[#9D7A38]"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </LuxuryReveal>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <LuxuryReveal delay={0.08}>
              <div className="p-7 sm:p-10 rounded-2xl bg-[#FBF9F5] border border-[#C6A25E]/35 shadow-[0_18px_45px_rgba(18,15,14,0.05)]">
                <div className="mb-8">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#9D7A38] uppercase">
                    Wedding &amp; Event Enquiry
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#141110]">
                    Share Your Celebration Details
                  </h2>
                </div>

                {confirmation ? (
                  <div
                    role="status"
                    className="p-8 rounded-xl bg-[#F4EFE6] border border-[#C6A25E]/40 space-y-4"
                  >
                    <div className="flex items-center gap-3 text-[#4A1525]">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <h3 className="font-serif text-3xl text-[#141110]">
                        Enquiry Received
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#26211F]/85 leading-relaxed">
                      Thank you, <span className="font-semibold">{confirmation.customerName}</span>.
                      Your <span className="font-semibold">{confirmation.eventType}</span> enquiry
                      has been recorded with our Kalyani planning studio.
                    </p>
                    <div className="p-4 rounded-lg bg-[#FBF9F5] border border-[#C6A25E]/25 text-xs space-y-1 text-[#26211F]/80">
                      <p>
                        Reference ID:{' '}
                        <span className="font-semibold text-[#141110] tabular-nums">
                          {confirmation.referenceId}
                        </span>
                      </p>
                      <p>
                        Recorded:{' '}
                        <span className="tabular-nums">
                          {new Date(confirmation.submittedAt).toLocaleString()}
                        </span>
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="px-5 py-2.5 rounded-md bg-[#4A1525] text-[#FBF9F5] text-xs font-medium hover:bg-[#2E0B16] transition-colors cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                      <a
                        href={BRAND_INFO.phoneHref}
                        className="text-xs font-medium text-[#4A1525] hover:underline tabular-nums"
                      >
                        Or call {BRAND_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {submitError && (
                      <div
                        role="alert"
                        className="p-4 rounded-lg bg-[#4A1525]/10 border border-[#4A1525]/35 text-[#4A1525] text-sm flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="customerName"
                          className="block text-xs font-medium text-[#26211F] mb-1.5"
                        >
                          Customer Name *
                        </label>
                        <input
                          id="customerName"
                          name="customerName"
                          type="text"
                          required
                          value={values.customerName}
                          onChange={(e) => handleChange('customerName', e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] placeholder:text-[#26211F]/45 focus:outline-none focus:border-[#4A1525]"
                        />
                        {fieldErrors.customerName && (
                          <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.customerName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-medium text-[#26211F] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={values.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] placeholder:text-[#26211F]/45 focus:outline-none focus:border-[#4A1525]"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-[#26211F] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] placeholder:text-[#26211F]/45 focus:outline-none focus:border-[#4A1525]"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="weddingDate"
                          className="block text-xs font-medium text-[#26211F] mb-1.5"
                        >
                          Wedding / Event Date *
                        </label>
                        <input
                          id="weddingDate"
                          name="weddingDate"
                          type="date"
                          required
                          value={values.weddingDate}
                          onChange={(e) => handleChange('weddingDate', e.target.value)}
                          className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] focus:outline-none focus:border-[#4A1525]"
                        />
                        {fieldErrors.weddingDate && (
                          <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.weddingDate}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="eventType"
                          className="block text-xs font-medium text-[#26211F] mb-1.5"
                        >
                          Event Type *
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={values.eventType}
                          onChange={(e) => handleChange('eventType', e.target.value)}
                          className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] focus:outline-none focus:border-[#4A1525]"
                        >
                          {SERVICES_LIST.map((service) => (
                            <option key={service.id} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.eventType && (
                          <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.eventType}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-xs font-medium text-[#26211F] mb-1.5"
                        >
                          Estimated Budget *
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={values.budget}
                          onChange={(e) => handleChange('budget', e.target.value)}
                          className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] focus:outline-none focus:border-[#4A1525]"
                        >
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.budget && (
                          <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.budget}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-[#26211F] mb-1.5"
                      >
                        Message &amp; Vision *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Tell us about your venue in Kalyani or West Bengal, guest count, and preferred floral or theme palette..."
                        className="w-full px-4 py-3 rounded-md bg-[#F4EFE6]/55 border border-[#C6A25E]/35 text-sm text-[#141110] placeholder:text-[#26211F]/45 focus:outline-none focus:border-[#4A1525]"
                      />
                      {fieldErrors.message && (
                        <p className="mt-1.5 text-xs text-[#4A1525]">{fieldErrors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-md bg-[#4A1525] text-[#FBF9F5] text-sm font-semibold tracking-wide hover:bg-[#2E0B16] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Enquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </LuxuryReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
