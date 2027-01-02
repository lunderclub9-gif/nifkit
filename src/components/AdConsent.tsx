"use client";

import { useEffect, useState } from "react";
import { AD_CONSENT_EVENT, clearAdConsent, saveAdConsent, readAdConsent } from "@/lib/ad-consent";

type Locale = "en" | "ar" | "fr";
const COPY: Record<Locale, { title: string; description: string; accept: string; reject: string; privacy: string; manage: string }> = {
  en: {
    title: "Help keep Lunder Tools free",
    description: "We use clearly labelled Adsterra ads to help fund the free tools. If you allow them, the ad provider may process your IP address and browser/device information and use cookies. You can continue without ads and change your choice later.",
    accept: "Allow ads",
    reject: "Continue without ads",
    privacy: "Privacy details",
    manage: "Change ad preferences",
  },
  ar: {
    title: "ساعدنا في إبقاء Lunder Tools مجانياً",
    description: "نستخدم إعلانات Adsterra واضحة التمييز للمساهمة في تمويل الأدوات المجانية. عند السماح بها، قد يعالج مزوّد الإعلانات عنوان IP ومعلومات المتصفح والجهاز ويستخدم ملفات تعريف الارتباط. يمكنك المتابعة دون إعلانات وتغيير اختيارك لاحقاً.",
    accept: "السماح بالإعلانات",
    reject: "المتابعة دون إعلانات",
    privacy: "تفاصيل الخصوصية",
    manage: "تغيير تفضيلات الإعلانات",
  },
  fr: {
    title: "Aidez Lunder Tools à rester gratuit",
    description: "Nous utilisons des annonces Adsterra clairement signalées pour financer les outils gratuits. Si vous les autorisez, le fournisseur publicitaire peut traiter votre adresse IP et des informations sur votre navigateur/appareil et utiliser des cookies. Vous pouvez continuer sans publicité et modifier votre choix plus tard.",
    accept: "Autoriser les annonces",
    reject: "Continuer sans annonces",
    privacy: "Détails de confidentialité",
    manage: "Modifier les préférences publicitaires",
  },
};

function localeCopy(locale: string) {
  return COPY[(locale in COPY ? locale : "en") as Locale];
}

export default function AdConsent({ locale }: { locale: string }) {
  const [choice, setChoice] = useState<"loading" | "accepted" | "rejected" | null>("loading");
  useEffect(() => {
    const update = () => setChoice(readAdConsent());
    update();
    window.addEventListener(AD_CONSENT_EVENT, update);
    return () => window.removeEventListener(AD_CONSENT_EVENT, update);
  }, []);
  if (choice === "loading" || choice !== null) return null;
  const c = localeCopy(locale);
  return (
    <aside role="dialog" aria-label={c.title} className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-border bg-surface p-4 shadow-2xl sm:inset-x-5 sm:bottom-5 sm:p-5">
      <h2 className="text-base font-semibold text-text-primary">{c.title}</h2>
      <p className="mt-2 text-sm leading-6 text-text-secondary">{c.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a href={`/${locale}/privacy/`} className="mr-auto text-sm text-text-secondary underline underline-offset-4">{c.privacy}</a>
        <button type="button" onClick={() => saveAdConsent("rejected")} className="min-h-10 rounded-xl border border-border px-4 text-sm font-medium text-text-primary hover:bg-surface-section">{c.reject}</button>
        <button type="button" onClick={() => saveAdConsent("accepted")} className="min-h-10 rounded-xl bg-brand-primary px-4 text-sm font-semibold text-white hover:opacity-90">{c.accept}</button>
      </div>
    </aside>
  );
}

export function AdConsentManager({ locale }: { locale: string }) {
  const c = localeCopy(locale);
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  useEffect(() => {
    const update = () => setChoice(readAdConsent());
    update();
    window.addEventListener(AD_CONSENT_EVENT, update);
    return () => window.removeEventListener(AD_CONSENT_EVENT, update);
  }, []);
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <button type="button" onClick={() => clearAdConsent()} className="min-h-10 rounded-xl border border-border px-4 text-sm font-medium text-text-primary hover:bg-surface-section">{c.manage}</button>
      {choice && <span className="text-xs text-text-secondary">{choice === "accepted" ? c.accept : c.reject}</span>}
    </div>
  );
}
