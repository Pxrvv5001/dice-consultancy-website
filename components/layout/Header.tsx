"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // On the home page the header is fully transparent over the hero photo.
  // It gets a white background once the page scrolls, or when the mobile menu is open,
  // so the links never sit directly on top of page content.
  const overHero = pathname === '/' && !isScrolled && !isMobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          overHero
            ? 'bg-transparent py-5'
            : isScrolled || isMobileMenuOpen
              ? 'bg-white shadow-md py-2'
              : 'bg-white/95 backdrop-blur-sm py-4'
        }`}
      >
        <Navbar
          isScrolled={isScrolled}
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          isMobileMenuOpen={isMobileMenuOpen}
          overHero={overHero}
        />
      </header>

      {/* Rendered outside <header>: its backdrop-blur would otherwise become the
          containing block for this fixed drawer and collapse it to zero height. */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
