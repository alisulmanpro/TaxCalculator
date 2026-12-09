"use client";

import Link from "next/link";
import { useCallback, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  buildPayload,
  CONTACT_ENDPOINT,
  CONTACT_LIMITS,
  mailtoHref,
  sendContactMessage,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
  type SendFailure,
} from "@/lib/contact";
import SentPopup from "./SentPopup";

// Filled in at build time. It is public by design: it only says which inbox receives the message.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: ContactValues = { name: "", email: "", message: "" };

const FAILURES: Record<SendFailure, string> = {
  offline: "You are offline, so your message was not sent. Your text is still here.",
  "rate-limit": "Too many messages were sent in a short time. Wait a few minutes, then try again.",
  rejected: "Your message was not sent. Please try again.",
  network: "Your message was not sent. Check your internet connection and try again.",
};

export default function ContactForm({ address, responseTime }: { address: string; responseTime: string }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<SendFailure>("network");
  const [openedEmail, setOpenedEmail] = useState(false);
  const [popup, setPopup] = useState(0); // 0: closed; each sent message gets a new popup
  const sending = useRef(false);
  const botcheck = useRef<HTMLInputElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);

  const closePopup = useCallback(() => setPopup(0), []);
  const focusButton = useCallback(() => submitButton.current?.focus(), []);

  /** Name, id, value and error wiring shared by the three fields. */
  function field(name: ContactField, describedBy?: string) {
    const ids = [describedBy, errors[name] ? `cf-${name}-error` : ""].filter(Boolean).join(" ");
    return {
      id: `cf-${name}`,
      name,
      value: values[name],
      required: true,
      maxLength: CONTACT_LIMITS[name],
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": ids || undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
      },
    };
  }

  const error = (name: ContactField) =>
    errors[name] ? (
      <p className="cf-error" id={`cf-${name}-error`}>
        {errors[name]}
      </p>
    ) : null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    setOpenedEmail(false);
    const found = validateContact(values);
    setErrors(found);
    const firstWrong = Object.keys(found)[0];
    if (firstWrong) {
      setStatus("idle");
      (event.currentTarget.elements.namedItem(firstWrong) as HTMLElement | null)?.focus();
      return;
    }
    // No key in this build: hand the message to the visitor's email app, and do not claim that it was sent.
    if (!ACCESS_KEY) {
      window.location.href = mailtoHref(address, values);
      setOpenedEmail(true);
      return;
    }

    sending.current = true;
    setStatus("submitting");
    setPopup(0);
    const result = await sendContactMessage(buildPayload(values, ACCESS_KEY, botcheck.current?.checked ?? false));
    sending.current = false;

    if (result.ok) {
      setValues(EMPTY);
      setStatus("success");
      setPopup(Date.now());
    } else {
      setFailure(result.reason);
      setStatus("error");
    }
  }

  const busy = status === "submitting";

  return (
    <>
      {/* The action and hidden key let the form still send if the script has not loaded. */}
      <form className="cf-form" onSubmit={onSubmit} method="post" action={ACCESS_KEY ? CONTACT_ENDPOINT : undefined}>
        {ACCESS_KEY ? <input type="hidden" name="access_key" value={ACCESS_KEY} /> : null}
        <input ref={botcheck} className="cf-botcheck" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="cf-row">
          <div className="cf-field">
            <label htmlFor="cf-name">Full Name</label>
            <input {...field("name")} type="text" autoComplete="name" placeholder="Your Name" />
            {error("name")}
          </div>
          <div className="cf-field">
            <label htmlFor="cf-email">Email Address</label>
            <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder="Your Email" />
            {error("email")}
          </div>
        </div>

        <div className="cf-field">
          <label htmlFor="cf-message">Message</label>
          <textarea {...field("message", "cf-message-hint")} rows={6} placeholder="How can we help?" />
          {error("message")}
          <div className="cf-under">
            <p id="cf-message-hint">For a figure that looks wrong, add the fiscal year, your inputs and the result you expected.</p>
            <span aria-hidden="true">
              {values.message.length}/{CONTACT_LIMITS.message}
            </span>
          </div>
        </div>

        <button ref={submitButton} className="cf-submit" type="submit" aria-disabled={busy || undefined}>
          {busy ? <span className="cf-spinner" aria-hidden="true" /> : null}
          {busy ? "Sending…" : "Send Message"}
        </button>

        {status === "error" ? (
          <p className="cf-alert" role="alert">
            {FAILURES[failure]} You can also <a href={mailtoHref(address, values)}>send it by email</a>.
          </p>
        ) : null}
        {openedEmail ? (
          <p className="cf-note" role="status">
            Your email app should open with the message ready. Press send there. If nothing opens, write to {address}.
          </p>
        ) : null}

        <p className="cf-privacy">
          {ACCESS_KEY ? "Your message is delivered by Web3Forms. " : ""}
          See our <Link href="/privacy-policy#contact-form">Privacy Policy</Link>.
        </p>
        <noscript>
          <p className="cf-note">If the form does not send, write to {address}.</p>
        </noscript>
      </form>

      <div className="cf-popup-region" role="status">
        {popup ? (
          <SentPopup
            key={popup}
            text={`Thank you. We will reply by email, ${responseTime.charAt(0).toLowerCase()}${responseTime.slice(1)}.`}
            onClose={closePopup}
            onDismiss={focusButton}
          />
        ) : null}
      </div>
    </>
  );
}
