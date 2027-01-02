import { LOCALE_CODES, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { seo } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { mailAddress } from "@/lib/mail";

type P = { params: Promise<{ locale: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

const copy = {
  en: {
    title: "Partner with Lunder Tools",
    description: "Reach people who are actively using free online tools for documents, images, productivity and development.",
    intro: "Lunder Tools offers relevant sponsorship placements for companies whose products help people work, create and build online.",
    options: "Sponsorship options",
    home: "Homepage placement",
    homeDesc: "Introduce your product to visitors exploring the Lunder Tools homepage.",
    category: "Category sponsorship",
    categoryDesc: "Reach users in a relevant topic, such as PDF, image, developer or productivity tools.",
    tool: "Tool-page placement",
    toolDesc: "Place a clearly labelled sponsor message alongside relevant tool content.",
    process: "How to enquire",
    processDesc: "Tell us about your company, product, target audience, preferred placement and campaign dates. We will review the fit and reply with availability and next steps.",
    honest: "We do not publish audience figures or promise campaign results that have not been measured. Placement, pricing and reporting are agreed before a campaign starts.",
    contact: "Contact Lunder Tools",
    github: "Contact us through GitHub",
    note: "Sponsorships are separate from automated advertising. All paid placements will be clearly identified as sponsored.",
  },
  ar: {
    title: "كن شريكاً مع Lunder Tools",
    description: "تواصل مع أشخاص يستخدمون أدوات مجانية للملفات والصور والإنتاجية والتطوير.",
    intro: "توفر Lunder Tools مساحات رعاية مناسبة للشركات التي تقدم منتجات تساعد الناس على العمل والإبداع والبناء عبر الإنترنت.",
    options: "خيارات الرعاية",
    home: "رعاية الصفحة الرئيسية",
    homeDesc: "عرّف بمنتجك للزوار الذين يستكشفون الصفحة الرئيسية.",
    category: "رعاية تصنيف",
    categoryDesc: "استهدف المهتمين بموضوع محدد مثل PDF أو الصور أو أدوات المطورين والإنتاجية.",
    tool: "رعاية صفحات الأدوات",
    toolDesc: "اعرض رسالة إعلانية واضحة بجانب محتوى أداة ذات صلة بمنتجك.",
    process: "كيفية تقديم طلب",
    processDesc: "أرسل معلومات شركتك ومنتجك والجمهور المستهدف ومكان الظهور وتواريخ الحملة. نراجع مدى الملاءمة ثم نرد بالتوفر والخطوات التالية.",
    honest: "لا ننشر أرقام جمهور غير مقاسة ولا نضمن نتائج لم يتم التحقق منها. نتفق على المكان والسعر والتقارير قبل بدء الحملة.",
    contact: "تواصل مع Lunder Tools",
    github: "تواصل معنا عبر GitHub",
    note: "الرعاية منفصلة عن الإعلانات الآلية، وسيتم توضيح جميع المساحات المدفوعة بأنها إعلانية.",
  },
  fr: {
    title: "Devenez partenaire de Lunder Tools",
    description: "Touchez des personnes qui utilisent des outils gratuits pour les documents, les images, la productivité et le développement.",
    intro: "Lunder Tools propose des espaces de sponsoring pertinents aux entreprises dont les produits aident à travailler, créer et développer en ligne.",
    options: "Options de sponsoring",
    home: "Sponsoring de la page d’accueil",
    homeDesc: "Présentez votre produit aux visiteurs de la page d’accueil.",
    category: "Sponsoring d’une catégorie",
    categoryDesc: "Touchez un public intéressé par un sujet précis : PDF, images, développement ou productivité.",
    tool: "Placement sur une page outil",
    toolDesc: "Affichez un message sponsorisé clairement identifié à côté d’un outil pertinent.",
    process: "Comment nous contacter",
    processDesc: "Présentez votre entreprise, votre produit, votre public cible, le placement souhaité et les dates de campagne. Nous étudierons votre demande et vous répondrons avec les disponibilités et les prochaines étapes.",
    honest: "Nous ne publions pas de statistiques d’audience non mesurées et ne promettons pas de résultats non vérifiés. Le placement, le tarif et le reporting sont convenus avant le lancement.",
    contact: "Contacter Lunder Tools",
    github: "Nous contacter sur GitHub",
    note: "Le sponsoring est distinct de la publicité automatisée. Tous les emplacements payants seront clairement signalés comme sponsorisés.",
  },
} as const;

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  const l = locale as keyof typeof copy;
  const c = copy[l] ?? copy.en;
  return seo(locale as Locale, "sponsor/", c.title, c.description);
}

export default async function SponsorPage({ params }: P) {
  const { locale } = await params;
  await getMessages(locale as Locale);
  const c = copy[(locale as keyof typeof copy)] ?? copy.en;
  const email = mailAddress();
  return (
    <main className="mx-auto max-w-4xl px-4">
      <section className="pb-10 pt-12 sm:pt-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">Lunder Tools · Partnerships</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">{c.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-text-secondary">{c.intro}</p>
      </section>
      <section className="pb-10">
        <h2 className="text-xl font-semibold text-text-primary">{c.options}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            [c.home, c.homeDesc],
            [c.category, c.categoryDesc],
            [c.tool, c.toolDesc],
          ].map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-border-subtle bg-surface p-5">
              <h3 className="text-base font-semibold text-text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-text-primary">{c.process}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-text-secondary">{c.processDesc}</p>
        <p className="mt-3 text-sm leading-7 text-text-secondary">{c.honest}</p>
        <a
          href={email ? `mailto:${email}?subject=${encodeURIComponent("Lunder Tools sponsorship enquiry")}` : SITE.repo}
          target={email ? undefined : "_blank"}
          rel={email ? undefined : "noopener noreferrer"}
          className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          {email ? c.contact : c.github}
        </a>
        <p className="mt-4 text-xs leading-6 text-text-secondary">{c.note}</p>
      </section>
    </main>
  );
}
