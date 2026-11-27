import commercialImage from "../public/images/service-commercial.jpg";
import residentielImage from "../public/images/service-residentiel.jpg";
import tapisImage from "../public/images/service-tapis.jpg";
import textilesImage from "../public/images/service-textiles.jpg";

// Source unique des quatre services : navigation, cartes d'accueil et pages de service.
export const services = [
  {
    slug: "residentiel",
    href: "/services/residentiel",
    number: "01",
    name: "Résidentiel",
    navLabel: "Résidentiel",
    summary: "Un service d'entretien ménager complet à domicile.",
    intro:
      "Entretien MK Pro propose un service d'entretien ménager complet à domicile.",
    image: residentielImage,
    imageAlt:
      "Cuisine impeccable : comptoir de marbre, robinet en laiton et armoires bleu pétrole.",
    groups: [
      {
        title: "Le service de base comprend",
        items: [
          "Nettoyage des surfaces de plancher et des tapis (aspirateur, vadrouille)",
          "Nettoyage des surfaces de comptoirs et des armoires",
          "Nettoyage des salles de bain : lavabos, toilettes, douche et bain",
          "Époussetage en surface",
          "Nettoyage de l'extérieur des électroménagers",
          "Produits biodégradables fournis",
        ],
      },
    ],
    notes: [
      "Nous pouvons adapter l'offre de service selon vos besoins : il suffit de nous contacter pour obtenir une soumission gratuite.",
      "Le service de grand ménage est également offert; il est conseillé de le faire au moins une fois par année.",
    ],
    crossLink: {
      href: "/services/nettoyage-de-tapis",
      label: "Informez-vous également sur notre service de nettoyage de tapis par extraction",
    },
  },
  {
    slug: "commercial",
    href: "/services/commercial",
    number: "02",
    name: "Commercial",
    navLabel: "Commercial",
    summary: "Un entretien ménager de qualité supérieure pour les entreprises.",
    intro:
      "L'équipe d'Entretien MK Pro propose un service d'entretien ménager de qualité supérieure pour les entreprises situées à Sherbrooke et ses environs. Ce service est défini en fonction des besoins spécifiques du client.",
    image: commercialImage,
    imageAlt:
      "Corridor de bureaux aux cloisons vitrées, plancher de terrazzo poli qui reflète la lumière.",
    groups: [
      {
        title: "Différentes industries",
        items: [
          "Bureaux professionnels",
          "Écoles et garderies",
          "Restaurants et bars",
          "Commerces de détail",
          "Centres de conditionnement physique et spas",
          "Ménage après construction ou rénovation",
          "Entretien de parc immobilier et service de conciergerie",
          "Industriel et usine",
        ],
      },
    ],
    notes: [],
  },
  {
    slug: "nettoyage-de-tapis",
    href: "/services/nettoyage-de-tapis",
    number: "03",
    name: "Nettoyage de tapis",
    heading: "Nettoyage de tapis par extraction",
    navLabel: "Tapis",
    summary: "Un nettoyage en profondeur des tapis, par extraction.",
    intro:
      "Entretien MK Pro offre un service de nettoyage de tapis par extraction. Une solution nettoyante est injectée au cœur des fibres, puis aussitôt aspirée avec la saleté qu'elle a délogée : le tapis est nettoyé en profondeur, et non seulement en surface.",
    image: tapisImage,
    imageAlt:
      "Main gantée guidant une tige d'extraction en acier inoxydable sur un tapis crème, devant un divan et un mur bleu pétrole.",
    groups: [
      {
        title: "Ce que nous nettoyons",
        items: [
          "Tapis mur à mur",
          "Carpettes et tapis décoratifs",
          "Escaliers et corridors recouverts de tapis",
          "Tapis de bureaux et d'espaces commerciaux",
        ],
      },
      {
        title: "Le nettoyage par extraction",
        items: [
          "Prétraitement des taches et des zones de passage",
          "Injection d'une solution nettoyante au cœur des fibres",
          "Extraction de la saleté et de l'humidité par aspiration",
        ],
      },
    ],
    notes: [
      "Un temps de séchage est à prévoir avant de circuler sur le tapis; il varie selon le tapis et l'aération de la pièce.",
      "Chaque tapis est différent : contactez-nous pour obtenir une soumission gratuite.",
    ],
  },
  {
    slug: "nettoyage-de-textiles",
    href: "/services/nettoyage-de-textiles",
    number: "04",
    name: "Nettoyage de textiles",
    heading: "Nettoyage de textiles par extraction",
    navLabel: "Textiles",
    summary: "Divans, fauteuils et matelas nettoyés par extraction.",
    intro:
      "Entretien MK Pro offre un service de nettoyage de textiles par extraction. C'est le même procédé que pour les tapis, adapté aux tissus d'ameublement : la solution nettoyante est injectée dans le tissu, puis aspirée avec la saleté.",
    image: textilesImage,
    imageAlt:
      "Main gantée passant un outil d'extraction à tête transparente sur le coussin d'un divan en tissu clair.",
    groups: [
      {
        title: "Ce que nous nettoyons",
        items: [
          "Divans, causeuses et canapés",
          "Fauteuils et chaises rembourrées",
          "Matelas",
          "Taches sur les tissus",
        ],
      },
      {
        title: "Le nettoyage par extraction",
        items: [
          "Vérification du tissu et prétraitement des taches",
          "Injection d'une solution nettoyante dans le tissu",
          "Extraction de la saleté et de l'humidité par aspiration",
        ],
      },
    ],
    notes: [
      "Un temps de séchage est à prévoir avant d'utiliser le meuble; il varie selon le tissu et l'aération de la pièce.",
      "Certains tissus délicats demandent une évaluation : contactez-nous pour obtenir une soumission gratuite.",
    ],
  },
];

export function getService(slug) {
  return services.find((service) => service.slug === slug);
}
