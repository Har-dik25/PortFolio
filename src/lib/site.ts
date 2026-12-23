import type { Metadata } from "next";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://har-dik25.github.io";
export const asset = (path: string) => basePath + path;
export const siteUrl = (path: string) => new URL(asset(path), origin).href;

export function pageMeta(
  title: string,
  description: string,
  path: string,
  image = "home",
): Metadata {
  const imageUrl = siteUrl("/social/" + image + ".png");
  return {
    title,
    description,
    alternates: { canonical: siteUrl(path) },
    openGraph: {
      type: "website",
      title,
      description,
      url: siteUrl(path),
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [imageUrl] },
  };
}
