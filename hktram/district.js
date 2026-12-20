import {carpentry} from './carpentry.js'
export function district(T,site){
 const {axis,wall,box,pane,print,room,finish}=carpentry(T,site,'Lap Hing · Burrows',true)
 let seed=412
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const iron=0x453d39,beam=0x554737,silver=0x726f66,cream=0xc8a478,ink=0x1d1e20
 function fascia(a,b,h,H,d,bg,fg,word,secondary='',style=''){
  box(a,b,h,H,-.041,d-.019,ink)
  box(a-.021,b+.021,h-.064,h-.01,-.054,d+.073,iron)
  print(a+.016,b-.016,h+.013,H-.014,d,(c,W,Y)=>{
   const gradient=c.createLinearGradient(0,0,0,Y)
   c.fillStyle=bg;c.fillRect(0,0,W,Y)
   gradient.addColorStop(0,'#07070194');gradient.addColorStop(.25,'#fff3c40a');gradient.addColorStop(.71,'#ffe5a000');gradient.addColorStop(1,'#100b094f')
   c.fillStyle=gradient;c.fillRect(0,0,W,Y)
   c.font='bold '+Math.round(Y*(secondary?.381:.533))+'px "PingFang HK", Helvetica';c.fillStyle=fg
   c.shadowOffsetY=2;c.shadowBlur=3;c.shadowColor='#150f0cb0'
   let x=.5
   if(style==='market'){
    c.fillStyle='#43af47';c.fillText('Green',W*.297,Y*.521,W*.417)
    c.fillStyle='#919bef';c.fillText('Mart',W*.713,Y*.521,W*.361);return
   }
   if(style==='best'){
    c.beginPath();c.arc(W*.36,Y*.48,Y*.325,0,7);c.fillStyle='#e1e0d9';c.fill()
    c.fillStyle='#685346';c.font='bold '+Y*.175+'px Helvetica';c.fillText('優品',W*.36,Y*.379,Y*.46);c.fillText('360°',W*.36,Y*.59,Y*.43)
    c.fillStyle='#cf3429';c.font='bold '+Y*.475+'px Helvetica';c.fillText('優品360°',W*.593,Y*.527,W*.295)
    return
   }
   if(style==='flora'){
    c.fillStyle='#b12552';c.font='bold '+Y*.376+'px Helvetica';c.fillText('TinTin',W*.158,Y*.399,W*.193)
    c.font='bold '+Y*.101+'px Helvetica';c.fillText('FLOWERS',W*.17,Y*.645,W*.167)
    c.font='600 '+Y*.376+'px "PingFang HK"';c.fillStyle=fg;x=.588
   }
   c.fillText(word,W*x,Y*(secondary?.422:.517),W*(style==='flora'?.588:.82))
   if(secondary){
    c.font='600 '+Math.round(Y*.128)+'px Helvetica';c.fillText(secondary,W*.5,Y*.794,W*.831)
   }
  })
 }
 function spot(a,b,H,n,lamp=0xcaae7b){
  for(let i=0;i<n;i++){
   const x=a+(i+.5)*(b-a)/n
   box(x-.114,x+.114,H-.106,H-.054,-.44,.082,iron)
   box(x-.083,x+.083,H-.134,H-.099,-.327,-.072,lamp)
  }
 }
 function frame(a,b,H,n,c){
  for(let i=0;i<=n;i++){
   let x=a+(b-a)*i/n
   box(x-.026,x+.026,.16,H,-.084,.068,c)
  }
  box(a,b,.164,.238,-.05,.069,c);box(a,b,H-.081,H,-.133,.117,c)
  pane(a+.032,b-.03,.241,H-.085,.031)
 }
 function stock(a,b,d,y,N){
  const shades=[0xa0573a,0x965421,0x687653,0x9b835f,0x454f52,0xbb9b5c,0x6c513c,0x896647,0x854839,0x8d6d5c,0x596753]
  for(let k=0;k<N;k++){
   const h=y+k*.395
   box(a,b,h,h+.049,d-.44,d+.048,0x736552)
   box(a+.016,b-.023,h+.009,h+.035,d+.053,d+.069,0xad946e)
   let i=a+.028
   while(i<b-.122){
    const tone=shades[Math.floor(rand()*shades.length)],W=.073+rand()*.126,H=.137+rand()*.163,ct=1+Math.floor(rand()*4)
    for(let j=0;j<ct && i+W<b;j++){
     const z=d-rand()*.082
     box(i,i+W,h+.051,h+.051+H,z-.118,z,tone)
     if(rand()>.32)wall(i+.016,i+W-.013,h+.069+H*.271,h+.069+H*.522,z+.012,0xac976e)
     i+=W+.012
    }
    i+=.046+rand()*.062
   }
  }
 }
 axis([607.562,-177.6882],[636.5542,-186.8952])
 // The ends of the same north frontage are partly cut in the original structure.
 room(15.944,20.89,2.591,1.45,0x64523e,0x625244,0x886544)
 fascia(15.905,20.9,2.557,4.251,.407,'#97612f','#3b2723','籠皇點心')
 for(let k=0;k<5;k++){
   const x=16.168+.891*k
   box(x,x+.707,.312,1.532,-.362,-.247,0x392315)
   for(let i=0;i<2;i++){
    box(x+.047,x+.657,.436+.517*i,.92+.517*i,-.24,-.211,[0x805630,0x75351f,0x634532][(k+i)%3])
    box(x+.075,x+.62,.491+.517*i,.551+.517*i,-.199,-.167,0xc6a06c)
   }
 }
 spot(16.07,20.97,2.539,5);frame(16,20.79,2.52,4,iron)
 fascia(20.97,25.31,2.512,4.268,.395,'#241914','#c19969','忠 記 粥 品')
 for(let i=0;i<3;i++){
  let x=21.103+i*.731
  box(x,x+.646,.238,.89,.022,.114,0x6b625a)
  box(x,x+.646,.908,.985,.013,.17,0x958e78)
  box(x+.03,x+.616,1.09,1.711,.053,.085,0x916333)
  box(x+.081,x+.562,1.478,1.601,.089,.142,0xb78045)
 }
 box(22.008,22.814,1.43,2.374,.133,.222,0x978569)
 for(let i=0;i<7;i++)box(22.101,22.719,2.248-i*.105,2.27-i*.105,.239,.26,i%3===0?0x803c27:0x665947)
 // Green remittance bay and counter. Preserve unknown operator text as unassigned.
 room(25.148,30.427,2.512,1.811,0x77634a,0x5d5147,0x876c4f)
 fascia(25.285,30.394,2.499,3.764,.323,'#907856','#383123','建盛業找換匯款公司')
 fascia(26.837,30.338,3.791,4.377,.329,'#143929','#c1ccb0','REMITTANCE')
 fascia(25.811,26.544,.341,2.352,.179,'#163d30','#bcbb88','')
 print(25.87,26.48,.39,2.27,.199,(c,W,H)=>{
  c.fillStyle='#193727';c.fillRect(0,0,W,H);c.fillStyle='#babe90';c.font='bold '+H*.248+'px "PingFang HK"'
  ;[...'匯款'].forEach((s,i)=>c.fillText(s,W*.51,H*(.272+i*.43),W*.87))
 })
 box(26.57,30.36,.163,.961,-1.035,-.294,0x896741)
 box(26.52,30.36,.961,1.04,-1.13,-.218,0xbb9d65)
 for(let i=0;i<3;i++){
  const x=26.9+1.15*i
  box(x,x+.47,1.05,1.429,-.89,-.767,0x292723)
  box(x+.23,x+.448,1.081,1.217,-.765,-.695,0x746b55)
 }
 frame(26.588,30.36,2.459,4,0x635c48);spot(26.58,30.34,2.46,4)
 for(let x of [15.951,20.891,25.28,30.329]){
  box(x-.09,x+.091,.158,4.382,-.041,.265,0x534a3f)
  box(x-.117,x+.108,.158,.361,-.071,.287,0x302a23)
 }
 axis([636.4956,-186.8757],[641.0112,-188.1296])
 // Green Mart, full photographed orange panel above a narrow independent door.
 room(.024,2.896,2.279,1.67,0x554736,0x605047,0x605241)
 fascia(.018,4.653,2.267,4.177,.269,'#ab461b','#fff','Green Mart','','market')
 for(let k=0;k<10;k++)box(.216,1.394,.26+.181*k,.31+.181*k,-1.11,-.986,0x3c3532)
 box(1.412,1.566,.176,2.283,-1.11,.184,0x463831)
 stock(1.66,2.865,-.447,.227,4)
 spot(.082,4.639,2.241,4);frame(1.568,2.881,2.237,1,iron)
 for(let j=0;j<3;j++){
  const x=2.851+.528*j
  box(x,x+.433,.17,.538,.05,.328,0x614932)
  box(x+.041,x+.382,.55,.769,.079,.31,0x81703d)
 }
 axis([641.5366,-188.6608],[647.0874,-190.4167])
 // 289 Hennessy, florist. Vary pot size, stems, canopy depth and flower clusters.
 room(.017,5.824,2.42,1.83,0x584337,0x4b3d2d,0x5e574e)
 fascia(.036,5.774,2.397,4.213,.327,'#51473f','#e1d6ba','天天鮮花','Wholesale & Retail','flora')
 spot(.04,5.73,2.359,6,0xd9ba83)
 for(let x of [.127,5.628])box(x-.089,x+.089,.118,2.461,-.956,.214,iron)
 for(let k=0;k<16;k++){
  let x=.295+k*.334,z=k<5?-.07:-.58-rand()*.853
  const h=.485+rand()*.457
  box(x-.112,x+.112,.175,h,z-.248,z,rand()>.37?0x392727:0x634533)
  for(let j=0;j<8;j++){
   const y=h+rand()*.497+.149,b=x+rand()*.268-.119,a=z+rand()*.242
   box(b-.011,b+.012,h,y,a-.026,a,0x394929)
   box(b-.048,b+.043,y-.193,y-.092,a-.025,a+.07,rand()>.5?0x405332:0x354529)
   const color=[0x9f393c,0xc39a72,0xc5b586,0x945144,0x663742][(j+k*3)%5]
   box(b-.061,b+.055,y-.052,y+.057,a-.058,a+.049,color)
  }
 }
 frame(1.84,5.42,2.323,2,iron)
 axis([508.2632,-83.1667],[483.8256,-67.9167])
 // Plate 540, opposite the 54W island. Shutter closed beside a recessed entrance.
 room(.154,7.586,2.598,1.88,0x393732,0x524d46,0x6b614f)
 fascia(.073,6.425,2.59,3.737,.295,'#222c31','#e33f32','優品360°','','best')
 box(.236,1.698,.183,2.51,-.372,-.223,0x89918a)
 print(.288,1.635,.315,2.476,-.211,(c,W,H)=>{
   c.fillStyle='#819491';c.fillRect(0,0,W,H)
   c.beginPath();c.arc(W*.5,H*.308,W*.355,0,Math.PI*2);c.fillStyle='#bab39e';c.fill()
   c.fillStyle='#8f3724';c.font='bold '+W*.255+'px Helvetica';c.fillText('優品',W*.5,H*.245);c.fillText('360°',W*.49,H*.391)
  })
 for(let z of [2.789,4.732,6.543])box(z-.052,z+.052,.183,2.604,-1.87,.126,0x453c37)
 for(let j=0;j<30;j++)box(2.812,4.685,.187+j*.076,.239+j*.076,-.284,-.108,j%5===0?0x434540:0x494947)
 wall(2.803,4.693,.182,2.561,-.257,0x373737)
 stock(4.837,6.503,-.53,.236,5)
 stock(1.841,2.727,-1.111,.243,4)
 frame(4.791,6.538,2.596,1,iron)
 frame(.165,1.765,2.569,1,iron)
 spot(.137,6.518,2.583,5,0xd3d1c3)
 for(let x of [1.11,2.895,4.606,5.984])box(x-.085,x+.085,3.657,3.719,.315,.379,0x9aaaa2)
 box(6.682,7.502,.173,1.779,.022,.177,0x8a6f28)
 for(let i=0;i<6;i++)wall(6.851,7.394,.487+i*.18,.55+i*.18,.199,i%2?0x784528:0x453d31)
 // Rebuild the open corridor just east of the restaurant, which was previously filled with cloned goods.
 room(7.614,14.44,2.731,3.36,0x493525,0x302b27,0x755431)
 // West end of portal, beside 360. Shallow zone above the basement flight, not a second shopfront.
 box(7.68,7.94,.158,2.78,-3.339,.128,0x594631)
 box(7.94,11.74,.01,.741,-3.312,-3.151,0x1e1916)
 box(8.102,11.796,.045,.621,-2.852,-2.442,0x251e19)
 box(11.759,12.521,.13,2.849,-2.544,-.131,0xb88c3b)
 for(let i=0;i<6;i++){
  const z=-.321-i*.394
  for(let x of [7.974,11.641]){
   let y=1.153-.136*i
   box(x-.023,x+.023,.177,y,z-.062,z+.014,0x705e49)
   box(x-.031,x+.031,y,y+.054,z-.386,z+.014,0x94704c)
  }
  box(8.012,11.543,.157,.248-.012*i,z-.067,z+.063,i<2?0x645e4f:0x30291f)
 }
 for(let j=0;j<3;j++){
  const x=8.641+j*.962
  box(x-.453,x+.453,2.345,2.427,-2.174,-1.092,0x5e432c)
  box(x-.405,x+.413,2.311,2.344,-2.119,-1.141,0xc3ac7d)
 }
 // Illuminated directory faces the street, not a photograph of the interior.
 box(8.134,9.731,.763,2.339,-1.197,-1.067,0x332e29)
 print(8.211,9.667,.829,2.271,-1.024,(c,W,H)=>{
  const a=c.createLinearGradient(0,0,W,H)
  a.addColorStop(0,'#b2be9f');a.addColorStop(.46,'#bec7a6');a.addColorStop(1,'#829480')
  c.fillStyle=a;c.fillRect(0,0,W,H)
  c.fillStyle='#213634';c.fillRect(.73*W,0,.018*W,H);c.fillRect(0,.269*H,W,.018*H)
  c.fillStyle='#b94034';c.fillRect(W*.043,H*.127,W*.357,H*.055)
  c.fillStyle='#647a65';c.fillRect(W*.767,H*.341,W*.211,H*.078)
  for(let k=0;k<13;k++){
   c.fillStyle=k%5?'#5c6658':'#907143'
   c.fillRect(.062*W,(.334+.047*k)*H,W*(.276+((k*13)%9)*.044),.011*H)
  }
 })
 box(9.996,11.874,1.443,2.174,-2.341,-2.128,0x45231a)
 print(10.032,11.826,1.483,2.133,-2.112,(c,W,H)=>{
  c.fillStyle='#9f151c';c.fillRect(0,0,W,H);c.fillStyle='#efbf44';c.font='bold '+H*.47+'px "PingFang HK"'
  c.fillText('惠康',W*.503,H*.347,W*.542);c.fillStyle='#eee4c8';c.font='bold '+H*.234+'px Helvetica';c.fillText('wellcome',W*.511,H*.743,W*.698)
 })
 box(12.662,14.276,.283,2.621,-2.213,-2.123,0x2e2a22)
 for(let i=0;i<10;i++){
  let x=12.792+i*.15
  box(x,x+.027,.349,2.546,-2.111,-1.94,0x5e4a2b)
 }
 // Wheeled delivery cage and nested baskets have open sides.
 for(let x of [10.079,10.748,12.813,13.69]){
  box(x-.049,x+.049,.164,.275,-.357,-.234,0x242321)
  box(x-.027,x+.027,.238,1.51,-.349,-.318,0x8a8271)
 }
 for(let [x,X,h]of [[10.07,10.762,1.427],[12.801,13.706,1.251]]){
  box(x,X,.283,.336,-1.036,-.192,0x615e56)
  box(x,X,h,h+.056,-.354,-.316,0x8b775b)
  for(let j=0;j<5;j++){
   let u=x+.014+j*.158,y=.351+j*.111
   box(x,X,y,y+.019,-.336,-.307,0x817a68)
   box(u,u+.019,.331,h,-.323,-.298,0x605d50)
  }
 }
 for(let i=0;i<8;i++){
  let x=12.94+.003*i,y=.337+i*.057
  box(x,x+.557,y,y+.116,-.836,-.384,0x585842)
  box(x-.019,x+.584,y+.112,y+.148,-.848,-.362,0x8a896b)
 }
 for(let i=0;i<4;i++){
  let x=10.112+.126*i,y=.338+.154*i
  box(x,10.683,y,y+.149,-.817,-.351,[0x907359,0x825137,0xa4814d,0x918370][i])
  box(x+.044,x+.115,y+.014,y+.098,-.347,-.319,0xae8e6e)
 }
 spot(9.4,14.397,2.657,3)

 fascia(14.587,28.697,2.501,3.728,.236,'#213033','#9aab9c','凱 旋 餐 室')
 for(let x of [14.74,20.82,24.876,28.264]){
  box(x-.231,x+.233,2.843,3.328,.271,.441,0x4b4b47)
  box(x-.197,x+.201,2.897,3.281,.427,.453,0x252426)
 }

 finish()
}
