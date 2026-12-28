import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

// Each glyph is a few strokes on a 120 x 120 grid
const SERVICES = [
  {
    title: "Full-Stack Engineering",
    desc: "End-to-end product builds, from schema design to shipped interface.",
    // stacked layers
    glyph: [
      "M60 18 L104 40 L60 62 L16 40 Z",
      "M16 60 L60 82 L104 60",
      "M16 80 L60 102 L104 80",
    ],
  },
  {
    title: "Systems & Data",
    desc: "Relational databases, APIs, and a growing focus on data structure and pipelines.",
    // database cylinder
    glyph: [
      "M24 32 C24 14 96 14 96 32 C96 50 24 50 24 32",
      "M24 32 V88 C24 106 96 106 96 88 V32",
      "M24 60 C24 78 96 78 96 60",
    ],
  },
  {
    title: "Problem Solving",
    desc: "Turning ambiguous requirements into systems that hold up under real use.",
    // a tangle that resolves into a straight line
    glyph: [
      "M10 60 C30 10 70 20 52 60 C36 96 14 56 42 40 C70 24 68 92 86 60 H110",
    ],
  },
  {
    title: "Emerging Tech",
    desc: "Blockchain-integrated builds and Web3 tooling, built on the same fundamentals.",
    // linked blocks
    glyph: ["M14 14 H50 V50 H14 Z", "M70 70 H106 V106 H70 Z", "M50 32 H88 V70"],
  },
];

function Glyph({ paths, progress, className }) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={`absolute top-0 hidden h-28 w-28 md:block lg:h-36 lg:w-36 ${className}`}
    >
      {paths.map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: progress }}
        />
      ))}
    </svg>
  );
}

function ServiceRow({ item, index, isLast }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const left = index % 2 === 0; // text on the left, node at 40%

  // The line tip stays 60% down the screen, so rows hand over seamlessly
  const { scrollYProgress: line } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.6"],
  });
  const { scrollYProgress: enter } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.6"],
  });

  const clipPath = useTransform(line, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);
  const opacity = useTransform(enter, [0, 1], [0.2, 1]);
  const dot = useTransform(enter, [0.8, 1], [0, 1]);

  return (
    <li
      ref={ref}
      className={`relative ${isLast ? "" : "pb-20 md:min-h-[22rem] md:pb-32"}`}
    >
      {/* Connector: from this node to the next one. No DOM measuring needed. */}
      {!isLast && (
        <>
          <motion.span
            aria-hidden="true"
            style={{ clipPath: reduceMotion ? "none" : clipPath }}
            className="absolute left-[6px] top-4 h-full w-px bg-[#111111] md:hidden"
          />
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ clipPath: reduceMotion ? "none" : clipPath }}
            className="absolute left-0 top-4 hidden h-full w-full md:block"
          >
            <path
              d={
                left ? "M40 0 C40 50 60 50 60 100" : "M60 0 C60 50 40 50 40 100"
              }
              fill="none"
              stroke="#111111"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </motion.svg>
        </>
      )}

      {/* Node: hollow ring that fills when reached */}
      <span
        aria-hidden="true"
        className={`absolute left-[6px] top-4 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#111111] ${
          left ? "md:left-[40%]" : "md:left-[60%]"
        }`}
      >
        <motion.span
          style={{ opacity: reduceMotion ? 1 : dot }}
          className="absolute inset-0 rounded-full bg-[#111111]"
        />
      </span>

      <motion.div
        style={{ opacity: reduceMotion ? 1 : opacity }}
        className={`pl-9 md:w-[40%] md:pl-0 ${
          left ? "md:pr-8 md:text-right" : "md:ml-[60%] md:pl-8"
        }`}
      >
        <h3 className="font-serif text-[2rem] leading-none tracking-[-0.03em] text-[#111111] lg:text-5xl">
          {item.title}
        </h3>
        <p
          className={`mt-4 max-w-[34ch] text-sm leading-relaxed text-[#111111]/65 sm:text-base ${
            left ? "md:ml-auto" : ""
          }`}
        >
          {item.desc}
        </p>
      </motion.div>

      <Glyph
        paths={item.glyph}
        progress={reduceMotion ? 1 : enter}
        className={left ? "right-[8%]" : "left-[8%]"}
      />
    </li>
  );
}

function Services() {
  return (
    <section className="px-6 py-20 md:px-8 md:py-48">
      <ul>
        {SERVICES.map((item, i) => (
          <ServiceRow
            key={item.title}
            item={item}
            index={i}
            isLast={i === SERVICES.length - 1}
          />
        ))}
      </ul>
    </section>
  );
}

export default Services;
