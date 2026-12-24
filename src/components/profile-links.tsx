import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";

export function ProfileLinks({ showKaggle = false }: { showKaggle?: boolean }) {
  return (
    <div className="profile-links">
      <a href={profile.github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={profile.linkedin}>
        LinkedIn <ArrowUpRight />
      </a>
      {showKaggle && (
        <a href={profile.kaggle}>
          Kaggle <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

export function RecentStudies() {
  return (
    <section className="recent-studies" aria-label="Recent case studies">
      <Link prefetch={false} data-category="data" href="/work/zippto-night-owl/#demo">
        <span className="kicker">Data analytics · Zippto Night Owl</span>
        <h3>Did free delivery pay off?</h3>
        <p>
          In an eight-week experiment, free delivery increased night orders by 14.9% but cut
          contribution margin by ₹12.48 per assigned user.
        </p>
        <span className="text-link">
          Explore all eight weeks <ArrowRight />
        </span>
      </Link>
      <Link prefetch={false} data-category="ai" href="/work/appointment-attendance/#demo">
        <span className="kicker">Applied AI · Appointment attendance</span>
        <h3>How many flags were false alarms?</h3>
        <p>
          Across 16,579 appointments in Brazil, the model flagged 82% of missed visits. It also
          flagged 6,428 appointments that people attended.
        </p>
        <span className="text-link">
          Compare recall and precision <ArrowRight />
        </span>
      </Link>
    </section>
  );
}
