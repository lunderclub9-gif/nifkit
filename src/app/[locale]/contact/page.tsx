import { LOCALE_CODES, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { seo } from "@/lib/seo";
import { Github } from "@/components/icons";
import { SITE } from "@/lib/site";
import { mailAddress } from "@/lib/mail";

type P = { params: Promise<{ locale: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  const m = await getMessages(locale as Locale);
  return seo(locale as Locale, "contact/", m.ui.contactTitle, m.ui.contactDesc);
}


export default async function ContactPage({ params }: P) {
  const { locale } = await params;
  const m = await getMessages(locale as Locale);
  const u = m.ui;
  const email = mailAddress();
  return (
    <div className="mx-auto max-w-3xl">
      <section className="pb-8 pt-12 sm:pt-16">
        <h1 className="text-[30px] font-semibold leading-9 tracking-tight text-text-primary sm:text-[36px] sm:leading-[44px]">{u.contactTitle}</h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-7 text-text-secondary">{u.contactDesc}</p>
        {email ? (
          <a
            href={`mailto:${email}?subject=${encodeURIComponent("Lunder Tools enquiry")}`}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand-primary px-5 text-[14px] font-semibold text-white shadow-xs transition-opacity hover:opacity-90 focus-visible:shadow-focus focus-visible:outline-none"
          >
            {email}
          </a>
        ) : null}
        <a
          href={SITE.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand-primary px-5 text-[14px] font-semibold text-white shadow-xs transition-opacity hover:opacity-90 focus-visible:shadow-focus focus-visible:outline-none"
        >
          <Github size={17} aria-hidden="true" />
          {u.contactGithub}
        </a>
        <p className="mt-4 max-w-2xl text-[13px] leading-6 text-text-secondary">{u.contactPrivacy}</p>
      </section>
    </div>
  );
}
