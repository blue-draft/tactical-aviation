import type { Drawing } from './drawing'
import { f16A } from './f-16a'
import { jas39C } from './jas-39c'
import { mig29 } from './mig-29'
import { mirage2000C } from './mirage-2000c'
import { rafaleC } from './rafale-c'
import { su24M } from './su-24m'
import { su25 } from './su-25'
import { su27 } from './su-27'

/** Креслення за id літака. */
export const drawings: Record<string, Drawing> = {
  'f-16a': f16A,
  'jas-39c': jas39C,
  'mig-29': mig29,
  'mirage-2000c': mirage2000C,
  'rafale-c': rafaleC,
  'su-24m': su24M,
  'su-25': su25,
  'su-27': su27,
}
