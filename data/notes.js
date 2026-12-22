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
 * A book made of sheets shows them as a picture grid with download links.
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
        title: "Unit 1: Symbols and Terms",
        teaser: "Material-condition modifiers mean nothing on a flat surface, only on features of size.",
        figures: [
          { src: "assets/img/reading/geotol/u1-1.jpg", caption: "Anatomy of a feature control frame.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u1-2.jpg", caption: "The geometric characteristic symbols, grouped by type.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "GD&T is a language with precise vocabulary. A feature control frame reads left to right: the characteristic, then the zone shape and tolerance with any material modifier, then the datums with their modifiers. Basic dimensions are exact, and only the frame tolerances them.",
        surprised_me: "How much hinges on whether something is a feature of size. Material-condition modifiers exist only for features of size; on a flat surface they mean nothing. The axis of a real hole comes from its mating envelope, a perfect counterpart touching the high points, not from the hole itself.",
        in_practice: "Before writing a callout, decide the category: form refines size, orientation refines location, location uses basic linear dimensions. Profile can do all of these, which is why it is the most powerful control.",
        rules_of_thumb: [
          "No symbol before the tolerance means two parallel planes; ⌀ means a cylinder; S⌀ means a sphere.",
          "Title-block tolerances never apply to basic dimensions.",
          "MMC and LMC apply only to features of size."
        ],
        open_question: "How consistently do CMM software packages implement related and unrelated mating envelopes?"
      },
      {
        title: "Unit 2: Limits of Size",
        teaser: "A micrometer can pass a bent pin; only a go gauge checks Rule #1.",
        figures: [
          { src: "assets/img/reading/geotol/u2-1.jpg", caption: "Regular and irregular features of size.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u2-2.jpg", caption: "Why a directly toleranced dimension does not say where a surface is.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Rule #1: the size limits also limit form. At MMC a feature must be perfectly formed, so a pin at MMC always fits a hole at MMC. What size does not do is relate features to each other; that takes geometric controls.",
        surprised_me: "A micrometer can pass a bent pin. A two-point check measures local size, not the envelope, so only a functional go gauge verifies Rule #1. ISO 8015 also does the opposite of ASME by default: features are independent unless the envelope is invoked.",
        in_practice: "Use limits of size for features of size, profile to locate surfaces, and position or orientation at MMC (including zero tolerance) when the boundary between features matters. Set size tolerances from function using fit classes: running, locational clearance, transition, locational interference and force fits.",
        rules_of_thumb: [
          "Rule #1 does not apply to stock made to industry standards or to features marked with the independency symbol.",
          "Check whether a drawing is toleranced per ISO 8015. *Holds because* the default flips.",
          "The dimension origin symbol is 2D only and does not create a datum reference frame."
        ],
        open_question: "How often do supplier disputes trace back to drawings that mix ASME and ISO defaults?"
      },
      {
        title: "Unit 3: How the System Works",
        teaser: "RFS, the default, is the strictest option; MMC is what earns bonus tolerance.",
        figures: [
          { src: "assets/img/reading/geotol/u3-1.jpg", caption: "Position tolerance modified at MMC.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u3-2.jpg", caption: "The same pattern at RFS.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "GD&T is applied in an order: tolerance the features of size, pick datums by function in order of precedence, qualify the datum features, give everything basic dimensions, position the features of size, profile the surfaces, and add orientation only where it must refine location. The modifier then follows from function.",
        surprised_me: "RFS, the default, is the strictest option. MMC adds bonus tolerance as a feature departs from MMC, and a zero tolerance only makes sense at MMC or LMC, never RFS. Coatings have no default: the drawing must say whether dimensions apply before or after plating.",
        in_practice: "Press-fit hole: tight size, position at RFS. Clearance hole: loose size, position at MMC from the fastener formula. Locational hole: tight size, RFS or LMC. LMC suits wall thickness, holes for self-piloting weld nuts, and cast holes that are machined later.",
        rules_of_thumb: [
          "Bonus equals how far the actual size has moved from MMC. *Holds when* the frame carries the MMC modifier.",
          "Threads default to the pitch diameter; gears and splines have no default, so the diameter must be stated."
        ],
        open_question: "How do inspection reports show bonus tolerance clearly on large hole patterns?"
      },
      {
        title: "Units 4–5: Position Verification, Product Plans and Virtual Condition",
        teaser: "At MMC, virtual condition is a fixed boundary, so worst-case clearance is simple arithmetic.",
        figures: [
          { src: "assets/img/reading/geotol/u4-5-1.jpg", caption: "Cartesian and polar grids for a paper gauge.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Design and verification have to agree. A paper gauge plots measured hole deviations against the tolerance zones to show graphically whether a pattern passes, including best fit or datum shift. Quality rests on three plans: the drawing (what it must do), the process plan (how to make it) and the measurement plan (how to check it).",
        surprised_me: "The virtual condition of a feature at MMC is a fixed boundary, whatever its actual size, which makes the worst-case clearance between mating parts a simple calculation.",
        in_practice: "Use virtual condition to check that parts assemble in the worst case. For a quick check on a hole pattern without a fixture, convert measured x and y deviations to a positional diameter and compare it with the zone.",
        rules_of_thumb: [
          "Positional deviation diameter = 2√(x² + y²). *Holds for* cylindrical position zones.",
          "Virtual condition is constant. *Holds when* the MMC modifier is applied."
        ],
        open_question: "Are paper gauges still used on shop floors, or fully replaced by CMM best-fit software?"
      },
      {
        title: "Unit 6: Datum Reference Frame",
        teaser: "Three points, then two, then one: a lower datum can't undo a higher one.",
        figures: [
          { src: "assets/img/reading/geotol/u6-1.jpg", caption: "A datum from a cylindrical feature: theoretical simulator and a physical collet.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u6-2.jpg", caption: "Two datum features that together define one datum axis.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "The datum reference frame describes how the part is held to make and measure it. Datum features are real surfaces, usually the ones that mount the part; simulators are their perfect inverse (gauge, surface plate, chuck); datums are the theoretical planes, lines and points that result.",
        surprised_me: "Precedence is strict. The primary datum feature contacts at three high points, the secondary at two and the tertiary at one, and a lower datum can never undo freedoms already fixed by a higher one. Engineering, manufacturing and quality must share one frame, or parts are not interchangeable.",
        in_practice: "Choose datum features by how the part mounts and in the order it seats. Use partial datum features or datum targets when only part of a surface should count. Two coaxial bearing journals can form a single datum axis.",
        rules_of_thumb: [
          "Use 3–2–1 contact for primary, secondary and tertiary planar datums.",
          "Simulators are perfect in form and basic in orientation and location; they expand or contract at RMB and are fixed in size at MMB or LMB."
        ],
        open_question: "How do teams handle parts whose assembly datums and machining datums genuinely differ?"
      },
      {
        title: "Unit 7: Datum Feature Modifiers",
        teaser: "Datum shift moves the whole pattern; bonus only enlarges one feature's zone.",
        big_idea: "When a datum feature has size, the frame must say how the simulator treats that size. At RMB (the default) the simulator grows or shrinks until it fully contacts the feature, so the part is centered. At MMB the simulator is fixed at one size, so the part can shift inside it.",
        surprised_me: "The choice is tied to inspection: RMB is easy on a CMM and hard with a functional gauge, and MMB is the reverse. Datum shift is not the same as bonus: shift moves the whole pattern, while bonus enlarges one feature's zone.",
        in_practice: "Use RMB when the part can't or shouldn't adjust in assembly, or when centering matters. Use MMB for clearance assemblies, or when the part can be adjusted to its best position.",
        rules_of_thumb: [
          "MMB of an internal datum feature = MMC minus its geometric tolerance to higher-precedence datums; for an external feature, MMC plus that tolerance.",
          "Datum shift equals how far the datum feature has moved from its MMB."
        ],
        open_question: "How consistently do different CMM vendors simulate datum shift at MMB?"
      },
      {
        title: "Unit 8: Datum Targets and Irregular Surfaces",
        teaser: "When a whole surface would rock, datum targets say exactly where the fixture touches.",
        figures: [
          { src: "assets/img/reading/geotol/u8-1.jpg", caption: "Datum targets giving area, line and point contact.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u8-2.jpg", caption: "A fixed and a movable datum target defining a datum frame.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "When a whole surface would rock, as on castings, forgings, sheet metal, plastic parts and weldments, datum targets define exactly where the part touches the fixture: points, lines or areas, located with basic dimensions.",
        surprised_me: "The drawing conventions carry real meaning: a solid leader puts the target on the visible side, a dashed one on the hidden side. At RMB the targets move normal to the true profile; any other movement needs the movable datum target symbol.",
        in_practice: "Targets can still give 3–2–1 contact: three on the primary, two on the secondary, one on the tertiary. Use datum center planes when tolerance zones should stay symmetric about the outside shape. Some companies label casting datums X, Y, Z and machining datums A, B, C.",
        rules_of_thumb: [
          "Targets at MMB or LMB are fixed in size and location.",
          "Movement that is not normal to the profile needs the movable datum target symbol."
        ],
        open_question: "How are target locations chosen on a casting so that the hand-off to machining datums stays repeatable?"
      },
      {
        title: "Unit 9: Datum Reference Frame: Advanced Concepts",
        teaser: "In a hole-and-slot setup, the slot only stops rotation; it isn't a second locator.",
        figures: [
          { src: "assets/img/reading/geotol/u9-1.jpg", caption: "A translation modifier letting the simulator move.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u9-2.jpg", caption: "A datum reference frame that states the constrained degrees of freedom.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Real parts often use features of size as datums: a hole and a slot, a hole pattern, coaxial holes. The basic frame can be extended with translation modifiers, customized degrees of freedom, and multiple frames for parts with several interfaces.",
        surprised_me: "In a hole-and-slot setup, the hole fixes both translations and the slot only stops rotation; the slot is not a second locator. A translation modifier is unnecessary at MMB or LMB, because the boundary already absorbs the location error.",
        in_practice: "Use hole plus slot for brackets and cover plates. Use a customized frame only in unusual cases, and label the x, y and z axes when you do. Gearbox housings and engine blocks, with several mating interfaces, justify multiple frames.",
        rules_of_thumb: [
          "A translation modifier is needed only at RMB, when the simulator must move to engage the part.",
          "A pattern of holes can act as one datum feature, and coaxial holes as one axis."
        ],
        open_question: "How readable are customized datum frames to suppliers in practice?"
      },
      {
        title: "Unit 10: Form Tolerances",
        teaser: "Flatness on a bolted flange doesn't stop rocking; it limits stress at clamp-up.",
        figures: [
          { src: "assets/img/reading/geotol/u10-1.jpg", caption: "Ways to check flatness.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u10-2.jpg", caption: "Flatness per unit area.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Form tolerances (straightness, flatness, circularity, cylindricity) control shape only, never take datums, and usually refine what Rule #1 already allows.",
        surprised_me: "Two are exceptions: straightness of an axis and flatness of a median plane control derived geometry, can take MMC or LMC, and relax Rule #1 instead of tightening it. Flatness on a bolted sheet-metal flange also doesn't control rocking; it controls how much the part is stressed when clamped flat.",
        in_practice: "Use axis straightness on long shafts, rods and deep drilled holes, and median-plane flatness on shims and large plates. Use flatness on gasket and seal faces and on heat-transfer and electrical contacts, and flatness per unit area to catch local bumps. Check roundness on a V-block for a rough look; use a roundness machine or CMM for real numbers.",
        rules_of_thumb: [
          "Datum features should be at least as good as the features related to them.",
          "A large tolerance on a large feature can be harder to make than a small one on a small feature.",
          "Resting a part on its back and sweeping the top surface measures parallelism, not flatness."
        ],
        open_question: "Where is the cost tipping point at which a flatness tolerance forces grinding instead of milling?"
      },
      {
        title: "Unit 11: Orientation Tolerances",
        teaser: "Perpendicular to A and B in one frame differs from two separate frames.",
        figures: [
          { src: "assets/img/reading/geotol/u11-1.jpg", caption: "Perpendicularity applied to each line element.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u11-2.jpg", caption: "Parallelism applied to a tangent plane.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Parallelism, perpendicularity and angularity control tilt only, always relative to datums. On a surface they also control flatness if no flatness is given; on a feature of size they control the axis or median plane and can take modifiers.",
        surprised_me: "\"Perpendicular to A and B\" in one frame means oriented to the frame with A primary and B secondary; two separate frames give a different result. Orientation is also 3D by default; 2D control needs \"EACH ELEMENT\" under the frame.",
        in_practice: "Use the tangent-plane modifier when only the contacting plane of a mounting face matters. Zero perpendicularity at MMC lets all the tolerance come from size, so the virtual condition equals MMC, which suits pins that must enter a hole.",
        rules_of_thumb: [
          "Orientation never locates.",
          "No modifiers on planar surfaces; modifiers are allowed on features of size."
        ],
        open_question: "How common is the option of using the angularity symbol for every orientation control?"
      },
      {
        title: "Unit 12: Profile",
        teaser: "The same profile callout gives rounded corners under ISO and sharp ones under ASME.",
        figures: [
          { src: "assets/img/reading/geotol/u12-1.jpg", caption: "A unilateral profile zone displaced toward added material.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u12-2.jpg", caption: "The ISO reading of a profile zone.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Profile is the most capable control: depending on the datums referenced, it controls the location, orientation, form and size of surfaces. The zone is bilateral and equal by default and can be shifted with the unequal (U) modifier.",
        surprised_me: "The same callout gives different zones under ASME and ISO: ISO sweeps a sphere along the profile, so corners come out rounded, while ASME corners stay sharp. All parts are also measured in the free state unless a note says restrained, and features marked free state stay free even then.",
        in_practice: "Use composite profile when a surface must be located loosely but formed and oriented tightly, and stack rows to refine from top to bottom, each floating inside the one above. Use a controlled radius where a radius sits in a high-stress area. For non-rigid parts such as gaskets, thin rings, stampings and plastic parts, write a restraint note.",
        rules_of_thumb: [
          "The number after the U is how much of the zone lies outside the true profile, toward added material.",
          "Composite profile cannot take MMC or LMC.",
          "Write NON-UNIFORM in the frame when the zone boundaries come from CAD or phantom lines."
        ],
        open_question: "How do suppliers inspect a controlled radius's \"fair curve\" requirement objectively?"
      },
      {
        title: "Unit 13: Position",
        teaser: "In composite position, the lower row controls spacing, not the pattern's location.",
        figures: [
          { src: "assets/img/reading/geotol/u13-1.jpg", caption: "Composite position on a pattern of holes.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u13-2.jpg", caption: "Continuous feature across coaxial diameters.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Position locates features of size. Its zone can be cylindrical, rectangular, spherical, conical, or a boundary for irregular features. Composite position splits a pattern requirement into a loose pattern-to-datum zone (PLTZF) and a tight feature-to-feature zone (FRTZF).",
        surprised_me: "The difference between composite and two single-segment frames. In a composite frame, the lower row controls only spacing and orientation. With two single segments, the lower row also locates the pattern to the datums it lists.",
        in_practice: "Use composite when hole-to-hole spacing matters more than location to the edges, as on a bracket or switch; use two single segments when the pattern also needs close location to a datum. Use the continuous feature symbol to make interrupted features act as one, and INDIVIDUALLY to declutter.",
        rules_of_thumb: [
          "A position boundary at MMC or LMC creates one boundary (MMB or LMB); composite profile creates both.",
          "Without the continuous feature symbol, coaxial features have separate MMC boundaries that need not line up."
        ],
        open_question: "How do CMM reports show which row of a composite frame a pattern failed?"
      },
      {
        title: "Unit 14: Coaxial Controls",
        teaser: "Y14.5-2018 dropped concentricity and symmetry; position, runout or profile say it better.",
        figures: [
          { src: "assets/img/reading/geotol/u14-1.jpg", caption: "Axis-to-axis and surface-to-axis controls.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" },
          { src: "assets/img/reading/geotol/u14-2.jpg", caption: "Circular and total runout.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Position, runout, profile and concentricity can all control coaxial relationships, but each controls something different: position works axis to axis, runout surface to axis, profile can also control size, and concentricity looks at median points.",
        surprised_me: "Concentricity and symmetry were dropped from Y14.5-2018. Median points are slow and costly to inspect, and position, runout or profile usually states the function better.",
        in_practice: "Use runout where a component rides on the surface, such as a wheel or pulley, and total runout when taper and straightness matter, since circular runout checks each cross-section on its own. For a shaft on two bearing journals, build one datum axis from both.",
        rules_of_thumb: [
          "Runout doesn't control size, so add a size tolerance.",
          "Concentricity and symmetry always need a datum and always apply at RFS and RMB."
        ],
        open_question: "What replaced concentricity on legacy drawings when teams moved to the 2018 standard?"
      },
      {
        title: "Unit 15: Fasteners and Threads",
        teaser: "In a fixed-fastener joint, the tapped hole usually deserves the larger share of tolerance.",
        figures: [
          { src: "assets/img/reading/geotol/u15-1.jpg", caption: "Projected tolerance zone and functional gauging of a tapped hole.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Position tolerances for bolted joints come straight from geometry: the gap between the smallest hole and the largest fastener is the total available. How it is shared depends on whether the fastener floats or is fixed in one of the parts.",
        surprised_me: "In a fixed-fastener joint the tapped hole usually gets the larger share: it takes two operations and its position is effectively RFS, while the clearance hole gets MMC bonus. A tapped hole's zone also has to be projected out by the mating part's thickness, or a tilted stud can still hit.",
        in_practice: "Floating fasteners (clearance holes in both parts): each part gets the hole MMC minus the largest fastener. Fixed fasteners (tapped or press-fit): split that same amount between the parts and add a projected zone equal to the mating part's thickness, including gaskets and shims but not washers. Specify drilled holes with a plus tolerance larger than the minus, since drills wander and wear.",
        rules_of_thumb: [
          "Split fixed-fastener tolerance about 60% to the tapped hole and 40% to the clearance hole.",
          "A projected zone isn't needed when the stud or pin is toleranced as installed."
        ],
        open_question: "How is thread pitch-diameter variation handled when threaded-hole position is checked on a CMM instead of a gauge?"
      },
      {
        title: "Unit 16: Boundary Formulas",
        teaser: "Every geometric tolerance reduces to two worst-case boundaries you can stack.",
        figures: [
          { src: "assets/img/reading/geotol/u16-1.jpg", caption: "Inner and outer boundary formulas by feature type and modifier.", credit: "Figure from Scott & Al Neumann, GeoTol Pro" }
        ],
        big_idea: "Every geometric tolerance creates worst-case inner and outer boundaries that engineers use for fits and stack-ups. Virtual condition is the constant boundary from MMC (or LMC) combined with the geometric tolerance; resultant condition is the other extreme, which adds the size tolerance and bonus.",
        surprised_me: "The whole table collapses into a few short forms. At RFS, both boundaries sit at the mean size plus or minus (half the size tolerance plus the geometric tolerance); at MMC, the resultant condition sits at LMC plus or minus (the size tolerance plus the geometric tolerance).",
        in_practice: "For a hole at MMC, the inner boundary is the smallest hole minus the tolerance (the virtual condition, which is also the gauge pin size), and the outer boundary is the largest hole plus the tolerance plus the bonus. Use worst-case stack-ups when every part must assemble.",
        rules_of_thumb: [
          "Hole at MMC: VC = MMC − geometric tolerance. Pin at MMC: VC = MMC + geometric tolerance.",
          "Use RSS stack-ups only when processes are independent, centered and normally distributed."
        ],
        open_question: "When do programs accept RSS rather than worst case for safety-relevant fits?"
      }
    ]
  }
};
