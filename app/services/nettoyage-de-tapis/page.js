import ServicePage from "../../../components/ServicePage";
import { getService } from "../../../lib/services";

export const metadata = {
  title: "Nettoyage de tapis par extraction - Entretien MK Pro",
  description: "Entretien MK Pro offre un service de nettoyage de tapis par extraction à Sherbrooke et les environs : tapis mur à mur, carpettes, escaliers et espaces commerciaux.",
};

export default function NettoyageDeTapis() {
  return <ServicePage service={getService("nettoyage-de-tapis")} />;
}
