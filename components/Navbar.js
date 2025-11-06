'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/About' },
  { name: 'Contact', path: '/Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <img src='/logo2.png' className="text-2xl font-bold text-blue-600 h-12 w-28"></img>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`${
                router.pathname === link.path ? 'text-blue-600' : 'text-gray-600'
              } hover:text-blue-500 transition`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-4 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className={`block ${
                router.pathname === link.path ? 'text-blue-600' : 'text-gray-600'
              } hover:text-blue-500`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}


