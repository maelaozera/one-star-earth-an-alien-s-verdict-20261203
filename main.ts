// One-Star Earth: An Alien's Verdict
//
// A two-sentence, one-star review of planet Earth, filed by a
// disappointed alien tourist. The program writes the review text
// to /output/entry.txt, where the house gate checks it is UTF-8
// text of 1 to 250 characters before it goes before the judge.

import { mkdirSync, writeFileSync } from "node:fs";

// The review: hotel framing, one specific vivid grievance (the
// "ocean view" that turned out to be a puddle, billed extra),
// deadpan delivery, closing on a verdict a real review site
// would publish.
const review =
  "The hotel advertised ocean views and delivered a puddle behind " +
  "a car park, then charged extra for the water in it. " +
  "One star — would not recommend to any lifeform with lungs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
