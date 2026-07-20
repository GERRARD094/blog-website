import Link from 'next/link'
import { BlogPostMetadata } from '@/lib/posts'

interface BlogCardProps {
  post: BlogPostMetadata
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
          {post.category}
        </span>
        <time className="text-sm text-gray-500 dark:text-gray-400">{post.date}</time>
      </div>

      <h2 className="mb-2 text-2xl font-bold dark:text-white">
        <Link href={`/blog/${post.slug}`} className="hover:text-blue-600 dark:hover:text-blue-400">
          {post.title}
        </Link>
      </h2>

      <p className="mb-4 text-gray-600 dark:text-gray-300">{post.excerpt}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Link key={tag} href={`/tag/${tag}`}>
            <span className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              #{tag}
            </span>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500 dark:text-gray-400">By {post.author}</span>
        <Link
          href={`/blog/${post.slug}`}
          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Read more →
        </Link>
      </div>
    </article>
  )
}
