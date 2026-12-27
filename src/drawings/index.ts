import type { Drawing } from './drawing'
import { a10A } from './a-10a'
import { f111F } from './f-111f'
import { f14A } from './f-14a'
import { f15C } from './f-15c'
import { f16A } from './f-16a'
import { f18C } from './f-18c'
import { f4E } from './f-4e'
import { jaguarS } from './jaguar-s'
import { jas39C } from './jas-39c'
import { mig21bis } from './mig-21bis'
import { mig29 } from './mig-29'
import { mig31 } from './mig-31'
import { mirage2000C } from './mirage-2000c'
import { mirageIIIE } from './mirage-iiie'
import { rafaleC } from './rafale-c'
import { su24M } from './su-24m'
import { su25 } from './su-25'
import { su27 } from './su-27'
import { su34 } from './su-34'
import { tornadoIDS } from './tornado-ids'
import { typhoon } from './typhoon'

/** Креслення за id літака. */
export const drawings: Record<string, Drawing> = {
  'a-10a': a10A,
  'f-111f': f111F,
  'f-14a': f14A,
  'f-15c': f15C,
  'f-16a': f16A,
  'f-18c': f18C,
  'f-4e': f4E,
  'jaguar-s': jaguarS,
  'jas-39c': jas39C,
  'mig-21bis': mig21bis,
  'mig-29': mig29,
  'mig-31': mig31,
  'mirage-2000c': mirage2000C,
  'mirage-iiie': mirageIIIE,
  'rafale-c': rafaleC,
  'su-24m': su24M,
  'su-25': su25,
  'su-27': su27,
  'su-34': su34,
  'tornado-ids': tornadoIDS,
  typhoon,
}
