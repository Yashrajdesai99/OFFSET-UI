export type AmbientSceneId = 0 | 1 | 2

export const AMBIENT_SCENES = [
  {
    id: 0 as AmbientSceneId,
    index: '01',
    name: 'Botanical Rain',
    subtitle: 'NOCTURNAL FOLIAGE & SLATE PUDDLE',
  },
  {
    id: 1 as AmbientSceneId,
    index: '02',
    name: 'Cobalt Relief',
    subtitle: 'UNDERLIT OBSIDIAN MONOLITHS',
  },
  {
    id: 2 as AmbientSceneId,
    index: '03',
    name: 'Glacial Abyss',
    subtitle: 'REFRACTIVE FLUID CAUSTICS',
  },
] as const
