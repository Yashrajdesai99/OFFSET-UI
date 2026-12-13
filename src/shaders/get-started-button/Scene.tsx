import { GetStartedButton } from "./GetStartedButton";
import "../threeui.css";

/**
 * Exact configured ThreeUI GetStartedButton scene using the local registered source files.
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <GetStartedButton />
    </div>
  );
}

export default Scene;
