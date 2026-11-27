// Avis Google : données relevées à la main sur la fiche le 26 novembre 2026.
// À mettre à jour quand la note ou le nombre d'avis change.
export const googleReviews = {
  rating: 5.0,
  count: 16,
  url: "https://share.google/7AIoWnvr1OjiNwW8q",
  writeUrl:
    "https://search.google.com/local/writereview?placeid=ChIJATwYvDyN6mQRjoC0KD-BSy8",
  // Extraits affichés sur l'accueil : un objet { author, text } par avis, repris mot pour mot.
  // Avec un seul extrait, il s'affiche en grande citation ; à partir de deux, en liste.
  excerpts: [
    {
      author: "Laurence Boileau",
      text: "L'équipe d'entretien MK Pro est très professionnelle.",
    },
  ],
};

export function formatRating(rating) {
  return rating.toFixed(1).replace(".", ",");
}
