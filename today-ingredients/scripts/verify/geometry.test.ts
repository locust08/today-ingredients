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
