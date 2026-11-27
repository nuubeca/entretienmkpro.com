import { ArrowUpRight, Star } from "lucide-react";
import { formatRating, googleReviews } from "../lib/reviews";

// Note et extraits d'avis Google. Les données viennent de lib/reviews.js (mise à jour manuelle).
export default function GoogleReviews() {
  const { rating, count, url, excerpts } = googleReviews;
  const ratingLabel = formatRating(rating);
  const filledStars = Math.round(rating);
  const isSingle = excerpts.length === 1;

  return (
    <section className="bg-sand">
      <div className="container-page py-24 lg:py-32">
        <div className="grid items-center gap-x-20 gap-y-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow text-gold-deep">Avis Google</p>
            <h2 className="display mt-6 text-4xl sm:text-5xl">
              Ce que disent nos clients.
            </h2>

            <div className="mt-10 flex items-center gap-6">
              <p className="display text-[5rem] leading-none sm:text-[6rem]">
                {ratingLabel}
              </p>
              <div>
                <div
                  role="img"
                  aria-label={`Note de ${ratingLabel} sur 5`}
                  className="flex gap-1 text-gold-deep"
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      aria-hidden="true"
                      size={20}
                      strokeWidth={1.25}
                      fill={index < filledStars ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[0.95rem] text-muted">
                  {count} avis sur Google
                </p>
              </div>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline mt-10"
            >
              Lire les avis sur Google
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>

          {excerpts.length > 0 && (
            <div className="reveal lg:col-span-7">
              {excerpts.map((excerpt) => (
                <figure
                  key={excerpt.author}
                  className="border-t border-ink/15 py-8 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <blockquote
                    className={
                      isSingle
                        ? "display text-[1.9rem] leading-[1.2] sm:text-4xl sm:leading-[1.18] lg:text-[2.75rem]"
                        : "text-lg leading-relaxed"
                    }
                  >
                    «&nbsp;{excerpt.text}&nbsp;»
                  </blockquote>
                  <figcaption className="mt-5 text-[0.95rem] text-muted">
                    <span className="font-medium text-ink">{excerpt.author}</span>
                    {" · "}Avis Google
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
