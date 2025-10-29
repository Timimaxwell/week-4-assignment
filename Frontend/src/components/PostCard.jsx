import { Link } from "react-router-dom"

export default function PostCard({ post }) {
  const truncateText = (text, length) => {
    return text.length > length ? text.substring(0, length) + "..." : text
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {post.featuredImage && (
        <img src={post.featuredImage || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
            {post.category?.name || "Uncategorized"}
          </span>
          <span className="text-sm text-gray-500">{post.views} views</span>
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-900">{post.title}</h3>
        <p className="text-gray-600 mb-4">{truncateText(post.excerpt || post.content, 150)}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">By {post.author}</span>
          <Link to={`/post/${post._id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
            Read More →
          </Link>
        </div>
      </div>
    </div>
  )
}
