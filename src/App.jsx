import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import About from "./pages/About";
import AboutCompany from "./pages/AboutCompany";
import AboutPeople from "./pages/AboutPeople";
import NotFound from "./pages/NotFound";
import Game from "./components/Game";
import { numToArray } from "./utils/helperFunctions";
import axios from "axios";
import Admin from "./pages/Admin";

const url = "http://localhost:3000";

function App() {
  // ----------------------------------- States -----------------------------------
  const [cartData, setCartData] = useState([]);
  const [menuData, setMenuData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // ----------------------------------- Effects -----------------------------------
  useEffect(() => {
    setIsLoading(true);
    const fetchMenuData = async () => {
      const { data: menuData } = await axios.get(`${url}/products?_delay=1000`);
      // console.log(menuData);
      setMenuData(menuData);
      setIsLoading(false);
    };

    const fetchCategoriesData = async () => {
      const { data: categoriesData } = await axios.get(
        `${url}/categories?_delay=1000`
      );
      // console.log(categoriesData);
      setCategories(categoriesData);
      // setIsLoading(false);
    };

    fetchMenuData();
    fetchCategoriesData();
  }, []);

  // ----------------------------------- Handlers -----------------------------------
  const handleReset = () => {
    // clone
    let newData = [...cartData];
    let newMenuData = [...menuData];
    // edit
    newData = newData.map((item) => ({ ...item, count: 0 }));
    newMenuData = newMenuData.map((item) => ({ ...item, count: 0 }));
    // set
    setCartData(newData);
    setMenuData(newMenuData);
    setTotalPrice(calcTotalPrice(newData));
  };

  const handleIncrement = (itemID) => {
    // clone
    let newData = [...cartData];
    // edit
    newData = newData.map((item) =>
      itemID == item.id ? { ...item, count: item.count + 1 } : item
    );
    // set
    setCartData(newData);
    setTotalPrice(calcTotalPrice(newData));

    // setting menuData
    let newMenuData = [...menuData];
    newMenuData = newMenuData.map((item) =>
      itemID == item.id ? { ...item, count: item.count + 1 } : item
    );
    setMenuData(newMenuData);
  };

  const handleDecrement = (itemID) => {
    // clone
    let newData = [...cartData];
    // edit
    newData = newData.map((item) =>
      itemID == item.id
        ? {
            ...item,
            count: item.count > 0 ? item.count - 1 : 0,
          }
        : item
    );
    // set
    setCartData(newData);
    setTotalPrice(calcTotalPrice(newData));

    // setting menuData
    let newMenuData = [...menuData];
    newMenuData = newMenuData.map((item) =>
      itemID == item.id
        ? {
            ...item,
            count: item.count > 0 ? item.count - 1 : 0,
          }
        : item
    );
    setMenuData(newMenuData);
  };

  const handleRemoveItem = (itemID) => {
    // clone
    let newData = [...cartData];
    let newMenuData = [...menuData];
    // edit
    newData = newData.filter((item) => item.id !== itemID);
    newMenuData = newMenuData.map((item) =>
      item.id === itemID ? { ...item, isAdded: false } : item
    );
    // set
    setCartData(newData);
    setMenuData(newMenuData);
    setTotalPrice(calcTotalPrice(newData));
  };

  const handleAddToCart = (itemID) => {
    // clone
    let newMenuData = [...menuData];
    let newCartData = [...cartData];
    // edit
    newMenuData = newMenuData
      // toggling the cart icon
      .map((item) =>
        itemID === item.id ? { ...item, isAdded: !item.isAdded } : item
      )
      // preserving count in cart
      .map((item) =>
        item.isAdded ? { ...item, count: item.count } : { ...item, count: 0 }
      );

    newCartData = newMenuData.filter((item) => item.isAdded);
    newCartData = newCartData.map((item) =>
      item.count === 0 ? { ...item, count: 1 } : item
    );

    // set
    setMenuData(newMenuData);
    setCartData(newCartData);
    setTotalPrice(calcTotalPrice(newCartData));
  };

  const handleSelectedCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  // ----------------------------------- Filter & Search -----------------------------------
  const [searchKeyWord, setSearchKeyWord] = useState("");
  const handleSearch = (event) => {
    event.preventDefault();
    setSearchKeyWord(event.target.value);
  };

  const filteredMenuData =
    selectedCategory === 0
      ? menuData
      : menuData.filter((item) => item.categoryId === selectedCategory);
  const searchResults = filteredMenuData.filter((item) =>
    item.name.toLowerCase().includes(searchKeyWord.trim().toLowerCase())
  );

  // ----------------------------------- Shown Menu Data -----------------------------------
  const shownMenuData = searchResults;

  // ----------------------------------- Pagination -----------------------------------
  const noOfItemInArray = shownMenuData.length;
  const pageSize = 4;
  const noOfPages = Math.ceil(noOfItemInArray / pageSize);
  const pages = numToArray(noOfPages);
  const [currentPage, setCurrentPage] = useState(1);
  const handlePageChange = (newPage) => setCurrentPage(newPage);
  const startPage = (currentPage - 1) * pageSize;
  const endPage = startPage + pageSize;
  const paginatedMenuData = shownMenuData.slice(startPage, endPage);

  // ----------------------------------- Variables -----------------------------------
  // total order
  const calcTotalPrice = (items) =>
    items.reduce((acc, item) => (acc += item.count * item.price), 0);

  // number of items
  const noOfItems = cartData.reduce((acc, _) => (acc += 1), 0);

  return (
    <div>
      <Navbar noOfItems={noOfItems} />
      {/* <Game /> */}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              isLoading={isLoading}
              menuData={paginatedMenuData}
              categories={categories}
              currentPage={currentPage}
              pages={pages}
              handlePageChange={handlePageChange}
              handleAddToCart={handleAddToCart}
              handleSelectedCategory={handleSelectedCategory}
              handleSearch={handleSearch}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <Admin
              data={menuData}
              categories={categories}
              isLoading={isLoading}
            />
          }
        />
        <Route path="/about" element={<About />}>
          <Route path="company" element={<AboutCompany />} />
          <Route path="people" element={<AboutPeople />} />
        </Route>
        <Route
          path="/cart"
          element={
            <Cart
              data={cartData}
              totalPrice={totalPrice}
              noOfItems={noOfItems}
              handleReset={handleReset}
              handleIncrement={handleIncrement}
              handleDecrement={handleDecrement}
              handleRemoveItem={handleRemoveItem}
            />
          }
        />
        {/* <Route path="/login" element={<Login />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
