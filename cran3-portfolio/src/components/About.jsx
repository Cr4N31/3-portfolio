import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const DIM = 0.15;

// The bio as styled segments, so bold and colored words keep their styles
const SEGMENTS = [
  { text: "A self-taught engineer based in Abuja, working under " },
  { text: "CRAN3", className: "font-bold" },
  {
    text: " mostly React, Node, and Postgres, with the occasional dip into Web3 when a project calls for it. I've handled web revamps, NFT collection sites, a Cronos-based launchpad, and an AI-assisted study tool for distance-learning students, usually from first conversation through to what's actually shipped. Lately I've been spending more time with data, extending into the data engineering field gaining proficiency in ",
  },
  {
    text: "SQL, entry level python, ETL & ELT concepts, Data warehousing and architecture",
    className: "font-bold",
  },
  {
    text: " etc. I keep things fairly quiet. I believe in structure over noise, and a long-term plan to build ",
  },
  { text: "closer to home", className: "text-[#ffed00]" },
  { text: "." },
];

const FULL_TEXT = SEGMENTS.map((s) => s.text).join("");
const TOTAL = FULL_TEXT.length;

// Split into words and spaces (so lines never break mid-word),
// remembering each character's position in the whole paragraph
let cursor = 0;
const TOKENS = SEGMENTS.flatMap(({ text, className }) =>
  text
    .split(/(\s+)/)
    .filter(Boolean)
    .map((value) => {
      const start = cursor;
      cursor += value.length;
      return { value, className, start };
    }),
);

function Char({ char, index, progress }) {
  // Each character brightens over a short window; neighbors overlap for a soft edge
  const spread = 12;
  const start = index / (TOTAL + spread);
  const end = (index + spread) / (TOTAL + spread);
  const opacity = useTransform(progress, [start, end], [DIM, 1]);

  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

function About() {
  const textRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // 0 when the paragraph's top is 85% down the screen,
  // 1 when its bottom reaches the middle
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section className="px-9 py-20 sm:px-0 md:px-8 md:py-32">
      <div className="relative mt-14 text-left md:mt-20">
        <div className="font-serif leading-[1.2]">
          <p
            ref={textRef}
            className="max-w-4xl text-2xl text-[#111111] md:text-4xl lg:text-5xl"
          >
            {/* Screen readers get the sentence, not hundreds of spans */}
            <span className="sr-only">{FULL_TEXT}</span>

            <span aria-hidden="true">
              {TOKENS.map(({ value, className, start }) => (
                <span key={start} className={className}>
                  {/^\s+$/.test(value) || reduceMotion ? (
                    value
                  ) : (
                    <span className="inline-block">
                      {Array.from(value).map((char, i) => (
                        <Char
                          key={i}
                          char={char}
                          index={start + i}
                          progress={scrollYProgress}
                        />
                      ))}
                    </span>
                  )}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
