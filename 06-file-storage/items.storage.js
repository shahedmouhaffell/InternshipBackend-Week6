import { readFile, writeFile } from "node:fs/promises";

const filePath = new URL("./items.json", import.meta.url);

export async function getItems() {
  const data = await readFile(filePath, "utf-8");

  return JSON.parse(data);
}

export async function saveItems(items) {
  const data = JSON.stringify(items, null, 2);

  await writeFile(filePath, data);
}
