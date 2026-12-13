import { SparkBadge } from "./SparkBadge";
import "../threeui.css";

/**
 * Exact configured ThreeUI SparkBadge scene using the local registered source files.
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <SparkBadge
        variant="badge"
        speed={1.00}
        particleAmount={1.00}
        rainAmount={1.00}
        turbulence={1.00}
        spread={1.00}
      />
    </div>
  );
}

export default Scene;
