
import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`fixed w-full top-0 left-0 bg-gray-900 p-4 z-50 ${isMenuOpen ? 'h-screen' : ''}`}>
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-white font-bold text-2xl sm:text-3xl md:text-4xl">
          <a href="#">Mahak.</a>
        </div>

        {/* Navbar Links */}
        <div className={`hidden md:flex md:items-center text-lg space-x-6 text-white ${isMenuOpen ? 'h-screen' : ''}`}>
          <a href="#home" className="hover:text-gray-400">Home</a>
          <a href="#ourwork" className="hover:text-gray-400">Our Work</a>
          <a href="#skill" className="hover:text-gray-400">My Skills</a>
          {/* <a href="#services" className="hover:text-gray-400">Services</a>
          <a href="#testimonial" className="hover:text-gray-400">Testimonial</a>
          <a href="#contact" className="hover:text-gray-400">Contact</a> */}
          
        </div>

        {/* Hamburger Menu for Mobile */}
        <div className="md:hidden">
          <button className="text-white text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden text-center text-lg  text-white p-4">
          <a href="#home" className="block py-2 " onClick={()=> setIsMenuOpen(!isMenuOpen)}>Home</a>
          <a href='#ourwork' className='block py-2'  onClick={()=> setIsMenuOpen(!isMenuOpen)}>Our Work</a>
          <a href='#skill' className='block py-2'  onClick={()=> setIsMenuOpen(!isMenuOpen)}> My Skills</a>
          <a href="#services" className="block py-2"  onClick={()=> setIsMenuOpen(!isMenuOpen)}>Services</a>
          <a href='#testimonial' className='block py-2'  onClick={()=> setIsMenuOpen(!isMenuOpen)}>Testimonial</a>
          <a href="#contact" className="block py-2"  onClick={()=> setIsMenuOpen(!isMenuOpen)}>Contact</a>
          
        </div>
      )}
    </nav>
  );
};

export default Navbar;