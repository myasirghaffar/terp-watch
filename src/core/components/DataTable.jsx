import React, { useEffect, useState } from "react";
import Newsletter from "./NewsLetter";
import SpinnerMini from "./SpinnerMini";
import {Check} from 'lucide-react'
import downIcon from "../../assets/images/downicon.png";

const DataTable = ({ data, loading }) => {
  useEffect(() => {
    const handleClick = (e) => {
      if(e.target.closest('#filter-dropdown') || e.target.closest("#dropdown-button")) return;
        setIsOpen(false)
    };
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const [isOpen, setIsOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");

  const handleSort = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);
    setIsOpen(false);
  };

  const sortedData = data.sort((a, b) => {
    return sortOrder === "asc"
      ? a.strain.localeCompare(b.strain)
      : b.strain.localeCompare(a.strain);
  });

  return (
    <div className="my-14 container px-6 max-w-7xl overflow-hidden">
      <div className="relative w-full flex justify-end">
        {/* Filter Button */}
        <div
          className="flex items-center gap-2 my-2 cursor-pointer relative"
          id="dropdown-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <h2 className="text-[#807E7E] font-nunito font-bold text-[1.5rem]">
            Filter
          </h2>
          <img
            src={downIcon}
            alt="Filter Icon"
            className={`w-5 h-3 transition-transform duration-200 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>

        {/* Filter Dropdown - FIXED POSITIONING */}
        {isOpen && (
          <div className="absolute right-0 overflow-hidden top-full mt-2 w-48 max-w-xs bg-white shadow-lg rounded-md border border-gray-200 animate-fadeIn z-50" id="filter-dropdown">
            <p
              className={`p-3 cursor-pointer flex justify-between items-center ${sortOrder === "asc" ? 'text-white bg-primary' : 'text-gray-700 bg-white hover:bg-gray-100'}`}
              onClick={handleSort}
            >
              <p>
                Sort A-Z
              </p>
              {sortOrder === "asc" && <Check size={16} />}
            </p>
            <div
              className={`p-3 overflow-hidden cursor-pointer flex justify-between items-center ${sortOrder === "desc" ? 'text-white bg-primary' : 'text-gray-700 bg-white hover:bg-gray-100'}`}
              onClick={handleSort}
            >
              <p>Sort Z-A</p>
              {sortOrder === "desc" && <Check size={16} />}
            </div>
          </div>
        )}
      </div>

      {/* Table Section */}
      <div className="w-full inline-block align-middle">
        <div className="overflow-x-auto">
          <div className="overflow-hidden rounded-[1.25rem] min-w-[600px]">
            <table className="w-full bg-gray">
              <thead className="bg-primary text-white text-sm md:text-base">
                <tr className="text-left">
                  <th
                    className="px-4 py-3 md:px-6 md:py-8 font-medium text-center cursor-pointer"
                    onClick={handleSort}
                  >
                    STRAIN {sortOrder === "asc" ? "▲" : "▼"}
                  </th>
                  <th className="px-4 py-3 md:px-6 md:py-8 font-medium text-center">
                    TERPENES
                  </th>
                  <th className="px-4 py-3 md:px-6 md:py-8 font-medium text-center whitespace-nowrap">
                    THC %
                  </th>
                  <th className="px-4 py-3 md:px-6 md:py-8 font-medium text-center">
                    INFORMATION
                  </th>
                </tr>
              </thead>
              {loading? <td colSpan={4} className="text-center p-5" col><SpinnerMini /></td> : sortedData.length === 0 ? <td colSpan={4} className="text-center p-5">No data found</td> :<tbody className="divide-y divide-gray-border divide-solid text-xs md:text-sm">
                {sortedData.map((item) => (
                  <tr key={item.id} className="bg-gray hover:bg-gray-100">
                    <td className="px-4 py-3 md:pr-20 md:py-8 text-primary font-montserrat font-semibold text-[16px] text-center">
                      {item.strain}
                    </td>
                    <td className="px-4 py-3 md:px-6 md:py-6 text-gray-light font-montserrat font-semibold text-[14px] text-center">
                      {item.terpenes}
                    </td>
                    <td className="px-4 py-3 md:px-6 md:py-6 text-gray-light font-montserrat font-semibold text-[14px] text-center">
                      {item.thc}
                    </td>
                    <td className="px-4 py-3 md:px-6 md:py-6 text-gray-light font-montserrat font-semibold text-[14px] text-center">
                      {item.information}
                    </td>
                  </tr>
                ))}
              </tbody>}
            </table>
          </div>
        </div>
      </div>
      <Newsletter />
    </div>
  );
};

export default DataTable;
