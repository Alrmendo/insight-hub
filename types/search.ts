import type { DocumentFilter } from "./documents"

export interface SearchQuery {
  id: string
  query: string
  filters: DocumentFilter
  timestamp: string
  resultCount: number
  name?: string
}

export interface SearchSuggestion {
  id: string
  text: string
  type: "query" | "tag" | "category" | "author"
  count: number
}

export interface SearchAnalytics {
  totalSearches: number
  popularQueries: string[]
  popularTags: string[]
  searchTrends: {
    date: string
    count: number
  }[]
}
