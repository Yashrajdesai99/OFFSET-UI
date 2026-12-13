export function createBookshelfRenderer(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  callbacks?: {
    onReady?: () => void
    onError?: (message: string) => void
  }
): {
  ready: Promise<void>
  resize: () => void
  dispose: () => void
}
