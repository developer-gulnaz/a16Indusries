"use client";

import { useEffect, useState } from "react";

const text = "CONTROL THE SKY";

export default function TypingHero() {
  const [typed, setTyped] = useState("");
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const startDelay = setTimeout(() => {
      let index = 0;
      const typing = setInterval(() => {
        index += 1;
        setTyped(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(typing);
        }
      }, 90);
    }, 1000);

    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => {
      setCursorOn((prev) => !prev);
    }, 500);
    return () => clearInterval(blink);
  }, []);

  return (
    <h1 className="text-3xl font-bold tracking-[0.2em] text-zinc-100 sm:text-5xl">
      {typed}
      <span className={`${cursorOn ? "opacity-100" : "opacity-20"} ml-1`}>
        {"\u2588"}
      </span>
    </h1>
  );
}
