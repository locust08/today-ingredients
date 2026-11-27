/**
 * Tag an element with its Figma node id in dev builds only, so the
 * geometry check can match it to the design. Production output has no tag.
 */
export function fig(id: string): Record<string, string> {
  return import.meta.env.DEV ? { 'data-figma': id } : {};
}
