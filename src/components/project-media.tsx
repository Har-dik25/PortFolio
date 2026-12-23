import Image from "next/image";
import { asset } from "@/lib/site";
import type { Project } from "@/content/projects";

export function ProjectMedia({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const media = project.cover;
  if (!media) return null;
  return (
    <picture className={compact && media.src.endsWith(".webp") ? "screen-frame" : undefined}>
      {media.small && (
        <source
          srcSet={`${asset(media.small)} 720w, ${asset(media.src)} 1440w`}
          sizes={
            compact
              ? "(max-width: 700px) 90vw, (max-width: 1250px) 45vw, 560px"
              : "(max-width: 1000px) 90vw, 960px"
          }
        />
      )}
      <Image
        className="project-image"
        src={asset(media.src)}
        width={media.width}
        height={media.height}
        alt={media.alt}
      />
    </picture>
  );
}
