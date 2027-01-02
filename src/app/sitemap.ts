import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://researchjournal.example"

  const publicPages = [
    "",
    "/about",
    "/aims-scope",
    "/editorial-board",
    "/author-guidelines",
    "/submissions",
  ]

  return publicPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }))
}
