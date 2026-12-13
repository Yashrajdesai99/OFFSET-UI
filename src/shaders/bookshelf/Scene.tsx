import { BookshelfScene } from "./BookshelfScene";
import "../threeui.css";

/**
 * Exact configured ThreeUI BookshelfScene using the local registered source files.
 */
export function Scene() {
  return (
    <div className="shader-frame">
      <BookshelfScene />
    </div>
  );
}

export default Scene;
