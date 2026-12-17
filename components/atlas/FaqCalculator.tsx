"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import type { Lang } from "./data";
import { CONTACT_CONFIG, whatsappHref } from "./contactConfig";

/* FAQ + pricing calculator. Estimates are anchored to the three published
 * packages (Starter 1,500 / Business 2,900 / Premium 4,900 MAD) and are
 * clearly labelled as estimates, not quotes. Direct-contact actions stay
 * hidden until CONTACT_CONFIG is filled by the studio owner. */

const C = {
  eyebrow: { en: "Estimate & FAQ", fr: "Estimation & FAQ", ar: "التقدير والأسئلة الشائعة" },
  title: { en: "What will your website cost?", fr: "Combien coûtera votre site ?", ar: "كم سيكلّف موقعك؟" },
  sub: {
    en: "Build your estimate in seconds. It is an estimate, not a final quote — the exact price is confirmed before any work starts.",
    fr: "Composez votre estimation en quelques secondes. C'est une estimation, pas un devis final — le prix exact est confirmé avant tout travail.",
    ar: "ابنِ تقديرك في ثوانٍ. هذا تقدير وليس عرض سعر نهائيًا — يُؤكَّد السعر الدقيق قبل بدء أي عمل.",
  },
  pages: { en: "Pages", fr: "Pages", ar: "الصفحات" },
  p1: { en: "One page", fr: "Une page", ar: "صفحة واحدة" },
  p2: { en: "2–5 pages", fr: "2 à 5 pages", ar: "من 2 إلى 5 صفحات" },
  p3: { en: "6+ pages", fr: "6 pages et plus", ar: "6 صفحات فأكثر" },
  features: { en: "Features", fr: "Fonctionnalités", ar: "المزايا" },
  fOrder: { en: "Online ordering", fr: "Commande en ligne", ar: "طلب عبر الإنترنت" },
  fBook: { en: "Booking / reservations", fr: "Réservations", ar: "الحجوزات" },
  fGallery: { en: "Photo gallery & reviews", fr: "Galerie photos et avis", ar: "معرض صور وآراء" },
  fLang: { en: "Extra language (FR / AR / EN)", fr: "Langue supplémentaire (FR / AR / EN)", ar: "لغة إضافية (فرنسية / عربية / إنجليزية)" },
  fMotion: { en: "Interactive showcase & motion", fr: "Présentation interactive et animations", ar: "عرض تفاعلي وحركات" },
  estimate: { en: "Estimated total", fr: "Total estimé", ar: "المجموع التقديري" },
  deposit: { en: "to start (50%)", fr: "pour démarrer (50 %)", ar: "للبدء (50%)" },
  plan: { en: "Closest package", fr: "Formule la plus proche", ar: "الباقة الأقرب" },
  starter: { en: "Starter", fr: "Starter", ar: "البداية" },
  business: { en: "Business", fr: "Business", ar: "الأعمال" },
  premium: { en: "Premium", fr: "Premium", ar: "المميز" },
  send: { en: "Send this estimate", fr: "Envoyer cette estimation", ar: "أرسل هذا التقدير" },
  copy: { en: "Copy summary", fr: "Copier le résumé", ar: "انسخ الملخص" },
  copied: { en: "Copied", fr: "Copié", ar: "تم النسخ" },
  faqTitle: { en: "Questions, answered", fr: "Vos questions, nos réponses", ar: "أسئلتك، وإجاباتنا" },
} as const;

type Key = keyof typeof C;
const t = (l: Lang, k: Key) => C[k][l];

