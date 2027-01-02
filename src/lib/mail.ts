// Contact links use the configured public address; the contact page remains the fallback when no address is set.
import { SITE } from "./site";

export const mailAddress = (): string | null => {
  if (!SITE.mail) return null;
  return `${SITE.mail[0]}@${SITE.mail[1]}.${SITE.mail[2]}`;
};

/** Props for an anchor: a contact-page fallback plus optional mail details. */
export function mailLink(locale: string, subject = "", body = "") {
  return { href: `/${locale}/contact/`, "data-mail": subject, ...(body ? { "data-mail-body": body } : {}) };
}

/** Return null until the owner configures a real address; never send to the upstream author's inbox. */
export function mailto(subject = "", body = ""): string | null {
  const address = mailAddress();
  if (!address) return null;
  const q = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join("&");
  return `mailto:${address}${q ? `?${q}` : ""}`;
}
