import Link from 'next/link'
import { getPostsByCategory, getAllCategories } from '@/lib/posts.server'
import { BlogCard } from '@/components'

interface CategoryPageProps {
  params: {
    name: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const decodedCategory = decodeURIComponent(params.name)
  const posts = getPostsByCategory(decodedCategory)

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
            Category: {decodedCategory}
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
            <p className="text-gray-600 dark:text-gray-400">
              No posts found in this category.
            </p>
          </div>
        )}

        <hr className="my-12 border-gray-200 dark:border-gray-700" />

        <div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            All Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {getAllCategories().map((category) => (
              <Link key={category} href={`/category/${category}`}>
                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800">
                  {category}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
