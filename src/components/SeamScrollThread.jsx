import { useEffect, useState } from 'react';

/**
 * Razor-thin 1.5px antique-gold architectural thread running along the 50% vertical seam on desktop.
 */
export function SeamScrollThread() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const footerEl = document.getElementById('footer-slap');
      const footerH = footerEl ? footerEl.offsetHeight : 0;
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight - footerH
      );
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-0 z-20 hidden h-screen w-[1px] -translate-x-1/2 lg:block"
    >
      <div className="h-full w-full bg-[#e7d4b5]/15" />
      <div
        className="absolute left-0 top-0 w-full bg-gradient-to-b from-[#edd6a4] via-[#d4af6a] to-[#fffdf9]"
        style={{ height: `${progress * 100}%` }}
      />
    </div>
  );
}

