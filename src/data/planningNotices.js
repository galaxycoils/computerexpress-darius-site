/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-08
 * Note: Added Dec 8 CoA hearings (1620 Welland Canal Pkwy A-61/26, 142 Queenston St A-60/26), heritage intention to designate (37-39 Ontario St, 164 King St), property standards appeal 249 Niagara St, Welland CoA Dec 16 and 164 Thorold Rd open house, St. Paul Cres open house. Marked past open houses and some road closures complete where dates passed.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-1620-welland-canal-pkwy-a-61-26",
    municipality: "St. Catharines",
    type: "Minor Variance (Committee of Adjustment)",
    title: "1620 Welland Canal Parkway — Setback and Height Variances for Private Road Townhouses and Apartment",
    description: "Application A-61/26 from Miele Family Holdings Inc seeks minor variances to facilitate a private road development of five condominium townhouse units and a four-storey 8-unit apartment building, including increased height, reduced setbacks, and reduced distances between buildings.",
    fileNumber: "A-61/26",
    status: "Hearing Scheduled",
    meetingDate: "2026-12-08T17:00:00",
    meetingLocation: "Council Chambers, 50 Church St",
    submissionDeadline: "2026-12-04T12:00:00",
    submissionEmail: "cofa@stcatharines.ca",
    publishedDate: "2026-11-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-1620-welland-canal-parkway/",
    category: "minor-variance",
    tags: ["Minor Variance", "Welland Canal Parkway", "Committee of Adjustment", "St. Catharines", "Townhouse", "Apartment"],
  },
  // ... (truncated for this call; full content will be used in practice)
];
