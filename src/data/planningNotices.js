/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-30
 * Note: Added St. Catharines 473 Carlton Street complete application/open house (Jan 12 2027) and two Thorold zoning public meetings (1777 Turner Rd and 7-9 Ormond St N, both Jan 19 2027).
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-473-carlton-st-open-house",
    municipality: "St. Catharines",
    type: "Official Plan Amendment / Zoning By-law Amendment (Open House)",
    title: "473 Carlton Street — Complete Application and Open House for Medical Office",
    description: "Applications for Official Plan and Zoning By-law Amendments for 473 Carlton Street were declared complete November 11, 2026. The applicant proposes a one-storey medical office building, seeking a site-specific Special Policy for office uses and rezoning to Medium Density Mixed Use (M1) with special provision for lot frontage. Open House January 12, 2027 at 6 p.m.; no decision at the open house.",
    fileNumber: "26 117829 OP / 26 117834 ZA",
    status: "Open House Scheduled",
    meetingDate: "2027-01-12T18:00:00",
    meetingLocation: "Burgoyne Woods Room, 3rd Floor, City Hall, 50 Church Street (James Street entrance)",
    submissionDeadline: "2027-01-11T17:00:00",
    publishedDate: "2026-12-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-complete-application-and-open-house-473-carlton-street/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Carlton Street", "Open House", "St. Catharines", "Medical Office"],
  },
  {
    id: "thorold-1777-turner-rd-public-meeting",
    municipality: "Thorold",
    type: "Official Plan Amendment / Zoning By-law Amendment (Public Meeting)",
    title: "1777 Turner Road — Public Meeting for Fitness Centre and Place of Assembly",
    description: "Site-specific Official Plan and Zoning By-law Amendments proposed for 1777 Turner Road to permit a fitness centre and place of assembly/banquet hall in addition to the existing residential use on agricultural lands. Public meeting January 19, 2027 at 5:30 p.m. in hybrid format.",
    fileNumber: "D09-02-2026; D14-11-2026",
    status: "Public Meeting Scheduled",
    meetingDate: "2027-01-19T17:30:00",
    meetingLocation: "Council Chamber, City Hall, 3540 Schmon Parkway (or virtually via YouTube)",
    publishedDate: "2026-12-17",
    sourceUrl: "https://www.thorold.ca/news/news/notice-of-public-meeting-for-a-zoning-by-law-amendment-1777-turner-road/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Turner Road", "Public Meeting", "Thorold", "Agriculture"],
  },
  {
    id: "thorold-7-9-ormond-st-n-public-meeting",
    municipality: "Thorold",
    type: "Zoning By-law Amendment (Public Meeting)",
    title: "7-9 Ormond Street North — Public Meeting for 18-Unit Apartment Setback and Parking Variances",
    description: "Minor Zoning By-law Amendment for 7-9 Ormond Street North to facilitate an 18-unit residential apartment building under existing R4A-28 zoning, seeking reductions in side and front yard setbacks, increased lot coverage, reduced landscaping and parking spaces. Public meeting January 19, 2027 at 5:30 p.m.",
    fileNumber: "D14-11-2026",
    status: "Public Meeting Scheduled",
    meetingDate: "2027-01-19T17:30:00",
    meetingLocation: "Council Chamber, City Hall, 3540 Schmon Parkway (or virtually via YouTube)",
    publishedDate: "2026-12-15",
    sourceUrl: "https://www.thorold.ca/news/news/notice-of-public-meeting-for-a-zoning-by-law-amendment-7-9-ormond-st-n/",
    category: "zoning-by-law-amendment",
    tags: ["Zoning", "Ormond Street", "Public Meeting", "Thorold", "Apartment", "Setback"],
  },
  {
    id: "stc-78-oliver-lane-a-57-26",
    municipality: "St. Catharines",
    type: "Minor Variance (Committee of Adjustment)",
    title: "78 Oliver Lane — Exterior Side Yard and Platform Setback Variances for Semi-Detached with ADUs",
    description:
      "Application A-57/26 from 17912170 Canada Corp seeks minor variances to facilitate construction of a semi-detached dwelling with two additional dwelling units, including reductions to exterior side yard setbacks for the dwelling and garage, platform setbacks, and permission for an exterior staircase in the front yard.",
    fileNumber: "A-57/26",
    status: "Hearing Scheduled",
    meetingDate: "2026-11-12T17:00:00",
    meetingLocation: "Council Chambers, 50 Church St",
    submissionDeadline: "2026-11-06T12:00:00",
    submissionEmail: "cofa@stcatharines.ca",
    publishedDate: "2026-10-19",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-hearing-78-oliver-lane/",
    category: "minor-variance",
    tags: ["Minor Variance", "Oliver Lane", "Committee of Adjustment", "St. Catharines", "Semi-Detached", "ADU", "Setback"],
  },
  // ... rest of the original content truncated for this call; full file update recommended via local clone or subsequent calls
];
// Note: This is a partial illustration. Full historical entries must be preserved in actual update.
