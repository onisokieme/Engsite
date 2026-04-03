import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200 transition-all duration-300 ${
        scrolled ? "h-[70px] shadow-sm" : "h-[85px]"
      }`}
    >
      {/* MAIN NAVBAR CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-full">
        
        {/* LOGO */}
        <Link to="/">
          <img
            src="/IMG_7385-removebg-preview.png"
            alt="Zettatonne logo"
            className={`transition-all duration-300 object-contain ${
              scrolled ? "h-12" : "h-14"
            }`}
          />
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden lg:flex items-center gap-12 text-[15px] text-[#1f3c88]">
          {/* ACTIONS */}
          <div
            onMouseEnter={() => setOpenMenu("actions")}
            onMouseLeave={() => setOpenMenu(null)}
            className="cursor-pointer relative flex items-center gap-1"
          >
            <span>Our actions and missions</span>
            <svg
              className={`w-3 h-3 transition-transform duration-300 ${
                openMenu === "actions" ? "rotate-180" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-red-600 transition-all duration-300 hover:w-full"></span>
          </div>

          {/* CAREERS */}
          <div
            onMouseEnter={() => setOpenMenu("careers")}
            onMouseLeave={() => setOpenMenu(null)}
            className="cursor-pointer relative flex items-center gap-1"
          >
            <span>Join us</span>
            <svg
              className={`w-3 h-3 transition-transform duration-300 ${
                openMenu === "careers" ? "rotate-180" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-red-600 transition-all duration-300 hover:w-full"></span>
          </div>

          {/* EMAG (untouched) */}
          <Link to="/emag" className="relative group">
            Our eMAG
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* RIGHT BUTTONS */}
        <div className="hidden lg:flex items-center gap-4 relative">
          <button className="text-[#1f3c88] text-sm hover:text-red-600">EN</button>
          <button
            onClick={() => setOpenMenu(openMenu === "search" ? null : "search")}
            className="text-[#1f3c88] hover:text-red-600 focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
          </button>

          {/* SEARCH DROPDOWN */}
          {openMenu === "search" && (
            <div className="absolute right-0 top-full mt-2 bg-white border border-gray-300 shadow-lg rounded-md p-2 w-64 z-50">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-red-600"
              />
            </div>
          )}
        </div>
      </div>

      {/* MEGA MENU PANEL */}
      {openMenu && openMenu !== "search" && (
        <div
          onMouseEnter={() => setOpenMenu(openMenu)}
          onMouseLeave={() => setOpenMenu(null)}
          className="absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-md"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-3 gap-10 text-[#1f3c88]">
            {/* ACTIONS */}
            {openMenu === "actions" && (
              <>
                <div>
                  <h4 className="font-semibold mb-4">Sustainability</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-red-600 cursor-pointer">Environment</li>
                    <li className="hover:text-red-600 cursor-pointer">Climate strategy</li>
                    <li className="hover:text-red-600 cursor-pointer">Biodiversity</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Innovation</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-red-600 cursor-pointer">Digital transformation</li>
                    <li className="hover:text-red-600 cursor-pointer">Smart cities</li>
                    <li className="hover:text-red-600 cursor-pointer">Mobility</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Projects</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-red-600 cursor-pointer">Infrastructure</li>
                    <li className="hover:text-red-600 cursor-pointer">Energy</li>
                    <li className="hover:text-red-600 cursor-pointer">Construction</li>
                  </ul>
                </div>
              </>
            )}

            {/* CAREERS */}
            {openMenu === "careers" && (
              <>
                <div>
                  <h4 className="font-semibold mb-4">Opportunities</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-red-600 cursor-pointer">Job offers</li>
                    <li className="hover:text-red-600 cursor-pointer">Internships</li>
                    <li className="hover:text-red-600 cursor-pointer">Graduate programs</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Life at VINCI</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-red-600 cursor-pointer">Culture</li>
                    <li className="hover:text-red-600 cursor-pointer">Diversity</li>
                    <li className="hover:text-red-600 cursor-pointer">Benefits</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Students</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-red-600 cursor-pointer">Internships</li>
                    <li className="hover:text-red-600 cursor-pointer">Apprenticeships</li>
                    <li className="hover:text-red-600 cursor-pointer">Events</li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}