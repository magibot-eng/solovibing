// Positions measured along the through westbound axis. A single continuous run.
export const travel=1574-1112.2375
const slow=4.12, cruise=4.76094117647, pickup=7.6, ramp=8, braking=8.4
const rampAt=pickup/2+283/slow
const rampDistance=(slow+cruise)*ramp*.5
const brakingAt=rampAt+ramp+(travel-283-rampDistance-cruise*braking*.5)/cruise
export const westDuration=brakingAt+braking
export function westMotion(t){
 if(t<=0)return {d:0,speed:0}
 if(t<pickup){let speed=slow*t/pickup;return {d:t*speed/2,speed}}
 if(t<rampAt)return {d:slow*(t-pickup/2),speed:slow}
 if(t<rampAt+ramp){
  const elapsed=t-rampAt,speed=slow+(cruise-slow)*elapsed/ramp
  return {d:283+(slow+speed)*.5*elapsed,speed}
 }
 const left=Math.max(0,westDuration-t)
 if(t<brakingAt)return {d:travel-cruise*(left-braking/2),speed:cruise}
 const speed=cruise*left/braking
 return {d:travel-left*speed/2,speed}
}
