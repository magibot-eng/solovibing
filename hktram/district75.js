import {carpentry} from './carpentry.js'
export function details(T,site){
 const {axis,wall,box,pane,print,room,finish}=carpentry(T,site,'Hennessy · household and optical')
 axis([841.4819,-219.4196],[814.2641,-211.153])
 // The amber panel extends over the doors on the right. No text from other branches.
 box(7.44,16.97,2.616,4.943,-.035,.255,0x723018)
 print(7.514,16.883,2.675,4.883,.272,(c,W,H)=>{
  const g=c.createLinearGradient(0,0,W,H)
  g.addColorStop(0,'#a34114');g.addColorStop(.64,'#ac4516');g.addColorStop(.65,'#e17d26');g.addColorStop(1,'#993c13')
  c.fillStyle=g;c.fillRect(0,0,W,H)
  c.fillStyle='#e99934';c.fillRect(.708*W,0,6,H)
  c.shadowColor='#6e220f';c.shadowOffsetY=5;c.shadowBlur=5
  c.fillStyle='#20283f';c.font='bold '+H*.458+'px "PingFang HK"';c.fillText('日本城',W*.185,H*.496,W*.324)
  c.font='bold '+H*.561+'px Helvetica';c.fillText('JHC',W*.528,H*.508,W*.293)
  c.shadowColor='#7bb4d6';c.beginPath();c.strokeStyle='#4687a6';c.lineWidth=H*.046
  c.moveTo(W*.359,H*.633);c.quadraticCurveTo(W*.502,H*.59,W*.652,H*.342);c.stroke()
  c.shadowBlur=0;c.shadowOffsetY=0;c.font='bold '+H*.103+'px Helvetica';c.fillText('jhceshop.com',W*.866,H*.539,W*.216)
  let shade=c.createLinearGradient(0,0,0,H);shade.addColorStop(0,'#1d0e0bc2');shade.addColorStop(.3,'#170a0400');shade.addColorStop(.95,'#5f2e040c');shade.addColorStop(1,'#180805b1');c.fillStyle=shade;c.fillRect(0,0,W,H)
 })
 // Recessed shop, stacked basins and a central walk-through opening.
 pane(7.602,10.167,.26,2.376,.038,0x537078)
 pane(14.188,16.673,.24,2.373,.042,0x5a6a71)
 for(let x of [8.718,10.154,13.792,14.852,16.686]){
  box(x-.035,x+.035,.142,2.486,-.193,.079,0x786452)
  box(x-.019,x+.019,.21,2.379,.078,.092,0x977d5f)
 }
 for(let j=0;j<4;j++){
  let x=10.264+.796*j
  box(x,x+.75,2.104,2.424,-.608,-.567,j%2?0x904220:0x96331a)
  for(let y of [2.201,2.292])box(x+.112,x+.598,y,y+.036,-.564,-.554,0xba9851)
 }
 box(23.867,28.44,2.597,6.02,-.054,.152,0x735f50)
 print(23.935,28.379,3.239,5.797,.174,(c,W,H)=>{
  c.fillStyle='#9e9682';c.fillRect(0,0,W,H)
  c.font='bold '+H*.379+'px "PingFang HK"';c.fillStyle='#632326';c.fillText('皇 冠 眼 鏡',W*.5,H*.37,W*.873)
  c.font='bold '+H*.114+'px Helvetica';c.fillStyle='#412b28';c.fillText('SILVER CROWN OPTICAL',W*.5,H*.772,W*.911)
 })
 for(let x of [4.13,7.312,20.704,22.887,24.156,25.889,27.734])box(x-.03,x+.03,.16,2.583,-.12,.035,0x655943)
 for(let [a,b]of [[4.133,7.279],[20.71,22.841],[24.176,27.71]])pane(a,b,.223,2.392,.069,0x767778)
 for(let i=0;i<3;i++)box(25.042+i*1.284,25.691+i*1.284,2.405,2.475,-.257,.115,0xcab288)
 for(let i=0;i<4;i++){
  const x=24.003+i*1.091
  box(x,x+.97,2.66,3.159,.151,.186,0x665c50)
  box(x+.072,x+.879,3.046,3.117,.192,.248,0xc3b99d)
 }
 for(let x of [10.48,11.57,12.66,13.76]){
  box(x-.08,x+.08,2.536,2.691,.273,.604,0x302922)
  box(x-.065,x+.065,2.471,2.54,.417,.56,0xd7c19f)
 }
 finish()
}
