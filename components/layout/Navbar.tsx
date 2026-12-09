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
  /** True while the header is transparent over the home page hero: light text and logo. */
  overHero?: boolean;
}

export default function Navbar({ onMenuToggle, isMobileMenuOpen, overHero = false }: NavbarProps) {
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

  const linkTone = (active: boolean) => {
    if (overHero) {
      return active
        ? 'text-white bg-white/15'
        : 'text-white/90 hover:text-white hover:bg-white/10';
    }
    return active
      ? 'text-primary-blue bg-light-blue'
      : 'text-deep-navy hover:text-primary-blue hover:bg-light-blue';
  };

  return (
    <nav className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
      <div className="flex items-center justify-between">
        {/* Logo: the transparent PNG, shown as a white silhouette over the hero photo */}
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/logo/dice-logo.png"
            alt={`${siteConfig.name} - ${siteConfig.tagline}`}
            width={1280}
            height={609}
            className={`h-14 sm:h-16 min-[1360px]:h-14 min-[1440px]:h-16 min-[1600px]:h-[4.5rem] w-auto max-w-none shrink-0 transition-[filter] duration-300 ${
              overHero ? 'brightness-0 invert' : ''
            }`}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden min-[1360px]:flex items-center space-x-1">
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
                    className={`px-3 py-2 rounded-md font-medium whitespace-nowrap transition-colors flex items-center space-x-1 ${linkTone(
                      isActivePage(item.href)
                    )}`}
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
                                : 'text-deep-navy hover:bg-light-blue hover:text-primary-blue'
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
                  className={`px-3 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${linkTone(
                    isActivePage(item.href)
                  )}`}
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
          className={`min-[1360px]:hidden p-2 rounded-md transition-colors ${
            overHero
              ? 'text-white hover:bg-white/10'
              : 'text-primary-navy hover:bg-light-blue'
          }`}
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
