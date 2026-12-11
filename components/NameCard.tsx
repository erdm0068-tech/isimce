import Link from "next/link";
import type { NameEntry } from "@/lib/names";
import { GENDER_LABELS, QURAN_LABELS } from "@/lib/names";
import { FavoriteButton } from "@/components/FavoriteButton";

const genderStyles: Record<string, string> = {
  kiz: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  erkek: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  uniseks: "bg-teal/10 text-teal",
};

export function NameCard({ entry }: { entry: NameEntry }) {
  return (
    <div className="card group flex flex-col gap-3 p-4 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <Link
            href={`/isim/${entry.slug}/`}
            className="font-serif text-xl leading-tight text-ink decoration-clay/40 underline-offset-4 group-hover:underline"
          >
            {entry.name}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className={`rounded-full px-2 py-0.5 font-medium ${genderStyles[entry.gender]}`}>
              {GENDER_LABELS[entry.gender]}
            </span>
            <span className="text-muted">{entry.origin}</span>
            <span className="text-muted/50">·</span>
            <span className="text-muted">{entry.letters} harf</span>
          </div>
        </div>
        <FavoriteButton slug={entry.slug} name={entry.name} />
      </div>

      <p className="line-clamp-2 text-sm leading-6 text-muted">{entry.meaning}</p>

      <div className="mt-auto flex items-center gap-1.5 text-[11px] text-muted">
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${
            entry.quran === "geciyor"
              ? "bg-teal"
              : entry.quran === "kok"
                ? "bg-clay"
                : entry.quran === "gecmiyor"
                  ? "bg-muted/40"
                  : "bg-muted/25"
          }`}
          aria-hidden="true"
        />
        {QURAN_LABELS[entry.quran]}
        {entry.quranRef ? <span className="text-muted/70">· {entry.quranRef}</span> : null}
      </div>
    </div>
  );
}
