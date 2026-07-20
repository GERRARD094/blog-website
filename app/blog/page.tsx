import Link from 'next/link'
import { getAllPosts } from '@/lib/posts.server'
import { BlogCard, SearchBar } from '@/components'

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">Blog Posts</h1>
        <p className="mb-8 text-gray-600 dark:text-gray-400">
          Explore articles about technology, design, and more
        </p>

        <SearchBar posts={posts} />

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-gray-600 dark:text-gray-400">No posts found.</p>
          </div>
        )}
      </div>
    </div>
  )
}
