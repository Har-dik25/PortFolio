import Image from "next/image";
import { asset } from "@/lib/site";
import { projectCoverPath, type Project } from "@/content/projects";

export function ProjectMedia({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const media = project.preview;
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

type CoverPlacement = "featured" | "catalog" | "study";

const sizes: Record<CoverPlacement, string> = {
  featured: "(max-width: 700px) 88vw, (max-width: 2200px) 44vw, 872px",
  catalog: "(max-width: 700px) 90vw, (max-width: 940px) 44vw, (max-width: 1350px) 30vw, 388px",
  study: "(max-width: 840px) 90vw, (max-width: 1350px) 42vw, 540px",
};

export function ProjectCover({
  project,
  placement = "catalog",
}: {
  project: Project;
  placement?: CoverPlacement;
}) {
  const large = asset(projectCoverPath(project.slug));
  const small = asset(projectCoverPath(project.slug, true));
  return (
    <picture className="project-cover">
      <source
        type="image/webp"
        srcSet={small + " 720w, " + large + " 1320w"}
        sizes={sizes[placement]}
      />
      <Image
        src={large}
        width={1320}
        height={880}
        alt={project.coverAlt}
        loading={placement === "study" ? "eager" : "lazy"}
      />
    </picture>
  );
}
