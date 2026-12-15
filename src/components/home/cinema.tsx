"use client";

import Link from "next/link";
import { StyleSwitch, type StyleLabels } from "@/components/layout/style-switch";
import { AmbienceField } from "./ambience-field";
import { useState } from "react";

type Scene = { name: string; description: string; href: string; action: string };

export function Cinema({ title, scenes, styles }: { title: string; scenes: Scene[]; styles: StyleLabels }) {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  return (
    <section className="cinema" data-scene={index}>
      <AmbienceField />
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
        <StyleSwitch labels={styles} />
      </div>
    </section>
  );
}
