import { ShaderButtons } from "./ShaderButtons";
import "../threeui.css";

/**
 * Exact configured ThreeUI ShaderButtons scene (Star Portal default).
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <ShaderButtons
        mode="dark"
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    </div>
  );
}

export default Scene;
