'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const SESSION_KEY = 'dice-loader-seen';
const MIN_VISIBLE_MS = 1400;
const FADE_MS = 500;

type Phase = 'visible' | 'hiding' | 'gone';

export default function SiteLoader() {
  const [phase, setPhase] = useState<Phase>('visible');

  useEffect(() => {
    // Returning within the same session: the inline script in layout already hid it.
    if (document.documentElement.classList.contains('loader-seen')) {
      setPhase('gone');
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Storage can be blocked (private mode); the loader just shows again next time.
    }

    let hideTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;

    const finish = () => {
      hideTimer = setTimeout(() => {
        setPhase('hiding');
        removeTimer = setTimeout(() => setPhase('gone'), FADE_MS);
      }, MIN_VISIBLE_MS);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className={`site-loader${phase === 'hiding' ? ' site-loader--hiding' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="site-loader__content">
        <Image
          src="/logo/dice-logo.png"
          alt="DiCE Consultancy"
          width={1280}
          height={609}
          priority
          className="site-loader__logo"
        />
        <div className="site-loader__track" aria-hidden="true">
          <div className="site-loader__bar" />
        </div>
        <span className="sr-only">Loading DiCE Consultancy website</span>
      </div>
    </div>
  );
}
