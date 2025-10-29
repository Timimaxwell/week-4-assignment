"use client"

import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import LoadingSpinner from "../components/LoadingSpinner"
import ErrorMessage from "../components/ErrorMessage"
import { useApi } from "../hooks/useApi"

export default function PostDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [commentForm, setCommentForm] = useState({ content: "", author: "", email: "" })
  const { loading, error, fetchData } = useApi()

  useEffect(() => {
    loadPost()
    loadComments()
  }, [id])

  const loadPost = async () => {
    const data = await fetchData(`/api/posts/${id}`)
    if (data) {
      setPost(data)
    }
  }

  const loadComments = async () => {
    const data = await fetchData(`/api/comments/post/${id}`)
    if (data) {
      setComments(data)
    }
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    if (!commentForm.content || !commentForm.author || !commentForm.email) {
      alert("Please fill in all fields")
      return
    }

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...commentForm, post: id }),
      })
      const result = await response.json()
      if (result.success) {
        setCommentForm({ content: "", author: "", email: "" })
        loadComments()
      }
    } catch (err) {
      console.error("Error posting comment:", err)
    }
  }

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />
  if (!post) return <ErrorMessage message="Post not found" />

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
        ← Back to Posts
      </Link>

      {post.featuredImage && (
        <img
          src={post.featuredImage || "/placeholder.svg"}
          alt={post.title}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />
      )}

      <div className="mb-6">
        <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
          {post.category?.name || "Uncategorized"}
        </span>
      </div>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

      <div className="flex items-center justify-between text-gray-600 mb-8 pb-8 border-b">
        <div>
          <p>By {post.author}</p>
          <p>{new Date(post.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="flex gap-4">
          <span>{post.views} views</span>
          <Link to={`/edit/${post._id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
            Edit
          </Link>
          <button
            onClick={async () => {
              if (confirm("Are you sure?")) {
                await fetch(`/api/posts/${post._id}`, { method: "DELETE" })
                navigate("/")
              }
            }}
            className="text-red-600 hover:text-red-800 font-semibold"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="prose prose-lg max-w-none mb-12">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>

      <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-6">Comments ({comments.length})</h2>

        <form onSubmit={handleCommentSubmit} className="mb-8 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Leave a Comment</h3>
          <input
            type="text"
            placeholder="Your Name"
            value={commentForm.author}
            onChange={(e) => setCommentForm({ ...commentForm, author: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={commentForm.email}
            onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <textarea
            placeholder="Your Comment"
            value={commentForm.content}
            onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Post Comment
          </button>
        </form>

        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment._id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between mb-2">
                <p className="font-semibold text-gray-900">{comment.author}</p>
                <p className="text-sm text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</p>
              </div>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
