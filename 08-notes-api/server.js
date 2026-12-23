import { createServer } from "node:http";
import { router } from "./router.js";

const hostname = "127.0.0.1";
const port = 3004;

const server = createServer((req, res) => {
  router(req, res).catch((error) => {
    console.error("Unexpected server error:", error);

    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    }
  });
});

server.listen(port, hostname, () => {
  console.log(`Notes API running at http://${hostname}:${port}`);
});
