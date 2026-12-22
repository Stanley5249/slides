<script lang="ts">
  import { Action, Code } from "@animotion/core";
  import { restart } from "#lib/restart.ts";
  import { codeTheme } from "#lib/theme.ts";

  let code: ReturnType<typeof Code>;
  // The first render reads this, so a slide opened from a URL starts on the
  // step Reveal replayed to, which `update` drops before the highlighter loads.
  let current = $state(0);

  // Each step is the whole code it shows, so any step can be shown from any
  // other, in either direction.
  const steps = [
    {
      source: `
        async function search(query: string) {
          return rank(await db.find(query));
        }
      `,
      lines: "*",
    },
    {
      source: `
        async function search(query: string) {
          const saved = await cache.get(query);
          if (saved) return saved;
          return rank(await db.find(query));
        }
      `,
      lines: "2-3",
    },
  ];

  // The listing selects lines only once its new lines exist.
  async function show(step: number) {
    current = step;
    const { source, lines } = steps[step];
    await code.update`${source}`;
    await code.selectLines`${lines}`;
  }
</script>

<h2>Code steps</h2>

<div class="column" {@attach restart(() => show(0))}>
  <p>Each key press changes the code and dims the lines that stay the same.</p>

  <Code
    bind:this={code}
    lang="ts"
    theme={codeTheme}
    code={steps[current].source}
    options={{
      duration: 600,
      stagger: 0.3,
      containerStyle: false,
      // Lines that make room move at once, and the new line follows close
      // behind instead of waiting out most of the move.
      delayMove: 0,
      delayEnter: 0.2,
    }}
  />
</div>

<Action undo={() => show(0)} actions={[() => show(1)]} />
