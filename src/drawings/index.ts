import type { Drawing } from './drawing'
import { a10A } from './a-10a'
import { a6m2 } from './a6m2'
import { av8B } from './av-8b'
import { bf109g } from './bf-109g'
import { f104g } from './f-104g'
import { f105d } from './f-105d'
import { f111F } from './f-111f'
import { f14A } from './f-14a'
import { f15C } from './f-15c'
import { f16A } from './f-16a'
import { f18C } from './f-18c'
import { f18E } from './f-18e'
import { f22A } from './f-22a'
import { f2a } from './f-2a'
import { f35A } from './f-35a'
import { f4E } from './f-4e'
import { f5E } from './f-5e'
import { f86f } from './f-86f'
import { hunterF6 } from './hunter-f6'
import { j10c } from './j-10c'
import { j20 } from './j-20'
import { jaguarS } from './jaguar-s'
import { jas39C } from './jas-39c'
import { jf17 } from './jf-17'
import { kf21 } from './kf-21'
import { me262a } from './me-262a'
import { mig15bis } from './mig-15bis'
import { mig17f } from './mig-17f'
import { mig19s } from './mig-19s'
import { mig21bis } from './mig-21bis'
import { mig23mld } from './mig-23mld'
import { mig29 } from './mig-29'
import { mig31 } from './mig-31'
import { mirage2000C } from './mirage-2000c'
import { mirageF1C } from './mirage-f1c'
import { mirageIIIE } from './mirage-iiie'
import { p51d } from './p-51d'
import { rafaleC } from './rafale-c'
import { spitfireMk5b } from './spitfire-mk5b'
import { su24M } from './su-24m'
import { su25 } from './su-25'
import { su27 } from './su-27'
import { su34 } from './su-34'
import { su35S } from './su-35s'
import { su57 } from './su-57'
import { tejasMk1 } from './tejas-mk1'
import { tornadoIDS } from './tornado-ids'
import { typhoon } from './typhoon'
import { viggenJa37 } from './viggen-ja37'
import { yak3 } from './yak-3'

/** Креслення за id літака. */
export const drawings: Record<string, Drawing> = {
  'a-10a': a10A,
  a6m2,
  'av-8b': av8B,
  'bf-109g': bf109g,
  'f-104g': f104g,
  'f-105d': f105d,
  'f-111f': f111F,
  'f-14a': f14A,
  'f-15c': f15C,
  'f-16a': f16A,
  'f-18c': f18C,
  'f-18e': f18E,
  'f-22a': f22A,
  'f-2a': f2a,
  'f-35a': f35A,
  'f-4e': f4E,
  'f-5e': f5E,
  'f-86f': f86f,
  'hunter-f6': hunterF6,
  'j-10c': j10c,
  'j-20': j20,
  'jaguar-s': jaguarS,
  'jas-39c': jas39C,
  'jf-17': jf17,
  'kf-21': kf21,
  'me-262a': me262a,
  'mig-15bis': mig15bis,
  'mig-17f': mig17f,
  'mig-19s': mig19s,
  'mig-21bis': mig21bis,
  'mig-23mld': mig23mld,
  'mig-29': mig29,
  'mig-31': mig31,
  'mirage-2000c': mirage2000C,
  'mirage-f1c': mirageF1C,
  'mirage-iiie': mirageIIIE,
  'p-51d': p51d,
  'rafale-c': rafaleC,
  'spitfire-mk5b': spitfireMk5b,
  'su-24m': su24M,
  'su-25': su25,
  'su-27': su27,
  'su-34': su34,
  'su-35s': su35S,
  'su-57': su57,
  'tejas-mk1': tejasMk1,
  'tornado-ids': tornadoIDS,
  typhoon,
  'viggen-ja37': viggenJa37,
  'yak-3': yak3,
}
