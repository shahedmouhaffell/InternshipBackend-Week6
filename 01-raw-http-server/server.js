import { createServer } from "node:http";

const hostname = "127.0.0.1";
const port = 3000;

const server = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/health") {
    res.statusCode = 200;

    res.end(JSON.stringify({ status: "ok" }));
  } else if (req.method === "GET" && req.url === "/time") {
    res.statusCode = 200;

    res.end(JSON.stringify({ time: new Date().toISOString() }));
  } else {
    res.statusCode = 404;

    res.end(JSON.stringify({ message: "Not Found" }));
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
