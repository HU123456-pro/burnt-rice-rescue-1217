// Save the Burnt Rice — entry program.
// Writes exactly three rescue steps to /output/entry.txt and prints them.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1. Off the heat, lid on, don't stir: let the pot sit 5 minutes so the top layer finishes steaming and releases from the scorched bottom instead of tearing into it.
2. Spoon only the pale top two-thirds into a clean bowl, stopping the moment grains turn golden or smell toasty — leave every dark bit behind, no scraping.
3. Lay a slice of white bread on the saved rice, cover 10 minutes: the bread draws out the burnt smell while the rice stays fluffy. Discard bread, fluff, serve.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
