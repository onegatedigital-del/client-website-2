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

interface SellerFormData {
  address: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  soldBefore: 'Yes' | 'No';
}

const INITIAL_SELLER_DATA = (initialLocation?: string): SellerFormData => ({
  address: initialLocation ? `${initialLocation}, TX ` : '',
  propertyType: 'Single-Family Home',
  bedrooms: '3',
  bathrooms: '2.5',
  sqft: '',
  timeline: '1–3 months',
  name: '',
  email: '',
  phone: '',
  soldBefore: 'No',
});

export function SellerValuationForm({ initialLocation }: { initialLocation?: string }) {
  const [formData, setFormData] = useState<SellerFormData>(() =>
    INITIAL_SELLER_DATA(initialLocation)
  );
  const [errors, setErrors] = useState<Partial<Record<keyof SellerFormData, string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateField = (field: 'address' | 'name' | 'email' | 'phone', value: string) => {
    let msg = '';
    if (field === 'address') msg = validateRequiredText(value, 'Property address');
    if (field === 'name') msg = validateRequiredText(value, 'Name');
    if (field === 'email') msg = validateEmailField(value);
    if (field === 'phone') msg = validatePhoneField(value, true);
    setErrors((prev) => ({ ...prev, [field]: msg }));
    return msg;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e1 = validateField('address', formData.address);
    const e2 = validateField('name', formData.name);
    const e3 = validateField('email', formData.email);
    const e4 = validateField('phone', formData.phone);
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
          setFormData(INITIAL_SELLER_DATA(initialLocation));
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
      className="relative bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 sm:p-8 space-y-8 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
    >
      <HoneypotField value={honeypot} onChange={setHoneypot} id="seller-honeypot" />

      <div className="space-y-5">
        <div className="pb-2 border-b border-[#E4DED3]">
          <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">About your home</h3>
          <p className="text-sm text-[#5B6573]">
            Property details help prepare a grounded comparable market analysis.
          </p>
        </div>

        <FieldWrapper id="seller-address" label="Property address" required error={errors.address}>
          <input
            id="seller-address"
            type="text"
            required
            autoComplete="street-address"
            value={formData.address}
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? 'seller-address-error' : undefined}
            onChange={(e) => {
              const val = e.target.value;
              setFormData((prev) => ({ ...prev, address: val }));
              if (errors.address) validateField('address', val);
            }}
            onBlur={(e) => validateField('address', e.target.value)}
            placeholder="Street address, city, and ZIP code"
            className={inputBaseClasses(Boolean(errors.address))}
          />
        </FieldWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <FieldWrapper id="seller-type" label="Property type">
            <select
              id="seller-type"
              value={formData.propertyType}
              onChange={(e) => setFormData((prev) => ({ ...prev, propertyType: e.target.value }))}
              className={inputBaseClasses(false)}
            >
              <option value="Single-Family Home">Single-Family Home</option>
              <option value="Townhome">Townhome</option>
              <option value="Condominium">Condominium</option>
              <option value="Lot / Land">Lot / Land</option>
              <option value="Other">Other</option>
            </select>
          </FieldWrapper>

          <FieldWrapper id="seller-beds" label="Bedrooms">
            <select
              id="seller-beds"
              value={formData.bedrooms}
              onChange={(e) => setFormData((prev) => ({ ...prev, bedrooms: e.target.value }))}
              className={inputBaseClasses(false)}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5+">5+</option>
            </select>
          </FieldWrapper>

          <FieldWrapper id="seller-baths" label="Bathrooms">
            <select
              id="seller-baths"
              value={formData.bathrooms}
              onChange={(e) => setFormData((prev) => ({ ...prev, bathrooms: e.target.value }))}
              className={inputBaseClasses(false)}
            >
              <option value="1">1</option>
              <option value="1.5">1.5</option>
              <option value="2">2</option>
              <option value="2.5">2.5</option>
              <option value="3">3</option>
              <option value="3.5+">3.5+</option>
            </select>
          </FieldWrapper>

          <FieldWrapper id="seller-sqft" label="Square footage (optional)">
            <input
              id="seller-sqft"
              type="text"
              inputMode="numeric"
              value={formData.sqft}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  sqft: e.target.value.replace(/[^\d,]/g, ''),
                }))
              }
              placeholder="e.g., 2,450"
              className={inputBaseClasses(false)}
            />
          </FieldWrapper>
        </div>

        <FieldWrapper id="seller-timeline" label="Planned timeline">
          <select
            id="seller-timeline"
            value={formData.timeline}
            onChange={(e) => setFormData((prev) => ({ ...prev, timeline: e.target.value }))}
            className={inputBaseClasses(false)}
          >
            <option value="Within 30 days">Within 30 days</option>
            <option value="1–3 months">1–3 months</option>
            <option value="3–6 months">3–6 months</option>
            <option value="6+ months">6+ months</option>
            <option value="Just curious">Just curious</option>
          </select>
        </FieldWrapper>
      </div>

      <div className="space-y-5">
        <div className="pb-2 border-b border-[#E4DED3]">
          <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">How to reach you</h3>
          <p className="text-sm text-[#5B6573]">
            Where to send your home value review.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FieldWrapper id="seller-name" label="Name" required error={errors.name}>
            <input
              id="seller-name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'seller-name-error' : undefined}
              onChange={(e) => {
                const val = e.target.value;
                setFormData((prev) => ({ ...prev, name: val }));
                if (errors.name) validateField('name', val);
              }}
              onBlur={(e) => validateField('name', e.target.value)}
              className={inputBaseClasses(Boolean(errors.name))}
            />
          </FieldWrapper>

          <FieldWrapper id="seller-email" label="Email" required error={errors.email}>
            <input
              id="seller-email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'seller-email-error' : undefined}
              onChange={(e) => {
                const val = e.target.value;
                setFormData((prev) => ({ ...prev, email: val }));
                if (errors.email) validateField('email', val);
              }}
              onBlur={(e) => validateField('email', e.target.value)}
              className={inputBaseClasses(Boolean(errors.email))}
            />
          </FieldWrapper>

          <FieldWrapper id="seller-phone" label="Phone" required error={errors.phone}>
            <input
              id="seller-phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="numeric"
              placeholder="(XXX) XXX-XXXX"
              value={formData.phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'seller-phone-error' : undefined}
              onChange={(e) => {
                const formatted = formatPhoneNumber(e.target.value);
                setFormData((prev) => ({ ...prev, phone: formatted }));
                if (errors.phone) validateField('phone', formatted);
              }}
              onBlur={(e) => validateField('phone', e.target.value)}
              className={inputBaseClasses(Boolean(errors.phone))}
            />
          </FieldWrapper>
        </div>

        <fieldset className="space-y-1.5">
          <legend className="text-sm font-medium text-[#1B2A3A]">
            Have you sold with an agent before?
          </legend>
          <div className="flex items-center gap-3 pt-0.5">
            {(['Yes', 'No'] as const).map((choice) => {
              const selected = formData.soldBefore === choice;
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
                    name="soldBefore"
                    value={choice}
                    checked={selected}
                    onChange={() => setFormData((prev) => ({ ...prev, soldBefore: choice }))}
                    className="accent-[#1B2A3A]"
                  />
                  <span>{choice}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="space-y-3 pt-2 border-t border-[#E4DED3]">
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
        >
          Get my home value
        </button>
        <FormPrivacyLine />
      </div>
    </form>
  );
}
