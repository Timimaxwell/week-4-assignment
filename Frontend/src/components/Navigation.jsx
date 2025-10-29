"use client"

import { Link } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

export default function Navigation() {
  const { user, logout } = useAuth()

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          BlogHub
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="text-gray-700 hover:text-blue-600 transition">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/create" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                New Post
              </Link>
              <div className="flex items-center gap-4">
                <span className="text-gray-700">Welcome, {user.username}</span>
                <button onClick={logout} className="text-gray-700 hover:text-red-600 transition font-semibold">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600 transition">
                Login
              </Link>
              <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
