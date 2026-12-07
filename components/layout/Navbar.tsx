"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { mainNavigation } from '@/data/navigation';
import { siteConfig } from '@/config/site';

interface NavbarProps {
  isScrolled: boolean;
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export default function Navbar({ onMenuToggle, isMobileMenuOpen }: NavbarProps) {
  const pathname = usePathname();
  const [capabilitiesOpen, setCapabilitiesOpen] = useState(false);

  // Close the dropdown after navigating
  useEffect(() => {
    setCapabilitiesOpen(false);
  }, [pathname]);

  const isActivePage = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="max-width-container container-padding" aria-label="Main navigation">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/logo/dice-logo.png"
            alt={`${siteConfig.name} - ${siteConfig.tagline}`}
            width={1280}
            height={609}
            className="h-12 sm:h-14 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center space-x-1">
          {mainNavigation.map((item) => (
            <div key={item.href} className="relative">
              {item.submenu ? (
                <div
                  className="relative"
                  onMouseEnter={() => setCapabilitiesOpen(true)}
                  onMouseLeave={() => setCapabilitiesOpen(false)}
                  onKeyDown={(e) => e.key === 'Escape' && setCapabilitiesOpen(false)}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={capabilitiesOpen}
                    onClick={() => setCapabilitiesOpen((open) => !open)}
                    className={`px-3 py-2 rounded-md font-medium whitespace-nowrap transition-colors flex items-center space-x-1 ${
                      isActivePage(item.href)
                        ? 'text-primary-blue bg-light-blue'
                        : 'text-deep-navy hover:text-primary-blue hover:bg-light-blue'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {/* Mega Menu Dropdown */}
                  {capabilitiesOpen && (
                    <div className="absolute top-full left-0 pt-2 w-[36rem] max-w-[calc(100vw-2rem)]">
                      <div className="bg-white border border-border-grey rounded-lg shadow-lg p-6 grid grid-cols-2 gap-4">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.href}
                            href={subitem.href}
                            className={`p-3 rounded-md transition-colors ${
                              pathname === subitem.href
                                ? 'bg-light-blue text-primary-blue'
                                : 'hover:bg-light-blue hover:text-primary-blue'
                            }`}
                          >
                            <span className="font-medium">{subitem.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`px-3 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${
                    isActivePage(item.href)
                      ? 'text-primary-blue bg-light-blue'
                      : 'text-deep-navy hover:text-primary-blue hover:bg-light-blue'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          {/* CTA Button */}
          <Link
            href="/post-requirement"
            className="ml-4 btn-primary whitespace-nowrap"
          >
            Post Your Requirement
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={onMenuToggle}
          className="xl:hidden p-2 text-primary-navy hover:bg-light-blue rounded-md transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>
    </nav>
  );
}
