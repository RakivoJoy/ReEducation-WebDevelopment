import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { projects } from "../practice/projects.js";

export function changed(git, base) {
  const diff = git(
    "diff",
    "--no-renames",
    "--name-only",
    "-z",
    base || "HEAD",
    "--",
  );
  const extra = base
    ? ""
    : git("ls-files", "--others", "--exclude-standard", "-z");
  return (diff + extra).split("\0").filter(Boolean);
}

const full = (reason) => ({ full: true, projects: ["all"], reason });
export function select(paths, downstream = {}) {
  const names = new Set();
  for (const path of paths) {
    if (path.endsWith(".md")) {
      names.add("publishing");
      continue;
    }
    const matches = Object.entries(projects).filter(([, dir]) =>
      path.startsWith("practice/" + dir + "/"),
    );
    if (matches.length !== 1) return full("Shared or unknown: " + path);
    names.add(matches[0][0]);
  }
  for (const name of names) {
    if (!Object.hasOwn(projects, name)) return full("Unknown dependency");
    for (const consumer of downstream[name] || []) names.add(consumer);
  }
  return {
    full: false,
    projects: [...names],
    reason: paths.join(", ") || "No changes",
  };
}

if (import.meta.main) {
  const cwd = new URL("../", import.meta.url);
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" });
  let result;
  try {
    const { BASE, FORCE_FULL } = process.env;
    result =
      FORCE_FULL === "true"
        ? full("Full run requested")
        : select(changed(git, BASE));
  } catch {
    result = full("Change detection failed");
  }
  console.log(JSON.stringify(result));
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      "projects=" + JSON.stringify(result.projects) + "\n",
    );
  } else if (result.projects.length) {
    const filters = result.full
      ? []
      : result.projects.flatMap((name) => ["--project", name]);
    execFileSync(
      process.execPath,
      ["node_modules/vitest/vitest.mjs", "run", ...filters],
      { cwd: new URL("../practice/", import.meta.url), stdio: "inherit" },
    );
  }
}
