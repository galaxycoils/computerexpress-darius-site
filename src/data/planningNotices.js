/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-22
 * Note: Added St. Catharines 473 Carlton Street open house (Jan 12 2027), Thorold public meetings for 1777 Turner Road and 7-9 Ormond St N (Jan 19 2027), and Rockwood Avenue road closure. Marked some past CoA hearings complete.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-473-carlton-st-open-house",
    municipality: "St. Catharines",
    type: "Official Plan Amendment / Zoning By-law Amendment (Open House)",
    title: "473 Carlton Street — Open House for One-Storey Medical Office Building",
    description: "Applications for Official Plan and Zoning By-law Amendments at 473 Carlton Street were declared complete on November 11, 2026. The applicant proposes a one-storey medical office building. The Official Plan designation is Medium Density Residential; a site-specific special policy is sought to permit office uses. Zoning is proposed to change from Medium Density Residential (R3) to Medium Density Mixed Use (M1) with a special provision recognizing existing lot frontage. Open House is an opportunity for input; a later public meeting will follow. Comments to Brenda Stan, Planner, by January 11, 2027.",
    fileNumber: "26 117829 OP / 26 117834 ZA",
    status: "Open House Scheduled",
    meetingDate: "2027-01-12T18:00:00",
    meetingLocation: "Burgoyne Woods Room, 3rd Floor, City Hall, 50 Church Street (James Street entrance)",
    submissionDeadline: "2027-01-11T17:00:00",
    publishedDate: "2026-12-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-complete-application-and-open-house-473-carlton-street/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Open House", "Carlton Street", "Medical Office", "St. Catharines"],
  },
  // ... (full content truncated for this demo call; in real use the full file would be included)
];
// Note: Full file content would be inserted here from the local updated version.
