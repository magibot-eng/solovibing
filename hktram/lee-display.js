import {carpentry} from './carpentry.js'
// Lower store faces on 219 and 257. The five corner openings and seven bays
// are separate planes. No posterior sign or product texture is copied here.
export function leeDisplay(T,site){
 const {axis,wall,box,pane,print,finish}=carpentry(T,site,'Lee Garden · display interiors')
 const stone=0x77736c,steel=0x454345,base=0x221f1d
 function optical(x,y,d,w,h,dark,angle){
  print(x-w/2,x+w/2,y-h/2,y+h/2,d,(g,W,H)=>{
   g.fillStyle=dark?'#231e1c':'#403322';g.fillRect(0,0,W,H)
   let spill=g.createRadialGradient(W*.49,H*.25,0,W*.5,H*.235,H*.695)
   spill.addColorStop(0,'#efd199a2');spill.addColorStop(.4,'#98703b60');spill.addColorStop(1,'#14101300')
   g.fillStyle=spill;g.fillRect(0,0,W,H)
   g.translate(W*.5,H*.495);g.rotate(angle)
   const r=W*.234
   g.scale(r,r)
   let gold=g.createLinearGradient(-1,-1,1,1)
   ;['#6d522e','#e4cf97','#745533','#d3ae65','#f1dfa8','#654737'].forEach((c,i)=>gold.addColorStop(i/5,c))
   for(let i=-7;i<=7;i++){
    g.fillStyle='#1b1918';g.fillRect(-.49,i*.278-.134,.98,.273)
    g.fillStyle=gold;g.fillRect(-.481,i*.278-.126,.962,.229)
    g.fillStyle='#615243';g.fillRect(-.236,i*.278-.114,.471,.218)
   }
   function disc(r,c){g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()}
   disc(1.06,'#3b3327');disc(1,gold);disc(.89,dark?'#142226':'#d7c6a0')
   for(let i=0;i<60;i++){
    g.rotate(Math.PI/30);g.fillStyle=dark?'#e2c991':'#37291b'
    g.fillRect(i%5?-.012:-.032,-.829,i%5?.024:.064,i%5?.043:.137)
   }
   g.strokeStyle=dark?'#e7d8b8':'#443027';g.lineWidth=.056;g.beginPath()
   g.moveTo(-.471,-.286);g.lineTo(0,0);g.lineTo(.58,-.361);g.stroke();disc(.068,gold)
  })
 }
 function emblem(x,y,d,w){
  print(x-w*.5,x+w*.5,y-.463,y+.469,d,(c,W,H)=>{
   c.fillStyle='#251f19';c.fillRect(0,0,W,H)
   c.fillStyle='#b29b51';c.fillRect(W*.426,H*.411,W*.148,H*.05)
   for(let i=0;i<5;i++){
    const X=W*(.385+i*.0575),Y=H*(.094+.026*Math.abs(2-i))
    c.beginPath();c.arc(X,Y,H*.027,0,7);c.fill();c.beginPath()
    c.moveTo(X,Y);c.lineTo(W*(.427+.034*i),H*.429);c.lineTo(W*(.446+.034*i),H*.429);c.closePath();c.fill()
   }
   c.font='bold '+H*.299+'px Georgia';c.fillStyle='#5b9175';c.fillText('ROLEX',W*.5,H*.715,W*.844)
  })
 }
 axis([1323.09,-379.47],[1254.01,-376.41])
 for(let j=0;j<7;j++){
  let x=53.7+j*2.372
  for(let a=0;a<24;a++){
   let u=x-1.098+a*.091
   box(u,u+.028,.268,5.018,-.159,-.129,a%3?0x473625:0x55402e)
  }
  if(j===1||j===5)emblem(x,3.633,-.065,1.695)
  if(j<2||j>4)continue
  box(x-.893,x+.893,.322,3.195,-.12,-.042,0x251f1c)
  optical(x,1.713,-.024,1.55,2.505,j!==3,j===3?-.221:.319)
  for(let s of [-1,1]){
    let X=x+.814*s
    box(X-.039,X+.039,.373,3.142,-.111,.117,0x847055)
    box(X-.031,X+.031,.397,3.131,.114,.136,0x76634d)
  }
  for(let y of [.414,3.107])box(x-.797,x+.797,y-.042,y+.042,-.066,.178,0x967249)
  box(x-.763,x+.763,3.012,3.062,.047,.163,0xba995d)
  box(x-.738,x+.738,.402,.624,.047,.219,0x5e482d)
  box(x-.641,x+.641,.613,.689,.085,.244,0xba9764)
  for(let i=0;i<3;i++){
   let X=x+(i-1)*.369,H=.827+.136*(i===1)+.04*Math.cos(i+j)
   box(X-.126,X+.126,.674,H,.085,.213,0x4a3c2b)
   box(X-.081,X+.081,H,H+.032,.103,.229,0xb49555)
   box(X-.038,X+.038,H+.04,H+.176,.125,.19,0x957752)
   box(X-.06,X+.06,H+.062,H+.139,.159,.22,i===j%3?0x51452f:0x9b844c)
  }
 }
 axis([1232.67,-373.56],[1215.21,-366.49])
 // ICBC: setback door between two framed posters. Darker return with stone spandrel.
 function mark(c,x,y,r){
  c.strokeStyle='#af2827';c.lineWidth=r*.174
  c.beginPath();c.arc(x,y,r*.9,0,Math.PI*2);c.stroke()
  for(const k of [-1,1]){
   c.beginPath();c.moveTo(x-r*.46,y+k*r*.276);c.lineTo(x-r*.46,y+k*r*.506)
   c.lineTo(x+r*.46,y+k*r*.506);c.lineTo(x+r*.46,y+k*r*.276);c.stroke()
  }
  c.beginPath();c.moveTo(x,y-r*.524);c.lineTo(x,y+r*.524);c.stroke()
 }
 function ribbon(x,y,z,w){
  print(x-w/2,x+w/2,y-.18,y+.18,z,(c,W,H)=>{
   c.fillStyle='#afa99d';c.fillRect(0,0,W,H)
   c.font='700 '+H*.566+'px Helvetica';c.fillStyle='#27242a';c.fillText('ICBC',W*.214,H*.53,W*.298);mark(c,W*.458,H*.508,H*.35)
   c.font='600 '+H*.514+'px "PingFang HK"';c.fillText('工商銀行',W*.746,H*.55,W*.333)
  })
 }
 function motive(x,y,d,w,h,variant){
  box(x-w*.5-.042,x+w*.5+.042,y-h*.5-.064,y+h*.5+.053,d-.1,d-.016,0x4e514e)
  print(x-w*.5,x+w*.5,y-h*.5,y+h*.5,d,(c,W,H)=>{
   const color=variant?'#83a7ab':'#96a796',v=c.createLinearGradient(0,0,W,H)
   v.addColorStop(0,'#cccdc1');v.addColorStop(.613,color);v.addColorStop(1,'#4b727a');c.fillStyle=v;c.fillRect(0,0,W,H)
   c.fillStyle='#b32622';c.fillRect(0,0,W,H*.044);mark(c,W*.231,H*.196,W*.089)
   c.fillStyle='#493632';c.font='700 '+W*.154+'px Helvetica';c.fillText('ICBC',W*.556,H*.196,W*.413)
   for(let j=0;j<19;j++){
    c.fillStyle=['#304b57','#527580','#719395','#709395'][j%4]
    const a=H*(.566+.044*Math.sin(j*1.3)+Math.abs(j-11)*.018)
    c.fillRect(W*j/18,a,W*.052,H-a)
   }
   c.strokeStyle=variant?'#eadba5':'#f2e9cb';c.lineWidth=W*.011;c.beginPath()
   c.moveTo(0,.856*H);c.bezierCurveTo(.28*W,.46*H,.74*W,.83*H,W,.33*H);c.stroke()
  })
 }
 function lightbox(l,r){
  box(l,r,.13,3.381,.038,.112,0x191d22)
  for(let x=l+.122;x<r-.075;x+=.77){
   box(x,x+.033,.262,3.299,.117,.194,0x585457)
   box(x+.044,Math.min(x+.72,r-.036),.511,1.343,.119,.158,0x524336)
   box(x+.071,Math.min(x+.674,r-.036),2.853,2.902,.119,.193,0xa08f74)
  }
  box(l+.055,r-.055,.151,.606,.141,.261,0x786b5a)
  box(l+.071,r-.071,.611,.667,.188,.353,0xad9064)
  // Dark grille flanking the backlit panels, photo 189.
  print(l+.06,r-.06,.217,3.379,.331,(c,W,H)=>{
    let g=c.createLinearGradient(0,0,W,H)
    g.addColorStop(0,'#1e2022');g.addColorStop(.41,'#373437');g.addColorStop(1,'#14161a')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    for(let i=0;i<51;i++){c.fillStyle='#12171991';c.fillRect(0,i*H/51,W,1.8);c.fillStyle='#9b8f8050';c.fillRect(0,i*H/51+2,W,1.1)}
  })
  pane(l+.064,r-.061,.203,3.355,.37)
  box(l+.035,r-.051,.13,.235,.096,.379,steel)
  for(let x of [l+.022,(l+r)*.5,r-.023])box(x-.024,x+.024,.165,3.381,.294,.419,0x544b46)
 }
 lightbox(1.29,6.063);lightbox(13.814,18.779)
 for(let [x,X]of [[0,1.276],[6.076,9.311],[10.732,13.81]]){
  box(x,X,.142,3.4,.029,.158,stone)
  for(let i=0;i<4;i++)box(x,X,.175+i*.809,.19+i*.809,.152,.171,0x57575a)
 }
 for(let x of [7.986,11.774])motive(x,1.818,.343,1.702,2.841,x<10)
 wall(9.302,10.751,.116,3.37,.136,0x20232b)
 pane(9.315,10.719,.159,3.333,.186)
 for(let x of [9.322,10.713])box(x-.053,x+.053,.164,3.387,.136,.23,steel)
 box(9.583,9.626,.901,1.682,.203,.313,0xa2927d)
 axis( [1236.63,-363.82],[1232.67,-373.56])
 box(3.844,10.588,.113,3.864,.006,.241,stone)
 for(let i=0;i<6;i++)box(4.783+i*1.096,4.802+i*1.096,.131,3.712,.24,.248,0x454341)
 for(let y of [.51,1.384,2.267,3.143])box(3.873,10.531,y,y+.023,.241,.25,0x58595b)
 box(5.89,9.916,2.978,3.888,.231,.285,0x403b37)
 for(let i=0;i<31;i++)box(6+i*.122,6.03+i*.122,3.002,3.864,.271,.307,0x594c40)
 ribbon(4.973,2.874,.324,1.93)
 finish()
}
