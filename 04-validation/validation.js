export function validateItem(data) {
  const errors = {};

  if (typeof data.name !== "string" || data.name.trim() === "") {
    errors.name = "Name is required";
  }

  if (typeof data.price !== "number" || data.price <= 0) {
    errors.price = "Price must be greater than 0";
  }

  return errors;
}
