import { copyFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

// Next 16.4 on Windows can export a nested segment path for a URL that
// uses dots. Supply the filename the Next router requests on static hosts.
for (const file of readdirSync("out", { recursive: true })) {
  if (!file.endsWith(".txt")) continue;
  const parts = file.split(sep);
  const segment = parts.findIndex((part) => part.startsWith("__next."));
  if (segment < 0 || segment === parts.length - 1) continue;
  const destination = join("out", ...parts.slice(0, segment), parts.slice(segment).join("."));
  copyFileSync(join("out", file), destination);
}
