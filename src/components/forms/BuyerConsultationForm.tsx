import React, { useState } from 'react';
import {
  formatPhoneNumber,
  validateEmailField,
  validatePhoneField,
  validateRequiredText,
} from '../../utils/formValidation';
import {
  FieldWrapper,
  FormPrivacyLine,
  FormSuccessState,
  HoneypotField,
  inputBaseClasses,
} from './FormPrimitives';

interface BuyerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  area: string;
  priceRange: string;
  beds: string;
  timeline: string;
  preApproved: 'Yes' | 'No' | 'Not yet';
}

const INITIAL_DATA = (initialArea?: string): BuyerFormData => ({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  area:
    initialArea && ['Plano', 'Frisco', 'Allen', 'McKinney'].includes(initialArea)
      ? initialArea
      : 'Plano',
  priceRange: '$500,000 – $750,000',
  beds: '3+ Beds',
  timeline: '3–6 months',
  preApproved: 'Not yet',
});

const STEPS = [
  { number: 1, title: 'Contact' },
  { number: 2, title: 'Preferences' },
  { number: 3, title: 'Review & submit' },
];

export function BuyerConsultationForm({ initialArea }: { initialArea?: string }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<BuyerFormData>(() => INITIAL_DATA(initialArea));
  const [errors, setErrors] = useState<Partial<Record<keyof BuyerFormData, string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateStep1Field = (field: 'firstName' | 'lastName' | 'email' | 'phone', val: string) => {
    let msg = '';
    if (field === 'firstName') msg = validateRequiredText(val, 'First name');
    if (field === 'lastName') msg = validateRequiredText(val, 'Last name');
    if (field === 'email') msg = validateEmailField(val);
    if (field === 'phone') msg = validatePhoneField(val, true);
    setErrors((prev) => ({ ...prev, [field]: msg }));
    return msg;
  };

  const handleNextToStep2 = () => {
    const e1 = validateStep1Field('firstName', formData.firstName);
    const e2 = validateStep1Field('lastName', formData.lastName);
    const e3 = validateStep1Field('email', formData.email);
    const e4 = validateStep1Field('phone', formData.phone);
    if (e1 || e2 || e3 || e4) return;
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccessState
        firstName={formData.firstName}
        onReset={() => {
          setFormData(INITIAL_DATA(initialArea));
          setErrors({});
          setStep(1);
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <div className="bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(27,42,58,0.08)]">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-[#5B6573]">
          <span>
            Step {step} of 3 — {STEPS[step - 1].title}
          </span>
          <span className="tabular-nums">{Math.round((step / 3) * 100)}%</span>
        </div>

        <ol aria-label="Consultation progress" className="grid grid-cols-3 gap-2">
          {STEPS.map((item) => {
            const isCurrent = step === item.number;
            const isComplete = step > item.number;
            return (
              <li key={item.number} className="space-y-1.5">
                <div
                  className={`h-1.5 rounded-sm transition-colors ${
                    isComplete || isCurrent ? 'bg-[#B08D57]' : 'bg-[#E4DED3]'
                  }`}
                />
                <span
                  className={`block text-xs truncate ${
                    isCurrent
                      ? 'font-semibold text-[#1B2A3A]'
                      : isComplete
                      ? 'font-medium text-[#1F2A36]'
                      : 'text-[#5B6573]'
                  }`}
                >
                  {item.number}. {item.title}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative space-y-6">
        <HoneypotField value={honeypot} onChange={setHoneypot} id="buyer-honeypot" />

        {step === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldWrapper
                id="buyer-first-name"
                label="First name"
                required
                error={errors.firstName}
              >
                <input
                  id="buyer-first-name"
                  type="text"
                  required
                  autoComplete="given-name"
                  value={formData.firstName}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? 'buyer-first-name-error' : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({ ...prev, firstName: val }));
                    if (errors.firstName) validateStep1Field('firstName', val);
                  }}
                  onBlur={(e) => validateStep1Field('firstName', e.target.value)}
                  className={inputBaseClasses(Boolean(errors.firstName))}
                />
              </FieldWrapper>

              <FieldWrapper
                id="buyer-last-name"
                label="Last name"
                required
                error={errors.lastName}
              >
                <input
                  id="buyer-last-name"
                  type="text"
                  required
                  autoComplete="family-name"
                  value={formData.lastName}
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={errors.lastName ? 'buyer-last-name-error' : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({ ...prev, lastName: val }));
                    if (errors.lastName) validateStep1Field('lastName', val);
                  }}
                  onBlur={(e) => validateStep1Field('lastName', e.target.value)}
                  className={inputBaseClasses(Boolean(errors.lastName))}
                />
              </FieldWrapper>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldWrapper id="buyer-email" label="Email" required error={errors.email}>
                <input
                  id="buyer-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'buyer-email-error' : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({ ...prev, email: val }));
                    if (errors.email) validateStep1Field('email', val);
                  }}
                  onBlur={(e) => validateStep1Field('email', e.target.value)}
                  className={inputBaseClasses(Boolean(errors.email))}
                />
              </FieldWrapper>

              <FieldWrapper id="buyer-phone" label="Phone" required error={errors.phone}>
                <input
                  id="buyer-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="numeric"
                  placeholder="(XXX) XXX-XXXX"
                  value={formData.phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'buyer-phone-error' : undefined}
                  onChange={(e) => {
                    const formatted = formatPhoneNumber(e.target.value);
                    setFormData((prev) => ({ ...prev, phone: formatted }));
                    if (errors.phone) validateStep1Field('phone', formatted);
                  }}
                  onBlur={(e) => validateStep1Field('phone', e.target.value)}
                  className={inputBaseClasses(Boolean(errors.phone))}
                />
              </FieldWrapper>
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="button"
                onClick={handleNextToStep2}
                className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <FieldWrapper id="buyer-area" label="Area">
                <select
                  id="buyer-area"
                  value={formData.area}
                  onChange={(e) => setFormData((prev) => ({ ...prev, area: e.target.value }))}
                  className={inputBaseClasses(false)}
                >
                  <option value="Plano">Plano</option>
                  <option value="Frisco">Frisco</option>
                  <option value="Allen">Allen</option>
                  <option value="McKinney">McKinney</option>
                  <option value="Other">Other</option>
                </select>
              </FieldWrapper>

              <FieldWrapper id="buyer-price" label="Price range">
                <select
                  id="buyer-price"
                  value={formData.priceRange}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, priceRange: e.target.value }))
                  }
                  className={inputBaseClasses(false)}
                >
                  <option value="Under $450,000">Under $450,000</option>
                  <option value="$450,000 – $550,000">$450,000 – $550,000</option>
                  <option value="$500,000 – $750,000">$500,000 – $750,000</option>
                  <option value="$750,000 – $1,000,000">$750,000 – $1,000,000</option>
                  <option value="$1,000,000+">$1,000,000+</option>
                </select>
              </FieldWrapper>

              <FieldWrapper id="buyer-beds" label="Beds">
                <select
                  id="buyer-beds"
                  value={formData.beds}
                  onChange={(e) => setFormData((prev) => ({ ...prev, beds: e.target.value }))}
                  className={inputBaseClasses(false)}
                >
                  <option value="2+ Beds">2+ Beds</option>
                  <option value="3+ Beds">3+ Beds</option>
                  <option value="4+ Beds">4+ Beds</option>
                  <option value="5+ Beds">5+ Beds</option>
                </select>
              </FieldWrapper>

              <FieldWrapper id="buyer-timeline" label="Timeline">
                <select
                  id="buyer-timeline"
                  value={formData.timeline}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, timeline: e.target.value }))
                  }
                  className={inputBaseClasses(false)}
                >
                  <option value="0–3 months">0–3 months</option>
                  <option value="3–6 months">3–6 months</option>
                  <option value="6–12 months">6–12 months</option>
                  <option value="Just exploring">Just exploring</option>
                </select>
              </FieldWrapper>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-[#1B2A3A]">Pre-approved?</legend>
              <div className="flex flex-wrap gap-3">
                {(['Yes', 'No', 'Not yet'] as const).map((choice) => {
                  const selected = formData.preApproved === choice;
                  return (
                    <label
                      key={choice}
                      className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md border text-sm cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#B08D57] bg-[#F1ECE4] font-semibold text-[#1B2A3A]'
                          : 'border-[#E4DED3] bg-[#FAF8F5] text-[#5B6573] hover:border-[#B08D57]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="preApproved"
                        value={choice}
                        checked={selected}
                        onChange={() => setFormData((prev) => ({ ...prev, preApproved: choice }))}
                        className="accent-[#1B2A3A]"
                      />
                      <span>{choice}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[44px] px-5 py-2.5 rounded-md border border-[#E4DED3] bg-[#FAF8F5] text-[#1B2A3A] text-sm font-medium hover:bg-[#F1ECE4] transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[44px] px-6 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="rounded-lg border border-[#E4DED3] bg-[#FAF8F5] divide-y divide-[#E4DED3]">
              <div className="p-4 flex items-start justify-between gap-4">
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-[#1B2A3A]">Contact</p>
                  <p className="text-[#5B6573]">
                    {formData.firstName} {formData.lastName}
                  </p>
                  <p className="text-[#5B6573]">{formData.email}</p>
                  <p className="text-[#5B6573] tabular-nums">{formData.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-[#1B2A3A] hover:text-[#8F6F40] underline underline-offset-4 min-h-[36px] px-2 cursor-pointer"
                >
                  Edit
                </button>
              </div>

              <div className="p-4 flex items-start justify-between gap-4">
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-[#1B2A3A]">Preferences</p>
                  <p className="text-[#5B6573]">
                    Area: <span className="text-[#1F2A36]">{formData.area}</span> · Price:{' '}
                    <span className="text-[#1F2A36]">{formData.priceRange}</span> ·{' '}
                    <span className="text-[#1F2A36]">{formData.beds}</span>
                  </p>
                  <p className="text-[#5B6573]">
                    Timeline: <span className="text-[#1F2A36]">{formData.timeline}</span> ·
                    Pre-approved: <span className="text-[#1F2A36]">{formData.preApproved}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-[#1B2A3A] hover:text-[#8F6F40] underline underline-offset-4 min-h-[36px] px-2 cursor-pointer"
                >
                  Edit
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-5 py-2.5 rounded-md border border-[#E4DED3] bg-[#FAF8F5] text-[#1B2A3A] text-sm font-medium hover:bg-[#F1ECE4] transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-6 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                Send my buyer plan
              </button>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-[#E4DED3]">
          <FormPrivacyLine />
        </div>
      </form>
    </div>
  );
}
