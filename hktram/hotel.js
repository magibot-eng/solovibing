const line=[[474.2944, -93.2214], [483.8569, -94.3503], [485.3432, -96.8932], [485.9663, -97.0846], [486.5639, -97.3444], [487.1303, -97.6706], [487.6557, -98.0573], [488.1342, -98.4987], [488.56, -98.9948], [491.3217, -99.069], [498.7827, -103.655]]
import {carpentry} from './carpentry.js'
export function hotel(T,site){
 const {axis,wall,box,pane,print,room,finish}=carpentry(T,site,'Johnston 211 · hotel and service centre',true)
 const offwhite=0x887c73,alloy=0x605f5a,metal=0x333236,coal=0x222022,lamp=0xf2d8aa
 const glass=(a,b,y=4.45,H=8.23)=>{
  pane(a,b,y,H,.121,0x327478)
  wall(a,b,y,H,.041,0x214446,[.82,.58,.42,.58])
  for(let h of [y+.25,H-.961]){
   wall(a,b,h,h+.113,.074,0x1a252b)
   wall(a,b,h+.093,h+.14,.089,0x697573)
  }
 }
 function trim(a,b,y,H){
  box(a,b,y,H,-.106,.149,offwhite)
  box(a,b,y,y+.074,.14,.215,metal)
  box(a,b,H-.075,H,.139,.224,alloy)
 }
 function door(a,b,H){
  pane(a,b,.254,H-.106,.036)
  for(let t of [a,b])box(t-.026,t+.026,.193,H,-.063,.086,alloy)
  for(let t of [.192,H-.137])box(a,b,t,t+.064,-.036,.067,alloy)
  box(b-.194,b-.158,.959,1.722,.081,.152,0x938067)
 }
 function downlights(a,b,H,n){
  for(let i=0;i<n;i++){
   const x=a+(i+.5)*(b-a)/n
   box(x-.112,x+.112,H-.132,H-.08,-.418,-.165,0x514f48)
   box(x-.082,x+.082,H-.153,H-.127,-.372,-.21,lamp)
  }
 }
 function iSign(a,b,y,Y){
  print(a,b,y,Y,.669,(c,W,H)=>{
   c.fillStyle='#b9aa92';c.fillRect(0,0,W,H)
   const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#57493b88');q.addColorStop(.37,'#f6ce7e55');q.addColorStop(1,'#463b3288')
   c.fillStyle=q;c.fillRect(0,0,W,H);c.shadowBlur=5;c.shadowColor='#2d2218'
   c.fillStyle='#504940';c.font='bold '+H*.52+'px Helvetica';c.fillText('club',W*.56,H*.406,W*.564)
   c.fillStyle='#91bc28';c.font='italic bold '+H*.78+'px Helvetica';c.fillText('i',W*.221,H*.584)
   c.shadowBlur=0;c.fillStyle='#3c2a21';c.font='bold '+H*.152+'px "PingFang HK"';c.fillText('富 薈 灣 仔 酒 店',W*.56,H*.771,W*.576)
  })
 }
 for(let j=1;j<line.length;j++){
  const w=axis(line[j-1],line[j])
  const center=j>=3&&j<=8,H=center?3.562:3.31
  trim(-.018,w+.019,H-.045,4.481)
  if(center){
   wall(-.035,w+.034,4.41,8.21,.018,0x293c3a)
   pane(0,w,4.482,8.21,.069)
   box(-.018,.018,4.471,8.21,.049,.112,metal)
   wall(-.025,w+.03,.016,H,-.75,0x75583a)
   wall(-.06,w+.065,.235,2.86,-.707,0x35291e)
   box(-.16,w+.16,.077,.161,-.949,.195,0x645449)
   box(-.068,w+.068,H-.064,H,-.9,.255,0x705843)
   if(j===3||j===8)box(-.058,.073,.16,H,-.889,.038,metal)
   if(j===5||j===6)door(0,w,H)
   else {pane(0,w,.2,H,.046,0x998570);box(.015,.051,.18,H,-.091,.062,0x7b7469)}
   box(.061,w-.046,2.72,2.93,-.529,-.351,j%2?0xb59150:0x715638)
   downlights(0,w,H,1)
  }else{
   room(0,w,H,1.084,0x4e433c,0x66564c,0x806f58)
   let N=j===1?5:j===10?6:2
   for(let k=0;k<N;k++){
    const a=w*k/N,b=w*(k+1)/N
    glass(a,b)
    box(a-.028,a+.026,4.43,8.21,.121,.173,alloy)
    box(a,b,3.393,4.374,.141,.169,offwhite)
    box(a,b,3.408,3.437,.17,.176,0x443f39)
   }
   if(j===1){
    wall(0,w,.191,3.285,-.534,0x322920)
    for(let i=0;i<10;i++){
     let x=i*w/10
     box(x+.032,x+.91,.245,1.098,-.185,.06,0x736e65)
     box(x+.04,x+.89,1.621,2.363,-.45,-.29,[0x66462b,0x483420,0x322625][i%3])
     box(x+.109,x+.736,2.392,2.454,-.467,-.315,0xbc9861)
     box(x-.025,x+.025,.181,H,-.11,.116,metal)
     pane(x,x+w/10,1.102,H,.078)
    }
    for(let y of [1.093,2.776])box(0,w,y,y+.084,-.11,.119,metal)
    for(let x of [.049,8.747])box(x,x+.604,.09,H,-.031,.163,offwhite)
    for(let x of [.797,5.715]){
     box(x,x+2.619,3.54,4.24,.166,.209,coal)
     for(let y=3.57;y<4.2;y+=.076)box(x+.03,x+2.62,y,y+.039,.222,.239,0x545354)
    }
    downlights(.76,w-.24,H,6)
   }else if(j===2){
    door(.021,w*.482,H);door(w*.489,w-.037,H)
    box(.02,w-.02,2.558,3.027,-.221,.131,0x8d6336)
    box(.03,w-.03,3.42,4.273,.178,.244,0x50772d)
    box(.497,w-.494,3.483,4.191,.245,.279,0xb9af91)
    for(let x of [.583,1.718]){
     box(x,x+.37,.63,1.219,-.65,-.383,0x7b4c36)
     box(x-.078,x+.449,1.216,1.275,-.666,-.299,0x927456)
    }
    downlights(0,w,H,2)
   }else if(j===9){
    pane(.03,w-.014,.202,H,.026)
    for(let i=0;i<3;i++)box(i*.845+.24,i*.845+.327,.165,H,-.44,-.232,metal)
    wall(.17,w-.385,.535,2.542,-.626,0x302d26)
    box(.407,1.918,.208,.935,-.632,-.183,0x765e47)
    box(.358,2.01,.916,1.016,-.661,-.129,0xb69a68)
    downlights(0,w,H,3)
   }else{
    for(let y=3.517;y<4.38;y+=.105)box(.135,4.574,y,y+.047,.154,.255,0x353435)
    for(let x of [.295,1.47,2.667,3.854])box(x,x+.061,3.49,4.372,.187,.258,0x695b50)
    box(-.02,4.769,2.369,3.42,-.051,.311,0x907e62)
    print(.047,4.689,2.392,3.357,.326,(c,W,H)=>{
     c.fillStyle='#c5ab7c';c.fillRect(0,0,W,H);c.fillStyle='#3f3029'
     c.font='bold '+H*.368+'px "PingFang HK"';c.fillText('循 道 衛 理',W*.51,H*.29,W*.71)
     c.font='bold '+H*.425+'px "PingFang HK"';c.fillText('灣仔長者服務中心',W*.5,H*.706,W*.921)
    })
    box(1.478,4.729,.136,2.369,-.462,.086,0x623f31)
    for(let k=0;k<10;k++)box(1.525,4.653,.273+k*.197,.288+k*.197,.081,.118,0x3b2924)
    for(let x of [2.218,2.573])box(x,x+.247,1.533,1.879,.13,.147,0xafa08b)
    for(let h=.3;h<2.343;h+=.104)box(.058,1.415,h,h+.036,-.984,-.871,0x55534c)
    box(.036,1.428,.165,.241,-.997,.121,0x948273)
    box(4.733,w,.156,4.468,-.26,.163,offwhite)
    box(5.201,6.569,.15,2.091,.171,.211,0x696260)
    for(let x of [5.264,5.911])box(x,x+.578,.292,1.997,.222,.235,0x8c837a)
    for(let x of [5.661,6.138])box(x,x+.123,3.318,3.46,.2,.402,0x8e382a)
    box(6.447,w,.147,8.243,.121,.214,0x908880)
   }
  }
 }
 axis(line[2],line[8]);box(.18,3.644,3.565,4.44,.127,.656,0x7e7465);iSign(.21,3.599,3.613,4.416)
 for(let x of [.24,1.91,3.444])box(x-.104,x+.104,4.413,4.516,.645,.884,lamp)
 finish()
}
