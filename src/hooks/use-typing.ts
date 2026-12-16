import { useEffect, useRef, useState } from "react";

export function useTyping(words: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>();

  // Respect prefers-reduced-motion — just show the first word statically
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) {
      setDisplayed(words[0]);
      return;
    }

    const current = words[wordIndex % words.length];

    if (!deleting && displayed === current) {
      timeout.current = setTimeout(() => setDeleting(true), pause);
      return;
    }
    if (deleting && displayed === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
      return;
    }

    timeout.current = setTimeout(
      () => {
        setDisplayed((prev) =>
          deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      },
      deleting ? speed / 2 : speed
    );

    return () => clearTimeout(timeout.current);
  }, [displayed, deleting, wordIndex, words, speed, pause, reduced]);

  return displayed;
}
