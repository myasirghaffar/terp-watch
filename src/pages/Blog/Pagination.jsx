import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null; // Hide pagination if only 1 page

  return (
    <div className="flex justify-center mt-6 space-x-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 flex items-center justify-center rounded-lg text-lg font-semibold transition-all ${
            currentPage === page
              ? "bg-white shadow-lg text-green-900"
              : "text-green-900"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
