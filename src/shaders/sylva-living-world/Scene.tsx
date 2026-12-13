import { SylvaLivingWorldScene } from "./SylvaLivingWorldScene";
import "../threeui.css";

/**
 * Exact configured ThreeUI SylvaLivingWorldScene (Living Green variant).
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <SylvaLivingWorldScene
        variant="living-green"
      />
    </div>
  );
}

export default Scene;
