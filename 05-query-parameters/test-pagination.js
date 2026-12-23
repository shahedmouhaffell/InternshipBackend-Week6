import { paginateItems } from "./pagination.js";

const items = ["A", "B", "C", "D", "E", "F"];

console.log("Page 1:", paginateItems(items, 1, 2));
console.log("Page 2:", paginateItems(items, 2, 2));
console.log("Page 3:", paginateItems(items, 3, 2));
