import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
export const AUDIO: {voice:string|null; bed:string|null} = {voice:'chicago/voice.wav',bed:null};
export const useSetData = () => useMats();
type P = {d:Mats; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};
const Hotel: React.FC<{f:number}> = ({f}) => {
 const t=f/30, rise=t<50?0:Math.min(1,(t-50)/8)*1.35;
 const brick='#9b6047', trim='#e1c39b', dark='#49342e';
 return <group position={[0,0.02,3.5]}>
  <mesh position={[0,0.1,0]}><boxGeometry args={[9,0.2,5]}/><meshStandardMaterial color="#5c5148"/></mesh>
  <group position={[0,rise,0]}>
   <mesh position={[0,3.1,0]} castShadow receiveShadow><boxGeometry args={[8.4,6,4.3]}/><meshStandardMaterial color={brick}/></mesh>
   {[-3,-1.5,0,1.5,3].map((x)=><group key={x}>{[1.3,2.7,4.1,5.5].map((y)=><mesh key={y} position={[x,y,2.18]}><boxGeometry args={[0.75,0.9,0.08]}/><meshStandardMaterial color={dark}/></mesh>)}</group>)}
   <mesh position={[0,6.18,0]} castShadow><boxGeometry args={[8.8,0.3,4.7]}/><meshStandardMaterial color={trim}/></mesh>
  </group>
  {Array.from({length:12},(_,i)=>{const x=-3.6+i*0.65;return <group key={i} position={[x,0.65,0]}><mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[0.12,0.12,0.9,12]}/><meshStandardMaterial color="#33383d" metalness={0.75} roughness={0.3}/></mesh><mesh position={[0,0.55,0]}><cylinderGeometry args={[0.2,0.2,0.12,12]}/><meshStandardMaterial color="#b4a18a" metalness={0.7}/></mesh></group>})}
  <mesh position={[0,-0.02,2.65]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[28,24]}/><meshStandardMaterial color="#493c34" roughness={1}/></mesh>
 </group>;
};
export const SetBefore: React.FC<P> = ({d,f,tod}) => <><Set m={d} f={f}/><Town tod={tod}/><Hotel f={f}/></>;
export const SetAfter: React.FC<P> = () => null;
