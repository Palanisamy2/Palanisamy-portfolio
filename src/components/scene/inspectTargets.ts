export type CameraMode = "free" | "inspect" | "tour";

export type InspectTargetId =
  | "book"
  | "macbook"
  | "ultrawide"
  | "headphones"
  | "mug"
  | "iphone"
  | "avatar";

export interface InspectTargetSpec {
  id: InspectTargetId;
  label: string;
  target: [number, number, number];
  cameraPos: [number, number, number];
  minDistance: number;
  maxDistance: number;
}

export const INSPECT_TARGETS: Record<InspectTargetId, InspectTargetSpec> = {
  book: {
    id: "book",
    label: "Book 360°",
    target: [-0.42, 1.22, 0.02],
    cameraPos: [-0.42, 1.26, 0.72],
    minDistance: 0.24,
    maxDistance: 2.4,
  },
  macbook: {
    id: "macbook",
    label: "MacBook",
    target: [0.0, 0.90, -0.15],
    cameraPos: [0.24, 1.12, 0.30],
    minDistance: 0.26,
    maxDistance: 2.5,
  },
  ultrawide: {
    id: "ultrawide",
    label: "Monitor",
    target: [-0.08, 1.24, -0.52],
    cameraPos: [-0.08, 1.24, 0.18],
    minDistance: 0.34,
    maxDistance: 3.0,
  },
  headphones: {
    id: "headphones",
    label: "Headphones",
    target: [0.88, 0.94, -0.22],
    cameraPos: [1.16, 1.06, 0.24],
    minDistance: 0.20,
    maxDistance: 2.0,
  },
  mug: {
    id: "mug",
    label: "Mug",
    target: [-0.56, 0.83, -0.02],
    cameraPos: [-0.32, 0.96, 0.32],
    minDistance: 0.18,
    maxDistance: 1.8,
  },
  iphone: {
    id: "iphone",
    label: "iPhone",
    target: [0.49, 0.87, -0.32],
    cameraPos: [0.70, 0.98, 0.08],
    minDistance: 0.18,
    maxDistance: 1.8,
  },
  avatar: {
    id: "avatar",
    label: "Avatar",
    target: [0.0, 1.08, 0.42],
    cameraPos: [0.88, 1.32, -0.45],
    minDistance: 0.45,
    maxDistance: 3.2,
  },
};

export const INSPECT_TARGET_LIST: InspectTargetSpec[] = [
  INSPECT_TARGETS.book,
  INSPECT_TARGETS.macbook,
  INSPECT_TARGETS.ultrawide,
  INSPECT_TARGETS.headphones,
  INSPECT_TARGETS.mug,
  INSPECT_TARGETS.iphone,
  INSPECT_TARGETS.avatar,
];
