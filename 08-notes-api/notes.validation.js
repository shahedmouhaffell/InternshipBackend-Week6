function isValidObject(data) {
  return data !== null && typeof data === "object" && !Array.isArray(data);
}

export function validateNote(data) {
  const errors = {};

  if (!isValidObject(data)) {
    errors.body = "Request body must be a valid object";
    return errors;
  }

  if (typeof data.title !== "string" || data.title.trim() === "") {
    errors.title = "Title is required";
  }

  if (typeof data.content !== "string" || data.content.trim() === "") {
    errors.content = "Content is required";
  }

  return errors;
}

export function validateNoteUpdate(data) {
  const errors = {};

  if (!isValidObject(data)) {
    errors.body = "Request body must be a valid object";
    return errors;
  }

  if (Object.keys(data).length === 0) {
    errors.body = "At least one field is required";
  }

  if (
    "title" in data &&
    (typeof data.title !== "string" || data.title.trim() === "")
  ) {
    errors.title = "Title cannot be empty";
  }

  if (
    "content" in data &&
    (typeof data.content !== "string" || data.content.trim() === "")
  ) {
    errors.content = "Content cannot be empty";
  }

  for (const key of Object.keys(data)) {
    if (key !== "title" && key !== "content") {
      errors[key] = "Unknown field";
    }
  }

  return errors;
}
