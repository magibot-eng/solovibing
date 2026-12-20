import {shopGlass,shopFinish} from './east.js'
// Main street face of B356741526602063C0. See photos.md and lands.md.
const ux=.86536733,uz=.50113809
export function maskFive(T,g){
 const p=g.attributes.position,idx=g.index
 if(!idx||!p)return
 const corners=[[.64,.09,.72],[.64,3.24,.72],[19.36,3.24,.86],[19.36,.09,1]]
 const hit=[],keep=[]
 for(let i=0;i<idx.count;i+=3){
  let tri=[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]
  let matches=tri.map(j=>{
   const X=p.getX(j)+1.48,Z=p.getZ(j)-11.64
   return corners.findIndex(([x,y,z])=>Math.hypot(X*ux+Z*uz-x,p.getY(j)-y,Z*ux-X*uz-z)<.096)
  }).sort().join('')
  const side=tri.every(j=>{
   const X=p.getX(j)+1.48,Z=p.getZ(j)-11.64,x=X*ux+Z*uz,z=Z*ux-X*uz
   return x>.5&&x<.67&&z>.69&&z<6.23&&p.getY(j)<3.3
  })
  if(matches==='013'||matches==='123'||side)hit.push(i)
  else keep.push(...tri)
 }
 if(hit.length===4)g.setIndex(keep)
 return hit.length===4
}
export function buildFive(T,site){
 const group=new T.Group()
 group.name='Johnston Road · J Senses arcade'
 group.position.set(-1.48,0,11.64);group.rotation.y=-Math.atan2(uz,ux)
 site.add(group)
 let seed=7114,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const cubes=new T.BoxGeometry(),cones=new T.CylinderGeometry(.13,.26,1,12)
 const pos=[],col=[],idx=[],C=new T.Color()
 const steel=0x494248,iron=0x282428,red=0xa02419,wood=0xbb784b,dark=0x211d1f,cream=0xd2bb97,lamp=0xffedba
 function B(x,y,z,w,h,d,c,fade=0,g=cubes){
  if(g===cubes&&y<6.56)return
  let offset=pos.length/3
  C.set(c)
  for(let i=0;i<g.attributes.position.count;i++){
   const p=g.attributes.position,n=g.attributes.normal
   pos.push(x+w*p.getX(i),y+h*p.getY(i),z+d*p.getZ(i))
   const l=(.76+.18*n.getY(i)-.24*n.getZ(i)+.12*n.getX(i))*(1+fade*p.getY(i))
   col.push(C.r*l,C.g*l,C.b*l)
  }
  for(let i of g.index.array)idx.push(offset+i)
 }
 function canvas(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h
  return c.getContext('2d')
 }
 function texture(ctx){
  const map=new T.CanvasTexture(ctx.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return map
 }
 const ctx=canvas(128,128),a=ctx.createRadialGradient(64,64,0,64,64,64)
 for(let [r,l] of [[0,1],[.24,.51],[.63,.12],[1,0]])a.addColorStop(r,'rgba(255,255,255,'+l+')')
 ctx.fillStyle=a;ctx.fillRect(0,0,128,128)
 const glow=texture(ctx),layers={}
 function panel(x,y,z,w,h,m,flat=false){
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m)
  mesh.position.set(x,y,z);if(flat)mesh.rotation.x=-Math.PI/2;else mesh.rotation.y=Math.PI
  group.add(mesh)
 }
 function wash(x,y,z,w,h,color,opacity,flat=false,shade=false){
  const k=[color,opacity,shade].join()
  const m=layers[k]??=new T.MeshBasicMaterial({map:glow,transparent:true,color,opacity,blending:shade?T.NormalBlending:T.AdditiveBlending,depthWrite:false})
  panel(x,y,z,w,h,m,flat)
 }
 function label(x,y,z,w,h,bg,fg,words,font,scale){
  let g=canvas(1024,192)
  if(words!=='FIVE GUYS'){g.fillStyle=bg;g.fillRect(0,0,1024,192)}
  g.fillStyle=fg;g.shadowColor=fg;g.shadowBlur=words==='FIVE GUYS'?3:7;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(words,512,106,1024*scale)
  panel(x,y,z,w,h,new T.MeshBasicMaterial({map:texture(g),transparent:true,depthWrite:false}))
 }
 // The measured red fascia spans 19.36m and carries one centred wordmark.
 B(9.68,3.9,-.045,19.39,1.323,.11,red,.47)
 for(let y of [3.24,4.56])B(9.68,y,-.093,19.39,.049,.128,0x641715)
 label(9.68,3.9,-.145,6.91,1.17,'#a02419','#e0d4b9','FIVE GUYS','900 149px "Arial Black",Helvetica,sans-serif',.81)
 wash(9.68,3.86,-.163,9,2.54,0xffb248,.061)
 for(let i=1;i<19;i+=2.2){
  B(i,3.199,.29,.57,.049,.143,lamp)
  wash(i,3.194,.26,2.5,1.37,0xffd182,.123)
 }
 // Physical recessed dining room behind mullions. The two original window triangles alone are removed.
 B(10,.147,3.71,18.86,.038,6.05,0x644a42)
 B(10,3.25,3.63,18.85,.08,6.14,0xb18b61)
 B(10,1.64,6.62,18.84,3.22,.2,0xa67a57,.51)
 for(let x of [19.31]){
  B(x,1.59,3.66,.118,3.2,5.95,0xb2947e,.91)
  const t=x<2?1:-1
  for(let k=0;k<21;k++)for(let j=0;j<3;j++)B(x+t*.075,1.015+j*.211,1.12+.211*k,.015,.209,.209,(j+k)%2?red:cream)
  for(let j=0;j<3;j++){
   B(x+t*.074,2.068,1.88+j*1.64,.064,.84,1.325,iron)
   B(x+t*.117,2.068,1.88+j*1.64,.036,.784,1.232,cream)
   for(let k=-2;k<=2;k++)B(x+t*.14,2.068+k*.096,1.88+j*1.64,.014,.049,.744+rand()*.28,k===2?red:iron)
  }
 }
 for(let j=0;j<29;j++)B(.77+j*.651,.171,3.65,.012,.007,5.96,0x553b34)
 for(let j=0;j<9;j++)B(10,.171,1+j*.652,18.7,.007,.013,0x553b34)
 for(let j=0;j<12;j++){
  let x=1.39+j*1.53
  for(let k of [1.97,4.96])B(x,3.194,k,.132,.021,2.12,lamp)
  const drop=[0,.073,-.022,.024,0,-.03,.078,.04,-.02,.055,0,.038][j]
  B(x,2.797-drop/2,2.185,.022,.795+drop,.022,steel)
  B(x,2.38-drop,2.185,1,.197,1,j%2?red:cream,0,cones)
  B(x,2.272-drop,2.185,.408,.036,.404,0xfff5c5)
  if(j%2===0)wash(x,2.28,1.954,2.03,1.19,0xffd69a,.212)
  B(x,1.991,6.448,1.152,.822,.085,0x382c29)
  B(x,1.991,6.39,1.011,.723,.032,j%3?0xe3d3ac:0x9e4030)
  for(let k=-2;k<=2;k++)B(x,2+k*.092,6.366,.7-rand()*.24,.033,.022,0x54423d)
 }
 // red/cream checkerboard tile trim and service counter
 for(let k=0;k<3;k++)for(let i=0;i<88;i++)B(.782+i*.211,1.015+k*.211,6.47,.209,.209,.069,(i+k)%2?red:cream)
 B(6.77,.634,5.272,11,.955,.93,red,.62)
 for(let i=0;i<5;i++){
  const x=12.853+1.21*i
  B(x,1.134,5.88,1.191,1.903,.723,iron)
  B(x,1.113,5.515,1.062,1.335,.067,0x533d38)
  B(x,1.925,5.51,1.131,.33,.07,red)
  for(let j=0;j<4;j++){
   B(x,.454+j*.326,5.341,1.062,.051,.32,steel)
   for(let k=-3;k<=3;k++){
    const X=x+.14*k,Y=.586+j*.326
    B(X,Y,5.322,.118,.203,.118,[0x692720,0x252c28,0x804225,0x363c41][(k+j+i*2+3)%4])
    B(X,Y,5.26,.104,.079,.019,[red,cream,0x846448,0x667d8a][(j+i+2)%4])
    B(X,Y+.116,5.322,.064,.055,.064,cream)
   }
  }
 }
 B(6.77,1.121,5.272,11.22,.113,1.033,cream)
 for(let j=0;j<4;j++){
  let x=2.56+j*2.721
  wash(x,.183,4.72,4.49,1.322,0x170e0d,.97,true,true)
  B(x,1.35,5.16,.44,.36,.17,dark);B(x,1.35,5.06,.39,.299,.025,0x67665d)
  B(x,2.861,5.39,2.61,.606,.109,0x514837)
  B(x,2.861,5.318,2.53,.537,.055,0xffe8af)
  for(let k=0;k<5;k++){
   const X=x-.966+k*.483
   B(X,3.023,5.271,.364,.047,.032,red)
   for(let l=0;l<5;l++)B(X,2.947-.064*l,5.271,.177+.12*Math.abs(Math.sin((k+j*4+1)*(l+2))),.021,.029,0x442a1e)
  }
 }
 for(let i=0;i<8;i++){
  const x=1.68+i*2.314,z=[2.02,2.29,2.31,2.033,2.05,2.49,2.43,2.09][i]
  B(x,.924,z,1.15,.074,.88,wood)
  B(x,.877,z,1.162,.031,.89,iron)
  B(x,.946,z+.429,1.169,.048,.028,steel)
  for(let j=-4;j<=4;j++)B(x,.962,z+j*.088,1.145,.004,.005,0x71452f)
  const tray=x+.218*Math.sin(i*17.13),tz=z+.224*Math.cos(i*4.29)
  B(tray,.971,tz,.545,.018,.161,iron)
  if(i!==1&&i!==6){
   B(tray+.218,1.062,tz,.072,.18,.068,0x9c7b4e)
   B(tray+.218,1.164,tz,.055,.042,.052,cream)
  }
  wash(x,.179,z,3.4,2.17,0x130c0c,.85,true,true)
  B(tray+.05,1.032,tz,.222,.172,.113,steel)
  B(tray+.05,1.062,tz-.064,.187,.124,.023,cream)
  if(i%3!==0){
   B(tray-.142,1.007,tz,.066,.105,.065,red)
   B(tray-.142,1.091,tz,.032,.063,.031,cream)
  }
  B(x,.528,z,.106,.741,.106,steel)
  B(x,.205,z,.594,.087,.523,dark)
  for(let t of [-1,1]){
   if((i===1&&t===1)||(i===6&&t===-1))continue
   const a=x+t*(.788+.065*Math.sin(i*17+t*4)),seatZ=z+.122*Math.sin(5*i+t*1.56)
   B(a,.642,seatZ,.45,.077,.46,i%2?red:wood)
   B(a+t*.194,.932,seatZ,.073,.55,.47,i%2?red:wood)
   B(a+t*.196,1.202,seatZ,.078,.037,.474,0xdb9869)
   for(let q=-1;q<=1;q++)B(a+t*.151,.966,seatZ+q*.117,.015,.29,.043,0x603b2a)
   B(a,.573,seatZ,.461,.052,.456,iron)
   for(let m of [-1,1])for(let n of [-1,1])B(a+m*.171,.416,seatZ+n*.165,.039,.49,.039,iron)
  }
 }
 for(let j of [3.13,8.76,14.5,18.94])B(j,1.655,4.123,.424,3.16,.412,cream,.74)
 for(let j=0;j<=12;j++){
  const x=.645+j*1.556
  B(x,1.65,.71,.059,3.184,.121,steel,.4)
 }
 for(let y of [.302,2.67,3.122])B(10,y,.71,18.71,.072,.142,iron)
 const glass=shopGlass(T)
 panel(10,1.66,.68,18.68,2.981,glass)
 for(let j=0;j<12;j++){
  const X=1.42+j*1.556
  if(j%3!==1)B(X,1.251,.682,1.534,.037,.019,0xbab1a1)
  if(j===0||j===7){
   B(X,1.581,.653,.274,.378,.036,j===0?red:iron)
   for(let m=0;m<4;m++)B(X,1.706-m*.075,.627,.199,.027,.008,cream)
  }
  wash(X,.161,.614,2.13,.725,0x0e0c0b,.63,true,true)
 }
 for(let x of [3.6,9.6,15.8]){
  wash(x,.153,-.008,9.47,5.2,0xffbb78,.243,true)
  wash(x,.154,.69,10.04,1.3,0x180e0d,.72,true,true)
 }
 // Cafe Bau paired upper portals and marquee. Spacing inferred from the 2025 oblique reference.
 const warm=0xffe5a5
 function outline(x,y,z,w,h){
  for(let s of [-1,1]){
   B(x+s*w/2,y,z,.066,h,.059,warm)
   B(x,y+s*h/2,z,w+.065,.069,.066,warm)
  }
 }
 for(let x of [6.77,15.14]){
  B(x,5.54,.011,8.25,1.87,.148,0x342d26)
  outline(x,5.538,-.092,8.2,1.842)
  B(x,5.543,-.071,7.88,1.473,.052,0x463931,-.58)
  B(x,5.545,-.102,7.67,1.268,.021,0x302822,-.45)
  for(let i=0;i<87;i++){
   let u=x+(i-43)*.086
   B(u,5.991,-.117,.009,.532,.008,0x735835)
   for(let j=0;j<3;j++)B(u,5.608+.628*rand(),-.133,.023,.031,.021,rand()>.65?0xedc98e:0xbb844c)
  }
  if(x<10)label(x,5.395,-.145,3.81,.732,'#372f2b','#a99579','132px Georgia','J S E N S E S',.77)
  wash(x,5.989,-.169,12.03,1.914,0xffb157,.118)
 }
 for(let x of [4.408,12.149]){
  B(x,8.65,1.94,4.52,4.44,.277,0x201c22)
  for(let i of [-1,0,1])B(x+i*1.39,7.686,1.772,1.334,2.121,.151,0x353030,.65)
  B(x,9.675,1.67,4.286,1.41,.064,0x221715)
  label(x,9.65,1.623,3.4,1.192,'#221715','#ffe1a4','Café BAU','bold 142px Georgia',.95)
  outline(x,8.74,1.61,4.46,4.55)
  for(let j=-1;j<=1;j++){
   B(x+j*1.39,7.71,1.651,1.29,1.81,.037,0x241e1e,-.41)
   B(x+j*1.39,7.089,1.587,.912,.074,.235,0x756154)
   B(x+j*1.39,6.81,1.567,.036,.56,.071,steel)
   B(x+j*1.39+.32,8.323,1.567,.041,.656,.071,steel)
   B(x+j*1.39+.32,7.984,1.567,.109,.067,.076,lamp)
  }
  wash(x,9.67,1.418,5.649,2.1,0xffcf87,.157)
  B(x,7.43,1.415,4.48,.062,.076,0x958070)
  for(let k=-4;k<=4;k++)B(x+k*.492,6.965,1.412,.023,.965,.024,steel)
 }
 for(let i=0;i<181;i++){
  let x=.54+i*.101
  B(x,10.922,1.532,.009,.646,.009,0x9e6c37)
  for(let j=0;j<3;j++)B(x,10.65+.546*rand(),1.51,.034,.048,.035,0xffde9c)
 }
 for(let i=1;i<19;i+=3.4){
  B(i,9.05,1.761,.056,4.50,.084,iron)
  B(i,10.95,2.13,.073,.081,1.18,iron)
 }
 for(let x of [3.817,11.895,16.665]){
  let w=x>15?3.473:4.713
  B(x,12.635,3.409,w,2.767,2.282,0x241e1c)
  outline(x,12.635,2.228,w-.118,2.721)
 }
 B(9.68,11.256,1.681,18.52,.077,.428,iron)
 // The return onto Ship Street is seen in the 2019 SSG view and Tram 174 frame 018.
 B(-.092,3.9,3.056,.24,1.328,6.21,red,.27)
 for(let h of [3.26,4.54])B(-.214,h,3.056,.041,.056,6.21,0x742023)
 for(let i=0;i<29;i++)B(-.218,3.32+.04*i,4.66,.023,.016,2.94,0x83241b)
 function sidePanel(x,y,z,w,h,mat){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),mat)
  o.position.set(x,y,z);o.rotation.y=-Math.PI/2;group.add(o)
 }
 function sideWord(x,y,z,w,h){
   const c=canvas(768,192)
   c.font='900 140px Helvetica';c.textAlign='center';c.fillStyle='#fff3d2';c.shadowBlur=8;c.shadowColor='#fff2b7'
   c.fillText('FIVE GUYS',384,142,723)
   sidePanel(x,y,z,w,h,new T.MeshBasicMaterial({map:texture(c),alphaTest:.12,transparent:true}))
 }
 sideWord(-.243,3.89,1.53,2.94,.737)
 sidePanel(.493,1.66,3.46,5.53,3.08,glass)
 for(let k=0;k<=5;k++)B(.49,1.67,.72+1.09*k,.07,3.14,.059,steel)
 for(let k of [0,1]){
  B(.385,1.72,2.837+.169*k,.072,.92,.048,0xe2d5be)
  B(.448,1.21,1.62+3.19*k,.084,.53,.49,red)
 }
 for(let h of [.27,2.66,3.14])B(.481,h,3.46,.09,.066,5.52,steel)
 B(.31,1.68,.53,.64,3.103,.35,red,.36)
 B(.21,1.68,5.86,.82,3.103,.53,red,.36)
 sideWord(.431,2.219,3.078,2.585,.54)
 for(let k=0;k<4;k++)B(.285,3.172,1.15+k*1.32,.21,.06,.26,lamp)
 for(let floor of [4.65,7.31]){
  B(.72,floor+2.66,4.15,.62,.174,3.93,0x585860)
  B(.72,floor+.067,4.15,.62,.14,3.92,steel)
  B(.407,floor+.12,4.15,.027,.058,3.96,0xa2a3a2)
  for(let k=0;k<7;k++)B(.49,floor+1.391,2.17+k*.625,.076,2.58,.043,0x575666)
  for(let k=0;k<12;k++)B(.455,floor+.29,2.17+k*.312,.042,.54,.034,steel)
  sidePanel(.519,floor+1.4,4.054,3.78,2.46,glass)
 }
 // Side return facing Ship Street. The paired bays and spandrels follow Tram 174 frame 018.
 for(let y of [4.54,7.84,11.27]){
  B(-1.24,y,18.94,.71,.193,25.56,0x5c6569)
  B(-1.57,y-.125,18.94,.06,.075,25.56,0x272930)
  B(-1.58,y+.118,18.94,.095,.024,25.56,0x9ca098)
 }
 for(let j=0;j<9;j++){
  const z=7.62+2.86*j
  const opening=j!==3&&j!==7
  for(let h of [.18,4.72,8.04]){
   let height=h<2?4.29:3.12
   let y=h+height*.5
   B(-1.106,y,z,.131,height,2.79,opening?(h>2?0x202832:0x2a2927):0x535558)
   B(-1.232,y,z-1.39,.29,height,.148,0x5a6065)
   if(!opening)continue
   for(let k of [-1,1]){
    B(-1.243,y,z+k*.73,.035,height-.245,1.12,j%4===1?0x52463e:0x242b30,.71)
    B(-1.292,y,z+k*1.31,.195,height-.05,.042,0xa3a39c)
    B(-1.294,h+.26,z+k*.68,.126,.068,1.27,0x878c8b)
    if((j+h+k)%3<1.28)B(-1.258,h+height-.263,z+k*.68,.038,.057,.946,h<2?0xd5c199:0xb3ae92)
   }
   B(-1.28,y,z,.071,height-.137,.05,0x98918b)
   sidePanel(-1.36,y,z,2.55,height-.156,glass)
   B(-1.365,h+height*.74,z,.035,.042,2.55,0x51565a)
   if(h<2){
    B(-1.505,1.46,z+.14,.04,.48,.041,steel)
    B(-1.505,1.46,z-.14,.04,.48,.041,steel)
    wash(-1.486,.157,z,3.5,4.3,0x8c5b32,.37,true)
    wash(-1.41,.16,z,1.1,3.2,0x100f10,.77,true,true)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx)
 group.add(new T.Mesh(geo,shopFinish(new T.MeshBasicMaterial({vertexColors:true}),1.39,1.53)))
 return group
}
