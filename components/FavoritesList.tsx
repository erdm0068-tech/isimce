"use client";

import Link from "next/link";
import { NameCard } from "@/components/NameCard";
import { useFavorites } from "@/components/FavoriteButton";
import type { NameEntry } from "@/lib/names";

export function FavoritesList({ entries }: { entries: NameEntry[] }) {
  const { favorites, ready } = useFavorites();
  const bySlug = new Map(entries.map((entry) => [entry.slug, entry]));
  const selected = favorites
    .map((slug) => bySlug.get(slug))
    .filter((entry): entry is NameEntry => Boolean(entry));

  if (!ready) {
    return <p className="mt-6 text-sm text-muted">Favoriler yükleniyor…</p>;
  }

  if (selected.length === 0) {
    return (
      <div className="card mt-6 p-8 text-center sm:p-12">
        <p className="font-serif text-xl text-ink">Henüz favori isminiz yok.</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          İsim kartlarındaki kalp simgesine dokunun. Seçtiğiniz isimler yalnızca bu tarayıcıda, yani
          kendi cihazınızda saklanır.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-pink/40"
        >
          İsimlere göz at
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mt-2 text-sm text-muted">
        <span className="font-semibold text-ink">{selected.length}</span> favori isim. Liste bu tarayıcıda
        saklanır.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {selected.map((entry) => (
          <NameCard key={entry.slug} entry={entry} />
        ))}
      </div>
    </>
  );
}
