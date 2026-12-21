// Readonly prevents writes through this type. External JSON would still need validation.
export type Course = Readonly<{ id: string; title: string; summary: string }>

export const courses: readonly Course[] = [
  {
    "id": "html",
    "title": "HTML",
    "summary": "Give a page structure that makes sense with the screen turned off."
  },
  {
    "id": "css",
    "title": "CSS",
    "summary": "Build a card layout that fits a phone and a desktop."
  },
  {
    "id": "react",
    "title": "React",
    "summary": "Keep a list in sync with what someone types."
  }
]
