import Link from 'next/link';
import Image from 'next/image';
import { Mail } from 'lucide-react';
import WhatsAppIcon from '@/components/shared/WhatsAppIcon';
import { siteConfig } from '@/config/site';
import { footerNavigation } from '@/data/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-navy text-white">
      <div className="max-width-container container-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block mb-6 bg-white rounded-lg px-4 py-2"
              aria-label={`${siteConfig.name} home`}
            >
              <Image
                src="/logo/dice-logo.png"
                alt={`${siteConfig.name} - ${siteConfig.tagline}`}
                width={1280}
                height={609}
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              Connecting end customers with capable industrial vendors, specialist engineering partners and reliable execution resources through one coordinated interface.
            </p>
            <div className="space-y-1 md:space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center space-x-2 py-2.5 md:py-0 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={`https://wa.me/${siteConfig.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with us on WhatsApp at ${siteConfig.phone}`}
                className="flex items-center space-x-2 py-2.5 md:py-0 text-gray-300 hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-0 md:space-y-2">
              {footerNavigation.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-2.5 md:py-0 text-gray-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="inline-block py-2.5 md:py-0 text-gray-300 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div>
            <h3 className="font-bold text-lg mb-4">Capabilities</h3>
            <ul className="space-y-0 md:space-y-2">
              {footerNavigation.capabilities.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-2.5 md:py-0 text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Capabilities */}
          <div>
            <h3 className="font-bold text-lg mb-4">More Capabilities</h3>
            <ul className="space-y-0 md:space-y-2">
              {footerNavigation.moreCapabilities.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-2.5 md:py-0 text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-block py-2.5 md:py-0 text-gray-400 hover:text-white text-sm transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
