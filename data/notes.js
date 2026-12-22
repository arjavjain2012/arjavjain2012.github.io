/* Paddock Library: chapter entries (reading-notes template).
 *
 * Each book's `chapters` list is shown on its page in book order, as a drop-down:
 * only the chapter title shows until it is clicked. Every field is optional; a
 * blank one is hidden along with its label. Book title, author, edition and year
 * are set in data/content.js (learnings), under the same `id`.
 *
 *   {
 *     title:          "Ch. N: <Chapter title>",
 *     date_read:      "YYYY-MM",
 *     teaser:         "one line shown under the title while the chapter is collapsed (hidden once opened)",
 *     big_idea:       "1-2 sentences: the chapter in a nutshell",
 *     surprised_me:   "the non-obvious insight",
 *     in_practice:    "a design decision this drives",
 *     rules_of_thumb: ["rule, with the conditions it holds under"],
 *                     // or [{ rule: "...", holds: "conditions" }]
 *     open_question:  "what I'd still want to check",
 *     figures:        [{ src: "assets/img/reading/<book>/<file>.jpg", caption: "...", credit: "..." }]   // 1-2 images, shown at the top of the chapter (.svg, .png, .jpg)
 *   }
 *
 * An entry can instead be a full note sheet: { title, chapter, caption, sheet: "<preview image>", pdf: "<download>" }.
 * A book made of sheets shows them as a picture grid with download links; the
 * one marked lead: true sits beside the book cover instead.
 *
 * Text markup: **bold** and *italic*.
 * Rules: no figures, tables or passages from the books, and no end-of-chapter
 * problems or solutions. A book with no chapters yet simply shows none.
 */
