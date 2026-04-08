"use client"; 

import Link from "next/link";
import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation"; 
import Logo from "@/../public/logo.jpeg";
import { RiShoppingCartFill } from "react-icons/ri";
import { FaLinkedin, FaSearch } from "react-icons/fa";

const Header = () => {
  const pathname = usePathname();

  // Helper to determine active class
  const getLinkClass = (path) => {
    const baseClass = "uppercase transition-all duration-300";
    const activeClass = "text-green-600  border-b-2 border-green-600";
    const inactiveClass = "text-gray-700 hover:text-green-500";

    return `${baseClass} ${pathname === path ? activeClass : inactiveClass}`;
  };

  const navLinks = (
    <>
      <li>
        <Link href="/our-group" className={getLinkClass("/our-group")}>
          Our Group
        </Link>
      </li>
      <li>
        <Link href="/shop" className={getLinkClass("/shop")}>
          Shop
        </Link>
      </li>
      <li>
        <Link href="/our-promise" className={getLinkClass("/our-promise")}>
          Our Promise
        </Link>
      </li>
      <li>
        <Link
          href="/global-location"
          className={getLinkClass("/global-location")}
        >
          Global Location
        </Link>
      </li>
      <li>
        <Link href="/newsfeed" className={getLinkClass("/newsfeed")}>
          Newsfeed
        </Link>
      </li>
      <li>
        <Link href="/contact" className={getLinkClass("/contact")}>
          Contact
        </Link>
      </li>
    </>
  );

  return (
    <div className="navbar bg-white shadow-sm px-4 lg:px-8 sticky top-0 z-100">
      {/* --- Mobile View --- */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {navLinks}
          </ul>
        </div>
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={Logo}
            alt="Logo"
            width={40}
            height={40}
            className="rounded"
          />
        </Link>
      </div>

      {/* --- Desktop View --- */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">{navLinks}</ul>
      </div>

      {/* --- Icons Section --- */}
      <div className="navbar-end gap-4">
        <div className="relative group hidden md:flex items-center">
          <input
            type="text"
            placeholder="Search..."
            className="input input-sm input-bordered rounded-full pl-10 w-40 lg:w-60 focus:w-72 transition-all duration-300"
          />
          <FaSearch className="absolute left-3.5 text-gray-400 group-focus-within:text-green-500" />
        </div>

        <div className="indicator cursor-pointer">
          <span className="indicator-item badge badge-success badge-xs text-white">
            0
          </span>
          <RiShoppingCartFill className="text-2xl text-gray-600 hover:text-green-600 transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default Header;
