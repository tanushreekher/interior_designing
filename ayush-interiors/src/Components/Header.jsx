import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="text-white fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="container mx-auto flex flex-wrap items-center justify-between p-4 md:p-5">
        {/* Logo */}
        <a className="flex items-center text-white text-xl font-bold">
          <img src="icon.png" alt="Logo" className="w-10 h-10 rounded-full mr-2" />
          Ayush Interiors
        </a>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Navigation + Quotation Button */}
        <div
          className={`w-full md:w-auto md:flex items-center space-y-4 md:space-y-0 md:space-x-6 mt-4 md:mt-0 ${isOpen ? "block" : "hidden"
            }`}
        >
          <nav className="flex flex-col md:flex-row items-center text-base font-semibold space-y-2 md:space-y-0 md:space-x-6">
            <a href="/about-us" className="hover:text-gray-300">About Us</a>
            <a href="#services" className="hover:text-gray-300">Our Services</a>
          </nav>


          {/* Plain Anchor Tag as Button */}
          <a
            href="/quotation"
            className="inline-flex items-center border-0 px-4 py-2 bg-white/40 hover:bg-white/60 text-black rounded transition font-semibold"
          >
            Get Free Quotation
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
