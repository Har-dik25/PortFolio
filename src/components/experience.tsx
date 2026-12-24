import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { experience } from "@/content/profile";

export function Experience() {
  return (
    <section id="experience" className="section ruled">
      <div className="section-row" data-reveal>
        <h2>Experience</h2>
      </div>
      {experience.map((item, i) => (
        <details key={item.role} className="evidence" open={!i}>
          <summary>
            <span>00{i + 1}</span>
            <h3>{item.role}</h3>
            <Plus />
          </summary>
          <div className="evidence-info">
            <div>
              <strong>{item.company}</strong>
              <p>{item.period}</p>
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
          </div>
        </details>
      ))}
    </section>
  );
}
