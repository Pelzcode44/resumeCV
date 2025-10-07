'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  path: string;
  label: string;
}

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isDropdownOpen) setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const isActive = (path: string): boolean => {
    return pathname === path;
  };

  const navItems: NavItem[] = [
    { path: '/', label: 'Home' },
    { path: '/resume-builder', label: 'Resume Builder' },
    { path: '/cv-templates', label: 'CV Templates' },
    { path: '/ai-assistant', label: 'AI Assistant' },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-blue-600 to-blue-500 shadow-lg fixed w-full z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <svg
              className="h-10 w-10 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 2v12h16V6H4zm3 2h10c.55 0 1 .45 1 1s-.45 1-1 1H7c-.55 0-1-.45-1-1s.45-1 1-1zm0 4h10c.55 0 1 .45 1 1s-.45 1-1 1H7c-.55 0-1-.45-1-1s.45-1 1-1zm0 4h6c.55 0 1 .45 1 1s-.45 1-1 1H7c-.55 0-1-.45-1-1s.45-1 1-1zm11.5-8.5c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5 1.5.672 1.5 1.5z" />
              <path d="M17.5 9.5l2.5 2.5-2.5 2.5-.707-.707 1.793-1.793-1.793-1.793.707-.707z" />
            </svg>
            <span className="text-2xl font-bold text-white tracking-tight">
              ResumeAI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`relative text-sm font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? 'text-white border-b-2 border-white'
                    : 'text-blue-100 hover:text-white hover:border-b-2 hover:border-blue-200'
                } py-1 px-1 group`}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            ))}
            {/* Dropdown for Additional Features */}
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="flex items-center text-sm font-medium text-blue-100 hover:text-white transition-colors duration-200 focus:outline-none"
              >
                More
                <svg
                  className="ml-1 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-10 transition-all duration-300 transform ${
                  isDropdownOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <Link
                  href="/pricing"
                  className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Pricing
                </Link>
                <Link
                  href="/blog"
                  className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Blog
                </Link>
                <Link
                  href="/support"
                  className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Support
                </Link>
              </div>
            </div>
            {/* CTA Button */}
            <Link
              href="/get-started"
              className="bg-white text-indigo-600 px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-indigo-700 focus:outline-none transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} lg:hidden`}>
        <div className="px-4 pt-3 pb-4 space-y-2 bg-indigo-600 border-t border-indigo-500">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`block px-4 py-2 rounded-lg text-base font-medium ${
                isActive(item.path)
                  ? 'bg-indigo-700 text-white'
                  : 'text-blue-100 hover:bg-indigo-700 hover:text-white'
              } transition-colors duration-200`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            className="block px-4 py-2 rounded-lg text-base font-medium text-blue-100 hover:bg-indigo-700 hover:text-white transition-colors duration-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="/blog"
            className="block px-4 py-2 rounded-lg text-base font-medium text-blue-100 hover:bg-indigo-700 hover:text-white transition-colors duration-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/support"
            className="block px-4 py-2 rounded-lg text-base font-medium text-blue-100 hover:bg-indigo-700 hover:text-white transition-colors duration-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Support
          </Link>
          <Link
            href="/get-started"
            className="block px-4 py-2 rounded-lg text-base font-medium bg-white text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors duration-200 shadow-sm"
            onClick={() => setIsMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;