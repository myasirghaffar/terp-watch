"use client"

import { useState } from "react"
import { Download, Search, Plus, Edit, Trash2 } from "lucide-react"

const tableData = [
  {
    id: 1,
    strain: "Orange Z",
    terpenes: " ",
    thc: "26.2",
    information: "myrcene, limonene, linalool",
  },
  {
    id: 2,
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, pinene",
  },
  {
    id: 3,
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, humulene",
  },
  {
    id: 4,
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, limonene",
  },
  {
    id: 5,
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
  {
    id: 6,
    strain: "  ",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, limonene",
  },
  {
    id: 7,
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, linalool, humulene",
  },
  {
    id: 8,
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
  {
    id: 9,
    strain: "",
    terpenes: "",
    thc: "",
    information: "carophyllene, limonene, humulene",
  },
  {
    id: 10,
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
  {
    id: 11,
    strain: "",
    terpenes: "",
    thc: "",
    information: "limonene, carophyllene, myrcene",
  },
]

const AdminCuraleaf = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter data based on search term
  const filteredData = tableData.filter(
    (item) =>
      (item.strain && item.strain.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.information && item.information.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  // Handle export to CSV
  const exportToCSV = () => {
    const csvHeader = ["Strain", "Terpenes (%)", "THC (%)", "Information"]
    const csvData = filteredData.map((item) => [item.strain, item.terpenes, item.thc, item.information])

    const csvContent = [csvHeader.join(","), ...csvData.map((row) => row.join(","))].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", "curaleaf_strains.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Mock functions for CRUD operations
  const handleAdd = () => {
    alert("Add new strain functionality would go here")
  }

  const handleEdit = (id) => {
    alert(`Edit strain with ID: ${id}`)
  }

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this strain?")) {
      alert(`Delete strain with ID: ${id}`)
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Curaleaf Flower List</h1>
        <div className="flex gap-3">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download size={18} />
            <span>Export</span>
          </button>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-primary rounded-lg hover:bg-secondary/90 transition-colors"
          >
            <Plus size={18} />
            <span>Add Strain</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 border-b">
          <div className="relative">
            <input
              type="text"
              placeholder="Search strains or terpenes..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Terpenes (%)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  THC (%)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Information
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.strain || <span className="text-gray-400">Not specified</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.terpenes || <span className="text-gray-400">Not specified</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.thc || <span className="text-gray-400">Not specified</span>}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {item.information || <span className="text-gray-400">Not specified</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(item.id)} className="p-1 text-blue-600 hover:text-blue-900">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="p-1 text-red-600 hover:text-red-900">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                    No strains found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-3 flex items-center justify-between border-t">
            <div className="text-sm text-gray-500">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of{" "}
              {filteredData.length} results
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded border text-sm disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-1 rounded border text-sm ${
                    currentPage === page ? "bg-secondary text-primary font-medium" : "hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded border text-sm disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminCuraleaf

