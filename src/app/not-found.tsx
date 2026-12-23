import Link from "next/link";
import { ArrowRight } from "lucide-react";
export const metadata = { title: "Page not found — Hardik Choudhary" };
export default function NotFound() {
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <span className="eyebrow with-line">404</span>
        <h1>Page not found.</h1>
        <p>This address may have changed. You can find the projects in the archive.</p>
        <div className="hero-actions">
          <Link href="/work/" className="primary-action">
            Project archive <ArrowRight />
          </Link>
          <Link href="/" className="text-link">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
