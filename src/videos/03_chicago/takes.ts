import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
 {name:'hook',why:'open wide on the muddy city and push toward the hotel being lifted',keys:[
  K(R.hook,['youngman','grandma'],'WS',8,8,42,{push:1.05}),
  K(T('hook','lifted'),'youngman','MCU',8,3,36,{move:'dolly',lead:0.2,dur:0.7,push:1.05})]},
 {name:'mud',why:'track across the flooded street and the stuck townspeople',keys:[
  K(R.mud,['youngman','grandma'],'FS',-12,7,40,{move:'arc',lead:0.2,dur:0.8,push:1.04}),
  K(T('mud','horses'),'grandma','MS',-12,4,36,{move:'dolly',lead:0.2,dur:0.6,push:1.05})]},
 {name:'engineer',why:'push onto the young engineer as he rejects demolition and proposes lifting',keys:[
  K(R.engineer,['youngman','grandma'],'MS',180,5,44,{push:1.05,sx:-0.15}),
  K(T('engineer','lift'),'youngman','MCU',180,3,34,{move:'arc',lead:0.15,dur:0.7,push:1.06})]},
 {name:'crew',why:'pull back to reveal workers distributed around the hotel and their coordinated jacks',keys:[
  K(R.crew,'youngman','MS',0,6,38,{push:1.04}),
  K(T('crew','whistle'),['youngman','grandma'],'WS',0,8,42,{move:'pullpush',bump:0.15,lead:0.15,dur:0.8,push:1.04})]},
 {name:'glass',why:'quiet explanatory close-up on the water-glass analogy',keys:[
  K(R.glass,['youngman','grandma'],'MS',180,5,44,{push:1.04,sx:-0.15}),
  K(T('glass','evenly'),'grandma','MCU',-6,3,34,{move:'dolly',lead:0.2,dur:0.6,push:1.05})]},
 {name:'lift',why:'hero reveal as the five-storey hotel rises, then finish on the surprised guests',keys:[
  K(R.lift,['youngman','grandma'],'WS',8,8,42,{push:1.04}),
  K(T('lift','higher'),'youngman','MCU',6,3,34,{move:'arc',lead:0.15,dur:0.7,push:1.05}),
  K(T('lift','notice'),'grandma','MCU',-8,3,34,{move:'dolly',lead:0.15,dur:0.6,push:1.05})]}
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
