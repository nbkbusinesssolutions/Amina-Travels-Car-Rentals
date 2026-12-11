import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const isStaticDrop = process.env["STATIC_DROP"] === "1";

export default defineConfig(({ command }) => ({
  css: {
    transformer: "lightningcss",
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
      ...(isStaticDrop
        ? {
            spa: {
              enabled: true,
            },
            prerender: {
              enabled: true,
              crawlLinks: true,
              autoSubfolderIndex: true,
              failOnError: false,
            },
          }
        : {}),
    }),
    ...(command === "build" && !isStaticDrop
      ? [
          nitro({
            defaultPreset: "cloudflare-module",
          }),
        ]
      : []),
    viteReact(),
  ],
}));
