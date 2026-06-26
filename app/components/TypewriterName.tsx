"use client";

import { useEffect, useState } from "react";
import { profile, heroPhrases } from "@/app/data/content";

const TYPE_SPEED = 95; // ms per character typed
const DELETE_SPEED = 45; // ms per character deleted
const HOLD = 1600; // ms to hold a completed phrase
const PAUSE = 400; // ms before typing the next phrase

const Caret = () => (
  <span
    aria-hidden
    className="ml-2 inline-block h-[0.72em] w-[3px] translate-y-[0.04em] bg-accent align-baseline"
    style={{ animation: "caret 1s step-end infinite" }}
  />
);

export default function TypewriterName() {
  const [phrase, setPhrase] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = heroPhrases[phrase] ?? "";
    let delay = deleting ? DELETE_SPEED : TYPE_SPEED;
    if (!deleting && count === full.length) delay = HOLD;
    else if (deleting && count === 0) delay = PAUSE;

    const t = setTimeout(() => {
      if (!deleting && count < full.length) setCount(count + 1);
      else if (!deleting && count === full.length) setDeleting(true);
      else if (deleting && count > 0) setCount(count - 1);
      else {
        setDeleting(false);
        setPhrase((p) => (p + 1) % heroPhrases.length);
      }
    }, delay);

    return () => clearTimeout(t);
  }, [count, deleting, phrase]);

  const typed = (heroPhrases[phrase] ?? "").slice(0, count);
  const spaceIdx = typed.indexOf(" ");
  const onLine2 = spaceIdx !== -1;
  const line1 = onLine2 ? typed.slice(0, spaceIdx) : typed;
  const line2 = onLine2 ? typed.slice(spaceIdx + 1) : "";

  return (
    <h1 className="mb-8 text-4xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-6xl">
      {/* readable, static name for screen readers & SEO */}
      <span className="sr-only">{profile.fullName}</span>

      <span aria-hidden className="block text-text">
        {line1 || " "}
        {!onLine2 ? <Caret /> : null}
      </span>
      <span aria-hidden className="block text-text/40">
        {line2 || " "}
        {onLine2 ? <Caret /> : null}
      </span>
    </h1>
  );
}
