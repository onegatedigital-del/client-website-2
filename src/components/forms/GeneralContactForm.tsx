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

export type ContactInterest = 'Buy' | 'Sell' | 'Both' | 'Local guidance' | 'Other';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  interestedIn: ContactInterest;
  message: string;
}

const INITIAL_CONTACT = (defaultInterest: ContactInterest): ContactFormData => ({
  name: '',
  email: '',
  phone: '',
  interestedIn: defaultInterest,
  message: '',
});

export function GeneralContactForm({
  idPrefix = 'contact',
  defaultInterest = 'Buy',
}: {
  idPrefix?: string;
  defaultInterest?: ContactInterest;
}) {
  const [formData, setFormData] = useState<ContactFormData>(() =>
    INITIAL_CONTACT(defaultInterest)
  );
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateField = (field: 'name' | 'email' | 'phone' | 'message', val: string) => {
    let msg = '';
    if (field === 'name') msg = validateRequiredText(val, 'Name');
    if (field === 'email') msg = validateEmailField(val);
    if (field === 'phone') msg = validatePhoneField(val, false);
    if (field === 'message') msg = validateRequiredText(val, 'Message');
    setErrors((prev) => ({ ...prev, [field]: msg }));
    return msg;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e1 = validateField('name', formData.name);
    const e2 = validateField('email', formData.email);
    const e3 = validateField('phone', formData.phone);
    const e4 = validateField('message', formData.message);
    if (e1 || e2 || e3 || e4) return;

    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccessState
        firstName={formData.name}
        onReset={() => {
          setFormData(INITIAL_CONTACT(defaultInterest));
          setErrors({});
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 sm:p-8 space-y-5 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
    >
      <HoneypotField value={honeypot} onChange={setHoneypot} id={`${idPrefix}-honeypot`} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldWrapper id={`${idPrefix}-name`} label="Name" required error={errors.name}>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            autoComplete="name"
            value={formData.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            onChange={(e) => {
              const val = e.target.value;
              setFormData((prev) => ({ ...prev, name: val }));
              if (errors.name) validateField('name', val);
            }}
            onBlur={(e) => validateField('name', e.target.value)}
            className={inputBaseClasses(Boolean(errors.name))}
          />
        </FieldWrapper>

        <FieldWrapper id={`${idPrefix}-email`} label="Email" required error={errors.email}>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
            onChange={(e) => {
              const val = e.target.value;
              setFormData((prev) => ({ ...prev, email: val }));
              if (errors.email) validateField('email', val);
            }}
            onBlur={(e) => validateField('email', e.target.value)}
            className={inputBaseClasses(Boolean(errors.email))}
          />
        </FieldWrapper>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldWrapper id={`${idPrefix}-phone`} label="Phone (optional)" error={errors.phone}>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            placeholder="(XXX) XXX-XXXX"
            value={formData.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
            onChange={(e) => {
              const formatted = formatPhoneNumber(e.target.value);
              setFormData((prev) => ({ ...prev, phone: formatted }));
              if (errors.phone) validateField('phone', formatted);
            }}
            onBlur={(e) => validateField('phone', e.target.value)}
            className={inputBaseClasses(Boolean(errors.phone))}
          />
        </FieldWrapper>

        <FieldWrapper id={`${idPrefix}-interest`} label="Interested in">
          <select
            id={`${idPrefix}-interest`}
            value={formData.interestedIn}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                interestedIn: e.target.value as ContactInterest,
              }))
            }
            className={inputBaseClasses(false)}
          >
            <option value="Buy">Buy</option>
            <option value="Sell">Sell</option>
            <option value="Both">Both</option>
            <option value="Local guidance">Local guidance</option>
            <option value="Other">Other</option>
          </select>
        </FieldWrapper>
      </div>

      <FieldWrapper id={`${idPrefix}-message`} label="Message" required error={errors.message}>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          required
          value={formData.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
          onChange={(e) => {
            const val = e.target.value;
            setFormData((prev) => ({ ...prev, message: val }));
            if (errors.message) validateField('message', val);
          }}
          onBlur={(e) => validateField('message', e.target.value)}
          placeholder="Share your timeline, target neighborhoods, or questions."
          className={`${inputBaseClasses(Boolean(errors.message))} min-h-[112px]`}
        />
      </FieldWrapper>

      <div className="space-y-3 pt-1">
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
        >
          Send message
        </button>
        <FormPrivacyLine />
      </div>
    </form>
  );
}
