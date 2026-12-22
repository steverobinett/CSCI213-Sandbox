// simple example for storing data to a file on server
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Keep the data file next to this script, wherever node is run from
const filePath = path.join(import.meta.dirname, "data.json");

async function loadData() {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return []; // no file yet: start empty
    throw err;
  }
}

async function saveData(data) {
  await writeFile(filePath, JSON.stringify(data, null, 2));
}

// Each run adds one more visit to the file
const visits = await loadData();
visits.push({ id: visits.length + 1, time: new Date().toISOString() });
await saveData(visits);

console.log(`Saved ${visits.length} visit(s) to ${filePath}`);
console.log(visits);
