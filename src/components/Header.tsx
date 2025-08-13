"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { services } from "@/data/services";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); 
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); 
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false); 
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Ana Sayfa", path: "/" },
    { name: "Hizmetlerimiz", path: "/hizmetlerimiz" },
    { name: "Hakkımızda", path: "/hakkimizda" },
    { name: "Instagram", path: "/instagram" },
    { name: "İletişim", path: "/iletisim" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-2"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Üst Menü */}
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/etadilatlogo.png"
              alt="Etadilat Logo"
              className="h-12 md:h-16 w-auto"
              width={128}
              height={64}
            />
          </Link>

          {/* Desktop Menü */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) =>
              item.name === "Hizmetlerimiz" ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={item.path}
                    className={`flex items-center font-medium transition-colors duration-200 pb-1 ${
                      pathname === item.path
                        ? "text-[#8b1c2f] border-b-2 border-[#8b1c2f]"
                        : "text-gray-700 hover:text-[#8b1c2f]"
                    }`}
                  >
                    {item.name}
                    <ChevronDown
                      size={18}
                      className={`ml-1 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  {/* Dropdown */}
                  {dropdownOpen && (
                    <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full w-56 transition-all duration-200 ease-out transform ${
                      dropdownOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                  >
                    {/* Köprü alan */}
                    <div className="h-2 bg-transparent"></div>
                    <div className="bg-white rounded-lg overflow-hidden">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          href={`/hizmetlerimiz/${service.id}`}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#8b1c2f] transition-colors"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`font-medium transition-colors duration-200 pb-1 ${
                    pathname === item.path
                      ? "text-[#8b1c2f] border-b-2 border-[#8b1c2f]"
                      : "text-gray-700 hover:text-[#8b1c2f]"
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>


          {/* Mobil Menü Butonu */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-[#8b1c2f] transition-colors"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>

        {/* Mobil Menü */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) =>
                item.name === "Hizmetlerimiz" ? (
                  <div key={item.name} className="flex flex-col">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex-1 px-3 py-2 rounded-md font-medium transition-colors duration-200 ${
                           pathname === item.path
                        ? "text-[#8b1c2f] bg-red-50"
                        : "text-gray-700 hover:text-[#8b1c2f] hover:bg-gray-50"
                        }`}
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                        className="p-2 text-gray-700 hover:text-[#8b1c2f]"
                      >
                        <ChevronDown
                          size={20}
                          className={`transition-transform duration-200 ${
                            mobileDropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileDropdownOpen && (
                      <div className="ml-4">
                        {services.map((service) => (
                          <Link
                            key={service.id}
                            href={`/hizmetlerimiz/${service.id}`}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-2 text-sm text-gray-700 hover:text-[#8b1c2f] hover:bg-gray-50"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2 rounded-md font-medium transition-colors duration-200 ${
                      pathname === item.path
                        ? "text-[#8b1c2f] bg-red-50"
                        : "text-gray-700 hover:text-[#8b1c2f] hover:bg-gray-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
