const line=[[337.1997, -30.6218], [340.937, -29.8718], [341.019, -29.1862], [341.5854, -28.6354], [342.3393, -28.4401], [362.3247, -30.7526], [364.1401, -31.1198], [365.8354, -31.8698], [367.3247, -32.9675], [368.5424, -34.362], [369.4292, -35.9899], [369.9448, -37.7682], [370.062, -39.6149]]
import {carpentry} from './carpentry.js'
export function plaza(T,site){
 const {axis,wall,box,pane,print,finish}=carpentry(T,site,'181 Johnston · curved return')
 function reveal(a,b,door=false){
  for(let x of [a,b])box(x-.031,x+.031,.148,3.852,-.094,.116,0x6e6760)
  pane(a+.028,b-.027,.205,3.766,.082,0x768082)
  for(let y of [.183,3.391,3.729])box(a,b,y,y+.083,-.071,.139,0x514945)
  if(door)box(b-.236,b-.178,1.07,1.686,.112,.201,0xb5a280)
 }
 function poster(x,w,y,Y){
   print(x-w/2,x+w/2,y,Y,-.529,(c,W,H)=>{
    c.fillStyle='#b1aca6';c.fillRect(0,0,W,H);c.fillStyle='#2b2421'
    c.font='normal '+H*.111+'px "Times New Roman",serif'
    for(const [i,k]of ['Run','your','way.'].entries())c.fillText(k,W*.5,H*(.289+i*.145),W*.692)
    c.fillStyle='#9e281d';c.font='italic 900 '+H*.087+'px Helvetica';c.fillText('NB',W*.5,H*.779,W*.351)
   })
 }
 let L=axis(line[4],line[5])
 for(let j=0;j<5;j++){
  const a=j*L/5,b=(j+1)*L/5
  reveal(a,b)
  box(a,b,3.785,4.726,.006,.201,0x7e766c)
  box(a,b,3.825,3.862,.209,.233,0xa79d8c)
  for(let k=0;k<2;k++)box(a+(b-a)*k/2,a+(b-a)*k/2+.027,3.878,4.681,.204,.231,0x413f3a)
 }
 print(.228,7.813,3.936,4.682,.265,(g,W,H)=>{
  const wash=g.createLinearGradient(0,0,W,H)
  wash.addColorStop(0,'#624738');wash.addColorStop(.5,'#8f6a50');wash.addColorStop(1,'#64493a')
  g.fillStyle=wash;g.fillRect(0,0,W,H)
  g.font='italic 900 '+H*.863+'px Helvetica';g.fillStyle='#b8231c';g.shadowColor='#381811';g.shadowOffsetY=4;g.shadowBlur=5
  g.fillText('NB',W*.224,H*.5,W*.174)
  g.font='bold '+H*.611+'px Helvetica';g.fillText('new balance',W*.575,H*.523,W*.518)
 })
 poster(14.069,2.286,.368,3.268)
 for(let i=5;i<line.length-1;i++){
  const a=line[i],b=line[i+1],w=axis(a,b)
  reveal(.003,w)
  box(-.048,w+.047,3.766,4.718,.023,.213,0x847c74)
  box(-.057,w+.056,4.601,4.707,.181,.229,0x9d9185)
  if(i===5||i===9)poster(w*.5,w-.165,.342,3.246)
  if(i===7||i===11)print(.075,w-.075,.416,3.214,-.511,(c,W,H)=>{
   const r=c.createLinearGradient(0,0,W,H);r.addColorStop(0,'#542824');r.addColorStop(.42,'#8d4839');r.addColorStop(1,'#463733')
   c.fillStyle=r;c.fillRect(0,0,W,H)
   for(let j=-8;j<12;j++){
    c.lineWidth=j===2?5:1.28;c.strokeStyle='#ab8860';c.beginPath();c.ellipse(W*.46,H*.451,j*1.62+W*.42,H*.177+.084*j,j*.027+(i===7?.45:-.455),0,6.283);c.stroke()
   }
   c.fillStyle='#ead6be';c.font='italic 900 '+W*.194+'px Helvetica';c.fillText('NB',W*.5,H*.828)
  } )
 }
 for(let i=1;i<4;i++){
  const w=axis(line[i],line[i+1])
  box(-.176,w+.179,.024,4.706,-.567,.148,0x635c53)
  box(.033,w-.023,.227,3.079,.14,.197,0x807d77)
 }
 const cross=axis([333.7983,-28.5163],line[0])
 box(-.076,cross+.095,.157,3.742,-.276,.257,0x3c3530)
 for(let i=0;i<4;i++){
  let a=.075+i*.962
  box(a,a+.917,.282,2.749,.254,.283,0x2b3131)
  box(a+.206,a+.694,.503,1.488,.293,.315,0x4b4037)
  box(a+.071,a+.845,2.46,2.508,.32,.351,0xbcb293)
  pane(a,a+.904,.265,2.793,.363,0x69736b)
 }
 box(-.01,cross+.074,2.899,3.397,.245,.483,0x786a56)
 axis([328.8667,-27.9362],[333.7983,-28.5163])
 for(let i=0;i<5;i++){
  const x=i*.986
  box(x,x+.974,.17,3.164,-.095,.071,0x504a45)
  wall(x+.056,x+.915,.21,2.891,.093,0x6a6966)
  box(x+.102,x+.853,2.316,2.834,.099,.124,0x282a2b)
 }
 axis(line[0],line[1])
 box(-.174,3.966,3.07,3.776,-.171,.553,0x3e3d39)
 box(-.041,3.871,.536,2.94,-1.505,-1.404,0x403f3a)
 for(let i=0;i<3;i++){
  const x=.066+i*1.251
  box(x,x+1.181,.654,2.871,-1.384,-1.339,0x524b43)
  box(x,x+1.172,2.648,2.73,-1.299,-1.236,0x9a7a59)
  box(x+.069,x+.101,1.46,2.386,-1.253,-1.173,0x908577)
  pane(x,x+1.182,.628,2.913,-1.142,0x748587)
 }
 for(let k of [.064,3.788])box(k-.105,k+.105,.161,3.204,.089,.418,0x504336)
 box(1.546,2.209,1.154,2.353,-.879,-.721,0x332e26)
 for(let j=0;j<6;j++)box(1.614,2.152,1.278+j*.169,1.398+j*.169,-.719,-.699,j%2?0x95846c:0x726e61)
 box(-.008,3.852,3.131,3.763,.077,.426,0x5d5147)
 print(.021,3.799,3.163,3.693,.576,(c,W,H)=>{
  c.fillStyle='#706251';c.fillRect(0,0,W,H);c.fillStyle='#f6e4c1';c.shadowBlur=6;c.shadowColor='#bda065'
  c.font='500 '+H*.396+'px Helvetica,"PingFang HK"';c.fillText('TAI YAU PLAZA  大有廣場',W*.5,H*.53,W*.943)
 })
 for(let i=0;i<3;i++){
  box(.05,3.777,.192+i*.116,.228+i*.116,-i*.246+.144,-i*.246+.171,0xb3a58b)
 }
 finish()
}
