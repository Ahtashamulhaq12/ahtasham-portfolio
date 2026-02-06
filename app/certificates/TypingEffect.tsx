"use client";

import { useEffect, useState } from "react";

const texts = [
  "Cybersecurity Enthusiast",
  "Full Stack Developer",
  "Future Ethical Hacker",
];

export default function TypingEffect() {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentText.slice(0, displayedText.length + 1));

        if (displayedText === currentText) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setDisplayedText(currentText.slice(0, displayedText.length - 1));

        if (displayedText === "") {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, textIndex]);

  return (
    <span className="text-blue-500 font-semibold">
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
}