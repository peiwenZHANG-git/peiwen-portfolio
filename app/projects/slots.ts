import type { CSSProperties } from "react";
import { lowerRope, upperRope } from "./rope-math";

/**
 * Desktop hanging slots, in units of the 1448 x 1086 attic illustration.
 * x = clip centre at scroll 0, w/h = paper size, cx = clip position across the paper (0..1),
 * dy = paper top below the rope, rot = resting tilt in degrees. Decor papers are pre-tilted art.
 */
export type Slot = { x: number; w: number; h: number; cx: number; dy: number; rot: number };

export const slots: Record<string, Slot> = {
  "decor:sprig": { x: 87, w: 66, h: 110, cx: 0.55, dy: -12, rot: 0 },
  // 2026-10-16: AI-Work takes the first spot; every featured slot after it moved +328.
  "ai-work:ill": { x: 213, w: 161, h: 214, cx: 0.3, dy: 6, rot: -3 },
  "ai-work:note": { x: 380, w: 139, h: 186, cx: 0.38, dy: 14, rot: 4 },
  "reso:ill": { x: 553, w: 161, h: 214, cx: 0.3, dy: 4, rot: 10 },
  "reso:note": { x: 728, w: 139, h: 186, cx: 0.38, dy: 16, rot: 7 },
  "arm-swing:ill": { x: 881, w: 159, h: 200, cx: 0.28, dy: 19, rot: 4.5 },
  "arm-swing:note": { x: 1072, w: 140, h: 210, cx: 0.44, dy: 8, rot: 0.5 },
  // 2026-10-21: ChaseRun hangs 4th (after Arm-Swing); every featured slot after it moved +328.
  "chaserun:ill": { x: 1219, w: 161, h: 214, cx: 0.3, dy: 10, rot: 2 },
  "chaserun:note": { x: 1388, w: 139, h: 186, cx: 0.38, dy: 15, rot: -3 },
  "tangram:ill": { x: 1547, w: 170, h: 200, cx: 0.28, dy: 6, rot: -1.5 },
  "tangram:note": { x: 1759, w: 137, h: 190, cx: 0.36, dy: 7, rot: -3 },
  "decor:cat": { x: 1932.5, w: 126, h: 162, cx: 0.52, dy: -24, rot: 0 },
  "music-vr:ill": { x: 2161, w: 160, h: 205, cx: 0.3, dy: 12, rot: -2 },
  "music-vr:note": { x: 2332, w: 139, h: 186, cx: 0.38, dy: 14, rot: -4 },
  "maze:ill": { x: 2514, w: 160, h: 205, cx: 0.3, dy: 8, rot: 1 },
  "decor:edge": { x: 2076, w: 50, h: 84, cx: 0.55, dy: -10, rot: 0 },
  "maze:note": { x: 2690, w: 139, h: 190, cx: 0.4, dy: 10, rot: 3 },
  // 2026-11-24: Visual Search hangs 8th, after Maze (appended at the end, so no slot moved).
  "visual-search:ill": { x: 2870, w: 161, h: 214, cx: 0.3, dy: 9, rot: -2 },
  "visual-search:note": { x: 3041, w: 139, h: 186, cx: 0.38, dy: 13, rot: 3 },

  "decor:botanical": { x: 891, w: 84, h: 140, cx: 0.55, dy: -15, rot: 0 },
  "flight:ill": { x: 1002, w: 118, h: 148, cx: 0.5, dy: 8, rot: -2 },
  "flight:note": { x: 1124, w: 108, h: 136, cx: 0.5, dy: 9, rot: 3 },
  "decor:flowers": { x: 1240, w: 106, h: 146, cx: 0.5, dy: -15, rot: 0 },
  "chess:ill": { x: 1356, w: 118, h: 148, cx: 0.5, dy: 8, rot: 2 },
  "chess:note": { x: 1478, w: 108, h: 136, cx: 0.5, dy: 9, rot: -2 },
  "decor:wip": { x: 1596, w: 120, h: 166, cx: 0.51, dy: -15, rot: 0 },
  "zoo:ill": { x: 1716, w: 118, h: 148, cx: 0.5, dy: 8, rot: -3 },
  "zoo:note": { x: 1838, w: 108, h: 136, cx: 0.5, dy: 9, rot: 2 },
  "decor:peiwen": { x: 1962, w: 140, h: 202, cx: 0.51, dy: -16, rot: 0 },
  // 2026-12-16: Code Island hangs last on the lower rope, after the Peiwen drawing (no slot moved).
  "code-island:ill": { x: 2100, w: 118, h: 148, cx: 0.5, dy: 8, rot: 2 },
  "code-island:note": { x: 2222, w: 108, h: 136, cx: 0.5, dy: 9, rot: -2 },
  // 2026-12-16: Linked Data and LLMs hangs after Code Island (no slot moved).
  "linked-data-llms:ill": { x: 2342, w: 118, h: 148, cx: 0.5, dy: 8, rot: -2 },
  "linked-data-llms:note": { x: 2464, w: 108, h: 136, cx: 0.5, dy: 9, rot: 2 },
};

const lowerKeys = new Set(["decor:botanical", "flight:ill", "flight:note", "decor:flowers", "chess:ill", "chess:note", "decor:wip", "zoo:ill", "zoo:note", "decor:peiwen", "code-island:ill", "code-island:note", "linked-data-llms:ill", "linked-data-llms:note"]);
/** Rope viewport top edges in illustration units (must match projects.module.css). */
export const ropeOrigin = { featured: 165, smaller: 520 } as const;

export function slotProps(key: string) {
  const s = slots[key];
  // Resting position at scroll 0, so the server render already hangs on the rope.
  const lower = lowerKeys.has(key);
  const ropeY = lower ? lowerRope : upperRope;
  const ry = ropeY(s.x) + s.dy - (lower ? ropeOrigin.smaller : ropeOrigin.featured);
  return {
    "data-slot": key,
    "data-x": s.x,
    "data-dy": s.dy,
    "data-rot": s.rot,
    style: { "--x": s.x, "--w": s.w, "--h": s.h, "--cx": s.cx, "--dy": s.dy, "--ry": Number(ry.toFixed(2)), "--rot": s.rot } as CSSProperties,
  };
}
