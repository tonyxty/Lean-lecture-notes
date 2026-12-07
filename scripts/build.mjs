import { spawnSync } from "node:child_process";
import { cp, mkdir, readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "smol-toml";

const root = fileURLToPath(new URL("../", import.meta.url));
const leanDir = path.join(root, "src/lean");
const dataDir = path.join(root, "build/data");
const siteDir = path.join(root, "site");

function run(command, args, { cwd = root, capture = false } = {}) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.signal ?? result.status})`);
  }
  return capture ? result.stdout.trim() : "";
}

async function extractData() {
  const config = parse(
    await readFile(path.join(leanDir, "lakefile.toml"), "utf8"),
  );
  const libraries = config.lean_lib;
  if (
    !Array.isArray(libraries) ||
    libraries.length === 0 ||
    libraries.some((library) => typeof library.name !== "string")
  ) {
    throw new Error("Expected named lean_lib entries in lakefile.toml");
  }
  const names = libraries.map((library) => library.name);

  // Invalidate old output before building: failed extraction must not leave
  // stale JSON available to a later standalone Next build.
  await rm(dataDir, { recursive: true, force: true });
  try {
    run("lake", ["build", "lean-code-extract", ...names], { cwd: leanDir });
    const modules = new Set();
    for (const library of names) {
      const result = JSON.parse(
        run("lake", ["query", "-q", "--json", `${library}:modules`], {
          cwd: leanDir,
          capture: true,
        }),
      );
      if (
        !Array.isArray(result) ||
        result.some((name) => typeof name !== "string")
      ) {
        throw new Error(`Invalid module list returned by Lake for ${library}`);
      }
      for (const name of result) modules.add(name);
    }
    const extractor = path.resolve(
      leanDir,
      run("lake", ["query", "-q", "lean-code-extract"], {
        cwd: leanDir,
        capture: true,
      }),
    );
    await mkdir(dataDir, { recursive: true });
    for (const name of [...modules].sort()) {
      console.log(`Extracting ${name}`);
      run(extractor, [name, path.join(dataDir, `${name}.json`)], {
        cwd: leanDir,
      });
    }
  } catch (error) {
    await rm(dataDir, { recursive: true, force: true });
    throw error;
  }
}

async function copyLeanSources(source, destination) {
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (entry.name === ".lake") continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      await copyLeanSources(from, to);
    } else if (entry.isFile() && entry.name.endsWith(".lean")) {
      await mkdir(destination, { recursive: true });
      await cp(from, to);
    }
  }
}

async function buildSite() {
  await rm(siteDir, { recursive: true, force: true });
  await extractData();
  run(process.execPath, [
    path.join(root, "node_modules/next/dist/bin/next"),
    "build",
  ]);
  await copyLeanSources(leanDir, path.join(siteDir, "lean"));
}

async function clean() {
  run("lake", ["clean"], { cwd: leanDir });
  for (const directory of ["build", "site", ".next"]) {
    await rm(path.join(root, directory), { recursive: true, force: true });
  }
}

const commands = { data: extractData, site: buildSite, clean };
try {
  const command = process.argv[2] ?? "site";
  if (!Object.hasOwn(commands, command)) {
    throw new Error(`Unknown command: ${command}. Use data, site, or clean.`);
  }
  await commands[command]();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
