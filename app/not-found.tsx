import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-navy via-deep-navy to-primary-navy">
      <div className="max-w-2xl mx-auto text-center px-4 py-20">
        {/* 404 */}
        <h1 className="text-9xl font-bold text-white mb-4">404</h1>
        
        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Page Not Found
        </h2>
        <p className="text-xl text-gray-300 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-primary-blue text-white font-semibold px-8 py-4 rounded-md hover:bg-electric-blue transition-all inline-flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Go to Homepage</span>
          </Link>
          
          <Link
            href="/capabilities"
            className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-md hover:bg-white hover:text-primary-navy transition-all inline-flex items-center justify-center space-x-2"
          >
            <Search className="w-5 h-5" />
            <span>Browse Capabilities</span>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-gray-400 mb-4">Quick Links:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/about"
              className="text-gray-300 hover:text-white transition-colors"
            >
              About Us
            </Link>
            <span className="text-gray-600">•</span>
            <Link
              href="/post-requirement"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Post Requirement
            </Link>
            <span className="text-gray-600">•</span>
            <Link
              href="/partner-ecosystem"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Partner Ecosystem
            </Link>
            <span className="text-gray-600">•</span>
            <Link
              href="/contact"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <button
            onClick={() => window.history.back()}
            className="text-gray-400 hover:text-white transition-colors inline-flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}
