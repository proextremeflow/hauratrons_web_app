"use client";

import Link from "next/link";
import { mountMood } from "./mood.mjs";
import { NeuralField } from "./neural-field";
import { useEffect, useRef, useState } from "react";

type Scene = { name: string; description: string; href: string; action: string };

export function Cinema({ locale, title, scenes }: { locale: string; title: string; scenes: Scene[] }) {
  const [index, setIndex] = useState(0);
  const host = useRef<HTMLElement>(null);
  useEffect(() => {
    if (host.current) return mountMood(host.current, locale);
  }, [locale]);
  const scene = scenes[index];
  return (
    <section className="cinema" ref={host}>
      <NeuralField />
      <div className="shell cinema-content">
        <div aria-live="polite">
          <p className="type-meta">{title}</p>
          <h1 className="type-display">{scene.name}</h1>
          <p className="cinema-copy">{scene.description}</p>
          <Link className="cinema-action" href={scene.href}>{scene.action} ↗</Link>
        </div>
        <div className="cinema-tabs">
          {scenes.map(({ name }, position) => (
            <button type="button" key={name} aria-pressed={index === position}
              onClick={() => setIndex(position)}>{name}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
