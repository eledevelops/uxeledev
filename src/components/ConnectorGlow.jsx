import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const COMET = 80; // length of the glowing segment, in px

// A coral comet that runs once along the Challenge → Approach connector in CaseStudy, to guide the eye.
// It sits inside the Challenge block and traces the centers of the two bordered connector divs,
// so its path is built from the block's measured size. Plays when the line scrolls into view.
// Reduced motion: nothing plays (the path stays hidden).
export default function ConnectorGlow({ play }) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Measure the Challenge block (the svg's parent), and again whenever it resizes
  useEffect(() => {
    const block = svgRef.current.parentElement;
    const observer = new ResizeObserver(() => setSize({ w: block.offsetWidth, h: block.offsetHeight }));
    observer.observe(block);
    return () => observer.disconnect();
  }, []);

  // The path is only real once the block has been measured (before that it's a 0×0 stub)
  const ready = size.w > 0;

  // Once per opening: wait until the connector is on screen, then send the comet from start to end
  useEffect(() => {
    if (!play || !ready) return;
    const svg = svgRef.current;
    const path = pathRef.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", (context) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          // Measured now, from the real path (ready = it has the block's size)
          const length = path.getTotalLength();
          context.add(() => {
            gsap.fromTo(
              path,
              { strokeDasharray: `${COMET} ${length * 2}`, strokeDashoffset: COMET, opacity: 1 },
              {
                strokeDashoffset: -length,
                duration: 1.5,
                ease: "power1.inOut",
                onComplete: () => gsap.set(path, { opacity: 0 }),
              },
            );
          });
        },
        { threshold: 0.75 },
      );
      observer.observe(svg);
      return () => observer.disconnect();
    });
    return () => mm.revert();
  }, [play, ready]);

  const { w, h } = size;
  // Same geometry as the connector divs: 12px gap (ml-3), 160px across, 56px below, 44px drop,
  // ending at 3/4 of the block (the center of "The Approach"). +1 = the middle of each 2px border.
  const d = `M${w + 12} ${h / 2 + 1} H${w + 171} V${h + 57} H${w * 0.75 + 1} V${h + 100}`;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      width={w + 174}
      height={h + 101}
      className="pointer-events-none absolute top-0 left-0 hidden overflow-visible lg:block">
      <defs>
        <filter id="connector-glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width={w + 214} height={h + 141}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="wide" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="tight" />
          <feMerge>
            <feMergeNode in="wide" />
            <feMergeNode in="tight" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        ref={pathRef}
        d={d}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#connector-glow)"
        className="stroke-(--background-color-accent) opacity-0"
      />
    </svg>
  );
}
