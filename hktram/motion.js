// Measured path length. Piecewise-linear velocity approximation to the Tram 174 photo sequence.
// Distances refer to the tram nose. The observer can independently walk along the car.
export const end=87.439578765
// The fit excludes 024, 025 and 026. Exact source parameters are provided in timing-fit.json.
const stages=[[0,2.3],[2.717618082,3.732094919],[11.5,3.732094919],[16,4.4]]
let travelled=0
for(let i=1;i<stages.length;i++){
 const [ta,a]=stages[i-1],[tb,b]=stages[i]
 travelled+=(tb-ta)*(a+b)*.5
}
const brake=4.894722553,brakeAt=16+(end-travelled)/4.4-brake*.5
export const duration=brakeAt+brake
stages.push([brakeAt,4.4],[duration,0])
export function motion(t){
 let d=0
 for(let i=1;i<stages.length;i++){
  const [ta,a]=stages[i-1],[tb,b]=stages[i]
  if(t<tb){
   const dt=Math.max(0,t-ta),speed=a+(b-a)*dt/(tb-ta)
   return {d:d+(a+speed)*dt*.5,speed}
  }
  d+=(a+b)*(tb-ta)*.5
 }
 return {d:end,speed:0}
}

// Start at the OSM 58W stop and end the preview on the perpendicular to Ship Street.
// Westbound running time is interpretive. No additional scheduled stop at Ship Street.
import {westStart} from './road.js'
const cruise=4.12, pickup=7.6, ease=6
export const westDuration=westStart/cruise+(pickup+ease)*.5
export function westMotion(t){
 if(t<pickup){let speed=cruise*t/pickup;return {d:t*speed/2,speed}}
 if(t<westDuration-ease)return {d:cruise*(t-pickup/2),speed:cruise}
 const left=Math.max(0,westDuration-t),speed=cruise*left/ease
 return {d:westStart-left*speed/2,speed}
}
