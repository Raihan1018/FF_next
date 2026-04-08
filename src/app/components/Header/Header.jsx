"use client";

import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Logo from "@/../public/logo.jpeg";
import { RiShoppingCartFill, RiMenuLine, RiCloseLine } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper to determine active class
  const getLinkClass = (path) => {
    const baseClass =
      "uppercase text-xs  tracking-wider transition-all duration-300 py-2";
    const activeClass = "text-green-600 border-b-2 border-green-600";
    const inactiveClass =
      "text-gray-700 hover:text-green-500 border-b-2 border-transparent";

    return `${baseClass} ${pathname === path ? activeClass : inactiveClass}`;
  };

  const navLinks = [
    { name: "Our Group", href: "/our-group" },
    { name: "Shop", href: "/shop" },
    { name: "Our Promise", href: "/our-promise" },
    { name: "Global Location", href: "/global-location" },
    { name: "Newsfeed", href: "/newsfeed" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-sm px-4 lg:px-12 sticky top-0 z-[100] w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
        {/* --- Left: Logo & Mobile Toggle --- */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-2xl text-gray-700 p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <RiCloseLine /> : <RiMenuLine />}
          </button>

          <Link href="/" className="flex items-center">
            <Image
              src={Logo}
              alt="Logo"
              width={45}
              height={45}
              className="rounded object-cover"
            />
          </Link>
        </div>

        {/* --- Center: Desktop Nav --- */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={getLinkClass(link.href)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* --- Right: Search & Cart --- */}
        <div className="flex items-center gap-6">
          <div className="relative group hidden md:flex items-center">
            <input
              type="text"
              placeholder="Search..."
              className="bg-gray-50 border border-gray-200 text-sm rounded-full py-2 pl-10 pr-4 w-40 lg:w-60  focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all duration-300"
            />
            <FaSearch className="absolute left-3.5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
          </div>

          <div className="relative cursor-pointer group">
            <RiShoppingCartFill className="text-2xl text-gray-600 group-hover:text-green-600 transition-colors" />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center justify-center min-w-[18px]">
              0
            </span>
          </div>
        </div>
      </div>

      {/* --- Mobile Dropdown Menu --- */}
      <div
        className={`
        lg:hidden absolute top-20 left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden
        ${isMobileMenuOpen ? "max-h-screen py-6" : "max-h-0"}
      `}
      >
        <ul className="flex flex-col px-6 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block ${getLinkClass(link.href)}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
          {/* Mobile Search inside menu */}
          <li className="md:hidden pt-4 border-t border-gray-50">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search..."
                className="bg-gray-50 border border-gray-200 text-sm rounded-lg py-3 pl-10 w-full outline-none"
              />
              <FaSearch className="absolute left-3.5 text-gray-400" />
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
