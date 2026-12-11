import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { FadeUpReveal } from './MotionPrimitives';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  guests: string;
  date: string;
  time: string;
  requests: string;
}

type FieldName = keyof FormState;
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  guests: '2 guests',
  date: '',
  time: '06:00 PM',
  requests: '',
};

const TIME_SLOTS = [
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '04:00 PM',
  '06:00 PM',
  '07:30 PM',
  '09:00 PM',
  '10:00 PM',
];

const GUEST_OPTIONS = [
  '1 guest',
  '2 guests',
  '3 guests',
  '4 guests',
  '5 guests',
  '6+ guests',
];

const TODAY_ISO = new Date().toISOString().split('T')[0];

function validateField(name: FieldName, value: string): string {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name should be at least 2 characters.';
      return '';
    case 'phone': {
      if (!trimmed) return 'Please enter a contact phone number.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10) return 'Please enter a valid 10-digit phone number.';
      return '';
    }
    case 'email': {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    }
    case 'date':
      if (!trimmed) return 'Please choose your preferred date.';
      return '';
    default:
      return '';
  }
}

interface ReservationSectionProps {
  prefilledRequest?: string;
}

export function ReservationSection({
  prefilledRequest = '',
}: ReservationSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [enquiryUrl, setEnquiryUrl] = useState<string | null>(null);
  const [prevPrefilled, setPrevPrefilled] = useState(prefilledRequest);
  const formRef = useRef<HTMLFormElement>(null);

  if (prefilledRequest !== prevPrefilled) {
    setPrevPrefilled(prefilledRequest);
    if (prefilledRequest) {
      setEnquiryUrl(null);
      setForm((prev) => ({ ...prev, requests: prefilledRequest }));
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as FieldName;
    setForm((prev) => ({ ...prev, [fieldName]: value }));

    if (errors[fieldName]) {
      const nextErr = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: nextErr || undefined }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as FieldName;
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const err = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: err || undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredFields: FieldName[] = ['fullName', 'phone', 'email', 'date'];
    const nextErrors: FormErrors = {};
    requiredFields.forEach((field) => {
      const err = validateField(field, form[field]);
      if (err) nextErrors[field] = err;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = requiredFields.find((f) => nextErrors[f]);
      if (firstInvalid && formRef.current) {
        const el = formRef.current.elements.namedItem(firstInvalid) as HTMLElement | null;
        el?.focus();
      }
      return;
    }

    const message = [
      `Hello ${CAFE_INFO.name}, I'd like to enquire about a table reservation:`,
      `• Name: ${form.fullName.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Guests: ${form.guests}`,
      `• Date: ${form.date}`,
      `• Preferred Time: ${form.time}`,
      form.requests.trim() ? `• Special Requests: ${form.requests.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waLink = `https://wa.me/919512040990?text=${encodeURIComponent(message)}`;
    setEnquiryUrl(waLink);
  };

  const inputBaseClass =
    'mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FBF9F4]/60 px-3.5 py-2.5 text-sm text-[#42291F] placeholder:text-[#947965]/70 transition-colors focus:bg-white focus:outline-none';

  return (
    <section id="reserve" className="bg-[#F8F0E7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Column */}
        <FadeUpReveal className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#947965] uppercase">
            Save yourself a seat
          </p>
          <h2 className="mt-2.5 font-editorial text-3xl leading-tight font-semibold text-[#42291F] sm:text-4xl">
            Make a little time for coffee.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#947965]">
            Good coffee, a welcoming atmosphere and a little time just for
            yourself.
          </p>

          <div className="mt-8 border-t border-[#EFE3D6] pt-6">
            <p className="text-sm font-semibold text-[#42291F]">
              {CAFE_INFO.hoursFull}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#947965]">
              Send your table enquiry below and we&apos;ll help confirm seating
              via WhatsApp or phone at {CAFE_INFO.phoneDisplay}.
            </p>
          </div>
        </FadeUpReveal>

        {/* Right Column: Reservation Enquiry Card */}
        <FadeUpReveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-2xl border border-[#EFE3D6] bg-white p-6 shadow-[0_14px_40px_rgba(66,41,31,0.06)] sm:p-8">
            <h3
              id="reservation-form-title"
              className="font-editorial text-2xl font-semibold text-[#42291F]"
            >
              Reserve a table
            </h3>
            <p className="mt-1 text-xs text-[#947965]">
              Share your visit details to send a WhatsApp booking enquiry.
            </p>

            {enquiryUrl ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[#EFE3D6] bg-[#FBF9F4] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#5A3828]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-editorial text-lg font-semibold text-[#42291F]">
                      Table enquiry prepared
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#947965]">
                      Since this site doesn&apos;t process live bookings
                      automatically, please send your pre-filled enquiry on
                      WhatsApp or call us directly so our team can confirm your
                      table.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={enquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#5A3828] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#42291F]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={CAFE_INFO.phoneHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#EFE3D6] bg-white px-5 py-2.5 text-sm font-medium text-[#42291F] transition-colors hover:bg-[#F8F0E7]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {CAFE_INFO.phoneDisplay}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setEnquiryUrl(null);
                          setForm(INITIAL_FORM);
                          setErrors({});
                          setTouched({});
                        }}
                        className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-[#947965] underline-offset-4 hover:text-[#42291F] hover:underline"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="reservation-form-title"
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#42291F]"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                      className={`${inputBaseClass} ${
                        errors.fullName
                          ? 'border-[#8C2D19] focus:border-[#8C2D19]'
                          : 'border-[#EFE3D6] focus:border-[#5A3828]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-err"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8C2D19]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#42291F]"
                    >
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-err' : undefined}
                      className={`${inputBaseClass} ${
                        errors.phone
                          ? 'border-[#8C2D19] focus:border-[#8C2D19]'
                          : 'border-[#EFE3D6] focus:border-[#5A3828]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-err"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8C2D19]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#42291F]"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-err' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-[#8C2D19] focus:border-[#8C2D19]'
                          : 'border-[#EFE3D6] focus:border-[#5A3828]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="email-err"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8C2D19]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Number of Guests */}
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-xs font-semibold text-[#42291F]"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className={`${inputBaseClass} border-[#EFE3D6] focus:border-[#5A3828]`}
                    >
                      {GUEST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-xs font-semibold text-[#42291F]"
                    >
                      Date <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={TODAY_ISO}
                      required
                      value={form.date}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.date && (touched.date || true))}
                      aria-describedby={errors.date ? 'date-err' : undefined}
                      className={`${inputBaseClass} ${
                        errors.date
                          ? 'border-[#8C2D19] focus:border-[#8C2D19]'
                          : 'border-[#EFE3D6] focus:border-[#5A3828]'
                      }`}
                    />
                    {errors.date && (
                      <p
                        id="date-err"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8C2D19]"
                      >
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="time"
                      className="block text-xs font-semibold text-[#42291F]"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className={`${inputBaseClass} border-[#EFE3D6] focus:border-[#5A3828]`}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label
                    htmlFor="requests"
                    className="block text-xs font-semibold text-[#42291F]"
                  >
                    Special Requests{' '}
                    <span className="font-normal text-[#947965]">(Optional)</span>
                  </label>
                  <textarea
                    id="requests"
                    name="requests"
                    rows={3}
                    placeholder="Window seat, birthday celebration, or anything else?"
                    value={form.requests}
                    onChange={handleChange}
                    className={`${inputBaseClass} min-h-[88px] border-[#EFE3D6] focus:border-[#5A3828]`}
                  />
                </div>

                <button
                  type="submit"
                  className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#5A3828] px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-[#42291F]"
                >
                  <span>Reserve Your Table</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <p className="text-center text-[11px] text-[#947965]">
                  Submitting prepares your enquiry for WhatsApp confirmation — no
                  automatic booking charge.
                </p>
              </form>
            )}
          </div>
        </FadeUpReveal>
      </div>
    </section>
  );
}
