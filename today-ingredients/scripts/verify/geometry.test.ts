import { test, expect } from 'vitest';
import { scaleBox, compareBox, absoluteBoxes } from './geometry';

test('scaleBox halves at 960', () =>
  expect(scaleBox({ x: 100, y: 200, width: 300, height: 40 }, 960)).toEqual({ x: 50, y: 100, width: 150, height: 20 }));

test('compareBox passes within 2px', () =>
  expect(compareBox({ x: 101, y: 198, width: 300, height: 41 }, { x: 100, y: 200, width: 300, height: 40 }).ok).toBe(true));

test('compareBox fails beyond 2px', () =>
  expect(compareBox({ x: 103, y: 200, width: 300, height: 40 }, { x: 100, y: 200, width: 300, height: 40 }).ok).toBe(false));

test('absoluteBoxes accumulates parent offsets', () => {
  const xml = `<frame id="1:1" x="0" y="0" width="1920" height="900"><frame id="1:2" x="0" y="133" width="1920" height="600"><text id="1:3" x="10" y="20" width="50" height="10"/></frame></frame>`;
  expect(absoluteBoxes(xml, '1:1')['1:3']).toEqual({ x: 10, y: 153, width: 50, height: 10 });
});

test('absoluteBoxes treats groups (bounds = union of children) as parent-space', () => {
  const xml = `<frame id="1:1" x="0" y="0" width="1920" height="2000"><frame id="g" x="300" y="950" width="200" height="100"><text id="a" x="300" y="950" width="100" height="40"/><text id="b" x="400" y="1000" width="100" height="50"/></frame></frame>`;
  const boxes = absoluteBoxes(xml, '1:1');
  expect(boxes['g']).toEqual({ x: 300, y: 950, width: 200, height: 100 });
  expect(boxes['b']).toEqual({ x: 400, y: 1000, width: 100, height: 50 });
});

test('absoluteBoxes detects groups with rotated children', () => {
  const xml = `<frame id="1:1" x="0" y="0" width="1920" height="3000"><frame id="g" x="332" y="1350" width="638" height="483"><rounded-rectangle id="r1" x="332" y="1367" width="514" height="374"/><rounded-rectangle id="r2" x="571" y="1536" width="409" height="297"/></frame></frame>`;
  expect(absoluteBoxes(xml, '1:1')['r2']).toEqual({ x: 571, y: 1536, width: 409, height: 297 });
});
