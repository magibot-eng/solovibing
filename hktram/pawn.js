import {shopGlass,shopFinish} from './east.js'
// Wo Cheong Pawn Shop, arcade corners from Lands Department model, projected into the V2 frame.
// See photos.md for the paired 2025 courtyard and 2026 side views.
export function buildPawn(T,world){
 const root=new T.Group();root.name='和昌大押';world.add(root)
 const pts=[[21.17,19.73],[26.26,21.62],[30.61,22.92],[35.47,24.25],[41.38,25.04]]
 let seed=902, random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const cube=new T.BoxGeometry(),post=new T.CylinderGeometry(1,1,1,7),ball=new T.SphereGeometry(.5,6,4)
 const positions=[],colors=[],uv=[],wear=[],indices=[],col=new T.Color()
 let ox,oz,u,v,w
 function axis(a,b){[ox,oz]=a;w=Math.hypot(b[0]-ox,b[1]-oz);u=(b[0]-ox)/w;v=(b[1]-oz)/w}
 function shape(g,x,y,z,a,b,c,t,fall=0){
  const p=g.attributes.position,n=g.attributes.normal,i0=positions.length/3;col.set(t)
  for(let i=0;i<p.count;i++){
   let X=x+a*p.getX(i),Y=y+b*p.getY(i),Z=z+c*p.getZ(i)
   let xx=ox+u*X-v*Z,zz=oz+v*X+u*Z; if(ox===35.47&&Z>.4) xx=Math.min(xx,41.38-.58351*(zz-25.04)-.035);positions.push(xx,Y,zz)
   const timber=[0x271818,0x49302a,0x775444,0x3a2520,0x191415,0x483028].includes(t)
   const masonry=[buff,edge,grey,0x827361,0x968475,0x8b5e41,0x805839,0x8b6e57,0xaf7a46,0xc18c55,0xb18b67].includes(t)
   wear.push(masonry?1:timber?2:0)
   uv.push((X+Z*.71)*.37,(Y+.44*Z)*.37)
   let m=(1+fall*p.getY(i))*(.83-.17*n.getZ(i)-.17*n.getX(i)+.12*n.getY(i))
   if(masonry&&Y<.42&&t!==0x8b6e57)m*=.72
   if(masonry&&Y>4&&Math.abs(n.getZ(i))>.5)m*=.96
   if(timber&&n.getY(i)>.3)m*=1.32
   colors.push(col.r*m,col.g*m,col.b*m)
  }
  for(let i of g.index.array)indices.push(i+i0)
 }
 const B=(...p)=>shape(cube,...p),R=(x,y,z,r,h,c)=>shape(post,x,y,z,r,h,r,c),S=(x,y,z,d,c)=>shape(ball,x,y,z,d,d,d,c)
 const buff=0x968e89,edge=0xb7a999,grey=0x61595b,shadow=0x373235,ink=0x201c20,brass=0xd2964f,ivory=0xffedb1
 const labels=new Map()
 const lit=document.createElement('canvas');lit.width=lit.height=128
 let ctx=lit.getContext('2d'),lg=ctx.createRadialGradient(64,64,0,64,64,64)
 for(let [j,a] of [[0,.72],[.26,.38],[.66,.09],[1,0]])lg.addColorStop(j,'rgba(255,183,82,'+a+')')
 ctx.fillStyle=lg;ctx.fillRect(0,0,128,128)
 const map=new T.CanvasTexture(lit);map.colorSpace=T.SRGBColorSpace
 const shine=new T.MeshBasicMaterial({map,transparent:true,opacity:.59,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
 function glow(x,y,z,width,height){
  const panel=new T.Mesh(new T.PlaneGeometry(width,height),shine)
  panel.position.set(ox+u*x-v*z,y,oz+v*x+u*z);panel.rotation.y=-Math.atan2(v,u);root.add(panel)
 }
 const shade=new T.MeshBasicMaterial({map,transparent:true,color:0x080606,depthWrite:false,side:T.DoubleSide})
 function contact(x,z,y,l,d,lit=false){
  const obj=new T.Mesh(new T.PlaneGeometry(l,d),lit?shine:shade)
  obj.rotation.order='YXZ';obj.rotation.x=-Math.PI/2;obj.rotation.y=-Math.atan2(v,u)
  obj.position.set(ox+u*x-v*z,y,oz+v*x+u*z)
  root.add(obj)
 }
 function sign(x,y,z,len,h,text,bg,fg,font='bold'){
  let key=[text,bg,fg,font].join(),m=labels.get(key)
  if(!m){
   let c=document.createElement('canvas');c.width=640;c.height=160
   let g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,640,160);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
   g.font=font+' 118px "Songti TC",serif';g.fillText(text,320,85,600)
   let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
   labels.set(key,m=new T.MeshBasicMaterial({map}))
  }
  let a=new T.Mesh(new T.PlaneGeometry(len,h),m)
  a.position.set(ox+u*x-v*z,y,oz+v*x+u*z);a.rotation.y=Math.PI-Math.atan2(v,u)
  // Viewed from the roadway the west end appears at the reader's right.
  root.add(a)
 }
 function balustrade(x,y,z,l){
  B(x,y+.1,z,l,.2,.24,buff);B(x,y+.8,z,l,.095,.21,edge);B(x,y+.856,z,l,.028,.21,grey)
  let N=Math.round(l/.227)
  for(let j=0;j<N;j++){
   let X=x+l*((j+.5)/N-.5)
   R(X,y+.47,z,.04,.6,buff);R(X,y+.26,z,.068,.12,edge)
   shape(ball,X,y+.396,z,.155,.26,.155,edge)
   R(X,y+.661,z,.06,.123,buff)
  }
 }
 function doors(x,y,z,width,height,color){
  B(x,y,z,width,height,.12,ink)
  for(let k=-1;k<=1;k++)for(let m=-1;m<=1;m++)
   B(x+k*width/3,y+m*height/3,z-.067,width/3-.055,height/3-.052,.022,m===1?0x453833:color,.5)
  for(let k of [-1,1])B(x+k*(width/2+.052),y,z-.06,.1,height+.12,.19,buff)
  B(x,y-height/2,z-.11,width+.29,.072,.29,edge)
 }
 // Recessed timber portals. A dark reveal and glazed transom sit behind
 // the front edge of the masonry. The room behind is separate geometry.
 const glassMat=shopGlass(T)
 function glazing(x,y,z,l,h){
  const glass=new T.Mesh(new T.PlaneGeometry(l,h),glassMat)
  glass.position.set(ox+u*x-v*z,y,oz+v*x+u*z);glass.rotation.y=-Math.atan2(v,u);root.add(glass)
 }
 function stain(x,y,z,l,h){
  const stain=new T.Mesh(new T.PlaneGeometry(l,h),shade)
  stain.position.set(ox+u*x-v*z,y,oz+v*x+u*z);stain.rotation.y=-Math.atan2(v,u);root.add(stain)
 }
 function portal(mid,bay){
  const lacquer=0x271818, trim=0x49302a, aged=0x775444
  const variants=[0x8b5e41,0xaf7a46,0xc18c55,0xb18b67]
  const plaster=variants[bay],offset=bay===3?-.26:0
  const cx=mid+offset
  // The arcade faces an interior about 2.5 m deep behind these reveals.
  B(mid,2.05,5.18,w+.07,3.89,.185,0x60412f,-.75)
  B(mid,.106,3.64,w,.234,2.78,0x634e41)
  B(mid,3.65,3.66,w,.28,2.79,0x69412c)
  for(let k of [-1,1])B(mid+k*(w/2-.06),1.99,3.61,.138,3.9,2.89,0x825338,-.68)
  const pitch=bay===3?1.25:1.034
  const doorWidth=bay===3?1.32:1.42
  const pier=pitch-doorWidth*.5
  B(cx,1.89,2.56,pier*2,3.54,.42,plaster,-.56)
  B(cx,3.308,2.56,w-.06,.575,.42,plaster,-.7)
  for(let k of [-1,1]){
   const x=cx+k*pitch,edgeX=mid+k*w*.5
   let gap=Math.abs(edgeX-x)-doorWidth/2
   B(edgeX-k*gap/2,1.79,2.56,gap+.015,3.54,.42,plaster,-.58)
   B(x,.246,2.578,doorWidth+.203,.06,.743,0xaa9176)
   contact(x,2.66,.279,1.68,.34);contact(x,2.165,.252,1.74,.52)
   const bar=doorWidth/2
   for(let j of [-1,1]){
    const jamb=x+j*bar
    B(jamb,1.625,2.499,.099,2.86,.392,lacquer,-.19)
    B(jamb+j*.068,1.68,2.348,.041,2.859,.056,trim)
    B(jamb+j*.11,1.68,2.343,.012,2.859,.04,0xdfb77b)
    for(let q of [.43,1.3,2.19])B(jamb,q,2.282,.039,.093,.074,brass)
    stain(jamb+j*.089,1.558,2.308,.243,3.829)
    // Secondary rails, bevel and a recessed kick panel, each on its own plane.
    const leaf=x+j*(bar*.5)
    let opened=bay===2&&k===1
    let shift=opened?j*.215:0,zz=opened?2.886:2.516
    for(let r of [-1,1])B(leaf+shift+r*(bar*.5-.035),1.32,zz,.071,2.08,.084,lacquer)
    for(let y of [.34,.963,2.32])B(leaf+shift,y,zz,bar,.103,.094,lacquer)
    B(leaf+shift,.64,zz+.036,bar-.089,.526,.064,trim,-.63)
    B(leaf+shift,.64,zz-.003,bar-.173,.412,.026,0x191415)
    B(leaf+shift,.642,zz-.018,bar-.208,.373,.036,0x3a2520,-.5)
    B(leaf+shift,.367,zz-.059,bar-.038,.081,.014,aged)
    for(let yy of [1.48,1.934])B(leaf+shift,yy,zz,bar,.034,.046,lacquer)
    glazing(leaf+shift,1.64,zz+.016,bar-.072,1.362)
    const handle=x+shift+j*.092
    for(let q of [1.056,1.466])B(handle,q,zz-.066,.036,.032,.095,aged)
    R(handle,1.261,zz-.103,.016,.426,brass)
    R(handle,1.284,zz-.104,.017,.189,0xe3c089)
   }
   B(x,2.391,2.491,doorWidth,.112,.336,ink)
   B(x,3.035,2.463,doorWidth+.093,.109,.286,lacquer)
   for(let m=-3;m<=3;m++)B(x+m*doorWidth/7,2.731,2.485,.04,.571,.085,lacquer)
   B(x,2.79,2.487,doorWidth,.031,.061,lacquer)
   glazing(x,2.724,2.535,doorWidth,.56)
   // Furniture, joinery and lamps visible through the glazing.
   B(x,2.04,5.046,doorWidth+.213,3.452,.113,k===1?0xa97749:0x7b4c31,-.5)
   B(x,.687,4.965,doorWidth+.16,.877,.084,trim)
   contact(x,3.987,.239,1.436,1.267)
   B(x,1.206,3.876,.157,.211,.099,0x8b4e2b)
   B(x,1.254,3.817,.136,.083,.028,0xc7a672)
   B(x,1.501,4.911,doorWidth,.034,.071,0x9d7441)
   if(k===1){
    B(x-.166,1.848,4.942,.496,.776,.041,ink)
    B(x-.166,1.848,4.918,.427,.687,.029,0xd6b785)
    B(x-.166,1.884,4.895,.31,.451,.026,0x674032)
   }else{
    for(let j=0;j<4;j++){
     B(x,.876+j*.377,4.771,1.15,.063,.4,trim)
     for(let l=-3;l<=3;l++){
      B(x+l*.14,1.003+j*.377,4.787,.085,.218,.099,[0x38271b,0x704424,0x6b4130,0x354025][(j+l+3)%4])
      B(x+l*.14,1.147+j*.377,4.79,.04,.075,.041,0x8c7140)
     }
    }
   }
   B(x,1.064,3.952,1.04,.085,.47,aged)
   for(let l of [-1,1])B(x+l*.396,.632,3.952,.062,.794,.066,lacquer)
   R(x+.156,2.994,3.83,.012,1.08,ink)
   S(x+.156,2.445,3.83,.218,ivory)
   glow(x+.156,2.316,3.579,1.36,1.86)
   glow(x+.152,1.75,4.252,1.29+bay*.15,2.155+bay*.24)
  }
  if(bay===2){
   sign(cx,1.892,2.324,.585,.274,'Sophia Loren','#97603a','#ffec9a','italic')
   shape(ball,cx,2.166,2.289,.178,.282,.075,ivory)
   glow(cx,2.008,2.222,.849,.832)
  }
  if(bay===1){
   const x=mid
   B(x,1.509,2.31,.559,1.276,.156,ink)
   shape(ball,x,2.142,2.308,.555,.554,.156,ink)
   B(x,1.513,2.218,.508,1.23,.029,0xc4b4cb)
   shape(ball,x,2.11,2.213,.506,.527,.049,0xc4b4cb)
   for(let n=0;n<7;n++)B(x,1.243+n*.102,2.189,.317,.035,.022,0x775e76)
  }
  if(bay>=2){
   let x=cx
   B(x,1.163,2.319,.422,.715,.096,trim)
   B(x,1.163,2.266,.377,.644,.033,0xd0b991)
   for(let r=0;r<10;r++)B(x,1.411-r*.052,2.244,r%4===0?.282:.213,.015,.009,ink)
  }
  B(cx,.331,2.317,pier*2,.156,.085,0x493a34)
  for(let k of [-1,1])stain(mid+k*(w*.5-.16),1.78,2.17,.695,4.25)
 }
 for(let i=0;i<4;i++){
  axis(pts[i],pts[i+1]);const mid=w/2
  contact(mid,-.11,.153,w*1.63,3.47,true)
  contact(mid,.52,.25,w*1.21,2.56,true)
  for(let x of i===0?[0,w]:[w]){
    contact(x,-.03,.162,2.2,1.95)
    contact(x,-.08,.155,1.5,1.24)
    contact(x,.14,.253,1.62,2.18)
    contact(x,.1,.254,1.26,1.28)
    contact(x,.48,.255,1.56,2.27)
    contact(x,-.258,.166,.987,1.45)
    contact(x,1.75,.253,1.12,1.69)
  }
  // recessed shop, balcony and rooftop walls
  B(mid,14.16,4.65,w+.11,2.21,4.38,grey)
  B(mid,15.36,4.65,w+.34,.356,4.63,shadow)
  B(mid,15.74,4.65,w+.11,.42,4.38,grey)
  B(mid,7.96,4.65,w+.15,8.2,4.39,shadow)
  for(let h of [0,4.16,8.04]){
   if(h) B(mid,h+2.1,2.46,w,3.99,.12,0x805839,-1.3)
   B(mid,h+.11,1.36,w,.24,2.9,h?grey:0x8b6e57)
   if(!h)portal(mid,i)
   if(h)for(let x of [mid-1.04,mid+1.04])doors(x,h+1.63,2.38,1.42,2.72,h?0x352821:0x483028)
   if(h)for(let x of [mid-1.04,mid+1.04]){
    for(let j=-2;j<=2;j++)B(x+j*.272,h+2.77,2.284,.038,.392,.062,ink)
    B(x,h+2.54,2.287,1.482,.112,.084,ink)
    for(let j of [-1,1]){
     B(x+j*.765,h+1.532,2.227,.121,2.55,.163,h===4.16?edge:ink)
     B(x+j*.076,h+1.43,2.263,.024,.469,.063,brass)
     B(x+j*.355,h+.582,2.276,.675,.604,.064,ink)
     B(x+j*.355,h+.582,2.235,.55,.477,.048,0x3a302a)
    }
   }
   if(h===0){
    B(mid,3.12,2.284,w,.185,.141,ink)
    for(let j=0;j<8;j++)B(mid, .232,.081+j*.311,w,.018,.018,0x3a302a)
    for(let j=-5;j<=5;j++)B(mid+j*.405,.232,1.23,.018,.018,2.42,0x3a302a)
   }
   if(h===8.04){
    B(mid,1.919+h,2.08,3.68,.20,.448,0x6c5145)
    for(let k of [-1,1]){B(mid+k*1.29,1.42+h,1.272,.47,.092,.453,0x493628);R(mid+k*1.29,.777+h,1.272,.048,1.266,ink)}
   }
   B(mid,h+3.79,1.22,w,.21,2.66,h?0x71533e:0xc78848)
   for(let x of [0,w])B(x,h+2,2.25,.32,4,.49,buff,-.7)
   if(h){
    balustrade(mid,h+.18,-.024,w-.24)
    glow(mid,h+3.21,.53,1.65,1.12)
    R(mid,h+3.36,.93,.023,.68,ink)
    for(let k=-2;k<=2;k++){R(mid+k*.15,h+3.14+.038*k*k,.93,.017,.18,brass);S(mid+k*.15,h+3.20+.038*k*k,.93,.103,ivory)}
    glazing(mid,h+1.929,2.079,w-.76,2.719)
    for(let d of [-1,1]){
     B(mid+1.04*d,h+1.048,1.779,.821,.066,.454,0x6e4e33)
     B(mid+1.04*d,h+.593,1.779,.076,.895,.073,ink)
     B(mid+1.04*d,h+1.237,1.779,.154,.346,.137,0x684133)
     B(mid+1.04*d,h+1.434,1.779,.065,.113,.068,0xc4a064)
    }
    B(mid,h+3.345,.055,w-.24,.64,.12,h===4.16?0xa88e74:0x2c2422)
    if(h===4.16){
     for(let k=-7;k<=7;k++)B(mid+k*.261,h+3.52,-.015,.099,.26,.031,ink)
     sign(mid,h+3.21,-.015,1.32,.269,'Sophia Loren','#ac9279','#36251b','italic')
    }
   }else{
    glow(mid,3.5,.075,w*1.51,2.21)
    glow(mid,2.666,2.063,w*.31,1.463)
    for(let x of [mid-1.04,mid+1.04]){contact(x,2.06,.258,1.83,.61);contact(x,1.36,.254,2.22,1.53,true)}
    B(mid,3.85,1.26,w-.34,.042,2.29,0xffd687)
    for(let j=0;j<50;j++){
     let x=.2+(w-.4)*j/49,z=.24+random()*.25
     R(x,3.533,z,.008,.573,brass)
     for(let k=0;k<8;k++)B(x+.05*random(),3.292+random()*.53,z,.044,.051,.028,random()<.5?0xffda93:0xdb9032)
    }
   }
  }
  for(let h of [4,7.94,11.93]){
   B(mid,h,0,w+.04,.327,.42,buff,.32);B(mid,h-.19,-.022,w+.04,.072,.48,grey);B(mid,h+.196,-.065,w+.04,.104,.57,edge)
  }
  B(mid,12.657,0,w+.036,1.19,.271,buff,.23)
  for(let j=-1;j<=1;j++){
    shape(ball,mid+j*.26,13.41,.5,.71,.41+random()*.31,.46,0x31402a)
   }
   shape(new T.ConeGeometry(.25,1.26,8),mid-.89,13.69,.65,1,1,1,0x354259)
  B(mid,13.297,-.024,w+.04,.119,.37,edge)
  if(i===2){sign(mid,13.13,-.142,1.22,.32,'港 香','#998978','#271e1e');sign(mid,12.252,-.142,1.24,.251,'會 總','#998978','#271e1e')}
  if(i===3)sign(mid,12.68,-.142,w-.69,1.08,'押 大 昌 和','#9a8a79','#211d20')
  if(i===2)sign(mid,12.68,-.142,w-.8,.71,'會 親 宗 氏 余','#998978','#271e1e')
  for(let x of i===0?[0,w]:[w]){
   B(x,2.11,0,.45,3.89,.466,buff,-.4)
   for(let j=0;j<10;j++){
    B(x,.33+j*.354,0,.49,.332,.49,0x968475,-.28)
    B(x,.487+j*.354,-.245,.478,.012,.014,0xb5a79a)
   }
   B(x,.383,0,.53,.205,.54,0x6c6059,.46)
   B(x,.239,0,.62,.153,.61,0x63574f,.62)
   for(let h of [.278,3.635,3.758,3.86])B(x,h,0,.61,.1,.615,edge)
   B(x,8.706,0,.43,9.43,.438,buff,.28)
   for(let s of [-1,1])B(x+s*.166,8.83,-.234,.049,8.5,.065,edge)
   B(x,13.383,0,.505,.125,.49,edge);S(x,13.592,0,.301,buff)
  }
 }
 // East flank faces Tai Wong Street East. Local x walks south along the side.
 axis(pts[4],[33.17,39.11])
 contact(w*.5,-.12,.157,w*1.5,1.94)
 B(w*.5+.95,6.06,.157,w-1.94,12.12,.32,0x827361,-.14)
 B(w*.5,12.46,.143,w,.8,.31,grey)
 for(let h of [4,7.94,11.93])B(w*.5,h,.052,w,.138,.402,buff)
 for(let h of [5.94,9.93])for(let x of [4.06,6.43,8.8,11.18,13.54])doors(x,h,-.024,.9,2.44,0x253536)
 for(let x of [8.8,11.18,13.54])doors(x,2.07,-.024,.9,2.44,0x253536)
 sign(4.37,2.95,-.035,2.83,.98,'押 昌 和','#998873','#36251d')
 for(let y of [2.1,3.05])shape(ball,2.57,y,-.053,1.04,1.04,.11,0xb74321)
 sign(2.57,2.105,-.113,.592,.66,'押','#bf4a22','#281e19')
 sign(2.57,3.06,-.113,.612,.48,'和昌','#bf4a22','#281e19')
 for(let y of [4.34,8.22])balustrade(1,y,0,1.93)
 axis(pts[0],[15.39,29.63]);B(w/2,6.2,-.1,w,12.4,.2,grey)
 for(let h of [4,7.94,11.93])B(w*.5,h,-.05,w,.11,.47,buff)
 for(let h of [5.94,9.93])for(let x of [3.63,5.76,7.88,10.02]){B(x,h,.032,.74,2.5,.099,ink);B(x,h-1.2,.061,.99,.127,.21,buff)}
 contact(w*.5,.052,.155,w*1.6,1.75)
 
 axis([15.39,29.63],[33.17,39.11]);B(w/2,6.2,0,w,12.4,.26,grey)
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const plaster=document.createElement('canvas');plaster.width=plaster.height=512
 const pc=plaster.getContext('2d'),noise=pc.createImageData(512,512)
 for(let i=0;i<noise.data.length;i+=4){
  let l=219+36*random()
  noise.data.set([l,l,l,255],i)
 }
 pc.putImageData(noise,0,0)
 for(let j=0;j<1000;j++){
  pc.fillStyle='rgba(39,28,28,'+random()*.061+')'
  pc.fillRect(random()*512,random()*512,1+random()**4*29,random()*68)
 }
 const plasterMap=new T.CanvasTexture(plaster)
 plasterMap.wrapS=plasterMap.wrapT=T.RepeatWrapping
 g.setAttribute('wear',new T.Float32BufferAttribute(wear,1))
 // Fine surface detail in fixed building coordinates. Material tags prevent
 // rust, damp and grain from dimming the emissive light strings.
 const shellMat=new T.MeshBasicMaterial({vertexColors:true,map:plasterMap})
 shellMat.onBeforeCompile=s=>{
  s.vertexShader='attribute float wear;varying vec4 wallSite;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nwallSite=vec4(position,wear);')
  s.fragmentShader=`
   varying vec4 wallSite;
   float masonryHash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
   }
   float plasterNoise(vec2 p){
    vec2 i=floor(p),d=fract(p);d=d*d*(3.-2.*d);
    return mix(mix(masonryHash(i),masonryHash(i+vec2(1.,0.)),d.x),mix(masonryHash(i+vec2(0.,1.)),masonryHash(i+1.),d.x),d.y);
   }
  `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec3 site=wallSite.xyz;
   vec2 q=vec2(site.x+site.z*.71,site.y);
   if(wallSite.w>.5 && wallSite.w<1.5){
    float blotch=plasterNoise(q*3.5)*.53+plasterNoise(q*9.2)*.32+plasterNoise(q*31.)*.15;
    float streak=plasterNoise(q*vec2(34.,1.26));
    float wet=(1.-smoothstep(.32,.66+.44*blotch,site.y))*smoothstep(.25,.32,site.y);
    float bands=1.-smoothstep(.0,.78,mod(4.-site.y,3.96));
    float drip=smoothstep(.46,.92,streak)*bands;
    float chip=smoothstep(.68,.86,blotch+.16*streak);
    diffuseColor.rgb*=vec3(.9+.19*blotch)*(1.-.16*drip-.3*wet-.225*chip);
    diffuseColor.rgb+=vec3(.016,.015,.013)*smoothstep(.74,.91,streak)*(1.-wet);
   }else if(wallSite.w>1.5){
    float grain=plasterNoise(vec2(q.x*128.+sin(q.y*7.),q.y*2.));
    float glint=smoothstep(.81,.99,grain)*(.45+.55*plasterNoise(q*20.));
    diffuseColor.rgb=diffuseColor.rgb*(.72+.52*grain)+vec3(.043,.024,.012)*glint;
   }
  `)
 }
 root.add(new T.Mesh(g,shellMat))
 return root
}
