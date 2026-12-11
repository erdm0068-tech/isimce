import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "İsimler" },
  { href: "/favoriler/", label: "Favoriler" },
  { href: "/hakkinda/", label: "Hakkında" },
  { href: "/kaynakca/", label: "Kaynakça" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">{site.name}</span>
          <span className="hidden text-[11px] uppercase tracking-[0.16em] text-muted sm:inline">
            isim sözlüğü
          </span>
        </Link>

        <div className="flex min-w-0 items-center gap-1 sm:gap-4">
          <nav aria-label="Ana menü" className="flex items-center gap-0.5 sm:gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full px-1.5 py-1.5 text-[12px] font-medium text-muted transition-colors hover:bg-surface hover:text-ink sm:px-3 sm:text-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
