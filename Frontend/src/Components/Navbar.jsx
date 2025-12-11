import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { useClerk, UserButton } from "@clerk/clerk-react";
import { useAppContext } from "../context/AppContext.jsx";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openSignIn } = useClerk();

  const {user,navigate,isOwner,setShowHotelReg} = useAppContext();

  useEffect(() => {
    if(location.pathname !== '/'){
      setIsScrolled(true)
      return;
    }else{
      setIsScrolled(false)
    }
    setIsScrolled(prev => location.pathname !== '/'?true:prev);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 py-4 md:py-6 z-50 transition-all duration-300 ${
        isScrolled ? "bg-gray-50 shadow-md" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <img alt="logo" className={`h-9 ${isScrolled ? "invert opacity-80": ''}`}  src={assets.logo} />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        {["Home", "Hotels", "Experience", "About"].map((item, i) => (
          <Link
            key={i}
            to={item === "Hotels" ? "/rooms" : "/"}
            className={`group flex flex-col gap-0.5 ${
              isScrolled ? "text-black" : "text-white"
            }`}
          >
            {item}
            <div
              className={`${
                isScrolled ? "bg-black" : "bg-white"
              } h-0.5 w-0 group-hover:w-full transition-all duration-300`}
            ></div>
          </Link>
        ))}

        {user && (
          <button
            className={`border px-4 py-1 text-sm font-light rounded-full cursor-pointer ${
              isScrolled ? "text-black border-black" : "text-white border-white"
            } transition-all`}
            onClick={() => isOwner? navigate("/owner"): setShowHotelReg(true)}
          >
            {isOwner? 'Dashboard':"List Your Hotel"}
          </button>
        )}
      </div>

      {/* Right Section */}
      <div className="hidden md:flex items-center gap-4">
        <img
          alt="search"
          className="h-7 transition-all duration-500"
          src={assets.searchIcon}
        />
        {user ? (
          <UserButton
            appearance={{
              elements: { userButtonAvatarBox: "h-8 w-8" },
            }}
            afterSignOutUrl="/"
          />
        ) : (
          <button
            onClick={openSignIn}
            className="bg-black text-white px-8 py-2.5 rounded-full ml-4 transition-all duration-500"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        {user && <UserButton appearance={{ elements: { userButtonAvatarBox: "h-8 w-8" } }} />}
        <button onClick={() => setIsMenuOpen(true)}>
          <img alt="menu" className="h-4" src={assets.menuIcon} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-6 font-medium text-gray-800 transition-transform duration-500 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <img alt="close" className="h-6" src={assets.closeIcon} />
        </button>

        {["Home", "Hotels", "Experience", "About"].map((item, i) => (
          <Link
            key={i}
            to={item === "Hotels" ? "/rooms" : "/"}
            onClick={() => setIsMenuOpen(false)}
          >
            {item}
          </Link>
        ))}

        {user && (
          <button
            className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all"
            onClick={() => navigate("/owner")}
          >
            Dashboard
          </button>
        )}

        {!user && (
          <button
            onClick={openSignIn}
            className="bg-black text-white px-8 py-2.5 rounded-full ml-4 transition-all duration-500"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
