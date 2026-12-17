// 运行 node server.js 启动本机预览。离线使用时，只需一起复制 index.html 和 images 文件夹。
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  const requestPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const relative = requestPath === "/" || requestPath === "/2026冲浪测试.html"
    ? "index.html" : requestPath.replace(/^\/+/, "");
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) { res.writeHead(403); res.end("Forbidden"); return; }
  fs.readFile(file, (error, content) => {
    if (error) { res.writeHead(error.code === "ENOENT" ? 404 : 500); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(content);
  });
});

const port = Number(process.env.PORT || 4173);
server.listen(port, "127.0.0.1", () => console.log(`2026 冲浪测试已启动：http://127.0.0.1:${port}`));
