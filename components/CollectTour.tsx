import { paginaCollect } from "@/content/site";
import { OrganizerTour } from "./OrganizerTour";

/** Seção 4 da página do Collect: mesmo tour narrado do Organizer, com o vídeo do Collect. */
export function CollectTour() {
  return <OrganizerTour tour={paginaCollect.tour} />;
}
