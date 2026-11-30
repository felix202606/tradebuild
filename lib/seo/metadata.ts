import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import type { PageDoc } from "@/lib/seo/types";

export function metadataFor(doc: PageDoc): Metadata {
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: doc.path,
      languages: {
        "zh-CN": doc.path,
        "x-default": doc.path,
      },
    },
    openGraph: {
      title: doc.title,
      description: doc.description,
      url: doc.path,
      type: "website",
      locale: "zh_CN",
      siteName: "tradebuild",
    },
    robots: { index: true, follow: true },
  };
}

/** Absolute URL matching Next.js metadata resolution (the homepage origin has no trailing slash). */
export function absolute(path: string) {
  const url = new URL(path, SITE);
  if (url.pathname === "/" && url.search === "" && url.hash === "") return url.origin;
  return url.toString();
}
