import { getItems, saveItems } from "./items.storage.js";

// Read items
const items = await getItems();

console.log("Original items:");
console.log(items);

// Add a new item
items.push({
  id: 4,
  name: "Laptop",
  price: 999,
});

// Save items
await saveItems(items);

console.log("Items saved successfully!");
