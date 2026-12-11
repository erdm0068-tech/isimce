import Link from "next/link";
import { Explorer } from "@/components/Explorer";
import { genderCounts, letterCounts, names, origins } from "@/lib/names";
import { site } from "@/lib/site";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "tr-TR",
};

export default function HomePage() {
  const stats = [
    { value: names.length, label: "isim" },
    { value: genderCounts.kiz, label: "kız ismi" },
    { value: genderCounts.erkek, label: "erkek ismi" },
    { value: origins.length, label: "köken" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pink">
            Bebek ve çocuk isimleri sözlüğü
          </p>
          <h1 className="mt-3 text-3xl leading-tight text-ink sm:text-5xl">
            Anlamı güzel, kökeni belli bir isim seçin.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted sm:text-base">
            İsimce; kız ve erkek isimlerinin anlamını, kökenini ve Kur'an-ı Kerim'de geçip geçmediğini
            tek yerde toplar. Aramayı yazın, filtreleri kullanın, beğendiğiniz isimleri favorilerinize
            ekleyin.
          </p>
        </div>

        <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="card px-4 py-3">
              <dt className="text-[11px] uppercase tracking-wide text-muted">{item.label}</dt>
              <dd className="font-serif text-2xl text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2 text-sm">
          <Link
            href="/hakkinda/"
            className="rounded-full border border-line bg-surface px-4 py-2 text-muted transition-colors hover:text-ink"
          >
            Bu sözlük nasıl hazırlandı?
          </Link>
          <Link
            href="/kaynakca/"
            className="rounded-full border border-line bg-surface px-4 py-2 text-muted transition-colors hover:text-ink"
          >
            Kaynaklar
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <img
              src="/images/kiz-cocuk.jpg"
              alt="Gülümseyen kız çocuğu"
              width={400}
              height={400}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <img
              src="/images/cocuklar.jpg"
              alt="Birlikte oynayan çocuklar"
              width={400}
              height={400}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <img
              src="/images/erkek-cocuk.jpg"
              alt="Gülümseyen erkek çocuğu"
              width={400}
              height={400}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <Explorer entries={names} origins={origins} letterCounts={letterCounts} />
    </>
  );
}
