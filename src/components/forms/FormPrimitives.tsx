import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { SITE_CONFIG } from '../../data/siteConfig';

interface FieldWrapperProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  children: React.ReactNode;
}

export function FieldWrapper({
  id,
  label,
  required,
  error,
  helperText,
  children,
}: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#111315]">
        {label}
        {required && (
          <span className="text-[#B42318] ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {helperText && !error && (
        <p id={`${id}-helper`} className="text-xs text-[#4F565E]">
          {helperText}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-[#B42318]"
        >
          <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export function HoneypotField({
  value,
  onChange,
  id = 'website-verification',
}: {
  value: string;
  onChange: (val: string) => void;
  id?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
    >
      <label htmlFor={id}>Leave this field empty</label>
      <input
        id={id}
        name="website_verification"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function FormPrivacyLine({
  text = `Your details stay private. ${SITE_CONFIG.agentFirstName} will contact you only about your request.`,
}: {
  text?: string;
}) {
  return <p className="text-xs text-[#4F565E]">{text}</p>;
}

export function FormSuccessState({
  firstName,
  onReset,
  resetLabel = 'Send another request',
}: {
  firstName?: string;
  onReset?: () => void;
  resetLabel?: string;
}) {
  const { navigate } = useRouter();
  const cleanFirst = firstName?.trim().split(/\s+/)[0];

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-xl border border-[#1B4D3E]/30 bg-[#EBF3F0] p-6 sm:p-8 space-y-4"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="w-6 h-6 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h3 className="font-serif text-[22px] font-semibold text-[#111315]">
            {cleanFirst
              ? `Thanks, ${cleanFirst}. ${SITE_CONFIG.agentFirstName} will reply within one business day.`
              : `Thanks. ${SITE_CONFIG.agentFirstName} will reply within one business day.`}
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href="/properties"
          onClick={(e) => {
            e.preventDefault();
            navigate('/properties');
          }}
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#111315] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1B4D3E] transition-colors"
        >
          Back to Properties
        </a>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md border border-[#E2E5E3] bg-[#FFFFFF] text-[#111315] text-sm font-medium hover:bg-[#F6F7F6] transition-colors cursor-pointer"
          >
            {resetLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export const inputBaseClasses = (hasError?: boolean) =>
  `w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-[15px] text-[#111315] bg-[#F6F7F6] placeholder:text-[#6B727B] transition-colors ${
    hasError
      ? 'border-[#B42318] focus-visible:outline-[#B42318]'
      : 'border-[#E2E5E3] hover:border-[#1B4D3E]/50'
  }`;
