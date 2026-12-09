"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { mainNavigation } from '@/data/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  if (!isOpen) return null;

  const isActivePage = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const toggleSubmenu = (label: string) => {
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  return (
    <div className="min-[1360px]:hidden fixed inset-0 z-40 bg-white overflow-y-auto overscroll-contain pt-24">
      <nav className="container-padding py-6 space-y-2" aria-label="Mobile navigation">
        {mainNavigation.map((item) => (
          <div key={item.href}>
            {item.submenu ? (
              <>
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-md font-medium transition-colors ${
                    isActivePage(item.href)
                      ? 'text-primary-blue bg-light-blue'
                      : 'text-deep-navy hover:bg-light-blue'
                  }`}
                >
                  <span>{item.label}</span>
                  {expandedMenu === item.label ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>

                {expandedMenu === item.label && (
                  <div className="mt-2 ml-4 space-y-1">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        onClick={onClose}
                        className={`block px-4 py-2 rounded-md transition-colors ${
                          pathname === subitem.href
                            ? 'text-primary-blue bg-light-blue font-medium'
                            : 'text-text-grey hover:bg-light-blue hover:text-primary-blue'
                        }`}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                href={item.href}
                onClick={onClose}
                className={`block px-4 py-3 rounded-md font-medium transition-colors ${
                  isActivePage(item.href)
                    ? 'text-primary-blue bg-light-blue'
                    : 'text-deep-navy hover:bg-light-blue'
                }`}
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}

        {/* Mobile CTA */}
        <Link
          href="/post-requirement"
          onClick={onClose}
          className="block w-full text-center btn-primary mt-6"
        >
          Post Your Requirement
        </Link>
      </nav>
    </div>
  );
}
