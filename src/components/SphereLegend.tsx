import { sphereStyles } from "../constants/reformVisuals";
import type { ReformSphere } from "../types/reform";

type SphereLegendProps = {
  spheres?: ReformSphere[];
};

export default function SphereLegend({ spheres }: SphereLegendProps) {
  const entries = Object.entries(sphereStyles).filter(([sphere]) =>
    spheres ? spheres.includes(sphere as ReformSphere) : true
  );

  return (
    <div className="flex flex-wrap gap-2">
      {entries.map(([sphere, style]) => (
        <span
          key={sphere}
          className="inline-flex items-center gap-2 rounded-md border border-ink/10 bg-white px-3 py-2 text-xs font-bold text-ink/75"
        >
          <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: style.color }} />
          {style.label}
        </span>
      ))}
    </div>
  );
}
