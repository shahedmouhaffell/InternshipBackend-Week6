import { validateItem } from "./validation.js";

console.log("Test 1 - Valid:");
console.log(
  validateItem({
    name: "Laptop",
    price: 100,
  }),
);

console.log("Test 2 - Invalid:");
console.log(
  validateItem({
    name: "",
    price: -10,
  }),
);
