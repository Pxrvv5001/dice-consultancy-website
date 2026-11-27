'use client';

import { ArrowLeft } from 'lucide-react';

export default function BackButton() {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      className="text-gray-400 hover:text-white transition-colors inline-flex items-center space-x-2"
    >
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      <span>Go Back</span>
    </button>
  );
}
