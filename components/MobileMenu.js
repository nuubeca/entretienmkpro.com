"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

// Menu plein écran en <dialog> natif : piège à focus, touche Échap et fond inerte
// sont gérés par le navigateur, sans état React ni écouteur global.
export default function MobileMenu({ services, phones }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const openMenu = () => {
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-label="Ouvrir le menu"
        className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden"
      >
        <Menu aria-hidden="true" size={26} strokeWidth={1.4} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink-deep p-0 text-paper backdrop:bg-ink-deep"
      >
        <div className="flex min-h-full flex-col">
          <div className="container-page flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="Entretien MK Pro, accueil"
              className="inline-flex min-h-[2.75rem] items-center"
            >
              <Logo className="text-[15px]" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Fermer le menu"
              className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center"
            >
              <X aria-hidden="true" size={26} strokeWidth={1.4} />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="container-page flex-1 pb-8 pt-6">
            <p className="eyebrow text-gold">Services</p>
            <ul className="mt-4 border-t border-paper/15">
              {services.map((service, index) => (
                <li
                  key={service.href}
                  className="enter border-b border-paper/15"
                  style={{ "--delay": `${60 + index * 50}ms` }}
                >
                  <Link
                    href={service.href}
                    onClick={closeMenu}
                    className="flex min-h-[4rem] items-baseline gap-4 py-4"
                  >
                    <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
                      {service.number}
                    </span>
                    <span className="font-display text-[1.7rem] leading-tight">
                      {service.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul
              className="enter mt-8 flex gap-8 text-[0.95rem] font-medium"
              style={{ "--delay": "280ms" }}
            >
              <li>
                <Link href="/a-propos" onClick={closeMenu} className="block py-3">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contactez-nous" onClick={closeMenu} className="block py-3">
                  Contactez-nous
                </Link>
              </li>
            </ul>
          </nav>

          <div
            className="enter container-page shrink-0 pb-8"
            style={{ "--delay": "340ms" }}
          >
            <Link
              href="/contactez-nous"
              onClick={closeMenu}
              className="btn btn-paper w-full"
            >
              Soumission gratuite
              <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
            </Link>
            <ul className="mt-5 flex justify-between gap-4 text-sm text-paper/75">
              {phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="block py-3">
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
