import ServicePage from "../../../components/ServicePage";
import { getService } from "../../../lib/services";

export const metadata = {
  title: "Service Résidentiel - Entretien MK Pro",
  description: "Entretien MK Pro propose un service d'entretien ménager complet à domicile à Sherbrooke et les environs.",
};

export default function Residentiel() {
  return <ServicePage service={getService("residentiel")} />;
}
