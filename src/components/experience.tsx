import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/content/profile";

export function Experience() {
  return (
    <section id="experience" className="section ruled">
      <div className="section-row">
        <h2>Experience</h2>
      </div>
      {experience.map((item) => (
        <article className="experience-row" key={item.role}>
          <span className="period">{item.period}</span>
          <div>
            <h3>{item.role}</h3>
            <span className="company">{item.company}</span>
          </div>
          <div>
            <p>{item.work}</p>
            <ul className="tech-list">
              {item.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="internship-links">
              {item.href.startsWith("/") ? (
                <Link className="text-link" href={item.href}>
                  {item.label} <ArrowUpRight />
                </Link>
              ) : (
                <a className="text-link" href={item.href}>
                  {item.label} <ArrowUpRight />
                </a>
              )}
              {item.record && (
                <a className="text-link" href={item.record}>
                  LinkedIn internship post <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
