/// <reference types="bun-types" />

// A class with no CSS behind it does nothing and says nothing: a typo, a
// Tailwind utility, or a shared class that was renamed. This finds the classes
// written in slides and looks for each one in the styles a slide can use.

import { expect, test } from "bun:test";
import { parse } from "svelte/compiler";

const classesIn = (css: string) =>
  [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\.([a-z_-][\w-]*)/gi)].map(([, name]) => name);

type Node = Record<string, unknown>;
type Found = { name: string; at: number };

const isNode = (value: unknown): value is Node => typeof value === "object" && value !== null;

/** A string here is compared, looked up, or passed on, so it is not a class. */
const notClasses = ["BinaryExpression", "CallExpression", "MemberExpression"];

/** Names in the value of a class attribute, without the parts of a built name such as `tone-{kind}`. */
function names(node: unknown): Found[] {
  if (Array.isArray(node)) return node.flatMap(names);
  if (!isNode(node) || notClasses.includes(String(node.type))) return [];
  const at = Number(node.start);
  if (node.type === "Property" && isNode(node.key)) {
    return [{ name: String(node.key.name ?? node.key.value), at }];
  }
  const text = node.type === "Text" ? node.data : node.type === "Literal" ? node.value : undefined;
  if (typeof text !== "string") return Object.values(node).flatMap(names);
  return text
    .split(/\s+/)
    .filter((name) => name && !/^-|-$/.test(name))
    .map((name) => ({ name, at }));
}

function used(node: unknown): Found[] {
  if (Array.isArray(node)) return node.flatMap(used);
  if (!isNode(node)) return [];
  if (node.type === "ClassDirective") return [{ name: String(node.name), at: Number(node.start) }];
  if (node.type === "Attribute" && node.name === "class") return names(node.value);
  // `defineProps({ class: "divider" })` sets the class of the slide itself.
  if (node.type === "Property" && isNode(node.key) && node.key.name === "class") {
    return names(node.value);
  }
  return Object.values(node).flatMap(used);
}

/** The classes in a slide that no style defines, as `line: name`. */
function unknownClasses(source: string, shared: Iterable<string>) {
  const ast = parse(source, { modern: true });
  const known = new Set([...shared, ...classesIn(ast.css?.content.styles ?? "")]);
  return used([ast.fragment, ast.module])
    .filter(({ name }) => !known.has(name))
    .map(({ name, at }) => `${source.slice(0, at).split("\n").length}: ${name}`);
}

test("finds classes without CSS", () => {
  const source = `<script module>
  export const props = defineProps({ class: "divider" });
</script>
<p class="column w-full">A</p>
<p class={kind === "wait" ? "own" : "typo"} class:gone={true}>B</p>
<p class={{ column: true, missing: true }}>C</p>
<p class={roles["lookup"]}>D</p>
<p class="tone-{kind}">E</p>
<style>.own { color: inherit; }</style>`;

  expect(unknownClasses(source, ["column", "divider"])).toEqual([
    "4: w-full",
    "5: typo",
    "5: gone",
    "6: missing",
  ]);
});

test("every class in a slide has CSS", async () => {
  const read = (path: string) => Bun.file(path).text();
  const styles = [
    ...new Bun.Glob("src/**/*.css").scanSync(),
    "node_modules/reveal.js/dist/reveal.css",
    "node_modules/@animotion/core/dist/styles/theme.css",
  ];
  const shared = (await Promise.all(styles.map(read))).flatMap(classesIn);

  const problems: string[] = [];
  for (const path of new Bun.Glob("src/{slides,template}/**/*.svelte").scanSync()) {
    for (const problem of unknownClasses(await read(path), shared))
      problems.push(`${path}:${problem}`);
  }
  expect(problems.sort()).toEqual([]);
});
