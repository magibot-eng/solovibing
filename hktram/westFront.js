// Johnston Road north side between the western end of Shiu Fung and Thomson Road.
// Map from Lands Department. See westFront.md. Positions are metre-scale HK1980 offsets.
import {shopGlass} from './east.js'
export function maskWestFront(T,g,id){
 const large=id?.startsWith('B3564115346')
 if(!large&&!id?.startsWith('B3566815324'))return false
 const idx=g.index,p=g.attributes.position,keep=[]
 if(!idx)return false
 for(let i=0;i<idx.count;i+=3){
  const tri=[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]
  const cut=tri.every(k=>{
   let X=p.getX(k)+(large?12.69:3.82),Z=p.getZ(k)+(large?23.57:19.17)
   const x=large?(-.834851*X-.550476*Z):(-.99546*X-.09528*Z)
   const y=p.getY(k),z=large?.550476*X-.834851*Z:.09528*X-.99546*Z
   // Retain the 17 cm jambs. Only the rectangular back of the entrance
   // in the Lands mesh is removed so the actual stair can continue in depth.
   if(!large&&x>4.88&&x<5.91&&z>.158&&z<.19&&y<2.84)return true
   if(Math.abs(z)>.061||x<-.04)return false
   if(large)return x<=18.91&&y<2.36||x>=21.66&&x<30.12&&y<2.74||x>=33.88&&x<38.91&&y<3.42
   return y<=2.43&&(x<4.96||x>5.82&&x<9.19)
  })&&tri.some(k=>p.getY(k)<.15)
  if(!cut)keep.push(...tri)
 }
 if(keep.length===0||keep.length===idx.count)return false
 g.setIndex(keep);return true
}
export function buildWestFront(T,site){
 const group=new T.Group();group.name='Nam Shing and Fook Lam Moon';site.add(group)
 let seed=712,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const P=[],I=[],C=[],U=[],rgb=new T.Color(),cube=new T.BoxGeometry(),bottle=new T.CylinderGeometry(.5,.5,1,7)
 let ox,oz,u,v,L
 function axis(x,z,X,Z){ox=x;oz=z;L=Math.hypot(X-x,Z-z);u=(X-x)/L;v=(Z-z)/L}
 function b(x,y,z,w,h,d,c,k=0,g=cube){
  const p=g.attributes.position,n=g.attributes.normal,start=P.length/3
  rgb.set(c)
  for(let j=0;j<p.count;j++){
   const X=x+p.getX(j)*w,Z=z+p.getZ(j)*d,Y=y+p.getY(j)*h
   P.push(ox+X*u-Z*v,Y,oz+X*v+Z*u)
   U.push((X+.74*Z)*.316,(Y+.38*Z)*.316)
   const a=(.83-.17*n.getZ(j)+.113*n.getY(j)+.12*n.getX(j))*(1+p.getY(j)*k)
   C.push(rgb.r*a,rgb.g*a,rgb.b*a)
  }
  for(let k of g.index.array)I.push(start+k)
 }
 function mat(w,h,f,opts={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h)
  const m=new T.CanvasTexture(c);m.anisotropy=6;m.colorSpace=T.SRGBColorSpace
  return new T.MeshBasicMaterial({map:m,...opts})
 }
 function panel(x,y,z,w,h,m,flat=false){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),m)
  o.position.set(ox+x*u-z*v,y,oz+x*v+z*u);o.rotation.order='YXZ'
  o.rotation.y=(flat?0:Math.PI)-Math.atan2(v,u)
  if(flat)o.rotation.x=-Math.PI/2
  group.add(o)
 }
 const light=mat(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  for(let [a,t] of [[0,.56],[.29,.277],[.74,.05],[1,0]])g.addColorStop(a,'rgba(255,199,141,'+t+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 },{transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const shade=light.clone();shade.blending=T.NormalBlending;shade.color.setHex(0x0c0c0d)
 const glass=shopGlass(T),brass=0xb39457,stone=0x968b82,ink=0x222123,steel=0x57534e,bulb=0xffe9bc
 function border(x,y,z,w,h,t,c,d=t){
  for(let k of [-1,1]){
   b(x+k*w/2,y,z,t,h+t,d,c);b(x,y+k*h/2,z,w,t,d,c)
  }
 }
 function plate(x,y,z,w,h,bg,fg,word,sub='',font='bold 103px Helvetica'){
  const m=mat(Math.min(1200,Math.max(256,Math.round(w/h*155))),156,(ctx,W,H)=>{
   ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillStyle=fg;ctx.shadowColor=fg;ctx.shadowBlur=3;ctx.font=font
   ctx.fillText(word,W/2,sub?56:81,.92*W)
   if(sub){ctx.font='bold 38px Helvetica';ctx.fillText(sub,W/2,124,W*.9)}
  })
  b(x,y,z,w+.05,h+.061,.116,ink)
  panel(x,y,z-.072,w,h,m)
 }
 function room(start,end,h,depth,c,post){
  const x=(start+end)/2,w=end-start
  b(x,.142,depth/2,w,.043,depth+.1,0x544638)
  b(x,h-.027,depth/2,w,.086,depth+.1,c)
  b(x,h/2,depth,w,h,.128,c,.82)
  for(let a of [start+.05,end-.05])b(a,h/2,depth/2,.112,h,depth,c,.65)
  border(x,h/2,-.034,w,h,.058,post,.142)
  const n=Math.ceil(w/1.55)
  for(let k=1;k<n;k++)b(start+k*w/n,h/2,-.057,.042,h,.117,post)
  for(let j=0;j<n;j++){
   let X=start+(j+.5)*w/n
   b(X,h-.094,.686,.25,.041,.142,bulb)
   b(X,.752,depth-.631,w/n,1.108,.69,0x423529,.41)
   b(X,1.349,depth-.631,w/n,.072,.834,0x9d7d52)
   b(X,1.82,depth-.124,w/n*.66,.471,.067,0x372723)
  }
  panel(x,h/2,.031,w-.082,h-.172,glass)
  panel(x,.156,-.547,w+.671,3.135,light,true)
  panel(x,.172,.57,w,1.45,shade,true)
 }
 // Local variation must not perturb the rest of the scene's seeded sequence.
 const sample=(x,y)=>{const a=Math.sin(127.33*x+83.341*y)*41657.123;return a-Math.floor(a)}
 function hvac(x,y,z){
  const f=sample(x,y),w=.641+f*.208,h=.368+.137*sample(y,x)
  const shell=[0x998f7d,0x787574,0x908f88,0x726761][f*4|0]
  b(x,y,z,w,h,.442,shell,.29)
  const g=w*(f>.5?.68:.84),cx=x+(w-g)*.33
  b(cx,y,z-.229,g,h*.82,.025,0x212226)
  for(let j=0;j<7;j++)b(cx,y+(j-3)*h*.11,z-.245,g,.018,.033,shell)
  if(f>.5){
   b(x-w*.365,y+.052,z-.233,.102,.037,.025,0x34445a)
   b(cx-.124,y,z-.25,.012,h*.765,.021,steel)
   b(cx+.124,y,z-.25,.012,h*.765,.021,steel)
  }
  for(let k of [-1,1]){
   b(x+k*w*.356,y-h*.5-.027,z+.014,.044,.054,.594,steel)
   b(x+k*w*.356,y-h*.5-.103,z+.271,.044,.236,.045,0x322f2c)
  }
  b(x-w*.511,y-h*.32,z+.113,.04,.048,.313,0xb0a798)
  b(x,y-h*.5-.052,z+.238,w+.11,.064,.081,0x29282a)
 }
 // Nam Shing Building. Street plane is inset from the fascia at No. 49.
 axis(-3.82,-19.17,-12.91,-20.04)
 room(.015,4.893,2.38,2.466,0xd3b482,steel)
 room(5.91,9.104,2.362,2.412,0x4e4038,ink)
 plate(3.449,3.071,-.218,2.633,1.275,'#bcae9f','#b92124','中原地產','','bold 87px "PingFang HK"')
 plate(1.105,3.071,-.211,1.972,1.275,'#afa69c','#921b1c','CENTALINE PROPERTY','','bold 44px Helvetica')
 b(2.46,2.537,-.313,4.62,.027,.034,0xbb2726)
 for(let i of [.21,4.681]){
  b(i,1.262,-.053,.309,2.335,.356,0xb2a497)
  b(i,.22,-.08,.349,.186,.416,ink)
 }
 for(let i of [1.44,2.74])b(i,1.254,-.015,.028,2.162,.041,steel)
 b(2.426,1.924,-.02,4.32,.142,.064,0x423739)
 b(2.47,1.282,.46,4.31,1.928,.113,0x3e3836)
 for(let j=0;j<3;j++)for(let k=0;k<9;k++){
  const x=.642+.46*k,y=.619+j*.489
  b(x,y,.374,.431,.407,.048,0xdacdb3)
  b(x,y+.036,.345,.375,.212,.036,[0x61696d,0x8c7056,0x7b8784][rand()*3|0])
  b(x,y-.108,.343,.283,.027,.031,0x92272a)
 }
 // Stair at 49. The survey entrance is 0.97 m wide. The west shop has a
 // dark bronze shopfront with glass display cases per the Lands texture.
 b(5.396,.135,.31,.975,.087,.862,0x726653)
 b(5.396,.157,-.115,.979,.043,.032,0xc3aa89)
 b(5.396,1.393,2.727,.985,2.802,.11,0x1b191b)
 b(5.396,2.748,1.387,.979,.136,2.742,0x70563b)
 for(let k of [-1,1]){
  const q=5.396+k*.476
  b(q,1.41,1.45,.059,2.732,2.61,k===1?0x69513f:0x89795f,.71)
  b(q,1.483,-.085,.092,2.733,.224,0xa0886e,.34)
  b(q,.245,-.098,.103,.232,.241,ink)
  b(q-k*.038,.337,.424,.037,.332,.631,0x37302b)
  b(q-k*.036,2.37,.478,.029,.045,.877,brass)
 }
 for(let n=0;n<10;n++){
  let z=.637+n*.203,h=.184+n*.179
  b(5.396,h+.087,z,.921,.177,.209,0x4a433e,.26)
  b(5.396,h+.175,z,.925,.032,.221,0x907a60)
  b(5.396,h+.172,z-.106,.919,.025,.024,0xc9b094)
 }
 b(5.396,2.671,.34,.573,.036,.192,bulb)
 b(5.396,2.594,-.109,.865,.066,.076,0xffd99d)
 b(5.396,2.782,-.095,.961,.284,.181,0xa49483,.31)
 panel(5.396,2.547,-.164,1.061,.742,light)
 panel(5.396,.159,-.436,1.63,1.47,light,true)
 b(4.984,1.301,.158,.096,.302,.148,0x312f2b)
 b(4.984,1.344,.079,.071,.072,.013,0xb2a88a)
 b(4.984,1.228,.079,.035,.018,.014,0x80b999)
 // The rail follows the stair pitch, independent of the photographed jamb.
 const rail=new T.BoxGeometry(1,1,1)
 rail.scale(.031,.039,2.347).rotateX(-Math.atan2(.179,.203))
 b(5.785,1.818,1.466,1,1,1,0xb19772,0,rail)
 for(let i of [0,3,7])b(5.833,1.107+i*.179,.66+i*.203,.111,.026,.029,steel)
 b(5.785,.604,.589,.04,.873,.061,0x4f3e35)
 b(5.785,.291,.589,.064,.227,.083,0x272625)
 // Warm spill line, recessed shelf cases and a separate glazed swing door.
 b(7.51,2.268,.087,3.116,.097,.378,0x3c3029)
 b(7.51,2.209,.116,2.804,.021,.068,0xf8dfb3)
 for(let x of [6.611,7.599,8.47]){
  const tone=sample(x,1)
  b(x,1.317,.993,.867,1.828,.133,0x483a33,.61)
  for(let k=0;k<5;k++)rand()
  for(let j=0;j<3;j++){
   const y=.568+j*.467
   b(x,y,.786,.835,.051,.428,0xa38b71)
   b(x,y+.394,.857,.731,.018,.061,tone>.53?0xd7b792:0xb49f84)
   for(let k=0;k<3;k++){
    const h=.096+sample(x+k,j)*.166
    b(x+(k-1)*.245,y+h/2+.038,.738,.186,h,.211,[0x796457,0xab856b,0x494349,0xc3a788][sample(k+x,j+x)*4|0],.53)
   }
  }
  panel(x,1.186,.56,.938,1.737,light)
 }
 for(let k of [6.044,6.716,8.988])b(k,1.197,-.065,.052,2.157,.132,0x302822)
 b(6.606,1.172,-.163,.027,.428,.046,brass)
 // Upper floors of Nam Shing step out 2.42 m at the eastern bay.
 for(let [x,w,z] of [[2.374,4.843,-2.421],[6.95,4.319,-.067]]){
  b(x,10.58,z,w,11.821,.118,0x776c5d,-.31)
  for(let j=0;j<4;j++){
   const y=6.013+j*3.052
   b(x,y,z-.131,w-.48,1.738,.116,0x25292b)
   for(let i=0;i<5;i++){
    const X=x+(i-2)*(w-.524)/5
    const a=sample(X,y),warm=rand()<.166,span=(w-.584)/5-.034
    const col=warm?(a>.6?0x987653:0x856343):[0x21272b,0x384047,0x212733,0x373536][a*4|0]
    b(X,y,z-.21,span,1.593,.08,col,.21+.83*sample(y,X))
    b(X,y+.632,z-.253,span,.354,.036,a>.6?0x343637:0x202831)
    if(a>.53){
     const drop=.17+sample(y*3,X)*.807
     b(X,y+.39-drop/2,z-.26,span-.022,drop,.033,warm?0xc19a70:0x545153,.31)
     b(X,y+.39-drop,z-.28,span,.023,.023,0x373230)
     for(let j=.06;j<drop;j+=.082)b(X,y+.39-j,z-.28,span-.028,.013,.011,warm?0xa18668:0x454244)
    }else if(a<.266){
     b(X-.126,y-.186,z-.254,.028,1.206,.038,0x756d62)
     b(X+.202,y-.186,z-.255,.023,1.208,.037,0x353437)
    }
    b(X,y+.414,z-.265,(w-.5)/5,.041,.052,steel)
   }
   b(x,y-.905,z-.195,w,.171,.433,stone)
   b(x,y-.992,z-.197,w,.045,.451,0x3a342f)
   const offsets=(x<3?[[-1.368,.948],[.474],[],[-.881,1.425]]:[[1.415],[-.718],[-1.386,1.354],[.736]])[j]
   for(const off of offsets)hvac(x+off,y-.541,z-.51)
   if(j<3)b(x+w*.471,y+.668,z-.256,.055,3.063,.068,0x766d63)
  }
 }
 // Projecting tiled upper wall. Four broad and one narrow bay are visible in photograph 135.
 axis(-12.69,-23.57,-45.13,-44.96)
 const tile=mat(384,384,c=>{
  c.fillStyle='#faf6f0';c.fillRect(0,0,384,384)
  for(let k=0;k<1200;k++){
   c.fillStyle='rgba(27,22,21,'+rand()*.13+')'
   c.fillRect((k%24)*16,Math.floor(k/24)*8,16,8)
  }
  c.fillStyle='#33231e66'
  for(let i=0;i<384;i+=8){c.fillRect(0,i,384,1);if(i%16===0)c.fillRect(i,0,1,384)}
 },{vertexColors:true})
 const crest=mat(512,512,(c,w,h)=>{
  c.lineWidth=31;c.strokeStyle='#4b3820';c.beginPath();c.arc(256,256,232,0,Math.PI*2);c.stroke()
  c.lineWidth=23;c.strokeStyle='#c8a059';c.stroke()
  c.fillStyle='#c4a05e';c.shadowBlur=5;c.shadowColor='#161013';c.font='bold 370px "Songti TC"';c.textAlign='center';c.textBaseline='middle';c.fillText('福',256,257,344)
 },{alphaTest:.43})
 function arches(x,w,h,arch){
  const N=w<2?2:6
  b(x,h,-.183,w,1.581,.151,0xbaa27c,.566)
  border(x,h,-.275,w,1.612,.072,0x6c5040,.118)
  for(let k=0;k<N;k++){
   const X=x+w*((k+.5)/N-.5)
   const t=sample(X,h),tone=sample(x,h)
   b(X,h-.149,-.278,w/N-.038,1.206,.032,t<.11?0xba9a74:tone<.3?0xc2a886:0xe4c193,.21+t*.57)
   b(X,h-.744,-.304,w/N-.035,.05,.026,0x907054)
   if(t>.61)b(X,h-.137,-.302,.027,.964,.017,0xc5a479)
   b(X,h+.565,-.282,w/N-.034,.342,.037,0xe9d5b4)
  }
  b(x,h+.316,-.311,w,.059,.047,0x7b5b46)
  if(arch){
   for(let i=0;i<21;i++){
    let t=(i-10)/10
    b(x+t*w*.477,h+.787-t*t*.229,-.323,w/20,.084,.107,0x856749)
   }
   b(x,h+.642,-.352,.203,.202,.058,brass,0,bottle)
  }else for(let j=0;j<N;j++)for(let s of [-1,1])for(let n=0;n<6;n++)
   b(x+w*((j+.5)/N-.5)+(n-2.5)*s*w/N/6,h+.565+(n-2.5)*.064,-.324,w/N*.204,.046,.051,0x7c634c)
 }
 b(19.435,9.368,-.071,38.85,10.358,.127,0x786358,-.512)
 b(19.43,14.643,-.027,38.96,.142,.317,0x453638)
 b(19.436,3.613,-1.135,38.81,.845,2.211,0x53453d,-.317)
 for(let i=0;i<27;i++){
  let x=.562+i*1.452
  b(x,4.163,-1.863,.331,.299,.214,ink)
  b(x,4.231,-1.728,.256,.117,.081,0xffe4b7)
  b(x,3.186,-1.043,.202,.051,.173,0xfbe8c9)
  if(i%2===0){
   const wash=light.clone();wash.opacity=.49+.51*sample(x,3)
   panel(x,5.348,-.396,3.98+sample(22,x),5.72+sample(x,1)*2.12,wash)
  }
 }
 b(19.436,3.985,-2.241,38.85,.055,.046,0xab9177)
 for(let x of [7.047,10.524,19.38,26.07,30.648])b(x,10.13,-.142,.126,7.649,.149,0x825e4d)
 for(let [x,w] of [[9.487,3.791],[14.68,3.995],[17.96,1.144],[21.409,3.824],[26.891,3.948]]){
  arches(x,w,11.961,true);arches(x,w,8.46,false)
 }
 for(let x=5.2;x<31;x+=1.11){
  if(x<23.76&&x>8)b(x,5.054,-.191,1.004,1.397,.109,sample(11,x)>.36?0xb09f81:0x938268,.37+.58*sample(x,8))
  else{
   b(x,5.054,-.169,1.013,1.413,.091,0x4a4137)
   for(let j=0;j<16;j++)b(x,4.443+j*.081, -.238,1.008,.031,.059,0x927e69)
  }
 }
 panel(3.944,10.438,-.264,3.229,3.229,crest)
 for(let k=0;k<3;k++)plate(1.664,10.904-.792*k,-.238,.674,.658,'#8a6d5b','#ebc978',['福','臨','門'][k])
 // Frontages and deep doorways under the canopy.
 for(let [a,e,h,c] of [[.05,8.69,2.294,0xbc875a],[8.77,13.84,2.294,0xa4865a],[14.55,18.845,2.294,0x926344],[21.72,30.032,2.682,0x674630],[33.99,38.793,2.982,0x55312e]])room(a,e,h,2.676,c,ink)
 plate(4.421,2.748,-.338,8.296,.767,'#6c5038','#ddba74','福 臨 門 酒 家','FOOK LAM MOON','bold 73px "PingFang HK"')
 plate(11.269,2.683,-.419,5.041,.686,'#bbd2c9','#146555','波 士 冰 室')
 plate(25.935,2.897,-.518,8.328,.485,'#32201c','#ffe1ab','THE COFFEE ACADEMÏCS')
 plate(31.975,2.921,-.433,3.70,.509,'#c1b598','#1f1919','永 光 眼 鏡 公 司','WING KWONG OPTICAL CO.','bold 74px "PingFang HK"')
 plate(36.451,2.945,-.298,4.712,.539,'#141622','#da6361','Winebeast')
 // Double entrance in the recess between storefronts.
 b(20.16,1.447,.083,2.063,2.822,.107,0x252321)
 for(let x of [19.67,20.65]){
  b(x,1.326,-.093,.912,2.343,.064,0x48392b,-.71)
  border(x,1.326,-.124,.947,2.428,.062,steel)
  b(x,2.321,-.139,.745,.064,.04,bulb)
  b(x,1.21,-.142,.036,.605,.069,brass)
 }
 panel(20.165,1.422,-.181,1.883,2.45,glass)
 for(let x of [1.36,5.869,12.197,23.62,27.3,36.25]){
  for(let y of [.636,1.061,1.53]){
   b(x,y,.651,1.556,.044,.644,brass)
   for(let j=0;j<6;j++){
    const X=x-.617+j*.236
    b(X,y+.158,.583,.149,.263,.153,x<6?0xe1cea9:0x344535,-.577,bottle)
    b(X,y+.323,.583,.061,.094,.065,0xa86335,0,bottle)
    b(X,y+.134,.512,.116,.114,.029,j%2?0x9c3827:0xe8cc8e)
   }
  }
  for(let k of [-1,1])b(x+.735*k,.999,.692,.043,1.914,.046,brass)
 }
 // Perspective-dependent view into the cafe window and the arched upper bays.
 for(let x of [22.36,24.541,26.781,29.236]){
  b(x,1.347,.714,.018,1.37,.018,steel)
  b(x,1.768,.689,.361,.163,.374,0x57352b)
  b(x,1.674,.685,.231,.051,.241,bulb)
  panel(x,1.641,.383,.981,1.087,light)
 }
 for(let x of [3.462,15.021,17.47,22.452,28.551,34.912]){
  b(x,.817,1.669,.861,.06,.625,0x976543)
  b(x,.504,1.669,.058,.622,.068,steel)
  for(let k of [-1,1])b(x+k*.483,.445,1.667,.27,.514,.421,0x654638)
 }
 // The separate western return is visible in the 2021 street view.
 axis(-45.13,-44.96,-44.59,-52.91)
 b(3.885,9.238,-.064,7.95,10.237,.089,0x9c8169,.3)
 panel(3.637,10.06,-.133,4.65,4.65,crest)
 for(let k=0;k<3;k++)plate(1.063,9.17-.766*k,-.139,.674,.623,'#936e51','#452c1c',['福','臨','門'][k])
 b(3.831,3.57,-.536,7.879,.223,1.14,steel)
 for(let x of [1.21,3.47,6.33]){
   b(x,3.766,-.77,.256,.189,.343,ink)
   b(x,3.811,-.587,.223,.061,.107,bulb)
 }
 tile.map.wrapS=tile.map.wrapT=T.RepeatWrapping
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(P,3));geometry.setAttribute('color',new T.Float32BufferAttribute(C,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(U,2));geometry.setIndex(I)
 group.add(new T.Mesh(geometry,tile));return group
}
