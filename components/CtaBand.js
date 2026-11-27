import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import detailImage from "../public/images/detail.jpg";
import { site } from "../lib/site";

export default function CtaBand() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-deep text-paper">
      <Image
        src={detailImage}
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        className="-z-10 object-cover opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-deep via-ink-deep/85 to-ink-deep/40"
      />

      <div className="container-page py-24 lg:py-36">
        <div className="reveal max-w-2xl">
          <p className="eyebrow text-gold">Soumission gratuite</p>
          <h2 className="display mt-6 text-[2.6rem] sm:text-6xl lg:text-7xl">
            Parlons de votre espace.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
            Décrivez-nous vos besoins : nous adaptons notre offre de service en
            conséquence.
          </p>

          <div className="mt-10 flex flex-col gap-x-10 gap-y-6 sm:flex-row sm:items-center">
            <Link href="/contactez-nous" className="btn btn-paper">
              Obtenir ma soumission
              <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
            </Link>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-1">
              {site.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 whitespace-nowrap py-3 text-[0.95rem] font-medium text-paper/90 transition-colors duration-200 hover:text-gold-light"
                  >
                    <Phone aria-hidden="true" className="text-gold" size={15} strokeWidth={1.5} />
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
