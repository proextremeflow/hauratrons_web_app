export type Cell = {
  x: number;
  y: number;
  size: number;
  /** Its dendrites are the segments from `from` up to, not including, `to`. */
  from: number;
  to: number;
  axons: Array<{ from: number; to: number; target: number }>;
};
export type Network = {
  cells: Cell[];
  count: number;
  /** Four numbers per segment: x1, y1, x2, y2. */
  lines: Float32Array;
  /** Distance of every segment from its cell body, measured along the branch. */
  path: Float32Array;
  /** 0 thin, 1 medium, 2 thick. */
  weight: Uint8Array;
  owner: Uint16Array;
};
export function cellCount(width: number, height: number): number;
export function growNetwork(width: number, height: number): Network;
export function mountNeurons(host: HTMLElement): () => void;
