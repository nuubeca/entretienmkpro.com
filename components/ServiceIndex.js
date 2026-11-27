import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Liste éditoriale de services : numéro, nom, résumé, flèche.
export default function ServiceIndex({ items }) {
  return (
    <ul className="border-t border-line">
      {items.map((service) => (
        <li key={service.href} className="border-b border-line">
          <Link
            href={service.href}
            className="group flex items-center gap-5 py-6 sm:gap-8 lg:py-7"
          >
            <span className="w-7 shrink-0 text-[0.7rem] font-semibold tracking-[0.2em] text-gold-deep">
              {service.number}
            </span>
            <span className="display flex-1 text-2xl transition-colors duration-200 group-hover:text-gold-deep sm:text-3xl lg:text-4xl">
              {service.name}
            </span>
            <span className="hidden max-w-xs flex-1 text-[0.95rem] leading-relaxed text-muted md:block">
              {service.summary}
            </span>
            <ArrowRight aria-hidden="true" className="arrow" size={20} strokeWidth={1.25} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
