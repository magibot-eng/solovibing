import {carpentry} from './carpentry.js'
export function coffee(T,site){
 const {axis,wall,box,pane,print,finish}=carpentry(T,site,'Tonnochy · entrance')
 const metal=0x504136
 function windowset(a,b,y,Y,n,front=.124){
  const w=(b-a)/n
  for(let i=0;i<=n;i++){
   let X=a+i*w
   box(X-.022,X+.022,y,Y,front-.145,front,metal)
   if(i<n)pane(X+.023,X+w-.024,y+.013,Y-.051,front-.019,0x494f4f)
  }
  for(let h of [y,Y-.079])box(a,b,h,h+.079,front-.083,front+.008,0x302c28)
 }
 function sign(a,b,y,Y,z,small=false){
  box(a,b,y,Y,z-.341,z-.021,0x201f21)
  print(a+.01,b-.01,y+.012,Y-.012,z,(c,W,H)=>{
   c.fillStyle='#141621';c.fillRect(0,0,W,H)
   const m=W*(small?.5:.105),n=H*.5,r=.404*H
   c.fillStyle='#992632';c.beginPath();c.arc(m,n,r,0,Math.PI*2);c.fill()
   c.strokeStyle='#e9d7b8';c.lineWidth=.023*H;c.stroke()
   c.fillStyle='#f6eacf';c.beginPath();c.ellipse(m,n+r*.018,r*.557,r*.286,0,0,Math.PI*2);c.fill()
   c.beginPath();c.ellipse(m,n+r*.05,r*.542,r*.46,0,0,Math.PI);c.fill()
   for(let j of [-.29,0,.29]){
    c.beginPath();c.moveTo(m+r*j,n-r*.316);c.bezierCurveTo(m+r*(j+.117),n-r*.483,m+r*(j-.131),n-r*.579,m+r*j,n-r*.784);c.stroke()
   }
   if(!small){
    c.font='600 '+H*.604+'px Helvetica';c.shadowColor='#9fa5d7';c.shadowBlur=5
    c.fillText('PACIFIC COFFEE',W*.586,H*.529,W*.777)
   }
  })
 }
 axis([717.394,-212.4974],[741.2378,-219.8561])
 box(-.04,24.98,4.103,4.854,-.184,.146,0x242124)
 box(-.06,24.98,4.637,4.751,.155,.263,0x4a5354)
 windowset(0,5.196,.182,4.164,4)
 windowset(5.31,15.927,.172,3.672,8,.024)
 windowset(15.937,24.91,.169,4.167,6)
 for(let x of [9.817,10.066,11.126,11.375])
   box(x-.027,x+.026,.927,1.711,.048,.172,0x776856)
 // Only the circular device is seen around the corner in the 2019 tram view.
 sign(.74,1.44,2.16,2.86,-.125,true)
 for(let j of [0,1]){
  const x=6.232+j*7.867
  box(x,x+.956,.884,2.488,.054,.142,0x13191f)
  print(x+.045,x+.909,.94,2.423,.154,(c,W,H)=>{
   const ramp=c.createLinearGradient(0,0,W,H)
   ramp.addColorStop(0,'#546c76');ramp.addColorStop(.605,'#393c5d');ramp.addColorStop(1,'#776358');c.fillStyle=ramp;c.fillRect(0,0,W,H)
   c.fillStyle='#ddcea8';c.fillRect(W*.108,H*.752,W*.655,3)
   c.fillStyle='#b3a387';c.fillRect(W*.108,H*.817,W*.482,2)
  })
 }
 // Colonnade follows the actual north-going wall.
 axis([712.226,-228.8054],[717.394,-212.4974])
 box(0,17.176,4.15,4.854,-.183,.149,0x22252a)
 box(.006,17.184,4.631,4.732,.153,.263,0x4c5256)
 windowset(.051,5.32,.146,3.241,4)
 windowset(5.356,11.678,.151,3.482,5)
 windowset(11.787,17.133,.187,4.103,4)
 sign(12.274,16.816,2.916,3.663,-.207)
 print(.018,5.337,3.167,4.206,.143,(g,W,H)=>{
  g.fillStyle='#b8bfb6';g.fillRect(0,0,W,H);g.fillStyle='#35624b';g.fillRect(W*.747,H*.352,W*.246,H*.21)
  g.font='600 '+H*.339+'px "PingFang HK"';g.fillText('中國人壽  海外',W*.376,H*.412,W*.586)
  g.font='bold '+H*.146+'px Helvetica';g.fillText('CHINA LIFE',W*.324,H*.698,W*.447)
 })
 print(6.771,11.034,3.517,4.099,.154,(g,W,H)=>{
  g.fillStyle='#3b3029';g.fillRect(0,0,W,H);g.fillStyle='#b29670'
  g.font='500 '+H*.587+'px Helvetica';g.fillText('C L I   B U I L D I N G',W*.5,H*.532,W*.786)
 })
 box(.023,.192,.118,4.206,.113,.149,0x252a26)
 for(let x of [5.244,6.552,11.347]){
  box(x-.112,x+.112,.154,4.183,-.427,.153,0x745843)
  box(x+.021,x+.088,.322,4.036,.177,.223,0x957154)
 }
 finish()
}
