import type { ReformSphere } from "../types/reform";

export const sphereStyles: Record<
  ReformSphere,
  { color: string; tint: string; label: string; short: string }
> = {
  Государство: {
    color: "#28635c",
    tint: "rgba(40, 99, 92, 0.12)",
    label: "Государство",
    short: "Гос."
  },
  Экономика: {
    color: "#b75d2a",
    tint: "rgba(183, 93, 42, 0.13)",
    label: "Экономика",
    short: "Экон."
  },
  "Военное дело": {
    color: "#3f4f91",
    tint: "rgba(63, 79, 145, 0.12)",
    label: "Военное дело",
    short: "Армия"
  },
  Общество: {
    color: "#8b2f58",
    tint: "rgba(139, 47, 88, 0.12)",
    label: "Общество",
    short: "Общ."
  },
  Право: {
    color: "#5f6f2f",
    tint: "rgba(95, 111, 47, 0.12)",
    label: "Право",
    short: "Право"
  },
  Культура: {
    color: "#7a4d9b",
    tint: "rgba(122, 77, 155, 0.12)",
    label: "Культура",
    short: "Культ."
  },
  Образование: {
    color: "#2f6f8f",
    tint: "rgba(47, 111, 143, 0.12)",
    label: "Образование",
    short: "Обр."
  }
};

export function getSphereStyle(sphere: ReformSphere) {
  return sphereStyles[sphere];
}

export function getSphereColor(sphere: ReformSphere) {
  return getSphereStyle(sphere).color;
}
