import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kaynakça",
  description:
    "İsimce'deki anlam, köken ve Kur'an bilgilerinin dayandığı kaynaklar ve yöntem.",
  alternates: { canonical: "/kaynakca" },
};

const sources = [
  {
    title: "Türk Dil Kurumu — Güncel Türkçe Sözlük",
    detail:
      "Türkçe isimlerin ve Türkçeye yerleşmiş sözcüklerin anlamları için temel başvuru kaynağı.",
    href: "https://sozluk.gov.tr/",
  },
  {
    title: "Nişanyan Sözlük — Çağdaş Türkçenin Etimolojisi",
    detail: "İsimlerin kökeni ve dile giriş yolu için kullanılan etimoloji kaynağı.",
    href: "https://www.nisanyansozluk.com/",
  },
  {
    title: "Kur'an-ı Kerim ve meal",
    detail:
      "Ayetlerde isimlerin ve köklerinin geçişini denetlemek için kullanıldı. Sure adı ve ayet numarası verilen bilgiler bu denetimden geçti.",
    href: "https://kuran.diyanet.gov.tr/",
  },
  {
    title: "Diyanet İşleri Başkanlığı — İsimler ve çocuk isimleri yayınları",
    detail: "İsimlerin dinî açıdan değerlendirilmesi ve yaygın kullanım bilgileri için.",
    href: "https://www.diyanet.gov.tr/",
  },
  {
    title: "Türkiye İstatistik Kurumu — İstatistiklerle Çocuk",
    detail: "İsimlerin yaygınlığı ve güncel kullanım eğilimleri için genel bilgi kaynağı.",
    href: "https://data.tuik.gov.tr/",
  },
];

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pink">Kaynakça</p>
      <h1 className="mt-3 text-3xl text-ink sm:text-4xl">Bilgiler nereden geliyor?</h1>

      <p className="mt-4 text-[15px] leading-7 text-ink/85">
        Anlamlar sade Türkçeyle yeniden yazıldı. Köken ve Kur'an bilgisi aşağıdaki kaynaklara göre
        derlendi ve karşılaştırıldı. Emin olunmayan Kur'an bilgisi "bilinmiyor" olarak işaretlendi.
      </p>

      <ol className="mt-6 space-y-3">
        {sources.map((source, index) => (
          <li key={source.title} className="card p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink/10 text-xs font-semibold text-pink">
                {index + 1}
              </span>
              <div>
                <h2 className="text-[15px] font-semibold leading-6 text-ink">{source.title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted">{source.detail}</p>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1.5 inline-block text-xs font-medium text-blue underline-offset-4 hover:underline"
                >
                  {source.href.replace("https://", "")}
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="card mt-6 border-dashed p-4 text-sm leading-6 text-muted sm:p-5">
        <p>
          <strong className="text-ink">Not:</strong> Anlamlar kısa tutuldu; bazı isimlerin birden çok
          anlamı vardır. Kaynaklarda çelişki olduğunda en yaygın ve en çok kabul gören anlamı yazdık.
          Düzeltme önerileri için Hakkında sayfasındaki açıklamaya bakabilirsiniz.
        </p>
      </div>
    </div>
  );
}
