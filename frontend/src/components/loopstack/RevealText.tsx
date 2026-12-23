"use client";

import React from "react";

interface WordRevealProps {
  lines: string[];
  className?: string;
  staggerSec?: number;
}

export function WordReveal({
  lines,
  className = "",
  staggerSec = 0.085,
}: WordRevealProps) {
  const tokenizedLines = lines.map((line) => line.trim().split(/\s+/));

  return (
    <h1 className={className}>
      {tokenizedLines.map((words, lineIdx) => {
        const priorWords = tokenizedLines
          .slice(0, lineIdx)
          .reduce((sum, list) => sum + list.length, 0);

        return (
          <React.Fragment key={`${words.join("-")}-${lineIdx}`}>
            {lineIdx > 0 && <br />}
            {words.map((word, wi) => {
              const delay = (priorWords + wi) * staggerSec;
              return (
                <React.Fragment key={`${word}-${wi}`}>
                  {wi > 0 && " "}
                  <span className="word-wrapper">
                    <span
                      className="word-inner"
                      style={{ animationDelay: `${delay}s` }}
                    >
                      {word}
                    </span>
                  </span>
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </h1>
  );
}

interface LetterRevealProps {
  text: string;
  className?: string;
  staggerSec?: number;
}

export function LetterReveal({
  text,
  className = "",
  staggerSec = 0.065,
}: LetterRevealProps) {
  return (
    <span className={className} aria-label={text}>
      {[...text].map((char, index) => (
        <span key={`${char}-${index}`} className="letter-wrapper" aria-hidden="true">
          <span
            className="letter-inner"
            style={{ animationDelay: `${index * staggerSec}s` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
}
