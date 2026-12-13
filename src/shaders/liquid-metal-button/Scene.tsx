import { LiquidMetalButton } from "./LiquidMetalButton";
import "../threeui.css";

/**
 * Exact configured ThreeUI LiquidMetalButton scene (Play Circle variant).
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <LiquidMetalButton
        variant="play"
        rendering="colored"
        diameter={88}
        strokeWidth={3.0}
        text="Play"
      />
    </div>
  );
}

export default Scene;
