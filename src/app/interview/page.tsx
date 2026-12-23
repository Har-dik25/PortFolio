import { Interview } from "@/components/briefing";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Interview mode — Hardik Choudhary",
  "A guided presentation of eight engineering projects.",
  "/interview/",
);
export default function Page() {
  return (
    <div className="shell subpage">
      <h1 className="eyebrow with-line">Interview mode</h1>
      <Interview />
    </div>
  );
}
