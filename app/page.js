import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Droplets,
  Leaf,
  SlidersHorizontal,
} from "lucide-react";
import CtaBand from "../components/CtaBand";
import GoogleReviews from "../components/GoogleReviews";
import HeroScrub from "../components/HeroScrub";
import { services } from "../lib/services";
import aboutImage from "../public/images/a-propos.jpg";
import heroEndImage from "../public/images/hero-end.jpg";
import heroImage from "../public/images/hero.jpg";

export const metadata = {
  title: "Entretien MK Pro - Vos spécialistes de l'entretien à Sherbrooke",
  description: "Nous offrons des services d'entretien ménager commercial et résidentiel à Sherbrooke et les environs.",
  alternates: {
    canonical: "https://entretienmkpro.com",
  },
};

// Même cadrage pour la photo et la vidéo du héros, afin qu'elles se superposent exactement.
const HERO_FRAMING = "object-right lg:object-[55%_center] xl:object-[75%_center]";

const commitments = [
  {
    icon: Leaf,
    title: "Produits biodégradables",
    text: "Nous fournissons des produits biodégradables, dans le plus grand respect de l'environnement.",
  },
  {
    icon: BadgeCheck,
    title: "Techniciens qualifiés",
    text: "Une équipe de techniciens qualifiés, pour un résultat de qualité irréprochable.",
  },
  {
    icon: Droplets,
    title: "Nettoyage en profondeur",
    text: "L'extraction déloge la saleté au cœur des fibres des tapis et des textiles.",
  },
  {
    icon: SlidersHorizontal,
    title: "Service sur mesure",
    text: "Une offre adaptée à vos besoins, précédée d'une soumission gratuite.",
  },
];

const values = [
  "Environnement",
  "Intégrité",
  "Professionnalisme",
  "Service de qualité",
];

