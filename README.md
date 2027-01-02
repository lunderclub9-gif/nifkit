# Lunder Tools

Free browser-based tools, in English, Arabic and French.

Lunder Tools is an independent project maintained in this repository. It is based on the open-source **Nifkit** project by Usama Navid (GitHub: [concaption/nifkit](https://github.com/concaption/nifkit)).

This repository is a modified fork, not the original Nifkit website. The original MIT licence and copyright notice are preserved in [LICENSE](LICENSE). Please keep those notices when redistributing the upstream code.

## Project status

- Public identity: **Lunder Tools**
- Production hosting: Cloudflare Pages project `lunder-tools`; canonical Pages hostname configured in the site is [lunder-tools.pages.dev](https://lunder-tools.pages.dev). Preview deployment URLs are not the canonical site address.
- Supported website languages: English (`en`), Arabic (`ar`, right-to-left) and French (`fr`).
- Front end: Next.js, React and Tailwind CSS.
- Output: static website in `out/`; no application server is required for the static export.
- Analytics: optional integrations are supported by the code, but they are not considered active unless their deployment identifiers are configured and incoming events are verified.
- Advertising: three optional Adsterra Native Banner placements are implemented (home, category and tool pages). They render only when the corresponding approved publisher snippets are supplied as GitHub Actions variables; code support alone does not prove that ads are serving.
- Direct sponsorship: localized English, Arabic and French information is available at `/en/sponsor/`, `/ar/sponsor/` and `/fr/sponsor/`. Business and sponsorship enquiries use the public contact address `contact.lunder.erp@gmail.com`.

## Run locally

Requirements: Node.js 20+ and pnpm 10.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

## Type-check and build

```bash
pnpm lint
pnpm build
```

The static export is written to `out/`. The build also runs repository scripts that generate the tool loader, offline manifest, handoff metadata and social preview images.

The project can generate many static pages. Do not assume the export fits a hosting provider's free-plan limits until the generated file count and largest asset sizes have been checked. The GitHub Actions validation workflow performs these checks against Cloudflare Pages Free's current published limits (20,000 files per site and 25 MiB per asset).

## Cloudflare Pages

The intended host is Cloudflare Pages. The project is designed for a static export:

- Framework preset: **Next.js (Static HTML Export)** or **None** with the build settings below.
- Build command: `pnpm build`
- Build output directory: `out`
- Node.js: 22
- Environment variable: `LUNDER_BUILD_CPUS=1`

Production deployment is connected to the repository workflow. Validate changes in GitHub Actions and review the generated file count before merging; the canonical site hostname is configured in `src/lib/site.ts`.

## Display ads (Adsterra)

The site includes three display-ad placements: one on the home page, one on category pages, and one below the main tool/help content on tool pages. Full-screen editor workspaces are excluded. Ad scripts are not loaded until a visitor explicitly allows ads; visitors can reject them or change their choice from the Privacy page. Each unit is visibly labelled in the page language.

After Adsterra approves the site and provides the unit codes, configure these as **GitHub repository Actions variables** (Settings → Secrets and variables → Actions → Variables). The deployment workflow passes them into the static build; do not add them as Cloudflare Pages runtime variables:

- `NEXT_PUBLIC_ADSTERRA_HOME_CODE`
- `NEXT_PUBLIC_ADSTERRA_CATEGORY_CODE`
- `NEXT_PUBLIC_ADSTERRA_TOOL_CODE`

Use the same **Native Banner** format for all three placements; do not mix classic Banner and Native Banner units of similar size on the same page. Do not enable Popunder, Social Bar, or Smartlink formats for this utility site. Each snippet is inserted in the page body at its placement, with `data-cfasync="false"` on scripts so Cloudflare Rocket Loader does not rewrite them. Use only the exact Native Banner code from the approved publisher dashboard; never paste visitor-provided code. The slots reserve space but do not clip responsive banner content. The current production build has snippets configured for all three placements. Confirm that each snippet is an approved Native Banner unit for this website before changing it.

## Repository layout

- `src/app/[locale]/`: localized pages and routes.
- `src/components/`: shared interface components.
- `src/lib/i18n.ts`: the public language list and right-to-left settings.
- `src/lib/site.ts`: the public website identity, URL and repository link.
- `src/lib/registry/`: tool registries.
- `src/messages/`: site and tool translations.
- `src/tools/`: tool implementations.
- `public/`: static assets and offline resources.
- `scripts/`: code generation and build checks.

## Privacy and external services

Many tools process text or files in the visitor's browser. Some tools intentionally contact external services, download large engines or use a visitor-supplied API key; each such tool should explain its network behaviour. Do not claim that every tool is fully offline or never contacts a service without checking its implementation.

The production workflow currently configures Adsterra snippets for all three placements. They are loaded only after the visitor explicitly allows ads, and the choice can be withdrawn from the Privacy page. Analytics are not configured in the deployment workflow. Before changing third-party tracking or advertising, review the privacy page and disclose the services, cookies or identifiers involved. Sponsorship placements must be clearly labelled.

## Upstream attribution and licence

The upstream source project is [Nifkit](https://github.com/concaption/nifkit), created by Usama Navid. This fork retains the MIT licence and upstream copyright notice in [LICENSE](LICENSE). Lunder Tools branding, deployment configuration and modifications in this repository are maintained separately.

## Contributing

This repository is currently maintained by its owner. Before accepting outside contributions, enable and document the preferred issue and pull-request workflow in GitHub repository settings.
