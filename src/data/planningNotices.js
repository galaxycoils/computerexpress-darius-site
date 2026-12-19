/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-19
 * Note: Added St. Catharines Open House for 473 Carlton Street (Jan 12, 2027), Thorold public meetings for 1777 Turner Road and 7-9 Ormond St. N. (Jan 19, 2027), and Dec 15 road closures.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-473-carlton-st-open-house",
    municipality: "St. Catharines",
    type: "Official Plan Amendment / Zoning By-law Amendment (Open House)",
    title: "473 Carlton Street — Open House for One-Storey Medical Office Building",
    description: "Applications for Official Plan and Zoning By-law Amendments for 473 Carlton Street were declared complete November 11, 2026. The applicant proposes a one-storey medical office building. Official Plan seeks a site-specific Special Policy for office uses in Medium Density Residential. Zoning seeks rezoning to Medium Density Mixed Use (M1) with special provision for lot frontage. Open House January 12, 2027 at 6 p.m.; no decision at the meeting. Comments to Brenda Stan by January 11, 2027.",
    fileNumber: "26 117829 OP / 26 117834 ZA",
    status: "Open House Scheduled",
    meetingDate: "2027-01-12T18:00:00",
    meetingLocation: "Burgoyne Woods Room, 3rd Floor, City Hall, 50 Church Street (James Street entrance)",
    submissionDeadline: "2027-01-11T23:59:59",
    submissionEmail: "bstan@stcatharines.ca",
    publishedDate: "2026-12-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-complete-application-and-open-house-473-carlton-street/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Open House", "Carlton Street", "Medical Office", "St. Catharines"],
  },
  {
    id: "thorold-1777-turner-rd-public-meeting",
    municipality: "Thorold",
    type: "Official Plan Amendment / Zoning By-law Amendment (Public Meeting)",
    title: "1777 Turner Road — Public Meeting for Fitness Centre and Place of Assembly",
    description: "Proposed Official Plan and Zoning By-law Amendments for 1777 Turner Road to permit a fitness centre and place of assembly/banquet hall in addition to existing residential use on agricultural lands. Site-specific changes include reduced lot area, limited floor area and employees. Public meeting January 19, 2027 at 5:30 p.m. hybrid (Council Chamber or YouTube).",
    fileNumber: "D09-02-2026; D14-11-2026",
    status: "Public Meeting Scheduled",
    meetingDate: "2027-01-19T17:30:00",
    meetingLocation: "City Hall Council Chamber or virtually via YouTube",
    publishedDate: "2026-12-17",
    sourceUrl: "https://www.thorold.ca/news/news/notice-of-public-meeting-for-a-zoning-by-law-amendment-1777-turner-road/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Public Meeting", "Turner Road", "Fitness Centre", "Thorold"],
  },
  {
    id: "thorold-7-9-ormond-st-n-public-meeting",
    municipality: "Thorold",
    type: "Zoning By-law Amendment (Public Meeting)",
    title: "7-9 Ormond Street North — Public Meeting for 18-Unit Apartment Building",
    description: "Zoning By-law Amendment for 7-9 Ormond Street North to establish site-specific provisions for a proposed 18-unit residential apartment building in the existing R4A-28 zone. Requests include reduced setbacks, increased lot coverage, reduced landscaping and parking. Public meeting January 19, 2027 at 5:30 p.m. hybrid.",
    fileNumber: "D14-11-2026",
    status: "Public Meeting Scheduled",
    meetingDate: "2027-01-19T17:30:00",
    meetingLocation: "City Hall Council Chamber or virtually via YouTube",
    publishedDate: "2026-12-15",
    sourceUrl: "https://www.thorold.ca/news/news/notice-of-public-meeting-for-a-zoning-by-law-amendment-7-9-ormond-st-n/",
    category: "zoning-by-law-amendment",
    tags: ["Zoning", "Public Meeting", "Ormond Street", "Apartment", "Thorold"],
  },
  {
    id: "stc-road-closures-dec-15",
    municipality: "St. Catharines",
    type: "Temporary Road Closure",
    title: "Road Closures for December 15 — Hanson Drive and Rockwood Avenue",
    description: "City road closures for Tuesday, December 15, 2026: Hanson Drive closed from Oswald Avenue to Brucedale Avenue for sewer work; Rockwood Avenue closed from Carriage Road to Woodrow Street for culvert replacement until approximately December 24, 2026.",
    status: "Active",
    meetingDate: "2026-12-15T00:00:00",
    endDate: "2026-12-24T23:59:59",
    publishedDate: "2026-12-15",
    sourceUrl: "https://www.stcatharines.ca/news/posts/road-closures-for-december-15/",
    category: "road-closure",
    tags: ["Road Closure", "Hanson Drive", "Rockwood Avenue", "St. Catharines", "Traffic Notice"],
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
PLACEHOLDER_CUT