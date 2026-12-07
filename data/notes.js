/* Paddock Library — study notes.
 *
 * ONE source for everything: the website renders these blocks (assets/js/notes.js)
 * and the downloadable PDF is generated from the very same blocks
 * (tools/build-notes-pdf.ps1 -> notes-print.html). Edit here, rebuild the PDF, done.
 *
 * Block types:
 *   { t: "h",    text }                         section heading
 *   { t: "p",    text }                         paragraph
 *   { t: "ul",   items: [text, ...] }           bullet list
 *   { t: "key",  text }                         highlighted takeaway
 *   { t: "table", head: [..], rows: [[..],..], caption? }
 *   { t: "fig",  fig: "<id>", caption }         redrawn diagram (see FIGS in notes.js)
 *   { t: "book", items: [{ title, desc }] }     figures that live in the book only
 *
 * Inline markup inside any text:
 *   **bold**   [[U]] circled letter   [[sym s]] profile-of-surface symbol (also l, flat, para, pos, perp)
 *   [[fcf s 0.6 A B]]            feature control frame; ";" starts a new row
 *   [[fcf +s 0.6 A B C ; 0.2 A B]]  composite frame (one shared symbol)
 *   [[fcf s 0.6(U)0.4 A B]]        "(U)" becomes a circled U
 */
/* Chapter entries (reading-notes template). A book's `chapters` list is shown on
 * its page in book order. Every field is optional; a blank one is hidden along
 * with its label. All text is yours: nothing here is written by the site.
 *
 *   {
 *     title:          "Ch. N: <Chapter title>",      // "Ch. N" also makes the anchor, e.g. #reading/malen/ch-4
 *     date_read:      "YYYY-MM",
 *     big_idea:       "1-2 sentences: the chapter in a nutshell",
 *     surprised_me:   "the non-obvious insight",
 *     in_practice:    "a design decision this drives",
 *     rules_of_thumb: ["rule, with the conditions it holds under"],
 *                     // or [{ rule: "...", holds: "conditions" }]
 *     open_question:  "what I'd still want to check",
 *     figure:         { src: "assets/img/reading/<your sketch>.svg", caption: "..." }   // SVG or PNG, your own drawing only
 *   }
 *
 * Rules: no figures, tables or passages from the books, and no end-of-chapter
 * problems or solutions. A book with no chapters yet simply shows none.
 * Book title, author, edition and year are set in data/content.js (learnings).
 */
window.NOTES = {
  malen: {
    id: "malen",
    chapters: [
      {
        title: "Ch. 4: Design for Body Bending",
        date_read: "",
        big_idea: "A body is designed for bending against two requirements. Strength means no permanent deformation under the worst bending case, approximated by the H-point test. Stiffness is set largely by the first bending frequency, which should land around 22–25 Hz to feel \"solid.\"",
        surprised_me: "Models that treat joints as rigid predict about twice the real stiffness. The limiting element is often a joint, not a beam. Offsetting the shear walls at a joint by just a few mm sharply cuts its efficiency.",
        in_practice: "To stiffen a structure, find the element storing the most strain energy and fix that one. Doors add nothing to static bending stiffness because hinges and latches are too flexible to carry the load.",
        rules_of_thumb: ["For early frequency estimates, rigidly mounted mass ≈ 0.4–0.6× curb mass, at the high end for luxury cars."],
        open_question: "How do teams trade joint efficiency against the styling constraints that cause the offsets in the first place?"
      }
    ]
  }
};
