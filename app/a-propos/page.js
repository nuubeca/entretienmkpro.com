import Image from "next/image";
import CtaBand from "../../components/CtaBand";
import ServiceIndex from "../../components/ServiceIndex";
import { services } from "../../lib/services";
import aboutImage from "../../public/images/a-propos.jpg";

export const metadata = {
  title: "À propos de nous - Entretien MK Pro",
  description: "Entretien MK Pro est une entreprise familiale fondée en 2021. Notre équipe de techniciens qualifiés effectue votre entretien ménager selon vos besoins.",
};

const values = [
  "Environnement",
  "Intégrité",
  "Professionnalisme",
  "Service de qualité",
];

export default function Apropos() {
  return (
    <>
      <section className="container-page pb-20 pt-32 lg:pb-28 lg:pt-44">
        <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="enter eyebrow flex items-center gap-4 text-gold-deep">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              À propos de nous
            </p>
            <h1
              className="enter display mt-7 text-[2.9rem] sm:text-6xl lg:text-[4.6rem]"
              style={{ "--delay": "80ms" }}
            >
              Une entreprise familiale fondée en 2021.
            </h1>
          </div>
          <p
            className="enter text-lg leading-relaxed text-muted lg:col-span-5 lg:pb-3"
            style={{ "--delay": "160ms" }}
          >
            Notre équipe de techniciens qualifiés effectue votre entretien
            ménager selon vos besoins, pour un résultat de qualité irréprochable,
            et ce, dans le plus grand respect de l&apos;environnement.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-white/60">
        <div className="container-page py-20 lg:py-32">
          <div className="grid items-center gap-x-20 gap-y-14 lg:grid-cols-12">
            <div className="reveal lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={aboutImage}
                  alt="Linges de microfibre pliés, vaporisateurs en verre ambré, brosse en bois et branche d'eucalyptus sur un comptoir de pierre."
                  fill
                  sizes="(min-width: 1024px) 32rem, 100vw"
                  placeholder="blur"
                  className="object-cover sm:object-[center_65%] lg:object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="eyebrow text-gold-deep">Nos valeurs</h2>
              <ul className="reveal mt-8 border-t border-line">
                {values.map((value, index) => (
                  <li
                    key={value}
                    className="flex items-baseline gap-6 border-b border-line py-5 lg:py-6"
                  >
                    <span className="w-7 shrink-0 text-[0.7rem] font-semibold tracking-[0.2em] text-gold-deep">
                      0{index + 1}
                    </span>
                    <span className="display text-3xl sm:text-4xl lg:text-[2.75rem]">
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
              <blockquote className="reveal mt-10 max-w-xl text-lg leading-relaxed text-muted">
                «&nbsp;Des valeurs telles que l&apos;environnement,
                l&apos;intégrité, le professionnalisme et un service de qualité
                ne sont qu&apos;un avant-goût de ce qu&apos;Entretien MK Pro
                pourra vous offrir.&nbsp;»
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page py-20 lg:py-28">
          <h2 className="eyebrow text-gold-deep">Nos services</h2>
          <div className="mt-8">
            <ServiceIndex items={services} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
