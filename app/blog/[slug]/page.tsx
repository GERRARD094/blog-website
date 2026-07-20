import Link from 'next/link'
import { getPostBySlug, getAllPosts } from '@/lib/posts.server'
import { CommentSection } from '@/components'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Post not found</h1>
            <Link
              href="/blog"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Back to blog
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Post Header */}
        <header className="mb-8">
          <Link
            href="/blog"
            className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            ← Back to blog
          </Link>

          <h1 className="mb-4 mt-4 text-4xl font-bold text-gray-900 dark:text-white">
            {post.title}
          </h1>

          <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span>By {post.author}</span>
            <span>•</span>
            <time>{post.date}</time>
            <span>•</span>
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {post.category}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag: string) => (
              <Link key={tag} href={`/tag/${tag}`}>
                <span className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                  #{tag}
                </span>
              </Link>
            ))}
          </div>
        </header>

        <hr className="mb-8 border-gray-200 dark:border-gray-700" />

        {/* Post Content */}
        <article className="prose prose-sm max-w-none dark:prose-invert sm:prose-base">
          <div
            dangerouslySetInnerHTML={{ __html: post.html }}
            className="space-y-4 text-gray-700 dark:text-gray-300"
          />
        </article>

        <hr className="my-8 border-gray-200 dark:border-gray-700" />

        {/* Related Posts */}
        <section className="mb-12">
          <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Related Posts</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {getAllPosts()
              .filter((p) => p.category === post.category && p.slug !== post.slug)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                  <div className="rounded-lg border border-gray-200 p-4 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {relatedPost.title}
                    </h4>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </section>

        {/* Comments */}
        <CommentSection postSlug={post.slug} />
      </div>
    </div>
  )
}
