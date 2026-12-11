"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "isimce-favoriler";
const EVENT = "isimce-favoriler-degisti";

export function readFavorites(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function writeFavorites(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(Array.from(new Set(list))));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* storage kapalı olabilir */
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  const sync = useCallback(() => {
    setFavorites(readFavorites());
  }, []);

  useEffect(() => {
    sync();
    setReady(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  const toggle = useCallback((slug: string) => {
    const current = readFavorites();
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    writeFavorites(next);
    setFavorites(next);
  }, []);

  return { favorites, ready, toggle };
}

export function FavoriteButton({
  slug,
  name,
  variant = "icon",
}: {
  slug: string;
  name: string;
  variant?: "icon" | "full";
}) {
  const { favorites, ready, toggle } = useFavorites();
  const active = favorites.includes(slug);
  const label = active ? `${name} favorilerden çıkar` : `${name} favorilere ekle`;

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
          active
            ? "border-clay/50 bg-clay/10 text-clay"
            : "border-line bg-surface text-ink hover:border-clay/40"
        }`}
      >
        <HeartIcon filled={active} />
        {active ? "Favorilerde" : "Favorilere ekle"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
        active
          ? "border-clay/50 bg-clay/10 text-clay"
          : "border-line bg-surface text-muted hover:text-clay"
      }`}
    >
      <HeartIcon filled={active && ready} />
    </button>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M12 20s-7.2-4.5-7.2-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.2 3C19.2 15.5 12 20 12 20Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}
