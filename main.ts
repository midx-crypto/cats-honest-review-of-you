// One Line Only: Your Cat's Honest Review of You
// A tiny program that writes the cat's one-line honest review of its human
// to /output/entry.txt. One sentence, 106 characters, no dependencies.
//
// The joke: the cat is not the pet, it is the landlord. Its human is a
// rent-free tenant who sleeps in the cat's bed, hogs the cat's warm laptop,
// and still files complaints about the 3am zoomies. The review format
// ("One star:") makes it read as a genuine verdict from the cat, the
// landlord twist turns the usual "bad waiter" cat joke around, and the
// bed, the laptop and the zoomies are the concrete shared-house details.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: my tenant lives rent-free, sleeps in my bed, hogs my laptop, and complains about my 3am zoomies.";

// The gate only judges 1-120 characters: refuse to write anything longer
// rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
