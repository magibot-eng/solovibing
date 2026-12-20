import {motion as lead,duration as leadTime} from './motion.js'
import {westMotion as firstWest,westDuration as firstWestTime} from './bay/motion.js'
import {east,west} from './railfit.js'
import {path} from './bay/road.js'
const eastStops=[
 ['Ship Street','船街',0,0],['41E','Luard Road',87.439578765,6],['43E','O’Brien Road',207.9997,6],['45E','Fleming Road',453.6771,5],['47E','Tonnochy Road',737.3526,6],['49E','Canal Road West',1059.9316,6],['51E','Percival Street',1306.5662,6],['53E','Paterson Street',1638.842,0]]
const westStops=[
 ['48W','Paterson Street',1574,0],['50W','Canal Road West',1112.2375,6],['52W','Tonnochy Road',720.6269,6],['54W','Burrows Street',522.9212,5],['56W','O’Brien Road',237.0909,6],['58W','Swatow Street',93.102,0]]
function itinerary(stops,reverse){
 const axis=reverse?west:east,origin=stops[0][2],sign=reverse?-1:1
 const calls=stops.map(([id,name,s,hold])=>({id,name,s,hold,d:(s-origin)*sign,arrival:0,departure:0}))
 const sample=s=>path(s,0,axis)
 function bend(s){
  const a=sample(s-6),b=sample(s),c=sample(s+6)
  const u=Math.atan2(b[1]-a[1],b[0]-a[0]),v=Math.atan2(c[1]-b[1],c[0]-b[0])
  return Math.min(1,Math.max(0,(Math.abs(Math.atan2(Math.sin(v-u),Math.cos(v-u)))-.012)*9))
 }
 const legs=[]
 for(let j=1;j<calls.length;j++){
  const a=calls[j-1],b=calls[j]
  let run,length
  if(j===1){
   run=reverse?firstWest:lead
   length=reverse?firstWestTime:leadTime
  }else{
   const D=b.d-a.d,N=Math.ceil(D),ds=D/N
   const times=[0],speeds=[]
   // Limit the speed in bends using rail tangents, then sweep both ways for traction and braking.
   for(let k=0;k<=N;k++){
    const s=a.s+sign*k*ds
    speeds.push(k===0||k===N?0:Math.min(4.74+.16*Math.sin(s*.022),5.16-1.64*bend(s)))
   }
   for(let k=1;k<=N;k++)speeds[k]=Math.min(speeds[k],Math.sqrt(speeds[k-1]**2+2*.58*ds))
   for(let k=N-1;k>=0;k--)speeds[k]=Math.min(speeds[k],Math.sqrt(speeds[k+1]**2+2*.694*ds))
   for(let k=1;k<=N;k++)times.push(times[k-1]+2*ds/(speeds[k-1]+speeds[k]))
   length=times[N]
   run=t=>{
    let lo=0,hi=N
    while(lo+1<hi){let m=(lo+hi)>>1;if(times[m]<=t)lo=m;else hi=m}
    const elapsed=Math.max(0,t-times[lo]),speed=speeds[lo]+(speeds[hi]-speeds[lo])*elapsed/(times[hi]-times[lo])
    return {d:lo*ds+elapsed*(speeds[lo]+speed)*.5,speed}
   }
  }
  b.arrival=a.departure+length;b.departure=b.arrival+b.hold
  legs.push({a,b,run})
 }
 const end=calls.at(-1),duration=end.arrival
 const state=t=>{
  for(const {a,b,run}of legs){
   if(t<b.arrival){
    const r=run(Math.max(0,t-a.departure)),d=a.d+r.d,s=origin+sign*d
    return {s,d,speed:r.speed,previous:a,next:b,stop:null,bend:.6*bend(s-sign*1.7)+.4*bend(s-sign*7.1),arrived:false}
   }
   if(t<b.departure)return {s:b.s,d:b.d,speed:0,previous:a,next:calls[calls.indexOf(b)+1],stop:b,bend:0,arrived:false}
  }
  return {s:end.s,d:end.d,speed:0,previous:calls.at(-2),next:null,stop:end,bend:0,arrived:true}
 }
 const pose=s=>{
  const u=sample(s-sign*7.1),v=sample(s-sign*1.7)
  return [(v[0]+u[0])/2,(v[1]+u[1])/2,Math.atan2(v[1]-u[1],v[0]-u[0])+Math.PI/2]
 }
 return {axis,origin,calls,duration,state,pose,sign,reverse}
}
export const lines=[itinerary(eastStops,false),itinerary(westStops,true)]

