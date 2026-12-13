import * as template from "../template/deck";

const metadata = import.meta.glob<{ title?: string; lang?: string } | undefined>(
  "/src/slides/deck.ts",
  {
    eager: true,
  },
);

const deck = metadata["/src/slides/deck.ts"];
export const source = deck ? "deck" : "template";

function field(name: "title" | "lang"): string {
  if (!deck) return template[name];
  const value = deck[name];
  if (!value) {
    throw new Error(`Deck source requires a ${name} in src/slides/deck.ts.`);
  }
  return value;
}

export const title = field("title");
export const lang = field("lang");
