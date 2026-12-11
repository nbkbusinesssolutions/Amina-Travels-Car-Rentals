import { spawn } from "node:child_process";

const port = process.env.PORT ?? "4173";
const host = process.env.HOST ?? "127.0.0.1";

function runCommand(command, args, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
      env,
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} exited with code ${code}`));
    });
    child.on("error", reject);
  });
}

const buildEnv = { ...process.env, NITRO_PRESET: "node-server" };

console.log("[preview:node] Building production bundle with NITRO_PRESET=node-server...");
await runCommand("npx", ["vite", "build"], buildEnv);

console.log(`[preview:node] Starting local Node SSR server on http://${host}:${port}/ ...`);
const serverEnv = { ...process.env, PORT: String(port), HOST: host };
const server = spawn(process.execPath, [".output/server/index.mjs"], {
  stdio: "inherit",
  env: serverEnv,
});

process.on("SIGINT", () => {
  server.kill("SIGINT");
});
process.on("SIGTERM", () => {
  server.kill("SIGTERM");
});

server.on("exit", (code) => {
  process.exit(code ?? 0);
});
