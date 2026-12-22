import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const E = (p: [number,number,number], acts: Parameters<typeof seq>[1], o: Partial<PersonP> = {}) =>
    P.push({who:'youngman', p, ...seq(lf, acts), ...o});
  const C = (p: [number,number,number], acts: Parameters<typeof seq>[1], o: Partial<PersonP> = {}) =>
    P.push({who:'grandma', p, ...seq(lf, acts), ...o});
  switch (s.name) {
    case 'hook':
      E([-1.0,0,7.2], [[0,'idle','worried'],[W('hook','lifted')-2,'point','proud']], {gaze:'cam'});
      C([1.0,0,7.5], [[0,'idle','happy'],[W('hook','dinner')-2,'talk','happy']], {gaze:[-1,1.4,7.2]});
      break;
    case 'mud':
      E([-1.0,0,7.1], [[0,'walk','worried'],[W('mud','stuck')-2,'slump','surprised']], {gaze:[0,0.5,5]});
      C([1.1,0,7.3], [[0,'walk','worried'],[W('mud','horses')-2,'shrug','surprised']], {gaze:[-1,0.5,5]});
      break;
    case 'engineer':
      E([-2.0,0,7.1], [[0,'think','worried'],[W('engineer','stepped')-2,'present','proud'],[W('engineer','lift')-2,'point','happy']], {gaze:'cam'});
      C([2.0,0,7.4], [[0,'idle','smug'],[W('engineer','laughed')-2,'talk','smug'],[W('engineer','crazy')-2,'shrug','worried']]);
      break;
    case 'crew':
      E([-0.8,0,7.1], [[0,'present','proud'],[W('crew','whistle')-2,'point','happy']], {gaze:[0,1,4]});
      for (let i=0;i<5;i++) C([-2.8+i*1.35,0,9.2], [[0,'idle','neutral'],[W('crew','screw')-2,'present','proud']]);
      break;
    case 'glass':
      E([-2.0,0,7.1], [[0,'present','happy'],[W('glass','water')-2,'point','proud']], {gaze:'cam'});
      C([2.0,0,7.3], [[0,'idle','neutral'],[W('glass','evenly')-2,'present','happy']]);
      break;
    case 'lift':
      E([-0.9,0,7.1], [[0,'idle','worried'],[W('lift','higher')-2,'cheer','happy']], {gaze:'cam'});
      C([1.1,0,7.4], [[0,'idle','neutral'],[W('lift','notice')-2,'idle','surprised'],[W('lift','street')-2,'point','happy']]);
      break;
  }
  autoGaze(P, Mt);
  return {people:P, carts:[], extra:[], cars:K, meters:Mt, things:{}, clock:9+f/30/120, nStoryCars:K.length};
}
