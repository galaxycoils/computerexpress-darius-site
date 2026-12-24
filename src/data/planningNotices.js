/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-24
 * Note: Added St. Catharines open house for 473 Carlton Street (Jan 12 2027), heritage designation notice for 37-39 Ontario Street, Thorold public meeting for 1777 Turner Road (Jan 19 2027), Welland 2027 budget special council (Jan 13 2027), and Niagara Region Police Service Board community member applications (deadline Jan 11 2027).
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-473-carlton-st-open-house",
    municipality: "St. Catharines",
    type: "Official Plan Amendment / Zoning By-law Amendment (Open House)",
    title: "473 Carlton Street — Open House for Medical Office Building",
    description: "Applications for Official Plan and Zoning By-law Amendments for 473 Carlton Street were declared complete on November 11, 2026. The applicant proposes a one-storey medical office building. The Official Plan currently designates the lands Medium Density Residential; a site-specific Special Policy is proposed to permit office uses. Zoning would change from Medium Density Residential (R3) to Medium Density Mixed Use (M1) with a Special Provision recognizing existing maximum lot frontage of 55 m. Open House on January 12, 2027 at 6 p.m. in the Burgoyne Woods Room, City Hall. Comments to Planner Brenda Stan by January 11, 2027. Files 26 117829 OP and 26 117834 ZA.",
    fileNumber: "26 117829 OP / 26 117834 ZA",
    status: "Open House Scheduled",
    meetingDate: "2027-01-12T18:00:00",
    meetingLocation: "Burgoyne Woods Room, 3rd Floor, City Hall, 50 Church Street (James Street Entrance)",
    submissionDeadline: "2027-01-11T17:00:00",
    publishedDate: "2026-12-18",
    sourceUrl: "https://www.stcatharines.ca/news/posts/notice-of-complete-application-and-open-house-473-carlton-street/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Carlton Street", "Open House", "St. Catharines", "Medical Office"],
  },
  {
    id: "stc-37-39-ontario-st-heritage-designation",
    municipality: "St. Catharines",
    type: "Heritage Designation Notice (Ontario Heritage Act)",
    title: "37-39 Ontario Street — Notice of Intention to Designate (Masonic Temple)",
    description: "Council intends to designate 37-39 Ontario Street (historically known as the Masonic Temple) under Section 29 of the Ontario Heritage Act as a property of cultural heritage value or interest. The three-storey commercial building retains a rare cast-iron façade from its original Second Empire design by Henry Langley and was rebuilt after a 1895 fire. Valued for design/physical, historical/associative (Masonic Lodge), and contextual contributions to downtown. Objections must be filed in writing within 30 days of the notice to the Office of the City Clerk. Contact James Neilson, Heritage Planner, for more information.",
    status: "Objection Period Open",
    publishedDate: "2026-12-02",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-ontario-heritage-act-notice-of-intention-to-designate-37-39-ontario-street/",
    category: "heritage",
    tags: ["Heritage", "Ontario Heritage Act", "Ontario Street", "Designation", "St. Catharines", "Masonic Temple"],
  },
  {
    id: "thorold-1777-turner-rd-public-meeting",
    municipality: "Thorold",
    type: "Official Plan Amendment / Zoning By-law Amendment (Public Meeting)",
    title: "1777 Turner Road — Public Meeting for Fitness Centre and Place of Assembly",
    description: "Public meeting scheduled for Tuesday, January 19, 2027 at 5:30 p.m. (hybrid format: in-person at City Hall Council Chamber or virtually via the City's YouTube channel) for proposed site-specific Official Plan and Zoning By-law Amendments at 1777 Turner Road. Applicants seek to permit a fitness centre and place of assembly/banquet hall in addition to the existing principal residential use on lands designated and zoned Agriculture. Files D09-02-2026 and D14-11-2026. Site-specific provisions include recognition of existing lot area and limits on floor area and employment.",
    fileNumber: "D09-02-2026; D14-11-2026",
    status: "Hearing Scheduled",
    meetingDate: "2027-01-19T17:30:00",
    meetingLocation: "Hybrid: City Hall Council Chamber or City of Thorold YouTube channel",
    publishedDate: "2026-12-17",
    sourceUrl: "https://www.thorold.ca/news/news/notice-of-public-meeting-for-a-zoning-by-law-amendment-1777-turner-road/",
    category: "official-plan-amendment",
    tags: ["Official Plan", "Zoning", "Turner Road", "Public Meeting", "Thorold", "Fitness Centre", "Agriculture"],
  },
  {
    id: "welland-2027-budget-special-council",
    municipality: "Welland",
    type: "Council Meeting Notice (Budget)",
    title: "2027 Tax Supported Budget and Water/Wastewater Rates — Special Council Meeting",
    description: "The City of Welland will hold a Special Council meeting on Wednesday, January 13, 2027 at 5 p.m. to consider the 2027 Tax Supported Budget and Water/Wastewater Rates. A subsequent Special Council meeting on February 3, 2027 at 5 p.m. will consider budget amendments. The 2027 budget package will be available on the Engage Welland website on January 6, 2027. Meetings are live-streamed.",
    status: "Hearing Scheduled",
    meetingDate: "2027-01-13T17:00:00",
    meetingLocation: "Live-streamed (see welland.ca for link)",
    publishedDate: "2026-12-22",
    sourceUrl: "https://www.welland.ca/news/posts/notice-of-intention-to-consider-2027-tax-supported-budget-and-waterwastewater-rates/",
    category: "council-meeting",
    tags: ["Budget", "Council Meeting", "Welland", "Tax Rates", "Water/Wastewater"],
  },
  {
    id: "niagara-region-psb-community-member",
    municipality: "Niagara Region",
    type: "Public Notice (Board Appointment)",
    title: "Niagara Region Seeking Community Member for Police Service Board",
    description: "Niagara Regional Council is seeking one community member from within the Niagara region to join the Police Service Board for a four-year term beginning January 29, 2027. The board provides civilian governance and oversight of the Niagara Regional Police Service. Applications are accepted until 4 p.m. on Monday, January 11, 2027. Complete the online application form and attach a current resume. Accommodations available upon request.",
    status: "Applications Open",
    submissionDeadline: "2027-01-11T16:00:00",
    publishedDate: "2026-12-22",
    sourceUrl: "https://www.niagararegion.ca/news-and-notices/posts/niagara-region-is-seeking-applicants-for-police-service-board/",
    category: "public-notice",
    tags: ["Police Service Board", "Appointment", "Niagara Region", "Community Member", "Applications"],
  },
PLACEHOLDER_REST