import {useCallback,useEffect,useRef,useState} from 'react';
import {advanceSchedule,clampScheduleMinute,DEFAULT_SCHEDULE_MINUTE,scheduleAt,type ScheduleSpeed} from './company-schedule';
/** Deterministic simulation. Sample 08:30; parent may enable automatic playback, while reduced motion always prevents it. */
export function useCompanySchedule(initialMinute=DEFAULT_SCHEDULE_MINUTE,initialAutoplay=false){
 const [minute,setRawMinute]=useState(()=>clampScheduleMinute(initialMinute));
 const [playing,setPlayingRaw]=useState(false);
 const [speed,setSpeed]=useState<ScheduleSpeed>(1);
 const [reduced,setReduced]=useState(false);
 const reducedRef=useRef(false);
 const setMinute=useCallback((value:number)=>setRawMinute(clampScheduleMinute(value)),[]);
 const setPlaying=useCallback((value:boolean)=>setPlayingRaw(Boolean(value)&&!reducedRef.current),[]);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{reducedRef.current=media.matches;setReduced(media.matches);if(media.matches)setPlayingRaw(false)};
  sync();if(initialAutoplay&&!media.matches)setPlayingRaw(true);media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync);
 },[initialAutoplay]);
 useEffect(()=>{
  if(!playing||reduced)return;
  let last=performance.now();
  const sync=()=>{last=performance.now()};
  const timer=window.setInterval(()=>{
   const now=performance.now(); const delta=Math.min(250,Math.max(0,now-last));last=now;
   if(document.hidden||reducedRef.current)return;
   setRawMinute(current=>advanceSchedule(current,delta,speed));
  },100);
  document.addEventListener('visibilitychange',sync);
  return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',sync)};
 },[playing,reduced,speed]);
 return {minute,setMinute,playing,setPlaying,speed,setSpeed,reduced,phase:scheduleAt(minute)};
}
