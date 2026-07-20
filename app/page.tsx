import Link from 'next/link'
import { getAllPosts } from '@/lib/posts.server'
import { BlogCard } from '@/components'

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <h1 className="mb-4 text-5xl font-bold text-gray-900 dark:text-white">
            Welcome to MyBlog
          </h1>
          <p className="mb-8 text-xl text-gray-600 dark:text-gray-300">
            A modern blog built with Next.js, React, and Tailwind CSS
          </p>
          <Link
            href="/blog"
            className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800"
          >
            Read Blog Posts
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
          Latest Posts
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            View all posts →
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
          Features
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="mb-2 text-2xl">📝</p>
            <h3 className="mb-2 font-bold text-gray-900 dark:text-white">Markdown Support</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Write posts in Markdown for easy formatting and readability
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="mb-2 text-2xl">🌙</p>
            <h3 className="mb-2 font-bold text-gray-900 dark:text-white">Dark Mode</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Automatically switch between light and dark themes
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="mb-2 text-2xl">💬</p>
            <h3 className="mb-2 font-bold text-gray-900 dark:text-white">Comments</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Engage with readers through comment sections
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="mb-2 text-2xl">🔍</p>
            <h3 className="mb-2 font-bold text-gray-900 dark:text-white">Search</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Easily find posts by title, tags, or content
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="mb-2 text-2xl">📂</p>
            <h3 className="mb-2 font-bold text-gray-900 dark:text-white">Categories</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Organize posts by category for better navigation
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="mb-2 text-2xl">⚡</p>
            <h3 className="mb-2 font-bold text-gray-900 dark:text-white">Fast & SEO</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Optimized for performance and search engines
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
