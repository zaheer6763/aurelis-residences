'use client';
import {useEffect,useState} from 'react';
export type Quality='auto'|'high'|'eco';
export function useQuality(quality:Quality){
 const [small,setSmall]=useState(false);const [reduced,setReduced]=useState(false);
 useEffect(()=>{const m=matchMedia('(max-width: 760px), (pointer: coarse)');const r=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{setSmall(m.matches);setReduced(r.matches)};update();m.addEventListener('change',update);r.addEventListener('change',update);return()=>{m.removeEventListener('change',update);r.removeEventListener('change',update)}},[]);
 const eco=quality==='eco'||(quality==='auto'&&small);return {eco,reduced,dpr:eco?1:1.5};
}
export function LoadingScene(){return <div className="scene-loading" role="status"><span className="loading-ring"/><strong>AURELIS</strong><small>Preparing your experience…</small></div>}