export default function Home() {
  return (
    <>
      {/* Héros : photo et texte empilés sur mobile ; dès lg, le texte est posé sur le mur de la photo.
          HeroScrub ajoute la vidéo (la caméra avance dans la pièce) et, sur ordinateur, épingle le héros
          le temps de la séquence. Sans vidéo, le héros reste exactement cette photo fixe. */}
      <section data-hero className="on-dark relative bg-ink-deep text-paper">
        <div
          data-hero-pinned
          className="relative isolate overflow-hidden lg:sticky lg:top-0 lg:flex lg:min-h-[max(40rem,100svh)] lg:flex-col lg:justify-center"
        >
          <div className="relative h-[44svh] min-h-[18rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto lg:min-h-0">
            <Image
              src={heroImage}
              alt="Séjour contemporain immaculé, baigné de lumière naturelle, ouvert sur une cuisine au comptoir de marbre."
              fill
              preload
              sizes="(min-width: 1024px) 130vw, 190vw"
              placeholder="blur"
              className={`settle object-cover ${HERO_FRAMING}`}
            />
            <HeroScrub
              src="/videos/hero-scroll.mp4"
              mobileSrc="/videos/hero-mobile.mp4"
              className={`settle absolute inset-0 h-full w-full object-cover ${HERO_FRAMING}`}
            />
            {/* Dernière image de la séquence en haute définition : affichée quand la caméra s'arrête. */}
            <Image
              data-hero-end
              src={heroEndImage}
              alt=""
              fill
              loading="lazy"
              sizes="130vw"
              className={`object-cover ${HERO_FRAMING}`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-deep/80 to-transparent"
            />
            <div
              data-hero-scrim
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-r from-ink-deep/50 via-transparent to-transparent lg:block"
            />
          </div>

          <div
            data-hero-beat="1"
            className="container-page relative pb-16 pt-12 lg:pb-[26svh] lg:pt-24"
          >
            <div className="max-w-xl">
              <p className="enter eyebrow flex items-center gap-4 text-gold">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                Entretien ménager · Sherbrooke
              </p>
              <h1
                className="enter display mt-7 text-[2.7rem] sm:text-6xl lg:max-w-[9.5em] lg:text-[clamp(3.25rem,4.3vw,4rem)]"
                style={{ "--delay": "100ms" }}
              >
                Pour un environnement sain, sans compromis.
              </h1>
              <p
                className="enter mt-7 max-w-md text-[1.05rem] leading-relaxed text-paper/85 lg:text-lg"
                style={{ "--delay": "200ms" }}
              >
                Entretien ménager résidentiel et commercial, nettoyage de tapis
                et de textiles par extraction, à Sherbrooke et dans les environs.
              </p>
              <div
                className="enter mt-10 flex flex-col gap-x-9 gap-y-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center"
                style={{ "--delay": "300ms" }}
              >
                <Link href="/contactez-nous" className="btn btn-paper">
                  Soumission gratuite
                  <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
                </Link>
                <Link
                  href="#services"
                  className="group inline-flex min-h-[3.25rem] items-center justify-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em]"
                >
                  <span className="link-line">Découvrir nos services</span>
                  <ArrowDown aria-hidden="true" size={16} strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>

          {/* Second message, affiché seulement pendant la séquence (voir globals.css). */}
          <div
            data-hero-beat="2"
            className="pointer-events-none absolute inset-x-0 bottom-[11svh]"
          >
            <div className="container-page">
              <div className="max-w-lg rounded-[3px] border border-paper/15 bg-ink-deep/60 p-8 backdrop-blur-md xl:p-10">
                <p className="eyebrow text-gold">Entreprise familiale · Fondée en 2021</p>
                <p className="display mt-5 text-[1.9rem] leading-[1.18] xl:text-[2.25rem]">
                  Un résultat de qualité irréprochable, dans le plus grand respect
                  de l&apos;environnement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Présentation */}
      <section className="container-page py-24 lg:py-40">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <p className="eyebrow text-gold-deep lg:col-span-3 lg:pt-5">
            Entretien MK Pro
          </p>
          <div className="lg:col-span-9">
            <p className="reveal display text-[1.9rem] leading-[1.2] sm:text-4xl sm:leading-[1.18] lg:text-[3.25rem] lg:leading-[1.14]">
              Une entreprise familiale fondée en 2021, au service des foyers et
              des entreprises de Sherbrooke et des environs.
            </p>
            <div className="reveal mt-12 grid gap-x-16 gap-y-8 md:grid-cols-2">
              <p className="text-lg leading-relaxed text-muted">
                Notre équipe de techniciens qualifiés effectue votre entretien
                ménager selon vos besoins, pour un résultat de qualité
                irréprochable, et ce, dans le plus grand respect de
                l&apos;environnement.
              </p>
              <div className="md:pt-1">
                <Link
                  href="/a-propos"
                  className="group inline-flex min-h-[2.75rem] items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em]"
                >
                  <span className="link-line">À propos de nous</span>
                  <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 border-t border-line">
        <div className="container-page py-24 lg:py-40">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow text-gold-deep">Nos services</p>
              <h2 className="display mt-6 max-w-2xl text-4xl sm:text-5xl lg:text-6xl">
                Quatre expertises, une même exigence.
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-muted lg:pb-2">
              Chaque service est défini en fonction de vos besoins, à domicile
              comme en entreprise.
            </p>
          </div>

          <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 sm:pb-24 lg:mt-20 lg:gap-x-16 lg:gap-y-24">
            {services.map((service) => (
              <li key={service.slug} className="sm:even:translate-y-24">
                <Link href={service.href} className="reveal group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1344px) 36rem, (min-width: 640px) 46vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-7 flex items-start gap-5">
                    <span className="pt-2.5 text-[0.7rem] font-semibold tracking-[0.2em] text-gold-deep">
                      {service.number}
                    </span>
                    <div className="flex-1">
                      <h3 className="display text-[1.9rem] lg:text-[2.4rem]">
                        {service.heading ?? service.name}
                      </h3>
                      <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
                        {service.summary}
                      </p>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className="arrow mt-2.5"
                      size={22}
                      strokeWidth={1.25}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engagements */}
      <section className="on-dark bg-ink text-paper">
        <div className="container-page py-24 lg:py-40">
          <p className="eyebrow text-gold">Nos engagements</p>
          <h2 className="display mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            Un résultat irréprochable, dans le respect de l&apos;environnement.
          </h2>

          <ul className="mt-16 grid gap-px border-y border-paper/15 bg-paper/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {commitments.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="bg-ink py-10 sm:px-10 sm:max-lg:odd:pl-0 sm:max-lg:even:pr-0 lg:py-12 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="reveal">
                  <Icon aria-hidden="true" className="text-gold" size={30} strokeWidth={1.1} />
                  <h3 className="display mt-8 text-[1.45rem] leading-snug">{title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-paper/75">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GoogleReviews />

      {/* Valeurs */}
      <section className="container-page py-24 lg:py-40">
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
            <p className="eyebrow text-gold-deep">Nos valeurs</p>
            <blockquote className="reveal display mt-8 text-[1.7rem] leading-[1.25] sm:text-4xl sm:leading-[1.2] lg:text-[2.6rem]">
              «&nbsp;Des valeurs telles que l&apos;environnement,
              l&apos;intégrité, le professionnalisme et un service de qualité ne
              sont qu&apos;un avant-goût de ce qu&apos;Entretien MK Pro pourra
              vous offrir.&nbsp;»
            </blockquote>
            <ul className="reveal mt-12 grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
              {values.map((value, index) => (
                <li
                  key={value}
                  className="flex items-baseline gap-5 border-b border-line py-5"
                >
                  <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold-deep">
                    0{index + 1}
                  </span>
                  <span className="text-[1.05rem] font-medium">{value}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Link href="/a-propos" className="btn btn-outline">
                À propos de nous
                <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
