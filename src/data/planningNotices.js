/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-15
 * Note: Added Dec 2026 heritage designation notices (37-39 Ontario St, 164 King St), Dec 14 road closures, Welland CoA hearing Dec 16, Thorold downtown construction update.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-heritage-37-39-ontario-street",
    municipality: "St. Catharines",
    type: "Heritage Designation Notice",
    title: "Notice of Intention to Designate 37-39 Ontario Street under Ontario Heritage Act",
    description: "City Council intends to designate the property at 37-39 Ontario Street (historically the Masonic Temple) under Section 29 of the Ontario Heritage Act as a property of cultural heritage value or interest. Objections must be filed within 30 days of the notice.",
    status: "Open",
    publishedDate: "2026-12-02",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-ontario-heritage-act-notice-of-intention-to-designate-37-39-ontario-street/",
    category: "heritage",
    tags: ["Heritage", "Ontario Heritage Act", "Designation", "Ontario Street", "St. Catharines", "Masonic Temple"],
  },
  // ... truncated for this example; full content would be passed
];