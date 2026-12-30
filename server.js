"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 8080;
const INDEX_PATH = path.join(__dirname, "index.html");
const INDEX_HTML = fs.readFileSync(INDEX_PATH);

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cache-Control": "public, max-age=300"
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end("ok");
    return;
  }

  if (urlPath === "/" || urlPath === "/index.html" || urlPath === "/portfolio.html") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      ...SECURITY_HEADERS
    });
    res.end(INDEX_HTML);
    return;
  }

  if (urlPath === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio server listening on port ${PORT}`);
});
