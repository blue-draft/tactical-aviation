import type { Group } from 'three'

/** Літаки з 3D-моделлю. Кожна завантажується окремо, лише коли її відкрили. */
export const models: Record<string, () => Promise<() => Group>> = {
  'a-10a': () => import('./a-10a').then((m) => m.a10A),
  'f-14a': () => import('./f-14a').then((m) => m.f14A),
  'f-15c': () => import('./f-15c').then((m) => m.f15C),
  'f-16a': () => import('./f-16a').then((m) => m.f16A),
  'f-18c': () => import('./f-18c').then((m) => m.f18C),
  'f-22a': () => import('./f-22a').then((m) => m.f22A),
  'f-35a': () => import('./f-35a').then((m) => m.f35A),
  'j-20': () => import('./j-20').then((m) => m.j20),
  'jas-39c': () => import('./jas-39c').then((m) => m.jas39C),
  'mig-21bis': () => import('./mig-21bis').then((m) => m.mig21bis),
  'mig-29': () => import('./mig-29').then((m) => m.mig29),
  'mig-31': () => import('./mig-31').then((m) => m.mig31),
  'mirage-2000c': () => import('./mirage-2000c').then((m) => m.mirage2000C),
  'rafale-c': () => import('./rafale-c').then((m) => m.rafaleC),
  'su-24m': () => import('./su-24m').then((m) => m.su24M),
  'su-25': () => import('./su-25').then((m) => m.su25),
  'su-27': () => import('./su-27').then((m) => m.su27),
  'su-34': () => import('./su-34').then((m) => m.su34),
  'su-35s': () => import('./su-35s').then((m) => m.su35S),
  'su-57': () => import('./su-57').then((m) => m.su57),
  typhoon: () => import('./typhoon').then((m) => m.typhoon),
}
