import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmail, ContactForm } from "./contact-actions";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <section id="contact" className="contact-block" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">
              Let’s <br />
              <span>talk</span>
            </h2>
            <p>{profile.availability}.</p>
            <div className="contact-links">
              <div className="email-line">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <CopyEmail email={profile.email} />
              </div>
              <div className="social-links">
                <a href={profile.linkedin}>
                  LinkedIn <ArrowUpRight />
                </a>
                <a href={profile.github}>
                  GitHub <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
          <ContactForm email={profile.email} />
        </section>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} {profile.name}
          </span>
          <div>
            <Link href="/work/">Work</Link>
            <Link href="/dashboard/">Dashboard</Link>
            <Link href="/hire/">For recruiters</Link>
            <Link href="/notes/">Notes</Link>
            <Link href="/resume/">Résumé</Link>
            <a href="#top">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
