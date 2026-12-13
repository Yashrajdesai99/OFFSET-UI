import { WovenCloth } from "./WovenCloth";
import "../threeui.css";

/**
 * Exact configured ThreeUI WovenCloth scene using the local registered source files.
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <WovenCloth
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    </div>
  );
}

export default Scene;
