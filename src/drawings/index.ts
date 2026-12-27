import type { Drawing } from './drawing'
import { f15C } from './f-15c'
import { f16A } from './f-16a'
import { f18C } from './f-18c'
import { jas39C } from './jas-39c'
import { mig29 } from './mig-29'
import { mig31 } from './mig-31'
import { mirage2000C } from './mirage-2000c'
import { rafaleC } from './rafale-c'
import { su24M } from './su-24m'
import { su25 } from './su-25'
import { su27 } from './su-27'
import { tornadoIDS } from './tornado-ids'
import { typhoon } from './typhoon'

/** Креслення за id літака. */
export const drawings: Record<string, Drawing> = {
  'f-15c': f15C,
  'f-16a': f16A,
  'f-18c': f18C,
  'jas-39c': jas39C,
  'mig-29': mig29,
  'mig-31': mig31,
  'mirage-2000c': mirage2000C,
  'rafale-c': rafaleC,
  'su-24m': su24M,
  'su-25': su25,
  'su-27': su27,
  'tornado-ids': tornadoIDS,
  typhoon,
}
