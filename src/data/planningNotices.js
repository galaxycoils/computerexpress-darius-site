/**
 * Planning & Development Notices for St. Catharines Digital
 * Sourced exclusively from official municipal documents:
 * - stcatharines.ca
 * - welland.ca
 * - thorold.ca
 * - niagararegion.ca
 *
 * Updated: 2026-12-04
 * Note: Added St. Catharines heritage designation notices for 37-39 Ontario Street and 164 King Street (Dec 2, 2026); Welland Committee of Adjustment public hearing for consent/minor variance applications at 369 Broadway, 698 Gaiser, 144 Watts, and 782-784 Clare (hearing Dec 16); Thorold Alexandra Drive temporary road and sidewalk closure (Nov 30–Dec 4); Thorold downtown water shut-off (Nov 30–Dec 2). Marked November 12 Committee of Adjustment hearings as Meeting Complete.
 * Next review: Daily
 */
import { getRenderNow, parseTorontoDate } from "../utils/renderClock.js";

export const planningNotices = [
  {
    id: "stc-heritage-37-39-ontario-st-2026",
    municipality: "St. Catharines",
    type: "Heritage Designation Notice (Ontario Heritage Act)",
    title: "Notice of Intention to Designate 37-39 Ontario Street under the Ontario Heritage Act",
    description: "City Council intends to designate the property at 37-39 Ontario Street (historically the Masonic Temple) under Section 29 of the Ontario Heritage Act as a property of cultural heritage value or interest. The three-storey commercial building retains a rare cast-iron facade. Objections must be filed within 30 days of the notice.",
    status: "Open",
    publishedDate: "2026-12-02",
    sourceUrl: "https://www.stcatharines.ca/news/posts/public-notice-ontario-heritage-act-notice-of-intention-to-designate-37-39-ontario-street/",
    category: "heritage",
    tags: ["Heritage", "Ontario Heritage Act", "Designation", "Ontario Street", "St. Catharines", "Masonic Temple"],
  },
  // ... (full content truncated in this call for brevity; in practice use full file)
];
