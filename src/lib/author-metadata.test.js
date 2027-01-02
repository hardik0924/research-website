import { describe, it, expect } from "vitest"
import { validateAuthorMetadata } from "./author-metadata"
const valid = { authorName: " A ", institution: "University", department: "CS", coauthors: [" B "], declaration: true }
describe("author metadata", () => {
  it("normalizes names and records server declaration", () => {
    expect(validateAuthorMetadata({...valid, declarationVersion:"fake"})).toMatchObject({authorName:"A",coauthors:["B"],declarationVersion:"1"})
  })
  it.each([null, {}, {...valid,declaration:false}, {...valid,coauthors:[""]}, {...valid,department:""}, {...valid,coauthors:Array(21).fill("B")}])("rejects invalid metadata %#", value => {
    expect(validateAuthorMetadata(value)).toBeNull()
  })
})
