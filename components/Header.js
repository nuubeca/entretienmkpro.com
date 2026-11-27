import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "../lib/services";
import { site } from "../lib/site";
import HeaderShell from "./HeaderShell";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLink from "./NavLink";

export default function Header() {
  const serviceLinks = services.map(({ href, name, navLabel, number }) => ({
    href,
    name,
    navLabel,
    number,
  }));

  return (
    <HeaderShell>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          aria-label="Entretien MK Pro, accueil"
          className="inline-flex min-h-[2.75rem] items-center"
        >
          <Logo className="text-[15px] lg:text-[16px]" />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex xl:gap-10"
        >
          {serviceLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.navLabel}
            </NavLink>
          ))}
          <NavLink href="/a-propos">À propos</NavLink>
        </nav>

        <div className="flex items-center">
          <Link
            href="/contactez-nous"
            className="hidden min-h-[2.75rem] cursor-pointer items-center gap-2.5 rounded-[3px] border border-ink bg-ink px-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-200 ease-out hover:bg-ink-soft group-data-[overlay=true]/header:border-paper/45 group-data-[overlay=true]/header:bg-transparent group-data-[overlay=true]/header:hover:border-paper group-data-[overlay=true]/header:hover:bg-paper group-data-[overlay=true]/header:hover:text-ink lg:inline-flex"
          >
            Soumission gratuite
            <ArrowRight aria-hidden="true" size={15} strokeWidth={1.75} />
          </Link>
          <MobileMenu services={serviceLinks} phones={site.phones} />
        </div>
      </div>
    </HeaderShell>
  );
}
