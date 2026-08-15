"use client";

import { LoaderCircle, Send } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";

import {
  submitAgentApplication,
  submitContact,
  submitCorporateSupply,
  submitQuote,
} from "@/app/(site)/lead-actions";
import { LeadSuccess } from "@/components/leads/lead-page";
import { Button } from "@/components/ui/button";
import {
  agentSchema,
  businessChoices,
  contactSchema,
  corporateSupplySchema,
  formObject,
  initialLeadActionState,
  interests,
  MAX_MESSAGE_CHARS,
  quoteSchema,
} from "@/lib/validation/leads";

type Kind = "contact" | "quote" | "agent" | "corporate";
type Errors = Record<string, string[]>;
const actions = {
  contact: submitContact,
  quote: submitQuote,
  agent: submitAgentApplication,
  corporate: submitCorporateSupply,
};
const schemas = {
  contact: contactSchema,
  quote: quoteSchema,
  agent: agentSchema,
  corporate: corporateSupplySchema,
};
const formCopy = {
  contact: {
    eyebrow: "General contact",
    title: "Send a message",
    submit: "Send message",
  },
  quote: {
    eyebrow: "Quote details",
    title: "Tell us what you need",
    submit: "Request quote",
  },
  agent: {
    eyebrow: "Agency application",
    title: "Tell us about your business",
    submit: "Submit application",
  },
  corporate: {
    eyebrow: "Supply requirements",
    title: "Describe your supply needs",
    submit: "Request supply review",
  },
} as const;
const inputClass =
  "mt-2 min-h-12 w-full min-w-0 border border-border-strong bg-background px-3 py-2 text-base outline-none transition-[border-color,box-shadow] focus:border-brand focus:ring-2 focus:ring-brand/15 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-danger/10";

