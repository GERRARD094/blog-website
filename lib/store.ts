import { create } from 'zustand'

interface Comment {
  id: string
  author: string
  email: string
  content: string
  date: string
  likes: number
}

interface CommentStore {
  comments: { [postSlug: string]: Comment[] }
  addComment: (postSlug: string, comment: Omit<Comment, 'id' | 'date' | 'likes'>) => void
  getComments: (postSlug: string) => Comment[]
  deleteComment: (postSlug: string, commentId: string) => void
  likeComment: (postSlug: string, commentId: string) => void
}

export const useCommentStore = create<CommentStore>((set, get) => ({
  comments: {
    'welcome-to-my-blog': [
      {
        id: '1',
        author: 'Jane Doe',
        email: 'jane@example.com',
        content: 'Great first post! Looking forward to reading more.',
        date: '2024-01-15',
        likes: 3,
      },
      {
        id: '2',
        author: 'John Smith',
        email: 'john@example.com',
        content: 'Thanks for sharing! This blog looks amazing.',
        date: '2024-01-16',
        likes: 1,
      },
    ],
  },
  addComment: (postSlug, comment) =>
    set((state) => {
      const postComments = state.comments[postSlug] || []
      const newComment: Comment = {
        ...comment,
        id: String(Date.now()),
        date: new Date().toISOString().split('T')[0],
        likes: 0,
      }
      return {
        comments: {
          ...state.comments,
          [postSlug]: [...postComments, newComment],
        },
      }
    }),
  getComments: (postSlug) => {
    const state = get()
    return state.comments[postSlug] || []
  },
  deleteComment: (postSlug, commentId) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [postSlug]: state.comments[postSlug]?.filter((c) => c.id !== commentId) || [],
      },
    })),
  likeComment: (postSlug, commentId) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [postSlug]: state.comments[postSlug]?.map((c) =>
          c.id === commentId ? { ...c, likes: c.likes + 1 } : c
        ) || [],
      },
    })),
}))
