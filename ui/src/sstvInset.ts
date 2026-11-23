export const INSET_SELECTION = 'received-picture-inset'

export interface SstvInset {
  img: CanvasImageSource
  w: number
  h: number
  x: number
  y: number
  size: number
}

// Position is a fraction of the available travel, so changing SSTV modes or
// inset size keeps the whole received picture inside the outgoing frame.
export function insetRect(inset: SstvInset, width: number, height: number) {
  const scale = inset.size * Math.min(width / inset.w, height / inset.h)
  const w = Math.max(1, Math.round(inset.w * scale))
  const h = Math.max(1, Math.round(inset.h * scale))
  return { x: Math.round(inset.x * (width - w)), y: Math.round(inset.y * (height - h)), w, h }
}

export function moveInset(inset: SstvInset, dx: number, dy: number, width: number, height: number): SstvInset {
  const { w, h } = insetRect(inset, width, height)
  const clamp = (n: number) => Math.max(0, Math.min(1, n))
  return {
    ...inset,
    x: clamp(inset.x + dx / Math.max(1, width - w)),
    y: clamp(inset.y + dy / Math.max(1, height - h)),
  }
}
