"use client";

import { useMemo, useState } from "react";
import { NameCard } from "@/components/NameCard";
import type { NameEntry } from "@/lib/names";
import { matchesQuery } from "@/lib/names";

const PAGE = 24;

export function Explorer({
  entries,
  origins,
  letterCounts,
}: {
  entries: NameEntry[];
  origins: string[];
  letterCounts: number[];
}) {
  const [query, setQuery] = useState("");
  const [gender, setGender] = useState("hepsi");
  const [origin, setOrigin] = useState("hepsi");
  const [quran, setQuran] = useState("hepsi");
  const [letters, setLetters] = useState("hepsi");
  const [limit, setLimit] = useState(PAGE);

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      if (gender !== "hepsi" && entry.gender !== gender) return false;
      if (origin !== "hepsi" && entry.origin !== origin) return false;
      if (quran !== "hepsi" && entry.quran !== quran) return false;
      if (letters !== "hepsi" && entry.letters !== Number(letters)) return false;
      return matchesQuery(entry, query);
    });
  }, [entries, gender, origin, quran, letters, query]);

  const visible = filtered.slice(0, limit);
  const isFiltered =
    query !== "" || gender !== "hepsi" || origin !== "hepsi" || quran !== "hepsi" || letters !== "hepsi";

  function update<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setLimit(PAGE);
    };
  }

  function reset() {
    setQuery("");
    setGender("hepsi");
    setOrigin("hepsi");
    setQuran("hepsi");
    setLetters("hepsi");
    setLimit(PAGE);
  }

  return (
    <section id="isimler" aria-labelledby="isimler-baslik" className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="card p-4 sm:p-6">
        <h2 id="isimler-baslik" className="text-xl font-semibold text-ink sm:text-2xl">
          İsim arayın
        </h2>
        <p className="mt-1 text-sm text-muted">
          İsmin kendisinde, anlamında veya kökeninde arayabilirsiniz. Sonuçlar yazarken anında gelir.
        </p>

        <div className="mt-4">
          <label htmlFor="arama" className="sr-only">
            İsim ara
          </label>
          <div className="relative">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4 4" strokeLinecap="round" />
            </svg>
            <input
              id="arama"
              type="search"
              inputMode="search"
              autoComplete="off"
              value={query}
              onChange={(event) => update(setQuery)(event.target.value)}
              placeholder="Örn. Elif, deniz, ışık, Arapça…"
              className="field py-3 pl-10 text-base"
            />
            {query ? (
              <button
                type="button"
                onClick={() => update(setQuery)("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-xs text-muted hover:text-ink"
              >
                Temizle
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <label className="flex flex-col gap-1 text-[11px] font-medium uppercase tracking-wide text-muted">
            Cinsiyet
            <select
              value={gender}
              onChange={(event) => update(setGender)(event.target.value)}
              className="field text-sm normal-case tracking-normal"
            >
              <option value="hepsi">Tümü</option>
              <option value="kiz">Kız</option>
              <option value="erkek">Erkek</option>
              <option value="uniseks">Uniseks</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-[11px] font-medium uppercase tracking-wide text-muted">
            Köken
            <select
              value={origin}
              onChange={(event) => update(setOrigin)(event.target.value)}
              className="field text-sm normal-case tracking-normal"
            >
              <option value="hepsi">Tümü</option>
              {origins.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-[11px] font-medium uppercase tracking-wide text-muted">
            Kur'an
            <select
              value={quran}
              onChange={(event) => update(setQuran)(event.target.value)}
              className="field text-sm normal-case tracking-normal"
            >
              <option value="hepsi">Tümü</option>
              <option value="geciyor">Geçiyor</option>
              <option value="kok">Kök olarak geçiyor</option>
              <option value="gecmiyor">Geçmiyor</option>
              <option value="bilinmiyor">Bilinmiyor</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-[11px] font-medium uppercase tracking-wide text-muted">
            Harf sayısı
            <select
              value={letters}
              onChange={(event) => update(setLetters)(event.target.value)}
              className="field text-sm normal-case tracking-normal"
            >
              <option value="hepsi">Tümü</option>
              {letterCounts.map((count) => (
                <option key={count} value={String(count)}>
                  {count} harf
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="text-muted" aria-live="polite">
            <span className="font-semibold text-ink">{filtered.length}</span> isim bulundu
            {isFiltered ? " (filtreli)" : ""}
          </p>
          {isFiltered ? (
            <button type="button" onClick={reset} className="chip chip-on">
              Filtreleri temizle
            </button>
          ) : null}
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((entry) => (
            <NameCard key={entry.slug} entry={entry} />
          ))}
        </div>
      ) : (
        <div className="card mt-6 p-10 text-center">
          <p className="font-serif text-lg text-ink">Bu filtrelerle isim bulunamadı.</p>
          <p className="mt-1 text-sm text-muted">Aramayı kısaltmayı veya filtreleri temizlemeyi deneyin.</p>
          <button type="button" onClick={reset} className="chip mt-4">
            Filtreleri temizle
          </button>
        </div>
      )}

      {filtered.length > visible.length ? (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((value) => value + PAGE)}
            className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink shadow-soft transition-colors hover:border-clay/40"
          >
            Daha fazla göster ({filtered.length - visible.length} isim)
          </button>
        </div>
      ) : null}
    </section>
  );
}
