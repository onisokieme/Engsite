import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1f3c88] text-white py-12">
      <div className="max-w-6xl mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-4">About Us</h3>
          <p className="text-gray-200">
            Delivering excellence in engineering, construction, and mechanical services. We provide end-to-end solutions in maintenance, project execution, and procurement.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-red-600 transition">Home</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-red-600 transition">Services</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-red-600 transition">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-red-600 transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <p className="text-gray-200 mb-4">Phone: +1 (555) 123-4567</p>
          <p className="text-gray-200 mb-4">Email: info@yourcompany.com</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-red-600 transition">Facebook</a>
            <a href="#" className="hover:text-red-600 transition">LinkedIn</a>
            <a href="#" className="hover:text-red-600 transition">Twitter</a>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-300 text-sm">
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
    </footer>
  );
}