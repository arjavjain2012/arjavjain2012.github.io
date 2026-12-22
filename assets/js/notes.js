/* Chapter-entry renderer for the Paddock Library (reading notes). Content
 * lives in data/notes.js; this file only knows how to draw it. */
(function () {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Escapes, then allows **bold** and *italic* only.
  const fmt = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Every field is optional: a blank or missing one is left out entirely, label included.
  const has = (v) => v != null && String(v).trim() !== "";
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const readDate = (d) => {
    const m = /^(\d{4})-(\d{2})$/.exec(String(d).trim());
    return m && MONTHS[+m[2] - 1] ? `${MONTHS[+m[2] - 1]} ${m[1]}` : String(d).trim();
  };
  // Stable id for each entry: "Ch. 4: ..." -> "ch-4"; anything else -> a slug of the title.
  function chapterSlug(c) {
    if (has(c.slug)) return String(c.slug).trim();
    const t = String(c.title || "");
    const m = /^\s*ch(?:apter|\.)?\s*(\d+[a-z]?)/i.exec(t);
    return m ? "ch-" + m[1].toLowerCase() : t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  const field = (label, inner) => `<div class="chapter-field"><h4 class="chapter-label">${label}</h4>${inner}</div>`;
  // A rule is a plain string, or { rule, holds } when its conditions are written separately.
  const ruleHtml = (r) => typeof r === "object" && r
    ? `<li>${fmt(r.rule || "")}${has(r.holds) ? ` <span class="chapter-holds">Holds when: ${fmt(r.holds)}</span>` : ""}</li>`
    : `<li>${fmt(r)}</li>`;

  // A full note sheet. In the grid, the caption and links are laid over the
  // picture (like the FSAE sub-project cards). The `lead` sheet beside the cover
  // keeps its caption alongside, and its picture enlarges on click (the site's
  // image lightbox).
  function sheetHtml(bookId, c) {
    const slug = chapterSlug(c);
    const img = `<img src="${esc(c.sheet)}" alt="${esc((c.title || "") + " note sheet")}" width="1684" height="2380" loading="lazy">`;
    return `<figure class="sheet-card${c.lead ? "" : " sheet-tile"}" id="reading-${esc(bookId)}-${esc(slug)}">
      ${c.lead ? `<div class="sheet-zoom">${img}</div>` : img}
      <figcaption>
        <h3 class="sheet-title">${fmt(c.title || "")}</h3>
        ${has(c.chapter) ? `<span class="sheet-chapter">${esc(c.chapter)}</span>` : ""}
        ${has(c.caption) ? `<p class="sheet-caption">${fmt(c.caption)}</p>` : ""}
        <div class="sheet-actions">
          <a href="${esc(c.sheet)}" target="_blank" rel="noopener">Full size ↗</a>
          ${has(c.pdf) ? `<a href="${esc(c.pdf)}" download>PDF ↓</a>` : ""}
        </div>
      </figcaption>
    </figure>`;
  }

  function chapterHtml(bookId, c) {
    if (has(c.sheet)) return sheetHtml(bookId, c);
    const slug = chapterSlug(c);
    const rules = (c.rules_of_thumb || []).filter((r) => has(typeof r === "object" && r ? r.rule : r));
    // One or two figures per chapter: `figures: [...]`, or a single `figure: {...}`.
    const figs = (c.figures || (c.figure ? [c.figure] : [])).filter((f) => f && has(f.src));
    const figHtml = (f) => `<figure class="chapter-fig"><img src="${esc(f.src)}" alt="${esc(f.alt || f.caption || "")}" loading="lazy">${has(f.caption) || has(f.credit) ? `<figcaption>${has(f.caption) ? fmt(f.caption) : ""}${has(f.credit) ? `<span class="chapter-fig-credit">${esc(f.credit)}</span>` : ""}</figcaption>` : ""}</figure>`;
    // A native drop-down: only the title row shows until the chapter is opened.
    return `<details class="chapter" id="reading-${esc(bookId)}-${esc(slug)}" data-slug="${esc(slug)}">
      <summary class="chapter-head">
        <div class="chapter-headtext">
          <h3 class="chapter-title">${fmt(c.title || "")}</h3>
          ${has(c.teaser) ? `<p class="chapter-teaser">${fmt(c.teaser)}</p>` : ""}
        </div>
        ${has(c.date_read) ? `<span class="chapter-meta">Read ${esc(readDate(c.date_read))}</span>` : ""}
        <span class="chapter-chev" aria-hidden="true"></span>
      </summary>
      <div class="chapter-body${figs.length ? " has-figs" : ""}">
      <div class="chapter-text">
      ${has(c.big_idea) ? field("Big idea", `<p>${fmt(c.big_idea)}</p>`) : ""}
      ${has(c.surprised_me) ? field("What surprised me", `<p>${fmt(c.surprised_me)}</p>`) : ""}
      ${has(c.in_practice) ? field("In practice", `<p>${fmt(c.in_practice)}</p>`) : ""}
      ${rules.length ? field(rules.length > 1 ? "Rules of thumb" : "Rule of thumb", `<ul>${rules.map(ruleHtml).join("")}</ul>`) : ""}
      ${has(c.open_question) ? field("Open question", `<p>${fmt(c.open_question)}</p>`) : ""}
      </div>
      ${figs.length ? `<div class="chapter-figs">${figs.map(figHtml).join("")}</div>` : ""}
      </div>
    </details>`;
  }

  window.NotesRender = { chapterHtml, chapterSlug };
})();
