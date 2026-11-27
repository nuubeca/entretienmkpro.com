import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import peltiLogo from "../public/images/pelti-web.png";
import { services } from "../lib/services";
import { site } from "../lib/site";
import Logo from "./Logo";

const linkClass =
  "inline-block py-[0.7rem] text-[0.95rem] text-paper/75 transition-colors duration-200 hover:text-paper";

export default function Footer() {
  return (
    <footer className="on-dark bg-ink-deep text-paper">
      <div className="container-page grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Link href="/" aria-label="Entretien MK Pro, accueil" className="inline-block py-2">
            <Logo className="text-[18px]" />
          </Link>
          <p className="display mt-6 max-w-sm text-[1.6rem] leading-snug text-paper/90">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="eyebrow text-gold">Services</h2>
          <ul className="mt-4">
            {services.map((service) => (
              <li key={service.href}>
                <Link href={service.href} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Entreprise" className="lg:col-span-2">
          <h2 className="eyebrow text-gold">Entreprise</h2>
          <ul className="mt-4">
            <li>
              <Link href="/a-propos" className={linkClass}>
                À propos
              </Link>
            </li>
            <li>
              <Link href="/contactez-nous" className={linkClass}>
                Contactez-nous
              </Link>
            </li>
            {site.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1.5`}
                >
                  {social.label}
                  <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-gold">Contact</h2>
          <ul className="mt-4">
            {site.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className={`${linkClass} whitespace-nowrap`}>
                  {phone.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page grid items-center gap-x-6 gap-y-2 py-6 text-[0.8rem] text-paper/60 sm:grid-cols-3">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a
            href="https://pelti.co/web"
            target="_blank"
            rel="noopener noreferrer"
            className="order-last inline-flex min-h-[2.75rem] items-center justify-self-start opacity-70 transition-opacity duration-200 hover:opacity-100 sm:order-none sm:justify-self-center"
          >
            <Image src={peltiLogo} alt="Site web par Pelti" className="h-6 w-auto" />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
          <p className="sm:text-right">{site.region}</p>
        </div>
      </div>
    </footer>
  );
}
