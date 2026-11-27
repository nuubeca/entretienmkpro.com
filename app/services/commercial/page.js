import ServicePage from "../../../components/ServicePage";
import { getService } from "../../../lib/services";

export const metadata = {
  title: "Service Commercial - Entretien MK Pro",
  description: "L'équipe d'entretien MK Pro propose un service d'entretien ménager de qualité supérieure pour les entreprises à Sherbrooke et ses environs.",
};

export default function Commercial() {
  return <ServicePage service={getService("commercial")} />;
}
