import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.end("Server is running");
});

server.listen(3003, () => {
  console.log("Server running on port 3003");
});

function shutdown() {
  console.log("Shutting down server...");

  server.close(() => {
    console.log("Server closed successfully");
  });
}

process.on("SIGINT", shutdown);
