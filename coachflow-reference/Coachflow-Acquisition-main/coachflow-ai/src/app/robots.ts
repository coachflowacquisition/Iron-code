import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/preview/", "/api/"],
    },
    sitemap: "https://coachflow-a1.vercel.app/sitemap.xml",
  };
}
