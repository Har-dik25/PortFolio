import { ProfileLinks } from "@/components/profile-links";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, credentials, achievements } from "@/content/profile";
import { pageMeta } from "@/lib/site";
import Image from "next/image";
import { asset } from "@/lib/site";
import { Journey } from "@/components/journey";
export const metadata = pageMeta(
  "About Hardik Choudhary",
  "Education, experience, technical credentials and coursework behind Hardik’s AI and data projects.",
  "/about/",
);
export default function About() {
  return (
    <div className="shell subpage">
      <header className="page-intro personal-intro">
        <div>
          <span className="eyebrow with-line">About</span>
          <h1>Hi, I’m Hardik.</h1>
          <p>{profile.bio}</p>
          <p>{profile.practice}</p>
          <Link className="text-link" href="/work/">
            Explore my projects <ArrowRight />
          </Link>
          <ProfileLinks showKaggle />
        </div>
        <figure>
          <Image
            priority
            src={asset("/portrait.webp")}
            width={413}
            height={413}
            alt="Hardik Choudhary"
          />
          {profile.availability && (
            <figcaption className="availability">{profile.availability}</figcaption>
          )}
        </figure>
      </header>
      <section className="section ruled detail-row">
        <h2>What I’m learning</h2>
        <div>
          <p>{profile.learning}</p>
          <Link className="text-link" href="/notes/hybrid-search/">
            Read my search notes <ArrowRight />
          </Link>
        </div>
      </section>
      <section id="experience" className="section ruled detail-row">
        <h2>My journey</h2>
        <Journey />
      </section>
      {["Professional credentials", "Courses & workshops", "Virtual job simulations"].map(
        (group) => (
          <section
            className="section ruled detail-row"
            key={group}
            id={group === "Professional credentials" ? "credentials" : undefined}
          >
            <h2>{group}</h2>
            <ul className="record-list">
              {credentials
                .filter((c) => c.group === group)
                .map((c) => (
                  <li key={c.id}>
                    <a href={c.url}>
                      {c.title} <ArrowUpRight size={15} />
                    </a>
                    <span>
                      {c.issuer} · {c.date}
                      {c.url.includes("linkedin.com/posts/") && " · LinkedIn post"}
                    </span>
                  </li>
                ))}
            </ul>
          </section>
        ),
      )}
      <section className="section ruled detail-row">
        <h2 id="achievements">Achievements</h2>
        <ul className="record-list">
          {achievements.map((a) => (
            <li key={a.title}>
              {a.url ? (
                <a href={a.url}>
                  {a.title} <ArrowUpRight size={15} />
                </a>
              ) : (
                a.title
              )}
              <span>{a.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
