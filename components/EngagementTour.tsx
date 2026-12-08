import { paginaEngagement } from "@/content/site";
import { OrganizerTour } from "./OrganizerTour";

/** Seção 4 da página do Engagement: mesmo tour narrado do Organizer, com o vídeo do Engagement. */
export function EngagementTour() {
  return <OrganizerTour tour={paginaEngagement.tour} />;
}
