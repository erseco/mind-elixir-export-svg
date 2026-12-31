import { expect, it } from "vitest";
import { renderSvg } from "../../src/index.js";
import { elements, parseSvg } from "./helpers.js";

const nodeData = {
  id: "r",
  topic: "Root",
  children: [{ id: "a", topic: "A", children: [{ id: "b", topic: "Child" }] }],
};
const inner = {
  id: "i",
  nodeIds: ["a"],
  label: "A & B",
  style: {
    stroke: "#112233",
    fill: "#abcdef",
    strokeWidth: "3px",
    strokeDasharray: "5, 2",
    borderRadius: 7,
    labelBgColor: "#ffffff",
    labelColor: "#223344",
  },
};
const frames = (svg: string) =>
  elements(parseSvg(svg)).filter(
    (e) => e.parentNode?.nodeName === "g" && e.hasAttribute("stroke") && e.tagName === "rect",
  );
it("paints nested frames behind branches and escapes native title text", async () => {
  const { svg } = await renderSvg({ nodeData, groups: [{ nodeIds: ["a", "b", "a"], label: "Outer" }, inner] });
  expect(svg.indexOf("mindmap-groups")).toBeLessThan(svg.indexOf("mindmap-branches"));
  const rects = frames(svg);
  expect(rects[0]?.getAttribute("stroke")).toBe("#112233");
  expect(rects[0]?.getAttribute("stroke-dasharray")).toBe("5 2");
  expect(rects[0]?.getAttribute("rx")).toBe("7");
  expect(Number(rects[1]?.getAttribute("y"))).toBeLessThan(Number(rects[0]?.getAttribute("y")) - 30);
  expect(svg).toContain("A &amp; B");
  expect(svg).toContain("#223344");
});
it("covers visible subtrees, wraps titles and rejects invalid paint and dashes", async () => {
  const width = async (includeSubtree: boolean) =>
    Number(
      frames((await renderSvg({ nodeData, groups: [{ ...inner, includeSubtree, padding: 0 }] })).svg)[0]?.getAttribute(
        "width",
      ),
    );
  expect(await width(true)).toBeGreaterThan(await width(false));
  const { svg } = await renderSvg({
    nodeData,
    groups: [
      {
        ...inner,
        label: "one two three four <x>",
        style: { stroke: "url(https://invalid)", strokeDasharray: "-1", strokeWidth: 2 },
      },
    ],
  });
  expect(svg).not.toMatch(/invalid|stroke-dasharray|<x>/);
  expect(svg).toContain("&lt;x&gt;");
  expect(elements(parseSvg(svg)).filter((e) => e.tagName === "text").length).toBeGreaterThan(4);
});
it("skips missing or folded members and respects the text limit", async () => {
  const folded = { ...nodeData, expanded: false, children: [{ ...nodeData.children[0], expanded: false }] };
  const { svg } = await renderSvg({ nodeData: folded, groups: [{}, { nodeIds: ["b", "missing", 3] }] });
  expect(svg).not.toContain("mindmap-groups");
  await expect(renderSvg({ nodeData, groups: [inner] }, { limits: { maxTextLength: 10 } })).rejects.toMatchObject({
    code: "LIMIT_EXCEEDED",
  });
  await renderSvg({ nodeData, groups: [{ ...inner, style: { stroke: "#ffeeaa" } }, { nodeIds: ["b"] }] });
});
