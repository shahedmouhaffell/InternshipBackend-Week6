import { validateItem } from "./validation.js";

console.log("Test 1:", validateItem({
  name: "Laptop",
  price: 100,
}));

console.log("Test 2:", validateItem({
  name: "",
  price: -10,
}));

console.log("Test 3:", validateItem({
  name: "Phone",
  price: 0,
}));

console.log("Test 4:", validateItem({
  name: "   ",
  price: "50",
}));