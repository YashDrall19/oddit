"use client";
import { useState, useId } from "react";
import { Plus } from "lucide-react";
export default function Accordion({ items }: { items: string[][] }) {
  const [open, set] = useState(-1),
    id = useId();
  return (
    <div>
      {items.map(([q, a], i) => (
        <div className="question" key={q}>
          <h3>
            <button
              aria-controls={id + i}
              aria-expanded={open === i}
              onClick={() => set(open === i ? -1 : i)}
            >
              {q}
              <Plus size={22} />
            </button>
          </h3>
          <div id={id + i} aria-hidden={open !== i}>
            <div>
              <p>{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
