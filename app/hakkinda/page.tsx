import type { Metadata } from "next";
import Link from "next/link";
import { genderCounts, names, origins } from "@/lib/names";

export const metadata: Metadata = {
  title: "Hakkında",
  description:
    "İsimce nasıl hazırlandı? İsimlerin anlamları, kökenleri ve Kur'an bilgisi hangi ölçütlerle yazıldı?",
  alternates: { canonical: "/hakkinda" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pink">Hakkında</p>
      <h1 className="mt-3 text-3xl text-ink sm:text-4xl">İsimce nedir?</h1>

      <div className="prose-tr mt-5 space-y-4">
        <p>
          İsimce, bebeğine veya çocuğuna isim arayan aileler için hazırlanmış Türkçe bir isim
          sözlüğüdür. Şu anda <strong>{names.length}</strong> isim içerir: {genderCounts.kiz} kız,{" "}
          {genderCounts.erkek} erkek ismi ve {origins.length} farklı köken.
        </p>
        <p>
          Her isim için altı bilgi veriyoruz: isim, cinsiyet (kız, erkek veya uniseks), köken, anlam,
          Kur'an-ı Kerim'de geçme durumu ve harf sayısı. Kur'an bilgisi dört değerden birini alır:
          "geçiyor", "kök olarak geçiyor", "geçmiyor" ve "bilinmiyor".
        </p>

        <h2 className="pt-4 text-xl font-semibold text-ink">Kur'an bilgisi nasıl yazıldı?</h2>
        <p>
          Bir isim ayette doğrudan geçiyorsa "geçiyor" yazarız ve sure ile ayeti ekleriz. İsmin Arapça
          kökü ayette geçiyor ama ismin kendisi özel ad olarak yer almıyorsa "kök olarak geçiyor"
          yazarız. İsmin Kur'an'da bulunmadığı açıksa "geçmiyor" yazarız. Emin olmadığımız her durumda
          "bilinmiyor" yazarız; tahminle ayet numarası vermeyiz.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-ink">Anlamlar ve kökenler</h2>
        <p>
          Anlamlar tek veya iki cümleyle, sade Türkçeyle yazılmıştır. Köken bilgisi ismin dil
          ailesini gösterir: Arapça, Farsça, Türkçe, İbranice, Yunanca, Latince gibi. Bazı isimler
          birden fazla dile yerleşmiştir; bu durumda en yaygın kabul edilen kökeni yazdık.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-ink">Sitenin özellikleri</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-ink/85">
          <li>Anında arama: isim, anlam ve köken içinde çalışır.</li>
          <li>Cinsiyet, köken, Kur'an durumu ve harf sayısı filtreleri.</li>
          <li>Her isim için ayrı sayfa, kendi meta etiketleri ve yapılandırılmış verisi.</li>
          <li>Favoriler: tarayıcınızda saklanır, hesap gerekmez.</li>
          <li>Açık ve koyu tema; mobil öncelikli tasarım.</li>
        </ul>

        <h2 className="pt-4 text-xl font-semibold text-ink">Sınırlar</h2>
        <p>
          Bu site bir sözlüktür; dinî hüküm kaynağı değildir. İsim seçiminde ailenin ve güvenilir din
          âlimlerinin görüşü önemlidir. Bir hata görürseniz düzeltmek isteriz.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/kaynakca/"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-pink/40"
        >
          Kaynakça
        </Link>
        <Link
          href="/"
          className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          İsimlere dön
        </Link>
      </div>
    </div>
  );
}
