import { test } from "node:test";
import assert from "node:assert/strict";
import {
  concreteSlabVolumeM3, concreteColumnVolumeM3, concreteBags30kg,
  trenchVolumeM3, looseVolumeM3, compactedVolumeM3, truckLoads,
  rebarMassKg, barsInGrid, boardFeet, wallStuds, drywallSheets,
  paintLitres, roofPitch, roofAreaM2, stairLayout,
  bricksForWall, blocksForWall, mToFt, ftToM, quebecTaxes,
} from "../src/index.js";

const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;

test("concrete slab volume", () => {
  assert.equal(concreteSlabVolumeM3(10, 5, 0.15), 7.5);
});

test("concrete column volume", () => {
  assert.ok(near(concreteColumnVolumeM3(0.3, 3), Math.PI * 0.0225 * 3));
});

test("concrete bags round up with waste", () => {
  assert.equal(concreteBags30kg(0.014, 0), 1);
  assert.equal(concreteBags30kg(1, 0), 72); // 1 / 0.014 = 71.4 -> 72
});

test("earthwork swell and shrinkage", () => {
  assert.equal(trenchVolumeM3(20, 1, 1.5), 30);
  assert.equal(looseVolumeM3(30, 25), 37.5);
  assert.ok(near(compactedVolumeM3(30, 10), 27));
  assert.equal(truckLoads(37.5, 10), 4);
});

test("rebar mass and grid count", () => {
  assert.ok(near(rebarMassKg("15M", 100), 157));
  assert.throws(() => rebarMassKg("12M", 10), TypeError);
  assert.equal(barsInGrid(6, 0.3), 21); // 20 spaces + closing bar
});

test("framing quantities", () => {
  assert.equal(boardFeet(2, 6, 8), 8);
  assert.equal(wallStuds(4.06, 0.406, 3), 14);
  assert.equal(drywallSheets(29.768, 2.9768, 0), 10);
  assert.equal(paintLitres(50, 2, 10), 10);
});

test("roof pitch and area", () => {
  assert.equal(roofPitch(3, 6), 0.5);
  assert.ok(near(roofAreaM2(100, 0), 100));
  assert.ok(roofAreaM2(100, 0.5) > 111 && roofAreaM2(100, 0.5) < 112);
});

test("stair layout", () => {
  const s = stairLayout(2.7, 0.18);
  assert.equal(s.risers, 15);
  assert.ok(near(s.riserHeightM, 0.18));
  assert.equal(s.treads, 14);
});

test("masonry counts", () => {
  assert.equal(bricksForWall(10, 60, 0), 600);
  assert.equal(blocksForWall(10, 0), 125);
});

test("unit conversions round-trip", () => {
  assert.ok(near(ftToM(mToFt(3.5)), 3.5));
});

test("quebec taxes", () => {
  const t = quebecTaxes(100);
  assert.ok(near(t.gst, 5));
  assert.ok(near(t.qst, 9.975));
  assert.ok(near(t.total, 114.975));
});

test("invalid inputs throw", () => {
  assert.throws(() => concreteSlabVolumeM3(-1, 5, 0.15), TypeError);
  assert.throws(() => truckLoads(10, 0), TypeError);
});
