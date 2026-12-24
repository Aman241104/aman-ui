// Compiles src/*.jsx to dist/*.js, one file per component, "use client" kept. Types are copied.
import { build } from "esbuild";
import fs from "node:fs";

fs.rmSync("dist", { recursive: true, force: true });
const files = fs.readdirSync("src");
await build({ entryPoints: files.filter((f) => !f.endsWith(".d.ts")).map((f) => `src/${f}`), outdir: "dist", format: "esm", jsx: "automatic", target: "es2022", banner: { js: "/*! aman-ui. MIT License, copyright (c) 2026 Aman Patel */" } });
for (const f of files.filter((f) => f.endsWith(".d.ts"))) fs.copyFileSync(`src/${f}`, `dist/${f}`);
