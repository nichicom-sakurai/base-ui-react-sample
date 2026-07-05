import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// dist/video (After Effects export) と assets/exported (Illustrator export) は
// src/ や public/ の外にあるため、vite build は既定でこれらを dist/web/ に含めない。
// dev サーバーはプロジェクトルート配下の実在ファイルをそのまま配信するため対応不要。
const GENERATED_ASSET_DIRS = ["assets/exported", "dist/video"];

function copyGeneratedAssets(): Plugin {
  const root = process.cwd();

  return {
    name: "copy-generated-assets",
    generateBundle() {
      for (const dir of GENERATED_ASSET_DIRS) {
        const absoluteDir = path.join(root, dir);
        if (!fs.existsSync(absoluteDir)) continue;
        for (const file of fs.readdirSync(absoluteDir)) {
          const source = path.join(absoluteDir, file);
          if (!fs.statSync(source).isFile()) continue;
          this.emitFile({
            type: "asset",
            fileName: path.posix.join(dir, file),
            source: fs.readFileSync(source),
          });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), copyGeneratedAssets()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist/web",
  },
});
