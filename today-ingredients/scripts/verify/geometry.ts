import { XMLParser } from 'fast-xml-parser';

export type Box = { x: number; y: number; width: number; height: number };

export const DESIGN_WIDTH = 1920;

/** Scale a 1920-based design box to the given viewport width. */
export function scaleBox(box: Box, viewportWidth: number): Box {
  const k = viewportWidth / DESIGN_WIDTH;
  return { x: box.x * k, y: box.y * k, width: box.width * k, height: box.height * k };
}

/** Compare an actual rendered box with the expected box, within a pixel tolerance. */
export function compareBox(actual: Box, expected: Box, tolerancePx = 2) {
  const dx = actual.x - expected.x;
  const dy = actual.y - expected.y;
  const dw = actual.width - expected.width;
  const dh = actual.height - expected.height;
  const ok = [dx, dy, dw, dh].every((d) => Math.abs(d) <= tolerancePx);
  return { ok, dx, dy, dw, dh };
}

type XmlNode = { [key: string]: unknown };

/**
 * Parse Figma get_metadata XML and return every node's box relative to the
 * top-left of the frame `frameId` (the frame itself is the origin).
 * Child x/y in Figma metadata are relative to their parent.
 */
export function absoluteBoxes(metadataXml: string, frameId: string): Record<string, Box> {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '',
    preserveOrder: true,
  });
  const tree = parser.parse(metadataXml) as XmlNode[];
  const out: Record<string, Box> = {};

  const walk = (nodes: XmlNode[], ox: number, oy: number, inFrame: boolean) => {
    for (const node of nodes) {
      const tag = Object.keys(node).find((k) => k !== ':@');
      if (!tag) continue;
      const attrs = (node[':@'] ?? {}) as Record<string, string>;
      const children = (node[tag] ?? []) as XmlNode[];
      const id = attrs.id;
      if (!inFrame) {
        if (id === frameId) walk(children, 0, 0, true);
        else walk(children, 0, 0, false);
        continue;
      }
      const box: Box = {
        x: ox + Number(attrs.x ?? 0),
        y: oy + Number(attrs.y ?? 0),
        width: Number(attrs.width ?? 0),
        height: Number(attrs.height ?? 0),
      };
      if (id) out[id] = box;
      walk(children, box.x, box.y, true);
    }
  };

  walk(tree, 0, 0, false);
  return out;
}
