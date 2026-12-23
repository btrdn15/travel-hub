import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { injectSeo } from "@shared/seo";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `[serveStatic] Build directory not found: ${distPath}. ` +
        `Run "npm run build" before starting the server in production. ` +
        `All requests will return a fallback 503 response until the build is generated.`,
    );
    app.use("/{*path}", (_req, res) => {
      res.status(503).send(
        "Application not built. Run `npm run build` on the server.",
      );
    });
    return;
  }

  // Vite-ийн assets файлын нэр hash-тай тул browser удаан хадгалж болно
  app.use("/assets", express.static(path.join(distPath, "assets"), { immutable: true, maxAge: "1y" }));
  app.use(express.static(distPath, { index: false }));

  const template = fs.readFileSync(path.resolve(distPath, "index.html"), "utf-8");

  // fall through to index.html if the file doesn't exist
  app.use("/{*path}", (req, res) => {
    const pathname = req.originalUrl.split("?")[0];
    res.set("Cache-Control", "no-cache").type("html").send(injectSeo(template, pathname));
  });
}
