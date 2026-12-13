import 'three'

declare module 'three' {
  interface WebGLRenderer {
    outputEncoding?: number
  }
}

declare module '../../node_modules/@types/three/build/three.module' {
  export const sRGBEncoding: number
}
