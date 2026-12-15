"use client";

import { useEffect, useRef } from "react";
import { mountNeurons } from "./neurons.mjs";

/** Puts the interactive network behind the content of its parent element. */
export function NeuralField() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = marker.current?.parentElement;
    if (host) return mountNeurons(host);
  }, []);
  return <span ref={marker} hidden />;
}
