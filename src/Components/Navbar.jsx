import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// 🔥 Custom globe icon
const CustomGlobe = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    className={className}
    fill="currentColor"
  >
    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,16a87.5,87.5,0,0,1,48,14.28V74L153.83,99.74,122.36,104l-.31-.22L102.38,90.92A16,16,0,0,0,79.87,95.1L58.93,126.4a16,16,0,0,0-2.7,8.81L56,171.44l-3.27,2.15A88,88,0,0,1,128,40ZM62.29,186.47l2.52-1.65A16,16,0,0,0,72,171.53l.21-36.23L93.17,104a3.62,3.62,0,0,0,.32.22l19.67,12.87a15.94,15.94,0,0,0,11.35,2.77L156,115.59a16,16,0,0,0,10-5.41l22.17-25.76A16,16,0,0,0,192,74V67.67A87.87,87.87,0,0,1,211.77,155l-16.14-14.76a16,16,0,0,0-16.93-3l-30.46,12.65a16.08,16.08,0,0,0-9.68,12.45l-2.39,16.19a16,16,0,0,0,11.77,17.81L169.4,202l2.36,2.37A87.88,87.88,0,0,1,62.29,186.47ZM185,195l-4.3-4.31a16,16,0,0,0-7.26-4.18L152,180.85l2.39-16.19L184.84,152,205,170.48A88.43,88.43,0,0,1,185,195Z"></path>
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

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

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-10 text-[15px] text-[#e63946]">
          {/* OUR MISSION */}
          <div
            onMouseEnter={() => setOpenMenu("mission")}
            onMouseLeave={() => setTimeout(() => setOpenMenu(null), 150)}
            className="relative"
          >
            <div className="cursor-pointer flex items-center gap-1">
              <span>Our actions and missions</span>
              <svg
                className="w-3 h-3 transition-transform duration-300"
                style={{
                  transform: openMenu === "mission" ? "rotate(180deg)" : "rotate(0deg)"
                }}
                fill="none"
                strokeWidth={2}
                stroke="#2b0000"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {openMenu === "mission" && (
              <div className="absolute top-full left-0 mt-4 w-[500px] bg-white shadow-xl border border-gray-200 rounded-xl p-6 grid grid-cols-2 gap-6 z-50 animate-fadeIn">
                <div>
                  <h4 className="font-semibold text-black mb-2">Focus Areas</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="hover:text-[#e63946] cursor-pointer">Environment</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Climate Strategy</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Biodiversity</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">About</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="hover:text-[#e63946] cursor-pointer">Our Vision</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Our Impact</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Reports</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* OUR SERVICES */}
          <div
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setTimeout(() => setOpenMenu(null), 150)}
            className="relative"
          >
            <div className="cursor-pointer flex items-center gap-1">
              <span>Our Services</span>
              <svg
                className="w-3 h-3 transition-transform duration-300"
                style={{
                  transform: openMenu === "services" ? "rotate(180deg)" : "rotate(0deg)"
                }}
                fill="none"
                strokeWidth={2}
                stroke="#2b0000"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {openMenu === "services" && (
              <div className="absolute top-full left-0 mt-4 w-[520px] bg-white shadow-xl border border-gray-200 rounded-xl p-6 grid grid-cols-2 gap-6 z-50 animate-fadeIn">
                <div>
                  <h4 className="font-semibold text-black mb-2">What We Offer</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="hover:text-[#e63946] cursor-pointer">Consulting</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Training</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Implementation</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">Industries</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="hover:text-[#e63946] cursor-pointer">Energy</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Agriculture</li>
                    <li className="hover:text-[#e63946] cursor-pointer">Urban Development</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* LINKS */}
          <Link to="/projects" className="relative group font-semibold">
            Our Projects
            <span
              className="absolute left-0 -bottom-1 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
              style={{ backgroundColor: "#2b0000" }}
            ></span>
          </Link>
          <Link to="/testimonials" className="relative group font-semibold">
            Testimonials
            <span
              className="absolute left-0 -bottom-1 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
              style={{ backgroundColor: "#2b0000" }}
            ></span>
          </Link>
          <Link to="/contact" className="relative group font-semibold">
            Contact
            <span
              className="absolute left-0 -bottom-1 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
              style={{ backgroundColor: "#2b0000" }}
            ></span>
          </Link>

          {/* Our eMAG with divider */}
          <div className="flex items-center gap-6">
            <Link to="/emag" className="relative group font-semibold">
              Our eMAG
              <span
                className="absolute left-0 -bottom-1 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: "#2b0000" }}
              ></span>
            </Link>
            <div className="h-6 w-px bg-gray-300 opacity-60"></div>
          </div>
        </nav>

        {/* RIGHT SIDE (Custom globe) */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="text-black hover:text-[#e63946] transition-colors">
            <CustomGlobe className="w-6 h-6" />
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="lg:hidden flex items-center justify-center h-10 w-10 text-[#e63946]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="40" y1="64" x2="216" y2="64" />
            <line x1="40" y1="128" x2="216" y2="128" />
            <line x1="40" y1="192" x2="216" y2="192" />
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t p-6 text-[#e63946] space-y-6">
          {/* First group: Actions & Services */}
          <div className="space-y-2">
            <div className="font-semibold">Our actions and missions</div>
            <div className="font-semibold">Our Services</div>
          </div>

          {/* Second group: Links */}
          <div className="space-y-2 border-t border-gray-200 pt-4">
            <Link to="/projects" className="block font-semibold">Our Projects</Link>
            <Link to="/testimonials" className="block font-semibold">Testimonials</Link>
            <Link to="/contact" className="block font-semibold">Contact</Link>
            <Link to="/emag" className="block font-semibold">Our eMAG</Link>
          </div>
        </div>
      )}
    </header>
  );
}