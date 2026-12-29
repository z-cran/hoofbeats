// npm run catalog: rebuild content/index.json and content/gems.json from the set files.
import { writeFileSync } from "node:fs";
import { gems, index } from "./all-sets.ts";

const save = (name: string, data: unknown) => writeFileSync(new URL(`../content/${name}`, import.meta.url), JSON.stringify(data, null, 1) + "\n");
save("index.json", index);
save("gems.json", gems);
console.log(`${index.length} sets, ${gems.length} prompts`);
