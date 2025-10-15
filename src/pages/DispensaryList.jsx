"use client"

import { useState, useEffect } from "react"
import { Search, ExternalLink } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { fetchDispensaryList } from "../store/dispensarySlice"
import SpinnerMini from "../core/components/SpinnerMini"
import DataTable from "../core/components/DataTable"
import HeroSection from "../core/components/HeroSection"

const DispensaryList = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const { dispensaryList, loading } = useSelector((state) => state.dispensaryList)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (dispensaryList.length === 0) {
      dispatch(fetchDispensaryList())
    }
  }, [dispatch, dispensaryList.length])

  // Filter data based on search term
  const filteredData = dispensaryList.filter(
    (item) =>
      (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.url && item.url.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  const openUrl = (url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const navigateToDispensary = (dispensaryId) => {
    navigate(`/user-dispensary/${dispensaryId}`)
  }


  return (
    <>
      <HeroSection
        title={'Dispensaries List'}
        desc={'Click on the Dispensary for Menu and Terpene Information'}
        breadCrumTitle={"Dispensaries List"}
        leftBreadCrumTitle={"Dispensary List"}
      />

      <div className="my-14 container px-6 max-w-7xl overflow-hidden">
        <div className="relative w-full flex justify-end">
          {/* Search Input */}
          <div className="flex items-center gap-2 my-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search dispensaries..."
                className="w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                value={searchTerm}
                onChange={handleSearch}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="w-full inline-block align-middle">
          <div className="overflow-x-auto">
            <div className="overflow-hidden rounded-[1.25rem] min-w-[600px]">
              <table className="w-full bg-gray">
                <thead className="bg-primary text-white text-sm md:text-base">
                  <tr className="text-left">
                    <th className="px-4 py-3 md:px-6 md:py-8 font-medium text-center">
                      DISPENSARY NAME
                    </th>
                    <th className="px-4 py-3 md:px-6 md:py-8 font-medium text-center">
                      WEBSITE
                    </th>
                    {/* <th className="px-4 py-3 md:px-6 md:py-8 font-medium text-center">
                      ACTIONS
                    </th> */}
                  </tr>
                </thead>
                {loading ? (
                  <tbody>
                    <tr>
                      <td colSpan={3} className="text-center p-5">
                        <SpinnerMini />
                      </td>
                    </tr>
                  </tbody>
                ) : filteredData.length === 0 ? (
                  <tbody>
                    <tr>
                      <td colSpan={3} className="text-center p-5 text-gray-500">
                        {searchTerm ? "No dispensaries found matching your search" : "No dispensaries available"}
                      </td>
                    </tr>
                  </tbody>
                ) : (
                  <tbody className="divide-y divide-gray-border divide-solid text-xs md:text-sm">
                    {filteredData.map((item) => (
                                             <tr key={item._id || item.id} className="bg-gray hover:bg-gray-100">
                         <td className="px-4 py-3 md:pr-20 md:py-8 text-primary font-montserrat font-semibold text-[16px] text-center">
                           <button
                             onClick={() => navigateToDispensary(item._id || item.id)}
                             className="hover:text-blue-600 hover:underline transition-colors cursor-pointer"
                             title="Click to view dispensary details"
                           >
                             {item.name || <span className="text-gray-400">Not specified</span>}
                           </button>
                         </td>
                        <td className="px-4 py-3 md:px-6 md:py-6 text-gray-light font-montserrat font-semibold text-[14px] text-center">
                          {item.url ? (
                            <div className="flex items-center justify-center gap-2">
                              <span className="text-blue-600 truncate max-w-xs">
                                {item.url}
                              </span>
                              <button
                                onClick={() => openUrl(item.url)}
                                className="p-1 text-blue-600 hover:text-blue-900 transition-colors"
                                title="Open link"
                              >
                                <ExternalLink size={16} />
                              </button>
                            </div>
                          ) : (
                            <span className="text-gray-400">No URL provided</span>
                          )}
                        </td>
                        {/* <td className="px-4 py-3 md:px-6 md:py-6 text-gray-light font-montserrat font-semibold text-[14px] text-center">
                          {item.url && (
                            <button
                              onClick={() => openUrl(item.url)}
                              className="inline-flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:text-blue-900 border border-blue-600 rounded hover:bg-blue-50 transition-colors"
                            >
                              <ExternalLink size={14} />
                              Visit
                            </button>
                          )}
                        </td> */}
                      </tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default DispensaryList 