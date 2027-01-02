"use client";

import { useEffect, useRef, useState } from "react";
import { AD_CONSENT_EVENT, hasAdConsent } from "@/lib/ad-consent";

type AdSlotProps = {
  locale: string;
  /** Placement key used for reporting and future slot configuration. */
  placement: "home-inline" | "category-inline" | "tool-below";
  /** Exact display/native-banner snippet copied from the approved Adsterra publisher dashboard. */
  code?: string;
  /** Minimum space reserved for the unit to reduce layout shift. */
  minHeight: number;
};

/**
 * Optional Adsterra display/native-banner slot.
 *
 * Code comes only from build-time NEXT_PUBLIC_ADSTERRA_* variables that the site
 * owner copies from the approved publisher dashboard. It is never supplied by visitors.
 * Adsterra's own scripts are loaded in the slot so the provider can render its unit
 * normally. data-cfasync=false is added to protect them from Cloudflare Rocket Loader.
 */
export default function AdSlot({ locale, placement, code, minHeight }: AdSlotProps) {
  const label = locale === "ar" ? "إعلان" : locale === "fr" ? "Publicité" : "Advertisement";
  const mountRef = useRef<HTMLDivElement>(null);
  const snippet = code?.trim() ?? "";
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const update = () => setAllowed(hasAdConsent());
    update();
    window.addEventListener(AD_CONSENT_EVENT, update);
    return () => window.removeEventListener(AD_CONSENT_EVENT, update);
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !snippet || !allowed) {
      mount?.replaceChildren();
      return;
    }

    // Never allow a third-party snippet to use document.write against the host page.
    if (/\bdocument\s*\.\s*write(?:ln)?\s*\(/i.test(snippet)) {
      console.error("Adsterra slot blocked: document.write is not allowed in an in-page ad unit.");
      return;
    }

    const template = document.createElement("template");
    template.innerHTML = snippet;

    // Scripts inserted with innerHTML do not execute. Recreate them as real script
    // elements while preserving the exact official snippet and its execution order.
    for (const original of Array.from(template.content.querySelectorAll("script"))) {
      const active = document.createElement("script");
      for (const attribute of Array.from(original.attributes)) {
        active.setAttribute(attribute.name, attribute.value);
      }
      active.setAttribute("data-cfasync", "false");
      active.textContent = original.textContent;
      original.replaceWith(active);
    }

    mount.replaceChildren(template.content);
    return () => mount.replaceChildren();
  }, [snippet, allowed]);

  if (!snippet || !allowed) return null;

  return (
    <aside
      aria-label={label}
      data-ad-placement={placement}
      className="zen-hide my-8 flex w-full justify-center"
    >
      <div className="w-full max-w-4xl">
        <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-text-muted">{label}</span>
        <div
          ref={mountRef}
          className="w-full max-w-full [&_iframe]:max-w-full [&_img]:h-auto [&_img]:max-w-full"
          style={{ minHeight }}
        />
      </div>
    </aside>
  );
}
