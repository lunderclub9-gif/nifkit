import type { IconName } from "./tool-icons/types";

// Public identity for this independent, MIT-licensed fork.
// Canonical production hostname for the existing Cloudflare Pages project.
export const SITE = {
  name: "Lunder Tools",
  url: "https://lunder-tools.pages.dev",
  // Public business contact for sponsorship and general enquiries.
  mail: ["contact.lunder.erp", "gmail", "com"] as const,
  repo: "https://github.com/lunderclub9-gif/lunder-tool",
  social: [
    { name: "Lunder Tools on GitHub", href: "https://github.com/lunderclub9-gif/lunder-tool", icon: "Github" },
  ] as { name: string; href: string; icon: IconName }[],
};

// GitHub link to one tool's source file in this fork.
export const toolSourceUrl = (slug: string) => `${SITE.repo}/blob/main/src/tools/${slug}.tsx`;
