/* HOVEDBANEGÅRD — Node.js webapp (ingen eksterne pakker, kun http/fs/path). */
const http = require("http");
const fs = require("fs");
const path = require("path");
const game = require("./game.js");

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");

let state = null; // et aktivt spil i hukommelsen

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => (data += chunk));
    req.on("end", () => {
      try { resolve(JSON.parse(data || "{}")); } catch (e) { reject(e); }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/start" && req.method === "POST") {
    const body = await readBody(req);
    let grad = parseInt(body.difficulty, 10);
    if (isNaN(grad) || grad < 0 || grad > 100) {
      return sendJson(res, 400, { error: "Sværhedsgrad skal være et tal 0-100" });
    }
    state = game.createGame(grad);
    return sendJson(res, 200, { state });
  }

  if (url.pathname === "/api/move" && req.method === "POST") {
    if (!state) return sendJson(res, 400, { error: "Start et spil først (/api/start)" });
    const body = await readBody(req);
    const { state: s, events } = game.playerMove(state, body.station || "");
    state = s;
    return sendJson(res, 200, { state, events });
  }

  if (url.pathname === "/api/state" && req.method === "GET") {
    return sendJson(res, 200, { state });
  }

  // Statiske filer
  let filePath = path.join(PUBLIC, url.pathname === "/" ? "index.html" : url.pathname);
  if (!filePath.startsWith(PUBLIC)) return sendJson(res, 403, { error: "Forbudt" });
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Ikke fundet");
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`HOVEDBANEGÅRD kører på http://localhost:${PORT}`);
});
