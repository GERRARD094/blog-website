import Link from 'next/link'
import { getPostsByTag, getAllTags } from '@/lib/posts.server'
import { BlogCard } from '@/components'

interface TagPageProps {
  params: {
    name: string
  }
}

export default function TagPage({ params }: TagPageProps) {
  const decodedTag = decodeURIComponent(params.name)
  const posts = getPostsByTag(decodedTag)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Link
          href="/blog"
          className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          ← Back to blog
        </Link>

        <div className="my-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">
            Tag: #{decodedTag}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-gray-600 dark:text-gray-400">No posts found with this tag.</p>
          </div>
        )}

        <hr className="my-12 border-gray-200 dark:border-gray-700" />

        <div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">All Tags</h2>
          <div className="flex flex-wrap gap-2">
            {getAllTags().map((tag) => (
              <Link key={tag} href={`/tag/${tag}`}>
                <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
                  #{tag}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
