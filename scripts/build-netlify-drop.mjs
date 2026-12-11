import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";

function runBuild() {
  return new Promise((resolve, reject) => {
    const child = spawn("npx", ["vite", "build"], {
      stdio: "inherit",
      shell: process.platform === "win32",
      env: { ...process.env, STATIC_DROP: "1" },
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`vite build exited with code ${code}`));
    });
    child.on("error", reject);
  });
}

await runBuild();

const hasShell = existsSync("dist/client/_shell.html");
const hasIndex = existsSync("dist/client/index.html");
if (!hasIndex && !hasShell) {
  throw new Error("Expected dist/client/index.html or dist/client/_shell.html after static build.");
}

rmSync("netlify-drop", { recursive: true, force: true });
mkdirSync("netlify-drop", { recursive: true });
cpSync("dist/client", "netlify-drop", { recursive: true });

if (!hasIndex && hasShell) {
  cpSync("dist/client/_shell.html", "netlify-drop/index.html");
}

// Fallback for non-prerendered URLs so TanStack Router renders NotFoundComponent cleanly.
const fallbackTarget = hasShell ? "/_shell.html" : "/index.html";
writeFileSync("netlify-drop/_redirects", `/*  ${fallbackTarget}  200\n`, "utf8");

console.log("[build:drop] Ready! Drag and drop the `netlify-drop/` folder onto Netlify Drop.");
