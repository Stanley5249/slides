/// <reference types="bun-types" />

// Opens the built deck in headless Chromium, for the export and screenshot
// scripts. Both read the production build because the development server
// compiles each module on first request, and a page that is still compiling
// is not the page the room will see.

import { chromium, type Page } from "playwright";

export const stage = { width: 1280, height: 720 };

/** Builds the deck unless `skip` is set, and fails when there is no build. */
export async function build(skip: boolean) {
  if (!skip) {
    const run = Bun.spawn(["bun", "run", "vite", "build"], {
      stdout: "ignore",
      stderr: "inherit",
    });
    if ((await run.exited) !== 0) throw new Error("The build failed.");
  }
  if (!(await Bun.file("build/index.js").exists())) {
    throw new Error("No build/index.js. Run without --no-build.");
  }
}

/** The short commit, marked dirty when the work tree has changes. */
export async function revision() {
  const commit = (await Bun.$`git rev-parse --short HEAD`.text()).trim();
  const changes = (await Bun.$`git status --porcelain`.text()).trim();
  return changes ? `${commit}-dirty` : commit;
}

/**
 * Serves the build on a free local port and opens one page on it. The page
 * prefers reduced motion, so the deck cuts between slides instead of fading.
 */
export async function openDeck() {
  const port = freePort();
  const server = Bun.spawn(["bun", "run", "build/index.js"], {
    env: { ...process.env, HOST: "127.0.0.1", PORT: String(port) },
    stdout: "ignore",
    stderr: "inherit",
  });
  const origin = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch();
  try {
    await waitForServer(origin);
    const page = await browser.newPage({
      viewport: stage,
      reducedMotion: "reduce",
    });
    return {
      origin,
      page,
      async close() {
        await browser.close();
        server.kill();
        await server.exited;
      },
    };
  } catch (error) {
    await browser.close();
    server.kill();
    throw error;
  }
}

/** Waits until Reveal has laid out the deck and every diagram has rendered. */
export async function waitForDeck(page: Page) {
  await page.waitForSelector(".reveal.ready", { state: "attached" });
  await page.evaluate(() => document.fonts.ready);
  // Mermaid marks its placeholder busy until Pele returns the diagram.
  await page.waitForFunction(
    () => !document.querySelector('[aria-busy="true"]'),
  );
}

function freePort() {
  const probe = Bun.serve({ port: 0, fetch: () => new Response() });
  const { port } = probe;
  void probe.stop(true);
  if (port === undefined) throw new Error("Could not find a free port.");
  return port;
}

async function waitForServer(origin: string) {
  const deadline = Date.now() + 15_000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(origin)).ok) return;
    } catch {
      // The server is still starting.
    }
    await Bun.sleep(100);
  }
  throw new Error(`The deck server did not answer at ${origin}.`);
}
