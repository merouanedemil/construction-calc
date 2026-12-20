# construction-calc

Small, dependency-free quantity calculators for common construction
estimating tasks — the standard textbook formulas, in plain JavaScript
(ES modules), metric-first with Quebec specifics.

Petits calculateurs de quantités pour l'estimation en construction —
les formules classiques, en JavaScript sans dépendances, en métrique,
avec les particularités du Québec.

## Install

```sh
npm install construction-calc
```

Or just copy `src/index.js` into your project — it has no dependencies.

## Usage

```js
import {
  concreteSlabVolumeM3, concreteBags30kg,
  trenchVolumeM3, looseVolumeM3, truckLoads,
  rebarMassKg, barsInGrid,
  wallStuds, drywallSheets, paintLitres,
  roofAreaM2, stairLayout, bricksForWall, quebecTaxes,
} from "construction-calc";

// 10 m x 5 m slab, 150 mm thick
concreteSlabVolumeM3(10, 5, 0.15);        // 7.5 m3
concreteBags30kg(0.5);                    // bags of 30 kg pre-mix, 5% waste

// Excavation: bank volume, swell, hauling
const bank = trenchVolumeM3(20, 1, 1.5);  // 30 m3 in place
truckLoads(looseVolumeM3(bank, 25), 10);  // 4 loads of 10 m3

// Reinforcing steel (Canadian bar designations 10M-35M)
rebarMassKg("15M", 100);                  // 157 kg
barsInGrid(6, 0.3);                       // 21 bars at 300 mm o.c.

// Finishes
wallStuds(4.06);                          // studs at 406 mm (16 in) o.c.
drywallSheets(60);                        // 4x8 sheets, 10% waste
paintLitres(50, 2);                       // 2 coats at 10 m2/L

// Roof and stairs
roofAreaM2(100, 0.5);                     // sloped area from plan area + pitch
stairLayout(2.7);                         // { risers: 15, riserHeightM: 0.18, treads: 14 }

// Masonry and taxes
bricksForWall(25);                        // modular brick, 5% waste
quebecTaxes(1000);                        // { gst: 50, qst: 99.75, total: 1149.75 }
```

## What's included

- **Concrete** — slab and column volumes, 30 kg bag counts
- **Earthwork** — trench volume, swell (loose), shrinkage (compacted), truck loads
- **Reinforcing steel** — Canadian 10M–35M mass per metre, grid bar counts
- **Framing & finishes** — board feet, wall studs, drywall sheets, paint
- **Roofing & stairs** — pitch, sloped area, riser/tread layout
- **Masonry** — modular brick and concrete block counts per m²
- **Units & taxes** — m/ft, m²/ft², m³/yd³ conversions, Quebec GST + QST

Every function validates its inputs and throws a `TypeError` on
negative or non-finite values. Waste allowances are explicit
parameters with sensible defaults, never hidden.

## Tests

```sh
npm test
```

## License

MIT
