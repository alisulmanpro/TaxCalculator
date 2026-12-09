/*
 * The contact form's rules and delivery. No React here, so the tests can run it with a fake fetch.
 *
 * A message goes from the visitor's browser straight to Web3Forms, which emails it to the address the access key
 * belongs to. Web3Forms accepts browser requests only on its free plan, so there is no API route of our own.
 */

export const CONTACT_ENDPOINT = "https://api.web3forms.com/submit";

export const CONTACT_LIMITS = { name: 80, email: 254, message: 2000 } as const;

export type ContactValues = { name: string; email: string; message: string };
export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;
export type SendFailure = "offline" | "rate-limit" | "rejected" | "network";
export type SendResult = { ok: true } | { ok: false; reason: SendFailure };

function trimmed({ name, email, message }: ContactValues): ContactValues {
  return { name: name.trim(), email: email.trim(), message: message.trim() };
}

/** Field messages, in the order of the form. An empty object means the message can be sent. */
export function validateContact(values: ContactValues): ContactErrors {
  const { name, email, message } = trimmed(values);
  const errors: ContactErrors = {};
  if (!name) errors.name = "Enter your name.";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a full email address, like name@example.com.";
  if (!message) errors.message = "Write your message.";
  return errors;
}

export function buildPayload(values: ContactValues, accessKey: string, botcheck: boolean) {
  const { name, email, message } = trimmed(values);
  return {
    access_key: accessKey,
    subject: `FindTaxCalculator contact form: ${name}`,
    from_name: "FindTaxCalculator contact form",
    name,
    email, // Web3Forms uses it as the reply-to address
    message,
    botcheck, // honeypot: only a bot ticks the hidden box
  };
}

export async function sendContactMessage(
  payload: ReturnType<typeof buildPayload>,
  fetchImpl: typeof fetch = fetch,
  timeoutMs = 15_000,
): Promise<SendResult> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return { ok: false, reason: "offline" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (response.status === 429) return { ok: false, reason: "rate-limit" };
    const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
    // Only a clear "success" counts: the visitor is never told a message went when it may not have.
    return response.ok && data?.success === true ? { ok: true } : { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  } finally {
    clearTimeout(timer);
  }
}

/** The same message as an email draft, so nothing typed is lost if the form cannot send. */
export function mailtoHref(address: string, values: ContactValues) {
  const { name, email, message } = trimmed(values);
  const body = [message, [name, email].filter(Boolean).join("\n")].filter(Boolean).join("\n\n");
  return `mailto:${address}?subject=${encodeURIComponent("Message for FindTaxCalculator")}&body=${encodeURIComponent(body)}`;
}
