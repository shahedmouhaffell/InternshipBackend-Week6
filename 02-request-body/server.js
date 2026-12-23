import { createServer } from "node:http";

const hostname = "127.0.0.1";
const port = 3001;

const server = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "POST" && req.url === "/echo") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const parsedBody = JSON.parse(body);

        res.statusCode = 200;
        res.end(JSON.stringify(parsedBody));
      } catch (error) {
        res.statusCode = 400;
        res.end(
          JSON.stringify({
            error: "Invalid JSON",
          }),
        );
      }
    });
  } else {
    res.statusCode = 404;
    res.end(
      JSON.stringify({
        error: "Not Found",
      }),
    );
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
