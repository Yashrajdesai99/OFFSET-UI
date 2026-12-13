import { AshenPress } from "./AshenPress";
import "../threeui.css";

/**
 * Exact configured ThreeUI AshenPress scene using the local registered source files.
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <AshenPress />
    </div>
  );
}

export default Scene;
