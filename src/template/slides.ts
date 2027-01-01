import type { Slide } from "@animotion/core";
import type { Component, ComponentProps } from "svelte";

// Animotion's file loader is fixed to src/slides, so the examples have their
// own. The glob sits outside the Svelte file because the Svelte plugin drops
// that file from hot updates when its own code has not changed, and a new
// slide would then stay missing until the server restarts.
export const slides = Object.entries(
  import.meta.glob<{
    default: Component;
    component?: Component;
    props?: ComponentProps<typeof Slide>;
  }>("/src/template/slides/*/slide.svelte", { eager: true }),
).sort(([a], [b]) => Number(a.split("/").at(-2)) - Number(b.split("/").at(-2)));
