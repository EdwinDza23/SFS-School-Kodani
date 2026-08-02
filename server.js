import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

const server = http.createServer((req, res) => {
  let reqUrl = decodeURIComponent(req.url.split("?")[0]);
  if (reqUrl.endsWith("/")) {
    reqUrl += "index.html";
  }

  let filePath = path.join(__dirname, reqUrl);

  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const htmlPath = filePath + ".html";
      fs.stat(htmlPath, (htmlErr, htmlStats) => {
        if (!htmlErr && htmlStats.isFile()) {
          serveFile(htmlPath, res);
        } else {
          const custom404Path = path.join(__dirname, "404.html");
          fs.readFile(custom404Path, (err404, content404) => {
            if (!err404) {
              res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
              res.end(content404);
            } else {
              res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
              res.end("<h1>404 - Page Not Found</h1><p><a href='/index.html'>Return to Home</a></p>");
            }
          });
        }
      });
      return;
    }

    serveFile(filePath, res);
  });
});

function serveFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
}

server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(` S.F.S School Kodani Static Website Server`);
  console.log(` Server is running at: http://localhost:${PORT}/`);
  console.log(`==================================================\n`);
});
