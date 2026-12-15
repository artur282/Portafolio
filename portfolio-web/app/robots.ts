import type { MetadataRoute } from "next";

import { publicPath } from "@/lib/paths";

export const dynamic = "force-static";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/"],
    },
    sitemap: new URL(publicPath("/sitemap.xml"), baseUrl).toString(),
  };
}
