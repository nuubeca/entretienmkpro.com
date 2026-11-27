import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "../lib/services";
import CtaBand from "./CtaBand";
import ServiceIndex from "./ServiceIndex";

// Gabarit commun aux quatre pages de service. Le contenu vient de lib/services.js.
export default function ServicePage({ service }) {
  const otherServices = services.filter((other) => other.slug !== service.slug);

  return (
    <>
      <section className="container-page pb-20 pt-32 lg:pb-28 lg:pt-36">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="enter eyebrow flex items-center gap-4 text-gold-deep">
              <span>Service {service.number}</span>
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              <span className="text-muted">Entretien MK Pro</span>
            </p>
            <h1
              className="enter display mt-7 text-[2.9rem] sm:text-6xl lg:text-[4.6rem]"
              style={{ "--delay": "80ms" }}
            >
              {service.heading ?? service.name}
            </h1>
            <p
              className="enter mt-7 max-w-xl text-lg leading-relaxed text-muted"
              style={{ "--delay": "160ms" }}
            >
              {service.intro}
            </p>
            <div className="enter mt-10" style={{ "--delay": "240ms" }}>
              <Link href="/contactez-nous" className="btn btn-ink w-full sm:w-auto">
                Soumission gratuite
                <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                preload
                sizes="(min-width: 1024px) 32rem, 100vw"
                placeholder="blur"
                className="settle object-cover sm:object-[center_65%] lg:object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white/60">
        <div className="container-page py-20 lg:py-28">
          <div className="grid gap-y-16">
            {service.groups.map((group) => (
              <div key={group.title} className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
                <h2 className="reveal display text-3xl lg:col-span-4 lg:text-[2.5rem]">
                  {group.title}
                </h2>
                <ul className="reveal border-t border-line lg:col-span-8">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-5 border-b border-line py-5 text-[1.05rem] leading-relaxed"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-gold-deep"
                        size={18}
                        strokeWidth={1.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {(service.notes.length > 0 || service.crossLink) && (
            <div className="reveal mt-12 grid gap-x-16 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-muted lg:col-span-8 lg:col-start-5">
                {service.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
                {service.crossLink && (
                  <p className="pt-2">
                    <Link
                      href={service.crossLink.href}
                      className="group inline-flex min-h-[2.75rem] items-center gap-3 font-medium text-ink"
                    >
                      <span className="link-line">{service.crossLink.label}</span>
                      <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
                    </Link>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page py-20 lg:py-24">
          <h2 className="eyebrow text-gold-deep">Nos autres services</h2>
          <div className="mt-8">
            <ServiceIndex items={otherServices} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
