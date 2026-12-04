import { getTranslations } from "next-intl/server";

type FaqItem = { q: string; a: string };

/** Short FAQ plus matching FAQPage JSON-LD. Copy lives in messages/*.json ("faq"). */
export async function Faq({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "faq" });
  const items = t.raw("items") as FaqItem[];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <section className="mt-12" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-serif text-2xl font-semibold tracking-tight">{t("title")}</h2>
      <dl className="mt-5 space-y-5">
        {items.map((i) => (
          <div key={i.q}>
            <dt className="font-semibold">{i.q}</dt>
            <dd className="mt-1 text-ink-2">{i.a}</dd>
          </div>
        ))}
      </dl>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}
