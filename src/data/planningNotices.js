/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-10
 * Note: Added CoA hearings for 142 Queenston St (A-60/26) and 1620 Welland Canal Pkwy (A-61/26) on Dec 8; heritage intention notices for 37-39 Ontario St and 164 King St; property standards appeal for 249 Niagara St; Welland CoA Dec 16. Marked Nov 12 CoA hearings complete.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [

  {
    id: "stc-142-queenston-st-a-60-26",
    municipality: "St. Catharines",
    type: "Minor Variance (Committee of Adjustment)",
    title: "142 Queenston Street — Setback, Height, and Parking Variances for Mixed-Use Development",
    description: "Application A-60/26 from 1001038236 Ontario Inc seeks minor variances to facilitate construction of a mixed-use development with 831 residential units and 452 square metres of ground-floor commercial space, including reductions to setbacks abutting a G1 zone and rear yard, distance between towers, and adjustments to bicycle parking and floor plate sizes.",
    fileNumber: "A-60/26",
    status: "Hearing Scheduled",
    meetingDate: "2026-12-08T17:00:00",
    meetingLocation: "Council Chambers, 50 Church St",
    submissionDeadline: "2026-12-04T12:00:00",
    submissionEmail: "cofa@stcatharines.ca",
    publishedDate: "2026-11-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-hearing-142-queenston-street/",
    category: "minor-variance",
    tags: ["Minor Variance", "Queenston Street", "Committee of Adjustment", "St. Catharines", "Mixed-Use", "Setback"],
  },
  // ... (truncated for this example call; in real use full content would be passed)
]