import type { LevelStatus } from "@/app/belajar/learner-progress";

import { LevelNode } from "./level-node";

type Point = { x: number; y: number };

// Level buttons are drawn at their 96px design size; the face center sits above the
// geometric center because the raised edge and shadow add height below it.
const NODE = { width: 96, height: 98, faceX: 47.5, faceY: 42.8 };

// Measured from the reference: about 197px between levels, swinging up to ~77px sideways.
const GAP = 197;
const AMPLITUDE = 72;
const FREQUENCY = 1.05;
const PHASE = -0.4;
const PATH_STROKE = 40;
const WIDTH = AMPLITUDE * 2 + NODE.width;

function levelPoints(count: number): Point[] {
  return Array.from({ length: count }, (_, index) => ({
    x: WIDTH / 2 + AMPLITUDE * Math.sin(FREQUENCY * index + PHASE),
    y: NODE.faceY + index * GAP,
  }));
}

// Catmull-Rom spline through every level, written as cubic Bézier segments.
function smoothPath(points: Point[]): string {
  if (points.length === 0) return "";
  const segments = points.slice(1).map((end, index) => {
    const start = points[index];
    const before = points[index - 1] ?? start;
    const after = points[index + 2] ?? end;
    const c1 = { x: start.x + (end.x - before.x) / 6, y: start.y + (end.y - before.y) / 6 };
    const c2 = { x: end.x - (after.x - start.x) / 6, y: end.y - (after.y - start.y) / 6 };
    return `C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${end.x} ${end.y}`;
  });
  return [`M ${points[0].x} ${points[0].y}`, ...segments].join(" ");
}

function percent(value: number, total: number) {
  return `${(value / total) * 100}%`;
}

// Everything is laid out in design pixels and scaled as one piece, so narrower screens
// get a smaller path without the curve and the buttons drifting apart.
export function LevelPath({
  lessonSlug,
  lessonTitle,
  statuses,
}: {
  lessonSlug: string;
  lessonTitle: string;
  statuses: LevelStatus[];
}) {
  if (statuses.length === 0) return null;

  const points = levelPoints(statuses.length);
  const height = (statuses.length - 1) * GAP + NODE.height;

  return (
    <div
      className="relative mx-auto w-48 sm:w-60"
      style={{ aspectRatio: `${WIDTH} / ${height}` }}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        <path
          d={smoothPath(points)}
          fill="none"
          strokeWidth={PATH_STROKE}
          strokeLinecap="round"
          className="stroke-level-path"
        />
      </svg>
      <ol aria-label={`Level ${lessonTitle}`}>
        {statuses.map((status, index) => (
          <li
            key={index}
            className="absolute"
            style={{
              left: percent(points[index].x - NODE.faceX, WIDTH),
              top: percent(points[index].y - NODE.faceY, height),
              width: percent(NODE.width, WIDTH),
            }}
          >
            <LevelNode lessonSlug={lessonSlug} level={index + 1} status={status} />
          </li>
        ))}
      </ol>
    </div>
  );
}
