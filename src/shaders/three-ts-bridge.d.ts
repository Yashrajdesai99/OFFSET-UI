export * from "../../node_modules/@types/three/src/Three.js";

export const sRGBEncoding: number;

declare module "../../node_modules/@types/three/src/Three.js" {
  interface WebGLRenderer {
    outputEncoding?: number;
  }
}
