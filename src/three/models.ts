import type { Group } from 'three'

/** Літаки з 3D-моделлю. Кожна завантажується окремо, лише коли її відкрили. */
export const models: Record<string, () => Promise<() => Group>> = {
  'f-16a': () => import('./f16').then((m) => m.f16Model),
}
