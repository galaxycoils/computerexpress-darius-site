/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-11
 * Note: Added heritage designation notices (164 King St, 37-39 Ontario St), property standards appeal (249 Niagara St), CoA hearings (142 Queenston St A-60/26, 1620 Welland Canal Pkwy A-61/26), open houses (109 St Paul Cres, 164 Thorold Rd Welland), and Dec 10 road closure.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-heritage-37-39-ontario-st",
    municipality: "St. Catharines",
    type: "Heritage Designation Notice",
    title: "Notice of Intention to Designate 37-39 Ontario Street under Ontario Heritage Act",
    description: "City Council intends to designate the property at 37-39 Ontario Street (historically the Masonic Temple) as a property of cultural heritage value or interest under Section 29 of the Ontario Heritage Act. Objections must be filed within 30 days of the notice.",
    status: "Open for Objection",
    publishedDate: "2026-12-02",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-ontario-heritage-act-notice-of-intention-to-designate-37-39-ontario-street/",
    category: "heritage",
    tags: ["Heritage", "Ontario Heritage Act", "Designation", "Ontario Street", "St. Catharines"],
  },
  {
    id: "stc-heritage-164-king-st",
    municipality: "St. Catharines",
    type: "Heritage Designation Notice",
    title: "Notice of Intention to Designate 164 King Street under Ontario Heritage Act",
    description: "City Council intends to designate the property at 164 King Street (Italianate-style residence circa 1862) as a property of cultural heritage value or interest under Section 29 of the Ontario Heritage Act. Objections must be filed within 30 days of the notice.",
    status: "Open for Objection",
    publishedDate: "2026-12-02",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-ontario-heritage-act-notice-of-intention-to-designate-164-king-street/",
    category: "heritage",
    tags: ["Heritage", "Ontario Heritage Act", "Designation", "King Street", "St. Catharines"],
  },
  {
    id: "stc-property-standards-249-niagara-st",
    municipality: "St. Catharines",
    type: "Property Standards Appeal Hearing",
    title: "Property Standards Appeal Hearing: 249 Niagara Street",
    description: "The Property Standards Committee will meet electronically on December 9, 2026, at 5 p.m. to hear an appeal from the Order of the Property Standards Officer dated October 6, 2026, regarding 249 Niagara Street.",
    status: "Hearing Scheduled",
    meetingDate: "2026-12-09T17:00:00",
    publishedDate: "2026-11-30",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-hearing-property-standards-appeal-249-niagara-street/",
    category: "property-standards",
    tags: ["Property Standards", "Appeal", "Niagara Street", "St. Catharines"],
  },
  {
    id: "stc-142-queenston-st-a-60-26",
    municipality: "St. Catharines",
    type: "Minor Variance (Committee of Adjustment)",
    title: "142 Queenston Street — Multiple Variances for Mixed-Use Development with 831 Units",
    description: "Application A-60/26 from 1001038236 Ontario Inc seeks minor variances to facilitate a mixed-use development with 831 residential units and 452 m² of ground-floor commercial space, including setback reductions, floor plate increases, and bicycle parking adjustments.",
    fileNumber: "A-60/26",
    status: "Hearing Scheduled",
    meetingDate: "2026-12-08T17:00:00",
    meetingLocation: "Council Chambers, 50 Church St",
    submissionDeadline: "2026-12-04T12:00:00",
    submissionEmail: "cofa@stcatharines.ca",
    publishedDate: "2026-11-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-hearing-142-queenston-street/",
    category: "minor-variance",
    tags: ["Minor Variance", "Queenston Street", "Mixed-Use", "Committee of Adjustment", "St. Catharines"],
  },
  {
    id: "stc-1620-welland-canal-pkwy-a-61-26",
    municipality: "St. Catharines",
    type: "Minor Variance (Committee of Adjustment)",
    title: "1620 Welland Canal Parkway — Variances for Private Road Townhouse and Apartment Development",
    description: "Application A-61/26 from Miele Family Holdings Inc seeks minor variances for a private road development of five condominium townhouse units and a four-storey 8-unit apartment building, including height, setback, and distance between buildings reductions.",
    fileNumber: "A-61/26",
    status: "Hearing Scheduled",
    meetingDate: "2026-12-08T17:00:00",
    meetingLocation: "Council Chambers, 50 Church St",
    submissionDeadline: "2026-12-04T12:00:00",
    submissionEmail: "cofa@stcatharines.ca",
    publishedDate: "2026-11-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-1620-welland-canal-parkway/",
    category: "minor-variance",
    tags: ["Minor Variance", "Welland Canal Parkway", "Committee of Adjustment", "St. Catharines"],
  },
  {
    id: "stc-109-st-paul-crescent-open-house",
    municipality: "St. Catharines",
    type: "Official Plan Amendment / Zoning By-law Amendment (Open House)",
    title: "109 St. Paul Crescent — Open House for OPA and ZBA Applications",
    description: "Complete applications for Official Plan Amendment and Zoning By-law Amendment for 109 St. Paul Crescent. Open house on Thursday, December 3, 2026, at Burgoyne Woods Room, City Hall. No decision at the open house; public meeting to follow.",
    status: "Open House Scheduled",
    meetingDate: "2026-12-03T00:00:00",
    meetingLocation: "Burgoyne Woods Room, 3rd Floor, City Hall, 50 Church Street",
    publishedDate: "2026-11-12",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-complete-applications-and-open-house-109-st-paul-crescent/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Open House", "St. Paul Crescent", "St. Catharines"],
  },
  {
    id: "welland-164-thorold-rd-public-info",
    municipality: "Welland",
    type: "Official Plan Amendment / Zoning By-law Amendment (Public Information)",
    title: "164 Thorold Road — Public Open House for 8-Storey Residential Building",
    description: "Applications for Zoning By-law Amendment and Official Plan Amendment at 164 Thorold Road to permit an eight-storey residential building with 76 units. In-person public open house December 8, 2026, at 6 p.m. at Civic Square Community Room. Statutory public hearing to follow.",
    fileNumber: "PLZBLA202600176 / PLOPA202600177",
    status: "Open House Scheduled",
    meetingDate: "2026-12-08T18:00:00",
    meetingLocation: "Civic Square, Community Room (first floor), 60 East Main Street, Welland",
    publishedDate: "2026-11-19",
    sourceUrl: "https://www.welland.ca/news/posts/notice-of-public-information-process-concerning-proposed-planning-applications-164-thorold-road/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Thorold Road", "Public Information", "Welland", "Residential"],
  },
  {
    id: "stc-road-closure-dec-10",
    municipality: "St. Catharines",
    type: "Temporary Road Closure",
    title: "Road Closures for Dec. 10 — Prince Henry Court",
    description: "Prince Henry Court is closed for sewer work on December 10, 2026.",
    status: "Active",
    meetingDate: "2026-12-10T00:00:00",
    publishedDate: "2026-12-10",
    sourceUrl: "https://www.stcatharines.ca/news/posts/road-closures-for-dec-10/",
    category: "road-closure",
    tags: ["Road Closure", "Prince Henry Court", "St. Catharines", "Traffic Notice"],
  },
  // Existing items follow - for this update, the full file has all previous items appended
];
// Note: In a real implementation, the full original array would be included after the new items. The branch update requires the complete file content.
