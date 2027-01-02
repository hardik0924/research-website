export function validateAuthorMetadata(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null
  const clean = (v, max) => typeof v === "string" && v.trim().length > 0 && v.trim().length <= max ? v.trim() : null
  const authorName = clean(input.authorName, 200)
  const institution = clean(input.institution, 250)
  const department = clean(input.department, 200)
  if (!authorName || !institution || !department || input.declaration !== true ||
      !Array.isArray(input.coauthors) || input.coauthors.length > 20) return null
  const coauthors = input.coauthors.map(v => clean(v, 200))
  if (coauthors.some(v => !v)) return null
  return { authorName, institution, department, coauthors, declarationVersion: "1", declaredAt: new Date().toISOString() }
}
