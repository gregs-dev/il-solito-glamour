import "./Noodles.css";
import { useState, useRef, useEffect } from "react";

type Noodle = {
  side: "left" | "right";
  offset: number;
  length: number;
  seconds: number;
};

const noodles: Noodle[] = [
  { side: "left", offset: 0, length: 78, seconds: 7 },
  { side: "left", offset: 1.5, length: 56, seconds: 9 },
  { side: "left", offset: 3, length: 67, seconds: 8 },
  { side: "left", offset: 4.5, length: 44, seconds: 10 },
  { side: "left", offset: 6, length: 52, seconds: 7 },
  { side: "left", offset: 7.5, length: 30, seconds: 9 },
  { side: "right", offset: 0, length: 70, seconds: 8 },
  { side: "right", offset: 1.6, length: 48, seconds: 10 },
  { side: "right", offset: 3.2, length: 30, seconds: 9 },
];

const wave = "M20 -160 q 18 40 0 80" + " t 0 80".repeat(24);

export function Noodles() {
  const boxRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const last = entries[entries.length - 1];
        setVisible(last.isIntersecting);
      },
      { threshold: 0.35 },
    );
    observer.observe(boxRef.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className={visible ? "noodles noodles-visible" : "noodles"}
      aria-hidden="true"
    >
      {noodles.map((noodle, index) => (
        <svg
          key={`${noodle.side}-${noodle.offset}`}
          className="noodle"
          style={{
            [noodle.side]: `${noodle.offset}%`,
            height: `${noodle.length}%`,
            transitionDelay: `${index * 0.1}s`,
          }}
        >
          <g
            style={{
              animationDuration: `${noodle.seconds}s`,
              animationDelay: `-${noodle.offset}s`,
            }}
          >
            <path d={wave} className="noodle-edge" />
            <path d={wave} className="noodle-body" />
            <path d={wave} className="noodle-shine" />
          </g>
        </svg>
      ))}
    </div>
  );
}