const FAQ: { q: Record<Lang, string>; a: Record<Lang, string> }[] = [
  {
    q: { en: "How much does a website cost?", fr: "Combien coûte un site web ?", ar: "كم يكلّف الموقع؟" },
    a: {
      en: "Three clear packages: Starter 1,500 MAD, Business 2,900 MAD and Premium 4,900 MAD. The calculator above gives an estimate; the exact price is confirmed before work starts, with no surprises.",
      fr: "Trois formules claires : Starter 1 500 MAD, Business 2 900 MAD et Premium 4 900 MAD. Le calculateur ci-dessus donne une estimation ; le prix exact est confirmé avant le début, sans surprises.",
      ar: "ثلاث باقات واضحة: البداية 1,500 درهم، الأعمال 2,900 درهم، والمميز 4,900 درهم. الحاسبة أعلاه تعطي تقديرًا؛ ويُؤكَّد السعر الدقيق قبل البدء، دون مفاجآت.",
    },
  },
  {
    q: { en: "How does payment work?", fr: "Comment fonctionne le paiement ?", ar: "كيف يتم الدفع؟" },
    a: {
      en: "50% to start, 50% on delivery. You see the finished website before paying the second half.",
      fr: "50 % pour démarrer, 50 % à la livraison. Vous voyez le site terminé avant de payer la seconde moitié.",
      ar: "50% للبدء و50% عند التسليم. ترى الموقع جاهزًا قبل دفع النصف الثاني.",
    },
  },
  {
    q: { en: "How long does it take?", fr: "Combien de temps faut-il ?", ar: "كم يستغرق العمل؟" },
    a: {
      en: "The delivery date is agreed with you before we start and depends on the package and how quickly your content is ready. It is confirmed in writing with the price.",
      fr: "La date de livraison est convenue avec vous avant de commencer et dépend de la formule et de la disponibilité de votre contenu. Elle est confirmée par écrit avec le prix.",
      ar: "يُتَّفق على تاريخ التسليم معك قبل البدء، ويعتمد على الباقة وسرعة تجهيز المحتوى. ويُؤكَّد كتابةً مع السعر.",
    },
  },
  {
    q: { en: "What do you need from me?", fr: "De quoi avez-vous besoin de ma part ?", ar: "ماذا تحتاجون مني؟" },
    a: {
      en: "Your menu, rooms, products and prices — the real things you sell — plus your logo and photos if you have them. We shape the website around them.",
      fr: "Votre menu, vos chambres, vos produits et vos prix — ce que vous vendez vraiment — ainsi que votre logo et vos photos si vous en avez. Nous construisons le site autour de cela.",
      ar: "قائمتك وغرفك ومنتجاتك وأسعارك — ما تبيعه فعلًا — إضافة إلى شعارك وصورك إن وُجدت. نبني الموقع حولها.",
    },
  },
  {
    q: { en: "Can my website be in French, Arabic and English?", fr: "Mon site peut-il être en français, arabe et anglais ?", ar: "هل يمكن أن يكون موقعي بالفرنسية والعربية والإنجليزية؟" },
    a: {
      en: "Yes. Atlas Studio builds in English, French and Arabic, with proper right-to-left layout for Arabic — this website itself is an example.",
      fr: "Oui. Atlas Studio construit en anglais, français et arabe, avec une vraie mise en page de droite à gauche pour l'arabe — ce site en est l'exemple.",
      ar: "نعم. أطلس ستوديو يبني بالإنجليزية والفرنسية والعربية، مع تخطيط صحيح من اليمين إلى اليسار للعربية — وهذا الموقع نفسه مثال على ذلك.",
    },
  },
  {
    q: { en: "Can customers order or book through the website?", fr: "Les clients peuvent-ils commander ou réserver via le site ?", ar: "هل يمكن للزبناء الطلب أو الحجز عبر الموقع؟" },
    a: {
      en: "Yes — ordering, booking and enquiry flows are part of the Business and Premium packages, as you can see in the live demos above.",
      fr: "Oui — commande, réservation et demandes font partie des formules Business et Premium, comme dans les démos en direct ci-dessus.",
      ar: "نعم — الطلب والحجز والاستفسار جزء من باقتي الأعمال والمميز، كما ترى في العروض الحية أعلاه.",
    },
  },
  {
    q: { en: "What about hosting, domain and support?", fr: "Et l'hébergement, le domaine et le support ?", ar: "وماذا عن الاستضافة والنطاق والدعم؟" },
    a: {
      en: "Hosting, domain and ongoing support are arranged with you before launch and confirmed in writing, so there are no hidden costs. Premium includes priority launch and support.",
      fr: "L'hébergement, le domaine et le support continu sont convenus avec vous avant le lancement et confirmés par écrit, sans coûts cachés. Premium inclut un lancement et un support prioritaires.",
      ar: "تُرتَّب الاستضافة والنطاق والدعم المستمر معك قبل الإطلاق وتُؤكَّد كتابةً، دون تكاليف مخفية. وباقة المميز تشمل إطلاقًا ودعمًا بأولوية.",
    },
  },
  {
    q: { en: "Can I request changes?", fr: "Puis-je demander des modifications ?", ar: "هل يمكنني طلب تعديلات؟" },
    a: {
      en: "Yes. The number of revision rounds is agreed before we start, and you review the website before delivery and the final payment.",
      fr: "Oui. Le nombre de tours de révision est convenu avant de commencer, et vous relisez le site avant la livraison et le paiement final.",
      ar: "نعم. يُتَّفق على عدد جولات التعديل قبل البدء، وتراجع الموقع قبل التسليم والدفع النهائي.",
    },
  },
];

