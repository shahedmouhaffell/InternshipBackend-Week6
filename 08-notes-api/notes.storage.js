import { readFile, writeFile } from "node:fs/promises";

const filePath = new URL("./notes.json", import.meta.url);

export async function getNotes() {
  const data = await readFile(filePath, "utf-8");

  return JSON.parse(data);
}

export async function saveNotes(notes) {
  const data = JSON.stringify(notes, null, 2);

  await writeFile(filePath, data);
}
