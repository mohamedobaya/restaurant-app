import React from "react";
import Menu from "../components/Menu";
import Search from "../components/Search";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";

export default function Home(props) {
  const {
    isLoading,
    menuData,
    categories,
    currentPage,
    pages,
    handlePageChange,
    handleAddToCart,
    handleSelectedCategory,
    handleSearch,
  } = props;

  if (isLoading)
    return (
      <div className="flex justify-center h-[80vh]">
        <span className="loading loading-ring loading-xl"></span>
      </div>
    );

  return (
    <div className="m-10 text-5xl">
      <Search handleSearch={handleSearch} />
      <Filter
        categories={categories}
        handleSelectedCategory={handleSelectedCategory}
      />
      <Menu menuData={menuData} handleAddToCart={handleAddToCart} />
      <Pagination
        currentPage={currentPage}
        pages={pages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
