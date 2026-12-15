export type Scene = { draw(ctx: CanvasRenderingContext2D, now: number, elapsed: number): void };
export type AmbienceOptions = {
  /** True when nothing may move by itself; the system setting by default. */
  isReduced?: () => boolean;
  /** Frames per second at most. */
  fps?: number;
  /** Milliseconds without a touch after which the picture fades out and drawing stops; 0 is never. */
  idle?: number;
};
/** Place of every bird behind the leader of a V formation; the leader is first. */
export function formation(count: number): Array<{ back: number; side: number }>;
export function createScene(kind: string, width: number, height: number): Scene | null;
export function mountAmbience(host: HTMLElement, options?: AmbienceOptions): () => void;
