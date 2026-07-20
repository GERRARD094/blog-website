'use client'

import { useState } from 'react'
import { useCommentStore } from '@/lib/store'

interface CommentSectionProps {
  postSlug: string
}

export function CommentSection({ postSlug }: CommentSectionProps) {
  const { comments, addComment, likeComment } = useCommentStore()
  const [author, setAuthor] = useState('')
  const [email, setEmail] = useState('')
  const [content, setContent] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const postComments = comments[postSlug] || []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!author || !email || !content) {
      alert('Please fill in all fields')
      return
    }

    addComment(postSlug, { author, email, content })
    setAuthor('')
    setEmail('')
    setContent('')
    setSubmitted(true)

    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="mt-12 rounded-lg border border-gray-200 bg-gray-50 p-8 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-6 text-2xl font-bold dark:text-white">Comments</h3>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-8 space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="Your name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <textarea
          placeholder="Your comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          rows={4}
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800"
        >
          Post Comment
        </button>

        {submitted && <p className="text-green-600 dark:text-green-400">Comment posted successfully!</p>}
      </form>

      <div className="border-t border-gray-300 pt-6 dark:border-gray-700">
        {postComments.length > 0 ? (
          <div className="space-y-6">
            {postComments.map((comment) => (
              <div key={comment.id} className="rounded-lg bg-white p-4 dark:bg-gray-700">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-semibold dark:text-white">{comment.author}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{comment.date}</p>
                  </div>
                  <button
                    onClick={() => likeComment(postSlug, comment.id)}
                    className="text-sm text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
                  >
                    ❤️ {comment.likes}
                  </button>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-400">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </section>
  )
}
