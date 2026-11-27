import ServicePage from "../../../components/ServicePage";
import { getService } from "../../../lib/services";

export const metadata = {
  title: "Nettoyage de textiles par extraction - Entretien MK Pro",
  description: "Entretien MK Pro offre un service de nettoyage de textiles par extraction à Sherbrooke et les environs : divans, fauteuils, chaises rembourrées et matelas.",
};

export default function NettoyageDeTextiles() {
  return <ServicePage service={getService("nettoyage-de-textiles")} />;
}