function Field({
  name,
  label,
  type = "text",
  required,
  errors,
  children,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  errors: Errors;
  children?: React.ReactNode;
  autoComplete?: string;
}) {
  const error = errors[name]?.[0];
  return (
    <div className="min-w-0">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
        {required ? <span className="ml-1 text-danger">*</span> : null}
      </label>
      {children ?? (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={inputClass}
        />
      )}
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Select({
  name,
  label,
  options,
  required,
  errors,
  onChange,
}: {
  name: string;
  label: string;
  options: readonly string[];
  required?: boolean;
  errors: Errors;
  onChange?: (value: string) => void;
}) {
  const error = errors[name]?.[0];
  return (
    <Field name={name} label={label} required={required} errors={errors}>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        onChange={(event) => onChange?.(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function Textarea({
  name,
  label,
  required,
  errors,
  rows = 5,
  help,
  maxLength,
}: {
  name: string;
  label: string;
  required?: boolean;
  errors: Errors;
  rows?: number;
  help?: string;
  maxLength?: number;
}) {
  const error = errors[name]?.[0];
  return (
    <div className="min-w-0 sm:col-span-2">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
        {required ? <span className="ml-1 text-danger">*</span> : null}
      </label>
      {help ? (
        <p className="mt-1 text-xs leading-5 text-text-muted">{help}</p>
      ) : null}
      <textarea
        id={name}
        name={name}
        required={required}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputClass} resize-y`}
      />
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function PublicLeadForm({
  kind,
  submissionKey,
}: {
  kind: Kind;
  submissionKey: string;
}) {
  const [state, formAction, pending] = useActionState(
    actions[kind],
    initialLeadActionState,
  );
  const [clientErrors, setClientErrors] = useState<Errors>({});
  const [editedFields, setEditedFields] = useState<Set<string>>(
    () => new Set(),
  );
  const [interest, setInterest] = useState("");
  const previousState = useRef(state);

  useEffect(() => {
    if (previousState.current !== state) {
      previousState.current = state;
      setEditedFields(new Set());
    }
  }, [state]);

  if (state.status === "success" && state.reference)
    return (
      <LeadSuccess
        message={state.message ?? "Thank you."}
        reference={state.reference}
      />
    );
  const serverErrors = Object.fromEntries(
    Object.entries(state.fieldErrors ?? {}).filter(
      ([name]) => !editedFields.has(name),
    ),
  );
  const errors = { ...serverErrors, ...clientErrors };

  return (
    <form
      action={formAction}
      className="min-w-0 border border-border bg-surface"
      noValidate
      onChange={(event) => {
        const field = event.target as unknown as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement;
        if (!field.name) return;
        setEditedFields((current) => new Set(current).add(field.name));
        setClientErrors((current) => {
          if (!current[field.name]) return current;
          const next = { ...current };
          delete next[field.name];
          return next;
        });
      }}
      onSubmit={(event) => {
        const parsed = schemas[kind].safeParse(
          formObject(new FormData(event.currentTarget)),
        );
        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors as Errors);
        } else setClientErrors({});
      }}
    >
      <div className="border-b border-border px-5 py-5 sm:px-7">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-water">
          {formCopy[kind].eyebrow} · Required fields are marked *
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {formCopy[kind].title}
        </h2>
      </div>
      <input type="hidden" name="submissionKey" value={submissionKey} />
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid min-w-0 gap-6 p-5 sm:grid-cols-2 sm:p-7">
        {kind === "contact" ? (
          <>
            <Select
              name="business"
              label="Business of interest"
              options={businessChoices}
              required
              errors={errors}
            />
            <Field name="subject" label="Subject" errors={errors} />
          </>
        ) : null}
        {kind === "quote" ? (
          <Select
            name="interest"
            label="What are you interested in?"
            options={interests}
            required
            errors={errors}
            onChange={setInterest}
          />
        ) : null}
        {kind === "corporate" ? (
          <Select
            name="interest"
            label="Product interest"
            options={["Nova Water", "Juice", "Carbonated Drinks", "Other"]}
            required
            errors={errors}
          />
        ) : null}
        <Field
          name="fullName"
          label="Full name"
          required
          errors={errors}
          autoComplete="name"
        />
        {kind === "agent" ? (
          <Field
            name="businessName"
            label="Business name"
            required
            errors={errors}
            autoComplete="organization"
          />
        ) : (
          <Field
            name="organization"
            label="Organization / business"
            errors={errors}
            autoComplete="organization"
          />
        )}
        <Field
          name="phone"
          label="Phone"
          type="tel"
          errors={errors}
          autoComplete="tel"
        />
        <Field
          name="email"
          label="Email"
          type="email"
          errors={errors}
          autoComplete="email"
        />
        {kind !== "contact" ? (
          <Field
            name="city"
            label="City / area"
            errors={errors}
            autoComplete="address-level2"
          />
        ) : null}
        {kind === "agent" ? (
          <>
            <Field
              name="region"
              label="Region"
              required
              errors={errors}
              autoComplete="address-level1"
            />
            <Field
              name="interestedProduct"
              label="Interested product"
              required
              errors={errors}
            />
            <Select
              name="vehicleAvailability"
              label="Vehicle availability"
              options={["Yes", "No", "Not currently", "Prefer to discuss"]}
              required
              errors={errors}
            />
            <Textarea
              name="businessExperience"
              label="Business experience"
              required
              errors={errors}
              help="Briefly describe relevant sales, distribution, or market experience."
            />
          </>
        ) : null}
        {kind === "quote" || kind === "corporate" ? (
          <>
            <Field
              name="quantity"
              label={
                interest === "Real Estate"
                  ? "Project scope"
                  : "Quantity or estimated order pattern"
              }
              errors={errors}
            />
            <Field
              name="deliveryLocation"
              label="Delivery or project location"
              required={kind === "corporate"}
              errors={errors}
            />
            <Field name="timing" label="Required timing" errors={errors} />
          </>
        ) : null}
        <Textarea
          name="message"
          label={
            kind === "contact"
              ? "Message"
              : kind === "agent"
                ? "Additional message"
                : "Requirements"
          }
          required
          maxLength={MAX_MESSAGE_CHARS}
          help={`Maximum ${MAX_MESSAGE_CHARS.toLocaleString()} characters.`}
          errors={errors}
        />
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm leading-6 text-text-secondary">
            <input
              name="consent"
              type="checkbox"
              required
              className="mt-1 size-4 shrink-0 accent-brand"
            />
            I agree that Melayan may use these details to review and respond to
            this request.
          </label>
          {errors.consent?.[0] ? (
            <p className="mt-2 text-sm text-danger">{errors.consent[0]}</p>
          ) : null}
        </div>
      </div>
      {state.status === "error" ? (
        <p
          role="alert"
          className="border-t border-danger/25 bg-danger/5 px-5 py-4 text-sm text-danger sm:px-7"
        >
          {state.message}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 border-t border-border bg-background px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="text-xs leading-5 text-text-muted">
          Your details will be sent securely to the contact email for review.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          aria-disabled={pending}
          className="w-full sm:w-auto"
        >
          {pending ? (
            <LoaderCircle
              aria-hidden
              className="animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Send aria-hidden />
          )}
          <span aria-live="polite">
            {pending ? "Submitting…" : formCopy[kind].submit}
          </span>
        </Button>
      </div>
    </form>
  );
}
