export function sortItems(items, sortBy) {
  return [...items].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "price") {
      return a.price - b.price;
    }

    return a.id - b.id;
  });
}

export function paginateItems(items, page, limit) {
  const skip = (page - 1) * limit;

  return items.slice(skip, skip + limit);
}
