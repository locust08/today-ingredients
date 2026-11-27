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

function isGroupNode(attrs: Record<string, string>, children: XmlNode[]): boolean {
  const gx = Number(attrs.x ?? 0), gy = Number(attrs.y ?? 0);
  const gw = Number(attrs.width ?? 0), gh = Number(attrs.height ?? 0);
  if (gx === 0 && gy === 0) return false;
  const kids = children
    .map((c) => (c[':@'] ?? {}) as Record<string, string>)
    .filter((a) => a.x !== undefined && a.hidden !== 'true');
  if (!kids.length) return false;
  const minX = Math.min(...kids.map((a) => Number(a.x)));
  const minY = Math.min(...kids.map((a) => Number(a.y)));
  const maxX = Math.max(...kids.map((a) => Number(a.x) + Number(a.width)));
  const maxY = Math.max(...kids.map((a) => Number(a.y) + Number(a.height)));
  const near = (a: number, b: number) => Math.abs(a - b) < 1;
  if (near(minX, gx) && near(minY, gy) && near(maxX, gx + gw) && near(maxY, gy + gh)) return true;
  // Rotated children report their transform origin, not their bounds, so the
  // exact-union test can miss. Fallback: read as relative coords some child
  // would sit far outside the frame, but read in parent space every child's
  // origin lies inside the group's bounds.
  const pad = 50;
  const outsideIfRelative = kids.some((a) => Number(a.x) > gw + pad || Number(a.y) > gh + pad);
  const insideIfParent = kids.every(
    (a) => Number(a.x) >= gx - pad && Number(a.y) >= gy - pad && Number(a.x) <= gx + gw + pad && Number(a.y) <= gy + gh + pad,
  );
  return outsideIfRelative && insideIfParent;
}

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
      // Figma groups are exported as <frame> but their children use the
      // group's parent coordinate space. A group's bounds are exactly the
      // union of its children, so detect that and do not add its offset.
      const isGroup = isGroupNode(attrs, children);
      walk(children, isGroup ? ox : box.x, isGroup ? oy : box.y, true);
    }
  };

  walk(tree, 0, 0, false);
  return out;
}
