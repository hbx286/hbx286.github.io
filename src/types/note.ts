export interface Note {
  slug: string
  title: string
  date: string
  category: string
  tags: string[]
  summary: string
  relatedSlugs?: string[]
}
