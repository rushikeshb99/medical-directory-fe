// import { useState } from "react";
// import { Link } from "react-router-dom";

// import logoImg from "../assets/medicallogo.svg";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <nav className="bg-gradient-to-r from-blue-50 via-white to-blue-50 shadow-sm fixed w-full z-50">
//       <div className="px-4 py-2 flex justify-between items-center">
//         <div className="flex items-center space-x-2">
//           <img
//             src={logoImg}
//             alt="Company Logo"
//             className="h-10 w-10 md:h-12 md:w-12"
//           />
//           <span className="text-xl font-semibold text-gray-700">MedMarket</span>
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center space-x-4">
//           <Link to="/" className="text-gray-700 hover:text-blue-600">
//             Home
//           </Link>
//           <Link to="/about" className="text-gray-700 hover:text-blue-600">
//             About Us
//           </Link>
//           <Link to="/contact" className="text-gray-700 hover:text-blue-600">
//             Contact Us
//           </Link>
//           {/* <Link
//             to="/login"
//             className="bg-white border border-slate-300 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-100"
//           >
//             Login/Register
//           </Link> */}
//           <Link
//             to="/"
//             // className="bg-blue-600 border border-slate-300 text-white px-4 py-2 rounded-full hover:bg-blue-700"
//             className="relative bg-blue-600 border border-slate-300 text-white px-4 py-2 rounded-full hover:bg-blue-700"
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//           >
//             Add a Listing
//             {isHovered && (
//               <div className="absolute right-0 transform -translate-x-1/2 bg-gray-700 text-white text-xs mt-4 py-1 px-2 rounded-md z-50">
//                 Coming Soon
//               </div>
//             )}
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="block md:hidden text-gray-700 focus:outline-none"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           <svg
//             className="h-6 w-6"
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//             />
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       <div
//         className={`${
//           isOpen ? "block" : "hidden"
//         } absolute top-full left-0 w-full bg-white shadow-lg z-40`}
//       >
//         <div className="flex flex-col items-center space-y-3 py-4">
//           <Link
//             to="/"
//             className="text-gray-700 hover:text-blue-600"
//             onClick={() => setIsOpen(false)}
//           >
//             Home
//           </Link>
//           <Link
//             to="/"
//             className="text-gray-700 hover:text-blue-600"
//             onClick={() => setIsOpen(false)}
//           >
//             About Us
//           </Link>
//           <Link
//             to="/"
//             className="text-gray-700 hover:text-blue-600"
//             onClick={() => setIsOpen(false)}
//           >
//             Contact Us
//           </Link>
//           {/* <Link
//             to="/login"
//             // className="text-gray-700 hover:text-blue-600"
//             className="bg-white border border-slate-300 text-blue-600 px-4 py-1 rounded-full hover:bg-blue-100 hover:rounded"
//             onClick={() => setIsOpen(false)}
//           >
//             Login/Register
//           </Link> */}
//           <Link
//             to="/"
//             className="bg-blue-600 border border-slate-300 text-white px-4 py-1 rounded-full hover:bg-blue-700 hover:rounded"
//             onClick={() => setIsOpen(false)}
//           >
//             Add a Listing
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { Link } from "react-router-dom";
import logoImg from "../assets/medicallogo.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-50 via-white to-blue-50 shadow-md fixed w-full z-50">
      <div className="px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img src={logoImg} alt="Company Logo" className="h-12 w-12" />
          <span className="text-2xl font-bold text-gray-700">MedMarket</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-lg font-medium">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 transition duration-300"
          >
            Home
          </Link>

          {/* About Us Dropdown */}
          <div className="relative">
            <button
              className="text-gray-700 hover:text-blue-600 transition duration-300"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              About Us
            </button>
            {aboutOpen && (
              <div className="absolute left-0 mx-auto mt-3 w-72 bg-white border border-gray-200 shadow-lg rounded-lg p-4 z-50 text-base text-gray-700 animate-fadeInSlideUp">
                <strong className="block text-gray-800 text-lg">
                  About Medical Directory
                </strong>
                <p className="mt-1 leading-relaxed">
                  Medical Directory helps you discover and purchase high-quality
                  medical equipment with ease.
                </p>
              </div>
            )}
          </div>

          {/* Contact Us Dropdown */}
          <div className="relative">
            <button
              className="text-gray-700 hover:text-blue-600 transition duration-300"
              onMouseEnter={() => setContactOpen(true)}
              onMouseLeave={() => setContactOpen(false)}
              onClick={() => setContactOpen(!contactOpen)}
            >
              Contact Us
            </button>
            {contactOpen && (
              <div className="absolute right-0 mx-auto mt-3 w-72 bg-white border border-gray-200 shadow-lg rounded-lg p-4 z-50 text-base text-gray-700 animate-fadeInSlideUp">
                <strong className="block text-gray-800 text-lg">
                  Contact Us
                </strong>
                <p className="mt-1 leading-relaxed">
                  Need help? Email us at{" "}
                  <strong>support@medicaldirectory.com</strong>
                </p>
              </div>
            )}
          </div>

          <Link
            to="/"
            // className="bg-blue-600 border border-slate-300 text-white px-4 py-2 rounded-full hover:bg-blue-700"
            className="relative bg-blue-600 border border-slate-300 text-white px-4 py-2 rounded-full hover:bg-blue-700"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Add a Listing
            {isHovered && (
              <div className="absolute right-0 transform -translate-x-1/2 bg-gray-700 text-white text-xs mt-4 py-1 px-2 rounded-md z-50">
                Coming Soon
              </div>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="block md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="h-7 w-7"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } absolute top-full left-0 w-full bg-white shadow-lg z-40`}
      >
        <div className="flex flex-col items-center space-y-4 py-6 text-lg font-medium">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 transition duration-300"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <button
            className="text-gray-700 hover:text-blue-600 transition duration-300"
            onClick={() => setAboutOpen(!aboutOpen)}
          >
            About Us
          </button>
          {aboutOpen && (
            <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-4 text-center text-gray-700 w-full animate-fadeInSlideUp">
              <strong className="block text-gray-800 text-lg">
                About Medical Directory
              </strong>
              <p className="mt-1 leading-relaxed">
                Discover and purchase high-quality medical equipment with ease.
              </p>
            </div>
          )}

          <button
            className="text-gray-700 hover:text-blue-600 transition duration-300"
            onClick={() => setContactOpen(!contactOpen)}
          >
            Contact Us
          </button>
          {contactOpen && (
            <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-4 text-center text-gray-700 w-full animate-fadeInSlideUp">
              <strong className="block text-gray-800 text-lg">
                Contact Us
              </strong>
              <p className="mt-1 leading-relaxed">
                Need help? Email us at{" "}
                <strong>support@medicaldirectory.com</strong>
              </p>
            </div>
          )}

          <Link
            to="/"
            className="bg-blue-600 border border-slate-300 text-white px-4 py-1 rounded-full hover:bg-blue-700 hover:rounded"
            onClick={() => setIsOpen(false)}
          >
            Add a Listing
          </Link>
        </div>
      </div>

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fadeInSlideUp {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeInSlideUp {
            animation: fadeInSlideUp 0.3s ease-out;
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
