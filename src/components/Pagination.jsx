import React from "react";

export default function Pagination(props) {
  const { currentPage, pages, handlePageChange } = props;
  return (
    <div className="text-center">
      {pages.length > 1 && (
        <div className="join">
          {pages.map((page) => (
            <button
              key={page}
              className={`join-item btn ${
                page === currentPage && "bg-accent text-base-100"
              }`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
