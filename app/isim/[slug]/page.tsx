import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { NameCard } from "@/components/NameCard";
import {
  GENDER_LABELS,
  QURAN_LABELS,
  getSimilarNames,
  nameBySlug,
  names,
} from "@/lib/names";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return names.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const entry = nameBySlug.get(params.slug);
  if (!entry) return { title: "İsim bulunamadı" };

  const quranPart =
    entry.quran === "geciyor"
      ? `Kur'an-ı Kerim'de geçiyor${entry.quranRef ? ` (${entry.quranRef})` : ""}.`
      : entry.quran === "kok"
        ? "Kur'an-ı Kerim'de kök olarak geçiyor."
        : entry.quran === "gecmiyor"
          ? "Kur'an-ı Kerim'de geçmiyor."
          : "Kur'an-ı Kerim'de geçip geçmediği bilinmiyor.";

  const description = `${entry.name} isminin anlamı: ${entry.meaning} Kökeni ${entry.origin}. ${quranPart} ${entry.letters} harf.`;

  return {
    title: `${entry.name} isminin anlamı`,
    description,
    alternates: { canonical: `/isim/${entry.slug}/` },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${entry.name} isminin anlamı ve kökeni`,
      description,
      url: `/isim/${entry.slug}/`,
      type: "article",
      locale: "tr_TR",
    },
  };
}

export default function NameDetailPage({ params }: { params: Params }) {
  const entry = nameBySlug.get(params.slug);
  if (!entry) notFound();

  const similar = getSimilarNames(entry);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: entry.name,
    description: entry.meaning,
    inLanguage: "tr-TR",
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "İsimce İsim Sözlüğü",
      url: site.url,
    },
    url: `${site.url}/isim/${entry.slug}/`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "İsimler", item: `${site.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: entry.name,
        item: `${site.url}/isim/${entry.slug}/`,
      },
    ],
  };

  const facts = [
    { label: "Cinsiyet", value: GENDER_LABELS[entry.gender] },
    { label: "Köken", value: entry.origin },
    { label: "Harf sayısı", value: `${entry.letters}` },
    { label: "Kur'an durumu", value: QURAN_LABELS[entry.quran] },
    ...(entry.quranRef ? [{ label: "Sure ve ayet", value: entry.quranRef }] : []),
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Sayfa yolu" className="text-xs text-muted">
        <Link href="/" className="hover:text-ink">
          İsimler
        </Link>
        <span className="mx-2 text-muted/50">/</span>
        <span className="text-ink/70">{entry.name}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl leading-tight text-ink sm:text-5xl">{entry.name}</h1>
          <p className="mt-2 text-sm text-muted">
            {GENDER_LABELS[entry.gender]} ismi · {entry.origin} kökenli · {entry.letters} harf
          </p>
        </div>
        <FavoriteButton slug={entry.slug} name={entry.name} variant="full" />
      </header>

      <section className="card mt-6 p-5 sm:p-7" aria-labelledby="anlam">
        <h2 id="anlam" className="text-lg font-semibold text-ink">
          Anlamı
        </h2>
        <p className="mt-2 text-[15px] leading-7 text-ink/85">{entry.meaning}</p>
      </section>

      <section className="mt-4 grid gap-3 sm:grid-cols-2" aria-labelledby="bilgiler">
        <h2 id="bilgiler" className="sr-only">
          İsim bilgileri
        </h2>
        {facts.map((fact) => (
          <div key={fact.label} className="card px-4 py-3">
            <p className="text-[11px] uppercase tracking-wide text-muted">{fact.label}</p>
            <p className="mt-1 text-[15px] font-medium text-ink">{fact.value}</p>
          </div>
        ))}
      </section>

      <section className="card mt-4 p-5 sm:p-7" aria-labelledby="kuran">
        <h2 id="kuran" className="text-lg font-semibold text-ink">
          Kur'an-ı Kerim'de geçiyor mu?
        </h2>
        <p className="mt-2 text-[15px] leading-7 text-ink/85">
          {entry.quran === "geciyor" ? (
            <>
              Evet. <strong>{entry.name}</strong> adı Kur'an-ı Kerim'de geçer.
              {entry.quranRef ? ` Sure ve ayet: ${entry.quranRef}.` : ""}
            </>
          ) : entry.quran === "kok" ? (
            <>
              İsmin kökü Kur'an-ı Kerim'de geçer; ancak isim, ayette özel ad olarak yer almaz.
              {entry.quranRef ? ` Örnek: ${entry.quranRef}.` : ""}
            </>
          ) : entry.quran === "gecmiyor" ? (
            <>Bu isim Kur'an-ı Kerim'de geçmez.</>
          ) : (
            <>
              Bu ismin Kur'an-ı Kerim'de geçip geçmediği kesin olarak bilinmiyor. Emin olmadığımız
              bilgileri yazmıyoruz; ayrıntı için Kaynakça sayfasına bakabilirsiniz.
            </>
          )}
        </p>
      </section>

      {similar.length > 0 ? (
        <section className="mt-10" aria-labelledby="benzer">
          <h2 id="benzer" className="text-xl font-semibold text-ink">
            Benzer isimler
          </h2>
          <p className="mt-1 text-sm text-muted">Aynı kökene, cinsiyete veya harf sayısına yakın isimler.</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {similar.map((item) => (
              <NameCard key={item.slug} entry={item} />
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-clay/40"
        >
          Tüm isimlere dön
        </Link>
        <Link
          href="/favoriler/"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          Favorilerim
        </Link>
      </div>
    </article>
  );
}
