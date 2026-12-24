import Link from "next/link";
import { tracks } from "@/content/portfolio";
export function FocusLinks({ current = "" }: { current?: string }) {
  return (
    <nav className="focus-links" aria-label="Browse by role">
      <Link prefetch={false} aria-current={!current ? "page" : undefined} href="/#projects">
        All work
      </Link>
      {tracks.map((t) => (
        <Link
          prefetch={false}
          aria-current={t.slug === current ? "page" : undefined}
          key={t.slug}
          data-category={t.category}
          href={"/focus/" + t.slug + "/"}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
