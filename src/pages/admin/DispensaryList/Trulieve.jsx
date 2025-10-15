"use client"

import { useState } from "react"
import { Download, Search, Plus, Edit, Trash2 } from "lucide-react"

const tableData = [
  {
    id: 1,
    strain: "PPP (I)",
    terpenes: "2.33",
    thc: "25.4",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 2,
    strain: "Yellow Fin (I)",
    terpenes: "2.24",
    thc: "28.5",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 3,
    strain: "Rattler (S)",
    terpenes: "2.55",
    thc: "29.3",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 4,
    strain: "Blue Fin (H)",
    terpenes: "3.08",
    thc: "25.6",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 5,
    strain: "Khalifa Mints",
    terpenes: "2.92",
    thc: "26.8",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 6,
    strain: "Khalifa Kush",
    terpenes: "3.04",
    thc: "27.8",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 7,
    strain: "Flamingo Kush",
    terpenes: "2.58",
    thc: "26.0",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 8,
    strain: "Guava 2.0 (I)",
    terpenes: "2.92",
    thc: "25.3",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 9,
    strain: "Gushers (I)",
    terpenes: "1.92",
    thc: "24.2",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 10,
    strain: "Biscotti (I)",
    terpenes: "2.27",
    thc: "24.4",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 11,
    strain: "Singapore Sling (H)",
    terpenes: "2.07",
    thc: "31.0",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 12,
    strain: "Earthquake (S)",
    terpenes: "2.75",
    thc: "28.5",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 13,
    strain: "Diesel Dough (I)",
    terpenes: "3.13",
    thc: "27.5",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 14,
    strain: "Sour Grapez",
    terpenes: "2.31",
    thc: "30.0",
    information: "Caryophyllene, myrcene, limonene",
  },
  {
    id: 15,
    strain: "Nitro Dream (H)",
    terpenes: "2.91",
    thc: "27.5",
    information: "Myrcene, limonene, linalool",
  },
  {
    id: 16,
    strain: "Jungle Cake (I)",
    terpenes: "2.95",
    thc: "27.7",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 17,
    strain: "Fruit Gushrs (I)",
    terpenes: "2.22",
    thc: "27.5",
    information: "Limonene, caryophyllene, myrcene",
  },
  {
    id: 18,
    strain: "Gass Mask (I)",
    terpenes: "3.80",
    thc: "30.3",
    information: "Limonene, caryophyllene, linalool",
  },
  {
    id: 19,
    strain: "First Frost (S)",
    terpenes: "2.50",
    thc: "30.9",
    information: "Caryophyllene, myrcene, limonene",
  },
  {
    id: 20,
    strain: "Juicy Jane (H)",
    terpenes: "3.13",
    thc: "27.4",
    information: "Caryophyllene, limonene, myrcene",
  },
  {
    id: 21,
    strain: "Shipwreck (S)",
    terpenes: "2.44",
    thc: "29.0",
    information: "Myrcene, caryophyllene, limonene",
  },
  {
    id: 22,
    strain: "Solomon Grundy (H)",
    terpenes: "2.41",
    thc: "28.8",
    information: "Myrcene, caryophyllene, limonene",
  },
  {
    id: 23,
    strain: "Sour OG Chem (H)",
    terpenes: "2.71",
    thc: "32.3",
    information: "Limonene, caryophyllene, myrcene",
  },
  {
    id: 24,
    strain: "Space Age Cake (I)",
    terpenes: "4.91",
    thc: "26.5",
    information: "Caryophyllene, limonene, linalool",
  },
  {
    id: 25,
    strain: "First Coast Kush (I)",
    terpenes: "3.49",
    thc: "26.7",
    information: "myrcene, limonene, carophyllene",
  },
  {
    id: 26,
    strain: "Angel Cake (H)",
    terpenes: "3.57",
    thc: "22.0",
    information: "carophyllene, limonene, linalool",
  },
  {
    id: 27,
    strain: "Space Coast Cake (I)",
    terpenes: "2.49",
    thc: "29.9",
    information: "carophyllene, limonene, linalool",
  },
]

const AdminTrulieve = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter data based on search term
  const filteredData = tableData.filter(
    (item) =>
      item.strain.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.information.toLowerCase().includes(searchTerm.toLowerCase()),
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
    link.setAttribute("download", "trulieve_strains.csv")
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
        <h1 className="text-2xl font-bold">Trulieve Flower List</h1>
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.strain}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.terpenes}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.thc}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{item.information}</td>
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

export default AdminTrulieve

