"use client";

import { useState } from 'react';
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

export default function Navbar({ isScrolled, onMenuToggle, isMobileMenuOpen }: NavbarProps) {
  const pathname = usePathname();
  const [capabilitiesOpen, setCapabilitiesOpen] = useState(false);

  const isActivePage = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="max-width-container container-padding">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="relative w-12 h-12 flex-shrink-0">
            <Image
              src="/logo/dice-logo.png"
              alt="DiCE Consultancy Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-primary-navy text-lg leading-tight">
              {siteConfig.name}
            </span>
            <span className="text-xs text-text-grey leading-tight">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-1">
          {mainNavigation.map((item) => (
            <div key={item.href} className="relative">
              {item.submenu ? (
                <div
                  className="relative"
                  onMouseEnter={() => setCapabilitiesOpen(true)}
                  onMouseLeave={() => setCapabilitiesOpen(false)}
                >
                  <button
                    className={`px-4 py-2 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                      isActivePage(item.href)
                        ? 'text-primary-blue bg-light-blue'
                        : 'text-deep-navy hover:text-primary-blue hover:bg-light-blue'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {/* Mega Menu Dropdown */}
                  {capabilitiesOpen && (
                    <div className="absolute top-full left-0 mt-2 w-screen max-w-4xl bg-white border border-border-grey rounded-lg shadow-lg p-6 grid grid-cols-2 gap-4">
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
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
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
          onClick={onMenuToggle}
          className="lg:hidden p-2 text-primary-navy hover:bg-light-blue rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>
    </nav>
  );
}
