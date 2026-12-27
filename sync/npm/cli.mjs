import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

// Node 22 refuses to spawn npm.cmd unless a shell is used. Call npm's JS
// entry with this Node binary so Windows packing stays shell-free.
function npmCli() {
  const candidates = [
    process.env.npm_execpath,
    join(dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js"),
  ];
  const cli = candidates.find((path) => path && existsSync(path));
  if (!cli) throw new Error("npm CLI not found next to Node");
  return cli;
}

export function runNpm(args, options) {
  if (process.platform !== "win32") return execFileSync("npm", args, options);
  return execFileSync(process.execPath, [npmCli(), ...args], options);
}
