import React, { useEffect, useState } from 'react';
import { validateEmailField } from '../../utils/formValidation';
import {
  FieldWrapper,
  FormPrivacyLine,
  FormSuccessState,
  HoneypotField,
  inputBaseClasses,
} from './FormPrimitives';

interface ListingAlertsFormProps {
  idPrefix?: string;
  compact?: boolean;
  heading?: string;
  buttonLabel?: string;
  initialArea?: string;
}

export function ListingAlertsForm({
  idPrefix = 'alerts',
  compact = false,
  heading = 'Get new listings first',
  buttonLabel = 'Send me new listings',
  initialArea = 'All four cities',
}: ListingAlertsFormProps) {
  const [email, setEmail] = useState('');
  const [area, setArea] = useState(initialArea);
  const [priceRange, setPriceRange] = useState('');
  const [beds, setBeds] = useState('');
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialArea) setArea(initialArea);
  }, [initialArea]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmailField(email);
    setError(err);
    if (err) return;

    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccessState
        resetLabel="Update alert preferences"
        onReset={() => {
          setEmail('');
          setError('');
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`relative rounded-lg border border-[#E4DED3] p-6 sm:p-8 space-y-5 ${
        compact ? 'bg-[#F1ECE4]' : 'bg-[#FFFFFF] shadow-[0_10px_30px_rgba(27,42,58,0.08)]'
      }`}
    >
      <HoneypotField value={honeypot} onChange={setHoneypot} id={`${idPrefix}-honeypot`} />

      <div className="space-y-1">
        <h3 className="font-serif text-[22px] sm:text-2xl font-semibold text-[#1B2A3A]">
          {heading}
        </h3>
        <p className="text-sm text-[#5B6573]">
          Receive updates when new homes in Plano, Frisco, Allen, or McKinney hit the market.
        </p>
      </div>

      {compact ? (
        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
          <div className="flex-1">
            <FieldWrapper id={`${idPrefix}-email`} label="Email" required error={error}>
              <input
                id={`${idPrefix}-email`}
                type="email"
                required
                autoComplete="email"
                value={email}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${idPrefix}-email-error` : undefined}
                onChange={(e) => {
                  const val = e.target.value;
                  setEmail(val);
                  if (error) setError(validateEmailField(val));
                }}
                onBlur={(e) => setError(validateEmailField(e.target.value))}
                placeholder="you@example.com"
                className={`${inputBaseClasses(Boolean(error))} bg-[#FFFFFF]`}
              />
            </FieldWrapper>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto sm:mt-[26px] min-h-[44px] px-6 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {buttonLabel}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <FieldWrapper id={`${idPrefix}-email`} label="Email" required error={error}>
            <input
              id={`${idPrefix}-email`}
              type="email"
              required
              autoComplete="email"
              value={email}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${idPrefix}-email-error` : undefined}
              onChange={(e) => {
                const val = e.target.value;
                setEmail(val);
                if (error) setError(validateEmailField(val));
              }}
              onBlur={(e) => setError(validateEmailField(e.target.value))}
              placeholder="you@example.com"
              className={inputBaseClasses(Boolean(error))}
            />
          </FieldWrapper>

          <FieldWrapper id={`${idPrefix}-area`} label="Area">
            <select
              id={`${idPrefix}-area`}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className={inputBaseClasses(false)}
            >
              <option value="All four cities">All four cities</option>
              <option value="Plano">Plano</option>
              <option value="Frisco">Frisco</option>
              <option value="Allen">Allen</option>
              <option value="McKinney">McKinney</option>
            </select>
          </FieldWrapper>

          <FieldWrapper id={`${idPrefix}-price`} label="Price range (optional)">
            <select
              id={`${idPrefix}-price`}
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className={inputBaseClasses(false)}
            >
              <option value="">Any price range</option>
              <option value="Under $450,000">Under $450,000</option>
              <option value="$450,000 – $650,000">$450,000 – $650,000</option>
              <option value="$650,000 – $900,000">$650,000 – $900,000</option>
              <option value="$900,000+">$900,000+</option>
            </select>
          </FieldWrapper>

          <FieldWrapper id={`${idPrefix}-beds`} label="Beds (optional)">
            <select
              id={`${idPrefix}-beds`}
              value={beds}
              onChange={(e) => setBeds(e.target.value)}
              className={inputBaseClasses(false)}
            >
              <option value="">Any beds</option>
              <option value="2+">2+ Beds</option>
              <option value="3+">3+ Beds</option>
              <option value="4+">4+ Beds</option>
              <option value="5+">5+ Beds</option>
            </select>
          </FieldWrapper>
        </div>
      )}

      {!compact && (
        <div>
          <button
            type="submit"
            className="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            {buttonLabel}
          </button>
        </div>
      )}

      <FormPrivacyLine text="Your details stay private. You can unsubscribe at any time." />
    </form>
  );
}
