export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">BlogHub</h1>
          <p className="text-xl text-gray-600">A Complete MERN Stack Blog Application</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Structure</h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Backend:</strong> Express.js + MongoDB + Node.js (CommonJS)
              </p>
              <p>
                <strong>Frontend:</strong> React + Vite + Tailwind CSS v4
              </p>
              <p>
                <strong>Authentication:</strong> JWT + bcryptjs
              </p>
              <p>
                <strong>Database:</strong> MongoDB with Mongoose ODM
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Features</h2>
            <ul className="space-y-2 text-gray-700">
              <li>✓ User Authentication (Register/Login)</li>
              <li>✓ Create, Read, Update, Delete Posts</li>
              <li>✓ Category Management</li>
              <li>✓ Comments System</li>
              <li>✓ Search & Filtering</li>
              <li>✓ Pagination</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Getting Started</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">1. Install Dependencies</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <p>cd server && npm install</p>
                <p>cd ../client && npm install</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">2. Setup Environment Variables</h3>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Server (.env):</strong>
                </p>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm mb-4">
                  <p>MONGODB_URI=mongodb://localhost:27017/blog-app</p>
                  <p>PORT=5000</p>
                  <p>JWT_SECRET=your-secret-key</p>
                </div>
                <p className="text-gray-700 mb-2">
                  <strong>Client (.env):</strong>
                </p>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm">
                  <p>VITE_API_URL=http://localhost:5000</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">3. Start Development Servers</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <p className="mb-2"># Terminal 1 - Backend</p>
                <p className="mb-4">cd server && npm run dev</p>
                <p className="mb-2"># Terminal 2 - Frontend</p>
                <p>cd client && npm run dev</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">4. Access the Application</h3>
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <p className="text-gray-700">
                  Frontend: <span className="font-mono text-blue-600">http://localhost:5173</span>
                </p>
                <p className="text-gray-700">
                  Backend: <span className="font-mono text-blue-600">http://localhost:5000</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">API Endpoints</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-gray-900">Authentication</h3>
              <p className="text-gray-600 text-sm">POST /api/auth/register - Register new user</p>
              <p className="text-gray-600 text-sm">POST /api/auth/login - Login user</p>
              <p className="text-gray-600 text-sm">GET /api/auth/me - Get current user</p>
            </div>

            <div className="border-l-4 border-green-600 pl-4">
              <h3 className="font-semibold text-gray-900">Posts</h3>
              <p className="text-gray-600 text-sm">GET /api/posts - Get all posts (with pagination & search)</p>
              <p className="text-gray-600 text-sm">GET /api/posts/:id - Get single post</p>
              <p className="text-gray-600 text-sm">POST /api/posts - Create post</p>
              <p className="text-gray-600 text-sm">PUT /api/posts/:id - Update post</p>
              <p className="text-gray-600 text-sm">DELETE /api/posts/:id - Delete post</p>
            </div>

            <div className="border-l-4 border-purple-600 pl-4">
              <h3 className="font-semibold text-gray-900">Categories</h3>
              <p className="text-gray-600 text-sm">GET /api/categories - Get all categories</p>
              <p className="text-gray-600 text-sm">POST /api/categories - Create category</p>
            </div>

            <div className="border-l-4 border-orange-600 pl-4">
              <h3 className="font-semibold text-gray-900">Comments</h3>
              <p className="text-gray-600 text-sm">GET /api/comments/post/:postId - Get post comments</p>
              <p className="text-gray-600 text-sm">POST /api/comments - Create comment</p>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Files</h2>
          <p className="text-gray-700 mb-4">
            All project files are organized in the following structure:
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <pre>{`week-4-project/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
└── README.md`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
