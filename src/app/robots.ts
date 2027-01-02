import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/about", "/aims-scope", "/editorial-board", "/author-guidelines", "/submissions"],
      disallow: [
        "/auth",
        "/dashboard",
        "/admin",
        "/api",
        "/_next",
        "/private",
      ],
    },
    sitemap: "https://researchjournal.example/sitemap.xml",
  }
}
