// Mot-symbole composé en texte, fidèle à la structure du logo d'origine
// (ENTRETIEN · MK doré · PRO). Net à toute taille, lisible sur fond clair ou sombre.
// La taille se règle par le font-size du parent (ex. className="text-[16px]").
export default function Logo({ className = "" }) {
  return (
    <span
      className={`inline-flex select-none items-center gap-[0.6em] whitespace-nowrap leading-none ${className}`}
    >
      <span className="-mr-[0.3em] text-[0.62em] font-medium uppercase tracking-[0.3em]">
        Entretien
      </span>
      <span className="bg-gradient-to-b from-[#E6D08A] via-[#C3A458] to-[#97793A] bg-clip-text font-display text-[2.1em] leading-[0.9] text-transparent">
        MK
      </span>
      <span className="text-[0.62em] font-medium uppercase tracking-[0.3em]">
        Pro
      </span>
    </span>
  );
}
