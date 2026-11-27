import { ArrowUpRight } from "lucide-react";
import ContactFormClient from "../../components/ContactFormClient";
import { formatRating, googleReviews } from "../../lib/reviews";
import { site } from "../../lib/site";
import { sendContactForm } from "../actions";

export const metadata = {
  title: "Contactez-nous - Entretien MK Pro",
  description: "Contactez Entretien MK Pro pour obtenir une soumission gratuite pour vos besoins d'entretien ménager à Sherbrooke.",
};

const rowClass = "grid gap-2 border-b border-line py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6";
const termClass = "eyebrow text-muted sm:pt-4";
const linkClass = "inline-flex min-h-[2.75rem] items-center text-[1.05rem] font-medium underline-offset-4 hover:underline";

export default function ContactezNous() {
  return (
    <>
      <section className="container-page pb-20 pt-32 lg:pb-28 lg:pt-44">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="enter eyebrow flex items-center gap-4 text-gold-deep">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Soumission gratuite
            </p>
            <h1
              className="enter display mt-7 text-[2.9rem] sm:text-6xl lg:text-[3.4rem] xl:text-[4rem]"
              style={{ "--delay": "80ms" }}
            >
              Contactez-nous
            </h1>
            <p
              className="enter mt-7 max-w-md text-lg leading-relaxed text-muted"
              style={{ "--delay": "160ms" }}
            >
              Remplissez le formulaire de demande de soumission, ou joignez-nous
              directement par téléphone ou par courriel.
            </p>

            <dl
              className="enter mt-12 border-t border-line"
              style={{ "--delay": "240ms" }}
            >
              <div className={rowClass}>
                <dt className={termClass}>Téléphone</dt>
                <dd className="flex flex-col items-start">
                  {site.phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className={linkClass}>
                      {phone.label}
                    </a>
                  ))}
                </dd>
              </div>
              <div className={rowClass}>
                <dt className={termClass}>Courriel</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className={rowClass}>
                <dt className={termClass}>Territoire</dt>
                <dd className="flex min-h-[2.75rem] items-center text-[1.05rem] font-medium">{site.region}</dd>
              </div>
              <div className={rowClass}>
                <dt className={termClass}>Avis Google</dt>
                <dd className="flex flex-col items-start">
                  <a
                    href={googleReviews.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} gap-1.5`}
                  >
                    {formatRating(googleReviews.rating)} sur 5 · {googleReviews.count} avis
                    <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                  <a
                    href={googleReviews.writeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} gap-1.5`}
                  >
                    Laisser un avis
                    <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="enter lg:col-span-7" style={{ "--delay": "200ms" }}>
            <div className="rounded-[3px] border border-line bg-white/70 p-6 sm:p-10 lg:p-12">
              <h2 className="display text-[1.75rem]">Demande de soumission</h2>
              <div className="mt-8">
                <ContactFormClient action={sendContactForm} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Carte" className="map-frame border-t border-line">
        <iframe
          title="Carte Google Maps : Entretien MK Pro, Sherbrooke"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7908.806219764724!2d-73.56241227337188!3d45.50634925683275!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cb7b3bde60eb1f1%3A0xf7d99b8ac0b76f98!2s721%20Rue%20des%20Capucines%2C%20Sherbrooke%2C%20QC%20J1E%200G5!5e0!3m2!1sfr!2sca!4v1648775643555!5m2!1sfr!2sca"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[24rem] w-full border-0 lg:h-[30rem]"
        />
      </section>
    </>
  );
}
