export function scatter(count: number): Array<{ x: number; y: number; phase: number; size: number }>;
export function neuronCount(width: number, height: number): number;
export function mountNeurons(host: HTMLElement): () => void;
