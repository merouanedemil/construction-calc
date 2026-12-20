// construction-calc — small, dependency-free quantity calculators
// for common construction estimating tasks. All inputs are metric
// unless a function name says otherwise. Formulas are the standard
// textbook ones used in estimating courses.

function positive(name, value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new TypeError(`${name} must be a non-negative finite number`);
  }
  return value;
}

function withWaste(quantity, wastePercent = 0) {
  positive("quantity", quantity);
  positive("wastePercent", wastePercent);
  return quantity * (1 + wastePercent / 100);
}

// --- Concrete -------------------------------------------------------

/** Volume of a rectangular slab/footing, in cubic metres. */
export function concreteSlabVolumeM3(lengthM, widthM, thicknessM) {
  return positive("lengthM", lengthM) * positive("widthM", widthM) * positive("thicknessM", thicknessM);
}

/** Volume of a round column or sonotube, in cubic metres. */
export function concreteColumnVolumeM3(diameterM, heightM) {
  positive("diameterM", diameterM);
  positive("heightM", heightM);
  const radius = diameterM / 2;
  return Math.PI * radius * radius * heightM;
}

/** Number of 30 kg pre-mix concrete bags for a given volume.
 *  One 30 kg bag yields roughly 0.014 m3 of placed concrete. */
export function concreteBags30kg(volumeM3, wastePercent = 5) {
  positive("volumeM3", volumeM3);
  return Math.ceil(withWaste(volumeM3, wastePercent) / 0.014);
}

// --- Earthwork ------------------------------------------------------

/** Bank (in-place) excavation volume of a rectangular trench, m3. */
export function trenchVolumeM3(lengthM, widthM, depthM) {
  return positive("lengthM", lengthM) * positive("widthM", widthM) * positive("depthM", depthM);
}

/** Loose volume after excavation. Typical swell: topsoil 25%,
 *  common earth 25-30%, clay 30-40%, rock 50-60%. */
export function looseVolumeM3(bankVolumeM3, swellPercent = 25) {
  return withWaste(positive("bankVolumeM3", bankVolumeM3), swellPercent);
}

/** Compacted fill volume from bank material. Typical shrinkage 10-15%. */
export function compactedVolumeM3(bankVolumeM3, shrinkagePercent = 12) {
  positive("bankVolumeM3", bankVolumeM3);
  positive("shrinkagePercent", shrinkagePercent);
  return bankVolumeM3 * (1 - shrinkagePercent / 100);
}

/** Truck loads needed to haul a loose volume. */
export function truckLoads(looseVolumeM3, truckCapacityM3 = 10) {
  positive("looseVolumeM3", looseVolumeM3);
  if (!(truckCapacityM3 > 0)) throw new TypeError("truckCapacityM3 must be > 0");
  return Math.ceil(looseVolumeM3 / truckCapacityM3);
}

// --- Reinforcing steel ----------------------------------------------

// Standard Canadian reinforcing bar designations: mass per metre (kg/m).
export const REBAR_KG_PER_M = {
  "10M": 0.785,
  "15M": 1.570,
  "20M": 2.355,
  "25M": 3.925,
  "30M": 5.495,
  "35M": 7.850,
};

/** Total mass of reinforcing bars, in kilograms. */
export function rebarMassKg(barSize, totalLengthM) {
  const kgPerM = REBAR_KG_PER_M[barSize];
  if (!kgPerM) throw new TypeError(`unknown bar size: ${barSize}`);
  return kgPerM * positive("totalLengthM", totalLengthM);
}

/** Number of bars in a mat/slab grid, including the closing bar. */
export function barsInGrid(lengthM, spacingM) {
  positive("lengthM", lengthM);
  if (!(spacingM > 0)) throw new TypeError("spacingM must be > 0");
  return Math.floor(lengthM / spacingM) + 1;
}

// --- Framing & finishes ---------------------------------------------

/** Board feet in a piece of lumber (nominal inches x feet). */
export function boardFeet(thicknessIn, widthIn, lengthFt, pieces = 1) {
  return (positive("thicknessIn", thicknessIn) * positive("widthIn", widthIn) *
    positive("lengthFt", lengthFt) * positive("pieces", pieces)) / 12;
}

