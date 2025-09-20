import React from "react";
import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBurger } from "@fortawesome/free-solid-svg-icons";

export default function Navbar(props) {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-3xl">
            <FontAwesomeIcon icon={faBurger} />
            Obaya's Combos
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1 mr-5 items-center">
            <li>
              <Link to="/admin" className="text-2xl mr-5">
                Admin
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-2xl mr-5">
                About
              </Link>
            </li>
            <li>
              <Link to="/cart" className="relative">
                <span
                  className="absolute top-0 right-0 bg-accent size-5 
                                rounded-full 
                                items-center justify-center
                                text-center 
                                text-accent-content"
                >
                  {props.noOfItems}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-8"
                >
                  <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                </svg>
              </Link>
            </li>
            {/* <li>
              <Link to="/login" className="text-2xl ml-5 bg-error">
                Log Out
              </Link>
            </li> */}
          </ul>
        </div>
      </div>
    </>
  );
}
