"use client";

import { useEffect, useRef } from "react";
import { mountAmbience } from "./ambience.mjs";

/** Puts the sparks, birds or rain of the current look behind the content of its parent element. */
export function AmbienceField() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = marker.current?.parentElement;
    if (host) return mountAmbience(host);
  }, []);
  return <span ref={marker} hidden />;
}