window.NOTES = {
  malen: {
    id: "malen",
    chapters: [
      {
        title: "Ch. 2: Body Structural Requirements",
        teaser: "Sort every requirement by how much deformation it allows before choosing the analysis.",
        big_idea: "Every body requirement falls into one of three bins, sorted by how much deformation is acceptable: stiffness (load per unit deflection, nothing permanent), strength (onset of a small permanent set that costs some function) and energy absorption (very large deformation, where only the energy absorbed matters). Requirements come from how the vehicle is used, not from the structure.",
        surprised_me: "How a panel feels under a thumb press is a stiffness requirement in the same family as suspension attachment stiffness. A perception item gets an engineering number. Stiffness is also closely tied to vibration, so the same requirement shows up in both static and dynamic form.",
        in_practice: "Derive requirements with a fixed sequence: pick a mode of use, list the loads in that mode, decide how much deformation the function tolerates, then use a free-body diagram to get the loads at each structural interface. For a front suspension attachment, that means running braking, cornering, rollover, vertical bump, isolation and handling as separate cases rather than one \"worst load.\"",
        rules_of_thumb: [
          "Classify a requirement by its allowed deformation before choosing the analysis. *Holds when* the mode of use is defined; the same attachment point can carry a stiffness, a strength and an energy requirement in different modes."
        ],
        open_question: "Where does the allowable-deformation number for each mode come from in practice: customer clinics, function-loss tests, or the previous program?"
      },
      {
        title: "Ch. 3: Automotive Body Structural Elements",
        teaser: "A point load on a thin-walled rail can cost most of its ideal stiffness.",
        figures: [
          { src: "assets/img/reading/malen/ch3-1.jpg", caption: "A point-loaded thin-walled beam as the beam in series with a local-distortion spring.", credit: "Figure from D. E. Malen, Fundamentals of Automobile Body Structure Design" },
          { src: "assets/img/reading/malen/ch3-2.jpg", caption: "A buckled beam against a buckled plate: the plate keeps carrying load.", credit: "Figure from D. E. Malen, Fundamentals of Automobile Body Structure Design" }
        ],
        big_idea: "Body beams and panels are thin-walled, non-symmetric and spot-welded, so classical beam theory over-predicts how well they perform. The chapter is a catalogue of where real sections lose stiffness and strength: bending off the principal axes, local distortion at load points, warping of open sections, shear flexibility in welded flanges, and plate buckling.",
        surprised_me: "A point load on a thin-walled section can distort it so much that the stiffness at the load point is a small fraction of the ideal beam stiffness. The local distortion acts as a soft spring in series with the beam. Buckling also isn't always failure: hidden panels can carry load well past the critical value, with the edges doing the work (effective width).",
        in_practice: "Feed loads into the shear webs: align the load point with a web, add a stiff element that carries the load to the webs, or use a through-section attachment with a bulkhead. Put spot welds in shear, not peel. For stiffness-driven members, choose thin walls and then fight buckling with beads, flanges, curvature or foam.",
        rules_of_thumb: [
          "A bent corner over about 40° acts as a simply supported plate edge; a flange at least as thick as the plate acts as fixed. *Holds for* estimating plate buckling boundary conditions.",
          "Crossing beads must not fully intersect. *Holds because* the intersection becomes a hinge that sharply cuts panel normal stiffness.",
          "Moving to high-strength steel does not raise section strength in proportion to yield. *Holds when* plate buckling governs; recheck the buckling inhibitors."
        ],
        open_question: "How much of the ideal section stiffness do production rails recover once weld pitch and load-point fixes are in place?"
      },
      {
        title: "Ch. 4: Design for Body Bending",
        teaser: "Rigid-joint models overpredict body stiffness about 2×; joints, not beams, govern.",
        figures: [
          { src: "assets/img/reading/malen/ch4-1.jpg", caption: "The H-point bending test set-up.", credit: "Figure from D. E. Malen, Fundamentals of Automobile Body Structure Design" },
          { src: "assets/img/reading/malen/ch4-2.jpg", caption: "Deformation concentrated at a body joint.", credit: "Figure from D. E. Malen, Fundamentals of Automobile Body Structure Design" }
        ],
        big_idea: "A body is designed for bending against two requirements. Strength means no permanent deformation under the worst bending case, approximated by the H-point test. Stiffness is set largely by the first bending frequency, which should land around 22–25 Hz to feel \"solid.\"",
        surprised_me: "Models that treat joints as rigid predict about twice the real stiffness. The limiting element is often a joint, not a beam. Offsetting the shear walls at a joint by just a few mm sharply cuts its efficiency.",
        in_practice: "To stiffen a structure, find the element storing the most strain energy and fix that one. Doors add nothing to static bending stiffness because hinges and latches are too flexible to carry the load.",
        rules_of_thumb: [
          "For early frequency estimates, rigidly mounted mass ≈ 0.4–0.6× curb mass, at the high end for luxury cars."
        ],
        open_question: "How do teams trade joint efficiency against the styling constraints that cause the offsets in the first place?"
      },
      {
        title: "Ch. 5: Design for Body Torsion",
        teaser: "In torsion the body is a closed box: remove one face and it stops working.",
        figures: [
          { src: "assets/img/reading/malen/ch5-1.jpg", caption: "A body loaded in the twist-ditch condition.", credit: "Figure from D. E. Malen, Fundamentals of Automobile Body Structure Design" },
          { src: "assets/img/reading/malen/ch5-2.jpg", caption: "Spring analogy for the torsional stiffness of the box surfaces.", credit: "Figure from D. E. Malen, Fundamentals of Automobile Body Structure Design" }
        ],
        big_idea: "Torsion strength is set by the twist-ditch case, where one wheel goes unsupported. Torsion stiffness serves two needs. For handling, the body must be much stiffer than the suspension roll rate, so the \"rigid body\" assumption used in suspension design holds. For solid feel, the twisting mode should sit around 22–25 Hz.",
        surprised_me: "In torsion the body behaves like a closed box of shear panels in which every face is essential: remove one and the box cannot carry the couple. The internal loads don't depend on the material at all. Flat-panel models over-predict stiffness by about two orders of magnitude, because real surfaces have crown, cut-outs and jointed frameworks; each needs an effective shear rigidity.",
        in_practice: "Treat the surfaces as springs in series and spend effort on the least stiff one (lowest effective Gt/ab). For convertibles, add a parallel load path through differential bending of the rockers, which needs torsionally rigid boxes at the dash and seat back and robust cross-member joints. On body-on-frame vehicles, body mount shear stiffness can push vehicle stiffness above body plus frame.",
        rules_of_thumb: [
          "Body torsional stiffness about 10× the suspension roll stiffness keeps about 90% of the roll stiffness at the wheels. *Holds for* passenger cars; on race cars with high roll stiffness, handling becomes the governing torsion requirement.",
          "About 12,000 N·m/° is a good target for both structural feel and squeak and rattle. *Holds for* typical passenger cars.",
          "On ladder frames, improve torsional section properties first. *Holds for* two-rail frames, where torsion strain energy dominates."
        ],
        open_question: "How is the effective shear rigidity of a glazed opening found in practice, given that the bonded glass contributes?"
      }
    ]
  },
  hibbeler: {
    id: "hibbeler",
    chapters: [
      {
        title: "Fundamental Equations",
        chapter: "App. A, C",
        caption: "The core equations by topic, plus section properties and beam slope and deflection tables.",
        lead: true,     // shown beside the book cover
        sheet: "assets/img/reading/hibbeler-sheets/01-fundamental-equations.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-01-fundamental-equations.pdf"
      },
      {
        title: "Stress & Strain",
        chapter: "Ch 1–2",
        caption: "Internal loads, stress at a point, strain from geometry, and two ways to build in safety.",
        sheet: "assets/img/reading/hibbeler-sheets/02-stress-and-strain.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-02-stress-and-strain.pdf"
      },
      {
        title: "Material Properties",
        chapter: "Ch 3",
        caption: "What a tension test tells you, and how temperature, carbon and work hardening change it.",
        sheet: "assets/img/reading/hibbeler-sheets/03-material-properties.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-03-material-properties.pdf"
      },
      {
        title: "Theories of Failure",
        chapter: "Ch 3, 10",
        caption: "Tresca, von Mises, Rankine and Mohr side by side, with creep and fatigue.",
        sheet: "assets/img/reading/hibbeler-sheets/04-theories-of-failure.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-04-theories-of-failure.pdf"
      },
      {
        title: "Axial Load",
        chapter: "Ch 4",
        caption: "Bars as springs: deformation, indeterminate members, thermal stress and stress concentration.",
        sheet: "assets/img/reading/hibbeler-sheets/05-axial-load.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-05-axial-load.pdf"
      },
      {
        title: "Torsion",
        chapter: "Ch 5",
        caption: "Circular shafts, angle of twist, non-circular sections, thin-walled tubes and torsion past yield.",
        sheet: "assets/img/reading/hibbeler-sheets/06-torsion.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-06-torsion.pdf"
      },
      {
        title: "Bending · Part 1",
        chapter: "Ch 6",
        caption: "Shear and moment diagrams, the flexure formula, section properties and standard beam cases.",
        sheet: "assets/img/reading/hibbeler-sheets/07-bending-part-1.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-07-bending-part-1.pdf"
      },
      {
        title: "Bending · Part 2",
        chapter: "Ch 6",
        caption: "Unsymmetric, composite, reinforced-concrete, curved and inelastic bending.",
        sheet: "assets/img/reading/hibbeler-sheets/08-bending-part-2.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-08-bending-part-2.pdf"
      },
      {
        title: "Transverse Shear",
        chapter: "Ch 7",
        caption: "Why beams carry shear, the shear formula, fasteners, shear flow and the shear center.",
        sheet: "assets/img/reading/hibbeler-sheets/09-transverse-shear.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-09-transverse-shear.pdf"
      },
      {
        title: "Combined Loading · Design",
        chapter: "Ch 8, 11",
        caption: "Pressure vessels, superposed loads, the kern, and sizing beams and shafts.",
        sheet: "assets/img/reading/hibbeler-sheets/10-combined-loading-design.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-10-combined-loading-design.pdf"
      },
      {
        title: "Stress & Strain Transformation",
        chapter: "Ch 9–10",
        caption: "Principal values, Mohr's circle, absolute maximum shear and strain rosettes.",
        sheet: "assets/img/reading/hibbeler-sheets/11-transformation.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-11-transformation.pdf"
      },
      {
        title: "Deflection · Part 1",
        chapter: "Ch 12",
        caption: "The elastic curve by integration, Macaulay functions, moment-area and superposition.",
        sheet: "assets/img/reading/hibbeler-sheets/12-deflection-part-1.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-12-deflection-part-1.pdf"
      },
      {
        title: "Deflection · Part 2",
        chapter: "Ch 12",
        caption: "Indeterminate beams solved three ways, what redundancy buys, and shear deflection.",
        sheet: "assets/img/reading/hibbeler-sheets/13-deflection-part-2.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-13-deflection-part-2.pdf"
      },
      {
        title: "Buckling of Columns",
        chapter: "Ch 13",
        caption: "Euler load, effective length, inelastic buckling, the secant formula and eccentric loads.",
        sheet: "assets/img/reading/hibbeler-sheets/14-buckling.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-14-buckling.pdf"
      },
      {
        title: "Energy Methods",
        chapter: "Ch 14",
        caption: "Strain energy, impact, virtual work and Castigliano.",
        sheet: "assets/img/reading/hibbeler-sheets/15-energy-methods.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-15-energy-methods.pdf"
      },
      {
        title: "Trusses · Cables",
        chapter: "Statics Ch 6",
        caption: "Statics refresher: method of joints and sections, zero-force members and cables.",
        sheet: "assets/img/reading/hibbeler-sheets/16-statics-trusses-cables.png",
        pdf: "assets/docs/reading/hibbeler/Hibbeler-16-statics-trusses-cables.pdf"
      }
    ]
  },
  gdt: {
    id: "gdt",
    chapters: [
      {
        title: "GD&T Reference",
        chapter: "Units 1–16",
        caption: "The one-page index: all 14 characteristics, modifiers, boundaries, coaxial controls, fit classes and first vs third angle projection.",
        lead: true,     // shown beside the book cover
        sheet: "assets/img/reading/geotol-sheets/00-reference.png",
        pdf: "assets/docs/reading/geotol/GeoTol-00-reference.pdf"
      },
      {
        title: "Symbols · Terms · Rule #1",
        chapter: "Units 1–2",
        caption: "Feature control frames, features of size, envelopes and basic dimensions, then Rule #1 and the bent-pin micrometer trap.",
        sheet: "assets/img/reading/geotol-sheets/01-symbols-rule-1.png",
        pdf: "assets/docs/reading/geotol/GeoTol-01-symbols-rule-1.pdf"
      },
      {
        title: "How the System Works",
        chapter: "Units 3–5",
        caption: "Order of application, why a round position zone beats ±, choosing the modifier, bonus tolerance and virtual condition.",
        sheet: "assets/img/reading/geotol-sheets/02-how-the-system-works.png",
        pdf: "assets/docs/reading/geotol/GeoTol-02-how-the-system-works.pdf"
      },
      {
        title: "Datum Reference Frame",
        chapter: "Units 6–7",
        caption: "Datum features and simulators, 3-2-1, precedence, pattern and common datums, and shift at MMB.",
        sheet: "assets/img/reading/geotol-sheets/03-datum-reference-frame.png",
        pdf: "assets/docs/reading/geotol/GeoTol-03-datum-reference-frame.pdf"
      },
      {
        title: "Datum Targets · Advanced DRF",
        chapter: "Units 8–9",
        caption: "Fixed and movable targets, what each primary datum constrains, hole and slot, and customized reference frames.",
        sheet: "assets/img/reading/geotol-sheets/04-datum-targets-advanced-drf.png",
        pdf: "assets/docs/reading/geotol/GeoTol-04-datum-targets-advanced-drf.pdf"
      },
      {
        title: "Form Tolerances",
        chapter: "Unit 10",
        caption: "Straightness, flatness, circularity and cylindricity, the two that relax Rule #1, and how to check flatness.",
        sheet: "assets/img/reading/geotol-sheets/05-form.png",
        pdf: "assets/docs/reading/geotol/GeoTol-05-form.pdf"
      },
      {
        title: "Orientation Tolerances",
        chapter: "Unit 11",
        caption: "Parallelism, perpendicularity and angularity: tilt but never location, tangent plane and zero at MMC.",
        sheet: "assets/img/reading/geotol-sheets/06-orientation.png",
        pdf: "assets/docs/reading/geotol/GeoTol-06-orientation.pdf"
      },
      {
        title: "Profile",
        chapter: "Unit 12",
        caption: "Bilateral and unequal zones, composite and stacked frames, non-uniform zones and restrained parts.",
        sheet: "assets/img/reading/geotol-sheets/07-profile.png",
        pdf: "assets/docs/reading/geotol/GeoTol-07-profile.pdf"
      },
      {
        title: "Position",
        chapter: "Unit 13",
        caption: "Zone shapes, composite vs two single segments on a worked plate, and continuous features.",
        sheet: "assets/img/reading/geotol-sheets/08-position.png",
        pdf: "assets/docs/reading/geotol/GeoTol-08-position.pdf"
      },
      {
        title: "Coaxial Controls",
        chapter: "Unit 14",
        caption: "Position, runout, profile, concentricity and symmetry: what each controls and when to use it.",
        sheet: "assets/img/reading/geotol-sheets/09-coaxial-controls.png",
        pdf: "assets/docs/reading/geotol/GeoTol-09-coaxial-controls.pdf"
      },
      {
        title: "Fasteners · Boundaries",
        chapter: "Units 15–16",
        caption: "Floating and fixed fastener formulas, projected zones, inner and outer boundaries, and worst case vs RSS.",
        sheet: "assets/img/reading/geotol-sheets/10-fasteners-boundaries.png",
        pdf: "assets/docs/reading/geotol/GeoTol-10-fasteners-boundaries.pdf"
      }
    ]
  }
};
