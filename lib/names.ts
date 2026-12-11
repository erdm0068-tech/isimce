import kizA from "@/lib/data/kiz-a.json";
import kizB from "@/lib/data/kiz-b.json";
import kizC from "@/lib/data/kiz-c.json";
import erkekA from "@/lib/data/erkek-a.json";
import erkekB from "@/lib/data/erkek-b.json";
import erkekC from "@/lib/data/erkek-c.json";

export type Gender = "kiz" | "erkek" | "uniseks";
export type QuranStatus = "geciyor" | "gecmiyor" | "kok" | "bilinmiyor";

type RawName = {
  name: string;
  gender: string;
  origin: string;
  meaning: string;
  quran: string;
  quranRef?: string;
};

export type NameEntry = {
  name: string;
  slug: string;
  gender: Gender;
  origin: string;
  meaning: string;
  quran: QuranStatus;
  quranRef?: string;
  letters: number;
};

export const GENDER_LABELS: Record<Gender, string> = {
  kiz: "Kız",
  erkek: "Erkek",
  uniseks: "Uniseks",
};

export const QURAN_LABELS: Record<QuranStatus, string> = {
  geciyor: "Kur'an'da geçiyor",
  gecmiyor: "Kur'an'da geçmiyor",
  kok: "Kök olarak geçiyor",
  bilinmiyor: "Bilinmiyor",
};

const TR_MAP: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u",
  é: "e",
};

export function slugify(input: string): string {
  return input
    .replace(/İ/g, "i")
    .replace(/I/g, "ı")
    .toLowerCase()
    .replace(/[çğıöşüâîûé]/g, (c) => TR_MAP[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function countLetters(value: string): number {
  return value.replace(/[^A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû]/g, "").length;
}

const raw = [
  ...kizA,
  ...kizB,
  ...kizC,
  ...erkekA,
  ...erkekB,
  ...erkekC,
] as RawName[];

const seen = new Set<string>();

export const names: NameEntry[] = raw
  .map((item) => {
    const gender: Gender =
      item.gender === "erkek" || item.gender === "uniseks" ? (item.gender as Gender) : "kiz";
    const quran: QuranStatus =
      item.quran === "geciyor" || item.quran === "kok" || item.quran === "bilinmiyor"
        ? (item.quran as QuranStatus)
        : "gecmiyor";
    return {
      name: item.name,
      slug: slugify(item.name),
      gender,
      origin: item.origin,
      meaning: item.meaning,
      quran,
      quranRef: item.quranRef,
      letters: countLetters(item.name),
    } satisfies NameEntry;
  })
  .filter((entry) => {
    if (seen.has(entry.slug)) return false;
    seen.add(entry.slug);
    return true;
  })
  .sort((a, b) => a.name.localeCompare(b.name, "tr"));

export const nameBySlug = new Map(names.map((entry) => [entry.slug, entry]));

export const origins: string[] = Array.from(new Set(names.map((n) => n.origin))).sort((a, b) =>
  a.localeCompare(b, "tr")
);

export const letterCounts: number[] = Array.from(new Set(names.map((n) => n.letters))).sort(
  (a, b) => a - b
);

export const genderCounts = {
  kiz: names.filter((n) => n.gender === "kiz").length,
  erkek: names.filter((n) => n.gender === "erkek").length,
  uniseks: names.filter((n) => n.gender === "uniseks").length,
};

export function getSimilarNames(entry: NameEntry, count = 8): NameEntry[] {
  const firstLetter = entry.name.charAt(0).toLocaleLowerCase("tr");
  return names
    .filter((n) => n.slug !== entry.slug)
    .map((n) => {
      let score = 0;
      if (n.gender === entry.gender) score += 3;
      if (n.origin === entry.origin) score += 2;
      if (n.name.charAt(0).toLocaleLowerCase("tr") === firstLetter) score += 2;
      if (Math.abs(n.letters - entry.letters) <= 1) score += 2;
      if (n.quran === entry.quran) score += 1;
      return { entry: n, score };
    })
    .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name, "tr"))
    .slice(0, count)
    .map((item) => item.entry);
}

export function matchesQuery(entry: NameEntry, query: string): boolean {
  if (!query) return true;
  const q = query.toLocaleLowerCase("tr").trim();
  if (!q) return true;
  const name = entry.name.toLocaleLowerCase("tr");
  const meaning = entry.meaning.toLocaleLowerCase("tr");
  const origin = entry.origin.toLocaleLowerCase("tr");
  return name.includes(q) || meaning.includes(q) || origin.includes(q);
}
