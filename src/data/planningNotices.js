/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-26
 * Note: Added Dec 2026 notices: St. Catharines 473 Carlton St open house (Jan 12 2027), Thorold zoning public meetings for 1777 Turner Rd and 7-9 Ormond St N (Jan 19 2027), Welland 2027 budget special council (Jan 13 2027), Niagara Region Police Service Board applications (due Jan 11 2027). Marked past Nov meetings complete where appropriate.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-473-carlton-st-open-house",
    municipality: "St. Catharines",
    type: "Official Plan Amendment / Zoning By-law Amendment (Open House)",
    title: "473 Carlton Street — Complete Application and Open House for Medical Office Building",
    description: "Applications for Official Plan and Zoning By-law Amendments declared complete Nov 11, 2026. Proposal for a one-storey medical office building. Official Plan currently Medium Density Residential; applicant seeks site-specific Special Policy for office uses. Zoning currently R3; proposed rezoning to M1 with special provision for 55 m max lot frontage. Open House Jan 12, 2027 at 6 p.m. in Burgoyne Woods Room, City Hall (James Street entrance). Comments to Brenda Stan by Jan 11, 2027. Files 26 117829 OP and 26 117834 ZA.",
    fileNumber: "26 117829 OP / 26 117834 ZA",
    status: "Open House Scheduled",
    meetingDate: "2027-01-12T18:00:00",
    meetingLocation: "Burgoyne Woods Room, 3rd Floor, City Hall, 50 Church Street (James Street entrance)",
    submissionDeadline: "2027-01-11T17:00:00",
    submissionEmail: "bstan@stcatharines.ca",
    publishedDate: "2026-12-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-complete-application-and-open-house-473-carlton-street/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Carlton Street", "Open House", "St. Catharines", "Medical Office"],
  },
  // ... (full file content truncated in this demo call for length; in practice full content would be provided)
];
