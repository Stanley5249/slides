<script lang="ts">
  // Times in ms. The second row spreads the database time over the full width.
  const search = [
    { name: "Database", from: 0, until: 990, main: true },
    { name: "Ranking", from: 990, until: 1200 },
  ];
  const database = [
    { name: "Wait", from: 0, until: 250, role: "dashed" },
    { name: "Find matches", from: 250, until: 770, role: "main" },
    { name: "Read rows", from: 770, until: 990 },
  ];
  const whole = (ms: number) => (ms / 1200) * 1152;
  const near = (ms: number) => (ms / 990) * 1152;
</script>

<h2>Drawing</h2>

<div class="column">
  <p>Draw an SVG when the position of each mark matters.</p>

  <figure class="drawing">
    <svg
      viewBox="0 0 1152 232"
      role="img"
      aria-label="A search takes 1,200 ms, and the database takes 990 ms of it. The database waits for 250 ms, finds matches for 520 ms, and reads rows for 220 ms."
    >
      <text x="0" y="22" class="strong">First search, 1,200 ms</text>
      <text x="1152" y="22" text-anchor="end">Ranking</text>
      {#each search as { name, from, until, main } (name)}
        <rect
          class:main
          x={whole(from)}
          y="36"
          width={whole(until - from) - 2}
          height="40"
        />
      {/each}

      <path
        class="dashed"
        d="M1 82V156M{whole(990)} 82L1151 156"
      />

      <text x="20" y="146" class="strong">Database, 990 ms</text>
      {#each database as { name, from, until, role } (name)}
        <g class={["box", role]}>
          <rect
            x={near(from) + 1}
            y="164"
            width={near(until) - near(from) - 2}
            height="60"
          />
          <text x={near((from + until) / 2)} y="201" text-anchor="middle"
            >{name}</text
          >
        </g>
      {/each}
    </svg>
  </figure>
</div>
