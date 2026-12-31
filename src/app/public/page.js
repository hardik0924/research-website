/* eslint-disable react-hooks/rules-of-hook */
"use client"

import { useState } from "react"

export default function PublicPages() {
  const [section, setSection] = useState("home")

  const pages = {
    home: "Home",
    about: "About",
    aims_scope: "Aims & Scope",
    editorial_board: "Editorial Board",
    author_guidelines: "Author Guidelines",
    publication_ethics: "Publication Ethics",
    peer_review_policy: "Peer Review Policy",
    publication_charges: "Publication Charges",
    current_issue: "Current Issue",
    archives: "Archives",
    search: "Search",
    contact: "Contact",
    privacy_policy: "Privacy Policy",
    terms: "Terms"
  }

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Public Website Information Architecture</h1>
      <p>Section: {pages[section]}</p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div
          onClick={() => setSection("home")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'home' ? 'bg-blue-100' : ''}"
        >
          Home
        </div>
        <div
          onClick={() => setSection("about")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'about' ? 'bg-blue-100' : ''}"
        >
          About
        </div>
        <div
          onClick={() => setSection("aims_scope")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'aims_scope' ? 'bg-blue-100' : ''}"
        >
          Aims & Scope
        </div>
        <div
          onClick={() => setSection("editorial_board")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'editorial_board' ? 'bg-blue-100' : ''}"
        >
          Editorial Board
        </div>
        <div
          onClick={() => setSection("author_guidelines")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'author_guidelines' ? 'bg-blue-100' : ''}"
        >
          Author Guidelines
        </div>
        <div
          onClick={() => setSection("publication_ethics")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'publication_ethics' ? 'bg-blue-100' : ''}"
        >
          Publication Ethics
        </div>
        <div
          onClick={() => setSection("peer_review_policy")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'peer_review_policy' ? 'bg-blue-100' : ''}"
        >
          Peer Review Policy
        </div>
        <div
          onClick={() => setSection("publication_charges")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'publication_charges' ? 'bg-blue-100' : ''}"
        >
          Publication Charges
        </div>
        <div
          onClick={() => setSection("current_issue")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'current_issue' ? 'bg-blue-100' : ''}"
        >
          Current Issue
        </div>
        <div
          onClick={() => setSection("archives")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'archives' ? 'bg-blue-100' : ''}"
        >
          Archives
        </div>
        <div
          onClick={() => setSection("search")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'search' ? 'bg-blue-100' : ''}"
        >
          Search
        </div>
        <div
          onClick={() => setSection("contact")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'contact' ? 'bg-blue-100' : ''}"
        >
          Contact
        </div>
        <div
          onClick={() => setSection("privacy_policy")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'privacy_policy' ? 'bg-blue-100' : ''}"
        >
          Privacy Policy
        </div>
        <div
          onClick={() => setSection("terms")}
          className="p-4 border rounded hover:bg-blue-100 cursor-pointer {section === 'terms' ? 'bg-blue-100' : ''}"
        >
          Terms
        </div>
      </div>
    </div>
  )
}
