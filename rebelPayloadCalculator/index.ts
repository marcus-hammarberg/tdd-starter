// ============================================================
// QUICK SMOKE TEST — delete this when you start the kata
// Expected output with IDs [1, 2, 3, 4, 5]:
//
//   Luke Skywalker   → 77 kg
//   C-3PO            → 75 kg
//   R2-D2            → 32 kg
//   Darth Vader      → 136 kg
//   Leia Organa      → 49 kg
//
//   { totalKg: 369, unknownCount: 0, foundCount: 5 }
//
// Try it with ID 66 (Luminara Unduli) — she has unknown mass.
// ============================================================

import { calculateRebelPayload, RealSWAPIClient } from "./src/rebelPayload.ts";

const realApiClient = new RealSWAPIClient();

calculateRebelPayload([],realApiClient).then(console.log);
calculateRebelPayload([1],realApiClient).then(console.log);
calculateRebelPayload([1, 2],realApiClient).then(console.log);
calculateRebelPayload([1, 2, 3, 4, 5],realApiClient).then(console.log);
calculateRebelPayload([1, 2, 3, 4, 5, 66],realApiClient).then(console.log);
calculateRebelPayload([-1],realApiClient).then(console.log);