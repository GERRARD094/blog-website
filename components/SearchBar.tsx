'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BlogPostMetadata } from '@/lib/posts'

interface SearchBarProps {
  posts?: BlogPostMetadata[]
}

export function SearchBar({ posts = [] }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<BlogPostMetadata[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)

    if (value.trim() && posts.length > 0) {
      const lowerQuery = value.toLowerCase()
      const searchResults = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(lowerQuery) ||
          post.excerpt.toLowerCase().includes(lowerQuery) ||
          post.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
      )
      setResults(searchResults)
      setShowResults(true)
    } else {
      setShowResults(false)
    }
  }

  return (
    <div className="relative mb-8">
      <input
        type="text"
        placeholder="Search posts..."
        value={query}
        onChange={handleSearch}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
      />

      {showResults && (
        <div className="absolute top-full mt-2 w-full rounded-lg border border-gray-300 bg-white shadow-lg dark:border-gray-600 dark:bg-gray-900">
          {results.length > 0 ? (
            <ul>
              {results.map((post) => (
                <li key={post.slug} className="border-b border-gray-200 last:border-b-0 dark:border-gray-700">
                  <Link href={`/blog/${post.slug}`}>
                    <div className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800">
                      <p className="font-semibold dark:text-white">{post.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-2 text-gray-600 dark:text-gray-400">No posts found</p>
          )}
        </div>
      )}
    </div>
  )
}
