// Runs in Chromium on the same slide and step as the screenshot.
export function slideText(slide: Element) {
  const lines: string[] = [];
  let line = "";
  function flush() {
    const text = line.trim().replace(/\s+/g, " ");
    if (text) lines.push(text);
    line = "";
  }

  function visit(element: Element) {
    if (element.matches(".notes, script, style, svg title, svg desc, defs")) return;
    const style = getComputedStyle(element);
    if (style.display === "none" || style.opacity === "0") return;
    const visible = style.visibility === "visible";
    const block =
      element.matches("text, tspan[y], tspan[dy], br") || !style.display.startsWith("inline");
    if (block) flush();

    if (element instanceof HTMLPreElement) {
      if (visible) lines.push(element.innerText.trimEnd());
    } else if (element.matches(".katex")) {
      if (visible) line += element.querySelector("annotation")?.textContent ?? "";
    } else {
      for (const child of element.childNodes) {
        if (child instanceof Element) visit(child);
        else if (visible && child instanceof Text) line += child.data;
      }
    }
    if (block) flush();
  }

  visit(slide);
  flush();
  return lines.join("\n");
}