/** Studs for a wall: one every spacing, plus end studs and corners. */
export function wallStuds(lengthM, spacingM = 0.406, extraStuds = 3) {
  positive("lengthM", lengthM);
  if (!(spacingM > 0)) throw new TypeError("spacingM must be > 0");
  return Math.ceil(lengthM / spacingM) + 1 + extraStuds;
}

/** Gypsum board sheets (default 1.22 m x 2.44 m / 4x8 ft). */
export function drywallSheets(areaM2, sheetAreaM2 = 2.9768, wastePercent = 10) {
  positive("areaM2", areaM2);
  if (!(sheetAreaM2 > 0)) throw new TypeError("sheetAreaM2 must be > 0");
  return Math.ceil(withWaste(areaM2, wastePercent) / sheetAreaM2);
}

/** Litres of paint for an area. Typical coverage 10 m2/L per coat. */
export function paintLitres(areaM2, coats = 2, coverageM2PerL = 10) {
  positive("areaM2", areaM2);
  positive("coats", coats);
  if (!(coverageM2PerL > 0)) throw new TypeError("coverageM2PerL must be > 0");
  return (areaM2 * coats) / coverageM2PerL;
}

// --- Roofing & stairs -----------------------------------------------

/** Roof pitch ratio (rise over run) from rise and run. */
export function roofPitch(riseM, runM) {
  positive("riseM", riseM);
  if (!(runM > 0)) throw new TypeError("runM must be > 0");
  return riseM / runM;
}

/** Sloped roof area from horizontal (plan) area and pitch ratio. */
export function roofAreaM2(planAreaM2, pitchRatio) {
  positive("planAreaM2", planAreaM2);
  positive("pitchRatio", pitchRatio);
  return planAreaM2 * Math.sqrt(1 + pitchRatio * pitchRatio);
}

/** Stair layout: number of risers and actual riser height for a
 *  floor-to-floor height, aiming at a target riser (default 180 mm,
 *  within the usual 125-200 mm residential range). */
export function stairLayout(totalRiseM, targetRiserM = 0.18) {
  positive("totalRiseM", totalRiseM);
  if (!(targetRiserM > 0)) throw new TypeError("targetRiserM must be > 0");
  const risers = Math.max(1, Math.round(totalRiseM / targetRiserM));
  return { risers, riserHeightM: totalRiseM / risers, treads: risers - 1 };
}

// --- Masonry --------------------------------------------------------

// Standard modular brick with 10 mm mortar joints: about 60 bricks/m2
// for a single wythe (Canadian modular 194 x 57 mm face + joint).
export function bricksForWall(areaM2, bricksPerM2 = 60, wastePercent = 5) {
  positive("areaM2", areaM2);
  if (!(bricksPerM2 > 0)) throw new TypeError("bricksPerM2 must be > 0");
  return Math.ceil(withWaste(areaM2 * bricksPerM2, wastePercent));
}

// Standard concrete block 390 x 190 mm face + 10 mm joint: 12.5 blocks/m2.
export function blocksForWall(areaM2, wastePercent = 5) {
  return bricksForWall(areaM2, 12.5, wastePercent);
}

// --- Units & taxes (Quebec) -----------------------------------------

export const mToFt = (m) => positive("m", m) * 3.280839895;
export const ftToM = (ft) => positive("ft", ft) / 3.280839895;
export const m2ToFt2 = (m2) => positive("m2", m2) * 10.763910417;
export const m3ToYd3 = (m3) => positive("m3", m3) * 1.307950619;

/** Quebec sales taxes on a subtotal: GST 5% + QST 9.975% (on the
 *  subtotal, since 2013). Returns the breakdown and total. */
export function quebecTaxes(subtotal) {
  positive("subtotal", subtotal);
  const gst = subtotal * 0.05;
  const qst = subtotal * 0.09975;
  return { subtotal, gst, qst, total: subtotal + gst + qst };
}

export { withWaste };
