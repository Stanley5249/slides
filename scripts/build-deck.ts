/// <reference types="bun-types" />

export async function buildDeck() {
  const run = Bun.spawn(["bun", "run", "vite", "build"], {
    stdout: "ignore",
    stderr: "inherit",
  });
  if ((await run.exited) !== 0) throw new Error("The build failed.");
}