const PAGE_BASE = [1500, 2900, 4900];
const FEATURES = [
  { key: "fOrder", price: 600 },
  { key: "fBook", price: 600 },
  { key: "fGallery", price: 300 },
  { key: "fLang", price: 400 },
  { key: "fMotion", price: 800 },
] as const;

export function WhatsAppFloat() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  if (!CONTACT_CONFIG.whatsappNumber) return null;
  const label = { en: "Chat on WhatsApp", fr: "Discuter sur WhatsApp", ar: "تحدث عبر واتساب" }[l];
  return (
    <a
      className="dk-wa-float"
      href={whatsappHref("Hello Atlas Studio, I would like a website.")}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
      </svg>
    </a>
  );
}

export default function FaqCalculator() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [pages, setPages] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);

  const total = useMemo(
    () => PAGE_BASE[pages] + FEATURES.filter((f) => picked.includes(f.key)).reduce((s, f) => s + f.price, 0),
    [pages, picked]
  );
  const planKey: Key = total <= 1900 ? "starter" : total <= 3900 ? "business" : "premium";
  const fmt = (n: number) => n.toLocaleString("en-US");

  const summary = [
    `Atlas Studio estimate: ${fmt(total)} MAD`,
    `${t(l, "pages")}: ${t(l, (["p1", "p2", "p3"] as Key[])[pages])}`,
    ...FEATURES.filter((f) => picked.includes(f.key)).map((f) => `+ ${t(l, f.key)}`),
    `${t(l, "plan")}: ${t(l, planKey)}`,
  ].join("\n");

  const toggle = (k: string) =>
    setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <section className="dk-sec dk-faqcalc" id="estimate">
      <div className="dk-sec-head reveal">
        <p className="dk-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />{t(l, "eyebrow")}</p>
        <h2>{t(l, "title")}</h2>
        <p className="dk-sec-sub">{t(l, "sub")}</p>
      </div>

      <div className="dk-calc reveal">
        <div className="dk-calc-opts">
          <h3>{t(l, "pages")}</h3>
          <div className="dk-calc-row" role="radiogroup" aria-label={t(l, "pages")}>
            {(["p1", "p2", "p3"] as Key[]).map((k, i) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={pages === i}
                className={pages === i ? "on" : ""}
                onClick={() => setPages(i)}
              >
                {t(l, k)}
                <span>{fmt(PAGE_BASE[i])} MAD</span>
              </button>
            ))}
          </div>
          <h3>{t(l, "features")}</h3>
          <div className="dk-calc-feats">
            {FEATURES.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={picked.includes(f.key)}
                className={picked.includes(f.key) ? "on" : ""}
                onClick={() => toggle(f.key)}
              >
                <span>{t(l, f.key)}</span>
                <span>+{fmt(f.price)} MAD</span>
              </button>
            ))}
          </div>
        </div>

        <aside className="dk-calc-result" aria-live="polite">
          <p className="dk-eyebrow">{t(l, "estimate")}</p>
          <p className="dk-calc-total">
            <bdi>{fmt(total)} MAD</bdi>
          </p>
          <p className="dk-calc-deposit">
            <bdi>{fmt(total / 2)} MAD</bdi> {t(l, "deposit")}
          </p>
          <p className="dk-calc-plan">
            {t(l, "plan")}: <strong>{t(l, planKey)}</strong>
          </p>
          {CONTACT_CONFIG.whatsappNumber ? (
            <a className="dk-btn dk-btn-gold" href={whatsappHref(summary)} target="_blank" rel="noreferrer">
              {t(l, "send")}
            </a>
          ) : (
            <a className="dk-btn dk-btn-gold" href="#contact">
              {t(l, "send")}
            </a>
          )}
          <button
            type="button"
            className="dk-btn dk-btn-ghost"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              } catch {}
            }}
          >
            {copied ? t(l, "copied") : t(l, "copy")}
          </button>
        </aside>
      </div>

      <div className="dk-faq reveal">
        <p className="dk-eyebrow dk-faq-eyebrow"><span className="dk-eyebrow-dot" aria-hidden="true" />FAQ</p><h3 className="dk-faq-title">{t(l, "faqTitle")}</h3>
        {FAQ.map((item, i) => (
          <div key={i} className={`dk-faq-item ${open === i ? "open" : ""}`}>
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{item.q[l]}</span>
              <span aria-hidden="true">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p>{item.a[l]}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
