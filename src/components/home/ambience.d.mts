export type Ambience = { draw(ctx: CanvasRenderingContext2D, now: number, elapsed: number): void };
/** Place of every bird behind the leader of a V formation; the leader is first. */
export function formation(count: number): Array<{ back: number; side: number }>;
export function createAmbience(kind: string, width: number, height: number): Ambience | null;
