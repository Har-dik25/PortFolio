import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notes } from "@/content/notes";

export function NotesList({ compact = false }: { compact?: boolean }) {
  const Heading = compact ? "h3" : "h2";
  return (
    <ul className="notes-list">
      {(compact ? notes.slice(0, 3) : notes).map((note) => (
        <li key={note.slug}>
          <Link href={"/notes/" + note.slug + "/"}>
            <span className="kicker">{note.topic}</span>
            <div>
              <Heading>{note.title}</Heading>
              {!compact && <p>{note.intro}</p>}
            </div>
            <ArrowUpRight size={21} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
