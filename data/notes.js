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
        title: "Ch. 3: Mechanical Properties of Materials",
        teaser: "Upgrading the steel buys strength, not stiffness: E barely changes across grades.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch3-1.jpg", caption: "Stress–strain diagram for a ductile steel, with its regions marked.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch3-2.jpg", caption: "S–N curves for steel and aluminum.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "The stress–strain test gives most of what a designer needs: stiffness (E), where yielding starts, and how much energy a material absorbs elastically (resilience) and up to fracture (toughness). Time and repetition add two more failure modes, creep and fatigue.",
        surprised_me: "Stiffness barely depends on grade: nearly all steels, from mild to tool steel, have about the same E. Upgrading the steel buys strength, not stiffness. \"Ductile\" isn't a fixed label either: carbon content and temperature change it, and under cyclic loading a ductile metal fractures as if it were brittle.",
        in_practice: "If a part is deflection-limited, changing the steel grade won't help; change the geometry. For brittle materials such as cast iron and concrete, design around their much higher compressive strength, and reinforce concrete wherever it sees tension.",
        rules_of_thumb: [
          "Define yield with the 0.2% offset. *Holds for* materials without a distinct yield point.",
          "Steel has a true endurance limit (the S-N curve flattens); aluminum does not, so its fatigue strength is quoted at a fixed cycle count. *Holds for* typical structural alloys.",
          "Brittle fracture strength is an average over tests, not a sharp value. *Holds because* cracks start at randomly placed flaws."
        ],
        open_question: "For fatigue-critical parts, how much of the margin comes from the choice of Goodman, Soderberg or Gerber, compared with surface finish and notches?"
      },
      {
        title: "Ch. 4: Axial Load",
        teaser: "Stress concentrations depend only on geometry; whether they matter depends on the loading.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch4-1.jpg", caption: "How the stress under a load spreads out until it is uniform.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch4-2.jpg", caption: "Stress flow around changes of cross-section.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Simple P/A analysis works away from the load points (Saint-Venant). Problems with more supports than equilibrium can solve are closed with compatibility of displacements. Real geometry adds stress concentrations, and whether they matter depends on the material and the loading.",
        surprised_me: "The stress concentration factor depends only on geometry, not material, but whether you need it depends on both. A ductile part under static load can ignore it because local yielding spreads the stress; the same part under fatigue cannot.",
        in_practice: "Apply K for brittle materials and for anything cyclically loaded; for ductile parts under static load, yielding and strain hardening give reserve. Expect residual stresses whenever a statically indeterminate member is loaded past yield and released, because the supports stop it springing back fully. Model that as a loading superposed with an elastic unloading.",
        rules_of_thumb: [
          "P/A is reliable at a distance of at least the largest cross-section dimension (the width, not the thickness) from the load. *Holds for* loads with the same statically equivalent resultant applied over the same region.",
          "Superposition is valid only if response is linear in load and the geometry doesn't change much.",
          "An elastic–perfectly-plastic model is conservative. *Holds because* real metals strain-harden after yielding."
        ],
        open_question: "How close do elastoplastic superposition estimates of residual stress come to measured values in press-fit or welded assemblies?"
      },
      {
        title: "Ch. 5: Torsion",
        teaser: "In a non-circular shaft, peak shear sits nearest the axis, not farthest.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch5-1.jpg", caption: "Warping of a non-circular shaft under torque.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch5-2.jpg", caption: "Typical stress-concentration sites on shafts: couplings, keyways and shoulder fillets.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "The torsion formula applies only to circular, homogeneous, linear-elastic shafts. Anything else needs its own model: non-circular sections warp, closed thin-walled tubes are handled with shear flow, and changes in section need concentration factors.",
        surprised_me: "In a non-circular shaft the corners carry zero shear stress, and the maximum sits on the edge at the point closest to the shaft axis, the opposite of the \"farthest from centre\" intuition from round shafts. In a thin-walled tube the shear flow is the same all the way around, so the highest stress is wherever the wall is thinnest.",
        in_practice: "For thin-walled closed sections, check the thinnest wall first. Apply torsional stress concentration factors at couplings, keyways and shoulder fillets when the shaft is brittle or cyclically loaded; for large static loads on ductile shafts, yielding evens out the stress.",
        rules_of_thumb: [
          "The fully plastic torque is about 1.33× the maximum elastic torque. *Holds for* a solid circular shaft of elastic–perfectly-plastic material.",
          "Torque produces shear on the axial plane as well as on the cross-section. *Holds for* any twisted shaft; it matters for materials weak along one direction."
        ],
        open_question: "How much does warping restraint at real end fittings change the torsional stiffness of non-circular links?"
      },
      {
        title: "Ch. 6: Bending",
        teaser: "Across a two-material interface, strain is continuous but stress jumps.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch6-1.jpg", caption: "Cross-sections staying plane as a bar bends.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch6-2.jpg", caption: "Stress distribution as a beam is bent past yield.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Plane sections stay plane, so strain varies linearly through the depth and the neutral axis runs through the centroid; the flexure formula follows from that. The chapter then extends it to moments off the principal axes, beams made of two materials, curved beams, and bending past yield.",
        surprised_me: "In a composite beam the strain is continuous across the interface but the stress jumps, because E jumps. The transformed-section method (widen the stiffer material by n, then multiply its stress back by n) turns it into a one-material problem.",
        in_practice: "For an arbitrary section, find the principal axes first, resolve the moment onto them and superpose. For reinforced concrete, assume the concrete carries no tension and put the steel as far from the neutral axis as the required cover allows. A beam has reserve beyond first yield (the shape factor), which is why ductile beams under static load tolerate stress concentrations.",
        rules_of_thumb: [
          "The straight-beam flexure formula is fine for a curved beam whose radius is over about 5× its depth. *Holds for* curved members; below that, strain is hyperbolic and the curved-beam formula is needed.",
          "Radial stress in a curved beam can be ignored. *Holds for* solid sections, not for I-sections built from thin plates.",
          "Stress concentration factors apply only while the material stays elastic. *Holds for* brittle or fatigue-loaded parts; yielding lowers the real peak."
        ],
        open_question: "When is a transformed-section hand calculation good enough for a bonded multi-material beam, and when is FEA needed?"
      },
      {
        title: "Ch. 7: Transverse Shear",
        teaser: "Load a channel through its centroid and it twists as well as bends.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch7-1.jpg", caption: "Shear-flow distribution through a wide-flange section.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch7-2.jpg", caption: "A channel loaded away from its shear center bends and twists.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Shear in a beam acts on both the cross-section and the longitudinal planes, and the shear formula estimates it within clear limits. In built-up and thin-walled members the useful quantity is shear flow (force per unit length), which sizes the fasteners and shows where a section wants to twist.",
        surprised_me: "Loading a channel through its centroid makes it twist as well as bend. To bend it without twisting, the load has to pass through the shear center, which can sit outside the section and always lies on an axis of symmetry.",
        in_practice: "Size nails, bolts or welds in built-up beams from the shear flow and their spacing. For open thin-walled sections such as channels, bring loads in at the shear center or accept twist. In timber, expect horizontal splitting at the neutral axis near the supports, where shear is highest and wood is weak along the grain.",
        rules_of_thumb: [
          "Maximum shear stress is at the neutral axis. *Holds for* typical solid sections.",
          "The shear formula loses accuracy for wide, flat sections and at flange–web junctions. *Holds because* of the large width-to-depth ratio or the sudden change in section.",
          "Shear flow varies linearly along segments perpendicular to the shear force and parabolically along segments parallel or inclined to it."
        ],
        open_question: "How far does weld-flange flexibility move the effective shear center of a spot-welded hat section from its ideal location?"
      },
      {
        title: "Ch. 8: Combined Loadings",
        teaser: "Add stresses from every load case, but only while the response stays linear.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch8-1.jpg", caption: "Stress components on an element of a pressure-vessel wall.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch8-2.jpg", caption: "Stress through the wall of a cylindrical vessel.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Most real members see several loads at once. As long as the response is linear and the geometry barely changes, stresses from axial load, bending, torsion and shear at a point can be found separately and added. Thin-walled pressure vessels are the standard example.",
        surprised_me: "The thin-wall assumption is simple to check, and once it holds, the stress through the wall can be treated as uniform.",
        in_practice: "Break combined loading into its basic cases, compute each at the critical point, superpose, then transform (Ch. 9) to get principal stresses.",
        rules_of_thumb: [
          "Thin-walled vessel formulas apply when the radius is at least 10× the wall thickness.",
          "Superpose only when stress is linear in load and deformations are small."
        ],
        open_question: "At what radius-to-thickness ratio do hydraulic lines and accumulators need thick-wall theory?"
      },
      {
        title: "Ch. 9: Stress Transformation",
        teaser: "The largest shear stress can act outside the plane you're analyzing.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch9-1.jpg", caption: "Mohr's circle for plane stress.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch9-2.jpg", caption: "In-plane and absolute maximum shear stress, shown with three Mohr's circles.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "The stress at a point looks different depending on how the element is oriented. Rotating it gives principal stresses (no shear), with maximum shear at 45° to them; Mohr's circle shows every orientation at once. Failure theories then compare that state with a simple tension test.",
        surprised_me: "The largest shear stress isn't always in the plane you are looking at. When both in-plane principal stresses have the same sign, the absolute maximum shear acts out of plane and is larger than the in-plane value.",
        in_practice: "Pick the failure theory by material. Ductile parts yield in shear: Tresca, or von Mises (distortion energy), where hydrostatic stress alone causes no yield. Brittle parts fracture on normal stress: Rankine when tension and compression behave alike, Mohr's criterion when they don't.",
        rules_of_thumb: [
          "Rotating the element by θ moves 2θ around Mohr's circle, in the same direction.",
          "Check out-of-plane shear. *Holds when* the in-plane principal stresses share a sign.",
          "Treat brittle failure theories as rough guides. *Holds because* fracture starts at microscopic flaws."
        ],
        open_question: "When does Tresca's extra conservatism over von Mises actually change a shaft design decision?"
      },
      {
        title: "Ch. 10: Strain Transformation",
        teaser: "A strain rosette on a free surface sits in plane stress, not plane strain.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch10-1.jpg", caption: "A 45° strain-gauge rosette.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch10-2.jpg", caption: "A 60° strain-gauge rosette.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Strain transforms like stress, with its own principal values and Mohr's circle. Since strain is what gauges measure, this chapter links a test rig to stress: measure strains with a rosette, transform them, then use generalized Hooke's law to get stresses.",
        surprised_me: "Plane strain and plane stress can't both hold unless Poisson's ratio is zero. A rosette on a free surface is in plane stress, not plane strain, even though it only measures in-plane strains.",
        in_practice: "Use a three-gauge rosette (45° or 60°) on a free surface, transform to principal strains and convert to stress. Shear strain changes shape but not volume; volume change (dilation) comes only from normal strains, and the bulk modulus describes stiffness under hydrostatic load.",
        rules_of_thumb: [
          "The absolute maximum shear strain acts out of plane. *Holds when* the in-plane principal strains share a sign.",
          "E, ν and G are linked: know two and you have the third. *Holds for* isotropic materials."
        ],
        open_question: "How do test engineers correct rosette readings for gauge misalignment on curved surfaces?"
      },
      {
        title: "Ch. 11: Design of Beams and Shafts",
        teaser: "Size for bending first; shear rarely governs outside short beams and timber.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch11-1.jpg", caption: "Stress trajectories in a loaded cantilever beam.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Beam design has an order: size for bending first using the section modulus, pick a section, then check shear. Shafts add torsion and fatigue: resolve the loads into two planes, combine the moments as vectors, build the torque diagram, and size the critical section with a failure theory.",
        surprised_me: "Shear rarely governs, except in short beams with heavy point loads and in timber. Stress trajectories, the lines of principal stress that cross the neutral axis at 45°, matter mainly for brittle materials.",
        in_practice: "For shafts, neglect transverse shear, combine bending and torsion at the worst section, and size with maximum shear stress (Tresca); then account for stress concentrations at keyways, couplings and shoulders. For tapered (non-prismatic) beams the flexure formula is still usable, but the shear formula is not.",
        rules_of_thumb: [
          "Size for bending, then check shear. *Holds for* long beams; reverse the priority for short, heavily loaded beams and timber.",
          "Combine the two orthogonal bending moments as a vector sum before applying the flexure formula. *Holds for* round shafts."
        ],
        open_question: "How often is a fully stressed, variable-section beam worth the extra manufacturing cost over a prismatic one?"
      },
      {
        title: "Ch. 12: Deflection of Beams and Shafts",
        teaser: "The moment-area method turns deflection into geometry of the M/EI diagram.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch12-1.jpg", caption: "Moment diagrams and elastic curves of loaded beams.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch12-2.jpg", caption: "Sign convention for load, shear and moment.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Deflection comes from integrating curvature (M/EI) with the boundary conditions. Several tools reach the same answer: direct integration, discontinuity functions for many loads in one expression, the moment-area method, and superposition from tables. The same tools solve statically indeterminate beams once compatibility is added.",
        surprised_me: "The moment-area theorems turn deflection into geometry of the M/EI diagram: the change in slope equals its area, and the tangent offset equals its first moment. Splitting the diagram into one piece per load makes the centroid work easy.",
        in_practice: "Use superposition with handbook cases for quick checks, and discontinuity functions when one expression has to cover many loads. For indeterminate beams, remove the redundants to get a stable primary beam, then write compatibility at each removed support (the force method).",
        rules_of_thumb: [
          "A pin stops displacement; a fixed support also stops rotation. That sets the boundary conditions.",
          "Superposition holds when deflection is linear in load and the geometry barely changes.",
          "The moment-area method assumes small slopes and bending-only deformation."
        ],
        open_question: "At what span-to-depth ratio does shear deflection stop being negligible?"
      },
      {
        title: "Ch. 13: Buckling of Columns",
        teaser: "Change pinned–pinned ends to fixed–free and the buckling load drops to a quarter.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch13-1.jpg", caption: "Stable, neutral and unstable equilibrium around the bifurcation point.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch13-2.jpg", caption: "Effective length for different column supports.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "A slender column fails by losing stability, not by overstressing. The critical load depends on stiffness (E), the smallest moment of inertia and the effective length, not on strength. Real columns are imperfect, so design moves to eccentric-load and empirical code formulas.",
        surprised_me: "Changing the ends from pinned–pinned to fixed–free cuts the buckling load to a quarter. With an eccentric load, load and deflection are nonlinear, so loads can't be superposed: add them first, then compute, and apply any safety factor to the load, not the stress.",
        in_practice: "Check buckling about the weak axis and use the effective length for the real end conditions. Classify the column by slenderness: long ones buckle elastically, intermediate ones buckle inelastically (tangent modulus), and short ones simply yield or crush.",
        rules_of_thumb: [
          "A column buckles about the principal axis with the least moment of inertia.",
          "A fixed–free column carries a quarter of the pinned–pinned critical load. *Holds for* ideal end conditions.",
          "Apply the safety factor to the load in the secant formula. *Holds because* stress is nonlinear in load."
        ],
        open_question: "How do design codes account for residual stresses from rolling and welding in their empirical column curves?"
      },
      {
        title: "Ch. 14: Energy Methods",
        teaser: "A virtual load's work has no ½, because it is applied before the real loads.",
        figures: [
          { src: "assets/img/reading/hibbeler/ch14-1.jpg", caption: "A virtual unit load and the real loads on a truss.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" },
          { src: "assets/img/reading/hibbeler/ch14-2.jpg", caption: "Virtual and real loads on a beam.", credit: "Figure from R. C. Hibbeler, Mechanics of Materials" }
        ],
        big_idea: "Work done by the loads is stored as strain energy, and that balance gives displacements without solving for the elastic curve. Conservation of energy handles a single load; virtual work and Castigliano's theorem extend it to any point and direction.",
        surprised_me: "In virtual work the virtual load is applied in full before the real loads, so its work has no factor of ½, unlike strain energy. The method also has two faces: virtual forces express compatibility (to find displacements), and virtual displacements express equilibrium (to find forces).",
        in_practice: "For a deflection at a point, place a unit virtual load there (a unit couple for slope), find the internal forces from it and from the real loads, and integrate. With Castigliano, add a dummy load, differentiate, then set it to zero if it wasn't real. For long beams, ignore shear energy.",
        rules_of_thumb: [
          "Bending energy dominates shear energy. *Holds for* long, slender beams.",
          "Conservation of energy alone works only for one load, at its own point and in its own direction.",
          "An impact estimate that assumes a rigid striker, no losses and a massless struck body is conservative.",
          "Castigliano's theorem needs linear-elastic response at constant temperature."
        ],
        open_question: "How well does the impact-factor approach predict peak loads when the mass of the struck structure isn't negligible?"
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
