import type { Metadata } from "next";
import { FavoritesList } from "@/components/FavoritesList";
import { names } from "@/lib/names";

export const metadata: Metadata = {
  title: "Favori isimlerim",
  description:
    "Beğendiğiniz bebek isimlerini tek yerde toplayın. Favoriler tarayıcınızda saklanır, cihazınızdan çıkmaz.",
  alternates: { canonical: "/favoriler" },
  robots: { index: false, follow: true },
};

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl text-ink sm:text-4xl">Favori isimlerim</h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-7 text-muted">
        Kalp simgesine dokunduğunuz isimler bu sayfada toplanır. Kayıt gerekmez; liste yalnızca bu
        tarayıcıda tutulur.
      </p>
      <FavoritesList entries={names} />
    </div>
  );
}
