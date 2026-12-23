import { validateItem } from "../04-validation/validation.js";
import { paginateItems, sortItems } from "../05-query-parameters/pagination.js";
import { getItems, saveItems } from "../06-file-storage/items.storage.js";

export async function router(req, res) {
  res.setHeader("Content-Type", "application/json");

  const url = new URL(req.url, `http://${req.headers.host}`);

  // GET /items
  if (req.method === "GET" && url.pathname === "/items") {
    const items = await getItems();
    const page = Number(url.searchParams.get("page")) || 1;
    const limit = Number(url.searchParams.get("limit")) || 10;
    const sortBy = url.searchParams.get("sort") || "id";

    const sortedItems = sortItems(items, sortBy);
    const result = paginateItems(sortedItems, page, limit);

    res.statusCode = 200;
    res.end(JSON.stringify(result));
  }

  // GET /items/:id
  else if (req.method === "GET" && /^\/items\/\d+$/.test(url.pathname)) {
    const id = Number(url.pathname.split("/")[2]);
    const items = await getItems();
    const item = items.find((item) => item.id === id);

    if (!item) {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Item Not Found" }));
      return;
    }

    res.statusCode = 200;
    res.end(JSON.stringify(item));
  }

  // POST /items
  else if (req.method === "POST" && url.pathname === "/items") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      try {
        const parsedBody = JSON.parse(body);

        const errors = validateItem(parsedBody);

        if (Object.keys(errors).length > 0) {
          res.statusCode = 400;
          res.end(JSON.stringify({ errors }));
          return;
        }

        const items = await getItems();

        const newId = items.length
          ? Math.max(...items.map((item) => item.id)) + 1
          : 1;

        const newItem = {
          id: newId,
          name: parsedBody.name,
          price: parsedBody.price,
        };

        items.push(newItem);

        await saveItems(items);

        res.statusCode = 201;
        res.end(JSON.stringify(newItem));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  }

  // 405 Method Not Allowed
  else if (url.pathname === "/items" || /^\/items\/\d+$/.test(url.pathname)) {
    res.statusCode = 405;

    res.setHeader("Allow", url.pathname === "/items" ? "GET, POST" : "GET");

    res.end(JSON.stringify({ error: "Method Not Allowed" }));
  }

  // 404 Not Found
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not Found" }));
  }
}
