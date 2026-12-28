import type { Group } from 'three'

/** Літаки з 3D-моделлю. Кожна завантажується окремо, лише коли її відкрили. */
export const models: Record<string, () => Promise<() => Group>> = {
  'f-16a': () => import('./f-16a').then((m) => m.f16A),
  'mig-29': () => import('./mig-29').then((m) => m.mig29),
  'mirage-2000c': () => import('./mirage-2000c').then((m) => m.mirage2000C),
  'su-24m': () => import('./su-24m').then((m) => m.su24M),
  'su-25': () => import('./su-25').then((m) => m.su25),
  'su-27': () => import('./su-27').then((m) => m.su27),
}
