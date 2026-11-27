"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Seule partie cliente de l'en-tête : transparent par-dessus le héros de l'accueil,
// puis plein dès qu'on défile. Le contenu (logo, liens) reste rendu côté serveur.
export default function HeaderShell({ children }) {
  const pathname = usePathname();
  const sentinelRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    });
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, []);

  const overlay = pathname === "/" && !scrolled;

  return (
    <>
      {/* Tant que cette sentinelle est visible, l'en-tête de l'accueil reste transparent.
          Sa hauteur s'allonge pendant la séquence du héros (voir --header-sentinel). */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[var(--header-sentinel,3rem)] w-px"
      />
      <header
        data-overlay={overlay ? "true" : "false"}
        className="group/header fixed inset-x-0 top-0 z-50 border-b text-ink transition-[background-color,border-color,color] duration-300 ease-out data-[overlay=false]:border-line data-[overlay=true]:border-transparent data-[overlay=false]:bg-paper/90 data-[overlay=true]:bg-transparent data-[overlay=true]:text-paper data-[overlay=false]:backdrop-blur-md"
      >
        {children}
      </header>
    </>
  );
}
