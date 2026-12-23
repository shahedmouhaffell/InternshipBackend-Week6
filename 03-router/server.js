import { createServer } from "node:http";
import { router } from "./router.js";

const hostname = "127.0.0.1";
const port = 3002;
const server = createServer((req, res) => {
  router(req, res);
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
