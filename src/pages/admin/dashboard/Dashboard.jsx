import { Link } from "react-router-dom"
import { FileText, Users, Clock, TrendingUp, PlusCircle } from "lucide-react"

const Dashboard = () => {
  // Sample data for recent updates
  const recentUpdates = [
    {
      title: "State Management in Modern React Applications",
      author: "Sarah Williams",
      date: "Jun 19, 2023",
      tags: ["React", "State Management"],
    },
    {
      title: "Building RESTful APIs with Node.js",
      author: "Alex Johnson",
      date: "Jun 10, 2023",
      tags: ["Node.js", "API"],
    },
    {
      title: "Mastering Tailwind CSS",
      author: "John Doe",
      date: "Jun 3, 2023",
      tags: ["CSS", "Tailwind"],
    },
  ]

  // Popular tags data
  const popularTags = ["React", "TypeScript", "Frontend", "CSS", "Tailwind"]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link
          to="/dashboard/create/blog"
          className="bg-secondary hover:bg-secondary-light text-gray-800 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <PlusCircle size={18} />
          Create Blog
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Blogs */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 relative">
          <div className="absolute top-4 right-4 bg-blue-100 p-2 rounded-lg">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <div className="pr-12">
            <h3 className="text-xs font-medium text-gray-500">Total Blogs</h3>
            <div className="mt-1">
              <span className="text-xl font-semibold">4</span>
              <p className="text-xs text-gray-500 mt-0.5">Published blog posts</p>
            </div>
          </div>
        </div>

        {/* Authors */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 relative">
          <div className="absolute top-4 right-4 bg-purple-100 p-2 rounded-lg">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div className="pr-12">
            <h3 className="text-xs font-medium text-gray-500">Authors</h3>
            <div className="mt-1">
              <span className="text-xl font-semibold">4</span>
              <p className="text-xs text-gray-500 mt-0.5">Contributing authors</p>
            </div>
          </div>
        </div>

        {/* Latest Update */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 relative">
          <div className="absolute top-4 right-4 bg-green-100 p-2 rounded-lg">
            <Clock className="w-5 h-5 text-green-600" />
          </div>
          <div className="pr-12">
            <h3 className="text-xs font-medium text-gray-500">Latest Update</h3>
            <div className="mt-1">
              <span className="text-xl font-semibold">Jun 19, 2023</span>
              <p className="text-xs text-gray-500 mt-0.5">Last content update</p>
            </div>
          </div>
        </div>

        {/* Popular Tags */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 relative">
          <div className="absolute top-4 right-4 bg-yellow-100 p-2 rounded-lg">
            <TrendingUp className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="pr-12">
            <h3 className="text-xs font-medium text-gray-500">Popular Tags</h3>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {popularTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">Most used categories</p>
          </div>
        </div>
      </div>

      {/* Recent Updates Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6">
          <h2 className="text-lg font-semibold">Recent Updates</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-y border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentUpdates.map((update, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{update.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{update.author}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{update.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex gap-2">
                      {update.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tag}
                        </span>
                      ))}
                      {index === 0 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +1
                        </span>
                      )}
                      {index === 1 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +1
                        </span>
                      )}
                      {index === 2 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +1
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

