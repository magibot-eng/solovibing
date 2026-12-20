// Yee Wo Street and East Point Centre. Site coordinates are in the original
// local HK1980 frame. See Paterson reference notes for surveyed planes.
import {shopGlass} from '../east.js'
const mansion=[1495.76,-373.26,1431.28,-394.94]
const sogo=[1401.61,-411.89,1305.55,-409.42]
export function maskPaterson(T,g,id){
 const hk=id?.startsWith('B3714915699'),east=id?.startsWith('B3703115730')
 if(!g.index)return false
 // Only the measured glazed planes are replaced. Preserve party walls,
 // awnings, upper towers, alleys, and the independent Percival bridge.
 const slices={
  B36894157020:[1219.11,-401.50,1197.42,-392.61,2.794],
  B36906157070:[1231.36,-407.60,1227.78,-406.17,2.714],
  B36976157180:[1304.91,-409.84,1291.05,-409.21,4.93],
  B36966157120:[1291.03,-408.72,1284.52,-408.45,5.14],
  B36961157100:[1284.57,-408.51,1278.06,-408.23,5.14],
  B36914157100:[1243.15,-406.83,1232.77,-406.31,2.517]
 }
 if(!hk&&!east){
  const cut=slices[id.slice(0,12)]
  if(!cut)return false
  const [x,z,X,Z,max]=cut,p=g.attributes.position,k=g.index,remaining=[]
  for(let i=0;i<k.count;i+=3){
   const f=[k.getX(i),k.getX(i+1),k.getX(i+2)]
   const remove=f.every(j=>{
    let a=(p.getX(j)-x)/(X-x)
    return a>-.016&&a<1.016&&p.getY(j)<max&&Math.abs(p.getZ(j)-z-a*(Z-z))<.054
   })
   if(!remove)remaining.push(...f)
  }
  if(remaining.length>=k.count||k.count-remaining.length>54)return false
  g.setIndex(remaining);return true
 }
 let [x,z,X,Z]=hk?mansion:sogo
 const l=Math.hypot(X-x,Z-z),a=(X-x)/l,b=(Z-z)/l
 const p=g.attributes.position,ix=g.index,out=[]
 for(let i=0;i<ix.count;i+=3){
  const tri=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)]
  const cut=tri.every(j=>{
   const dx=p.getX(j)-x,dz=p.getZ(j)-z
   const u=a*dx+b*dz,d=a*dz-b*dx,h=p.getY(j)
   return hk?u>.37&&u<66.94&&d>5.28&&d<6.08&&h<(u>56?6.08:2.34):
   (u>.22&&u<11.13&&d>2.91&&d<4.16&&h<6.88)||(u>12.54&&u<90.96&&d>1.74&&d<2.67&&h<3.76)
  })&&tri.some(j=>p.getY(j)<.43)
  if(!cut)out.push(...tri)
 }
 if(out.length===ix.count||ix.count-out.length>174)return false
 g.setIndex(out);return true
}
export function buildPatersonShops(T,site){
 const root=new T.Group();root.name='Yee Wo Street · north';site.add(root)
 let seed=713,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let A,B,u,v,L
 const cube=new T.BoxGeometry(),pos=[],idx=[],colors=[],uv=[],rgb=new T.Color(),ball=new T.IcosahedronGeometry(.5,0)
 function axis(x,z,X,Z){A=x;B=z;L=Math.hypot(X-x,Z-z);u=(X-x)/L;v=(Z-z)/L}
 function b(x,y,z,w,h,d,c,k=0,g=cube){
  const p=g.attributes.position,n=g.attributes.normal,t=pos.length/3
  rgb.set(c)
  for(let i=0;i<p.count;i++){
   const X=x+w*p.getX(i),Z=z+d*p.getZ(i),Y=y+h*p.getY(i)
   pos.push(A+u*X-v*Z,Y,B+v*X+u*Z)
   uv.push((X+Z*.78)*.31,(Y+.44*Z)*.31)
   const m=(.82+.13*n.getY(i)-.18*n.getZ(i)+.12*n.getX(i))*(1+k*p.getY(i))
   colors.push(rgb.r*m,rgb.g*m,rgb.b*m)
  }
  if(g.index)for(let j of g.index.array)idx.push(t+j)
  else for(let i=0;i<p.count;i++)idx.push(t+i)
 }
 function make(w,h,fn,o={}){
  let c=document.createElement('canvas');c.width=w;c.height=h
  fn(c.getContext('2d'),w,h)
  let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshBasicMaterial({map,...o})
 }
 function face(x,y,z,w,h,m,rot=0,flat=false){
  let mesh=new T.Mesh(new T.PlaneGeometry(w,h),m)
  mesh.position.set(A+x*u-z*v,y,B+x*v+z*u)
  mesh.rotation.order='YXZ';mesh.rotation.y=(flat?0:Math.PI)-Math.atan2(v,u)+rot
  if(flat)mesh.rotation.x=-Math.PI/2
  root.add(mesh)
 }
 const glass=shopGlass(T),metal=0x626469,iron=0x262528,stone=0x898381,white=0xcccbc4,hot=0xffe3ac,black=0x151619
 const light=make(128,128,(c,w,h)=>{
  let grad=c.createRadialGradient(64,64,0,64,64,64)
  for(let [r,a] of [[0,.39],[.36,.19],[.7,.043],[1,0]])grad.addColorStop(r,'rgba(255,215,171,'+a+')')
  c.fillStyle=grad;c.fillRect(0,0,w,h)
 },{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const shade=light.clone();shade.blending=T.NormalBlending;shade.color.setHex(0x120e0b)
 function rim(x,y,z,w,h,t,c,d=t){
  for(let k of [-1,1]){b(x+w*k/2,y,z,t,h+t,d,c);b(x,y+h*k/2,z,w,t,d,c)}
 }
 function words(c,t,x,y,size,color,width,font='Helvetica'){
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px '+font
  c.fillText(t,x,y,width)
 }
 function panel(x,y,z,w,h,bg,fg,text,sub='',size=105){
  b(x,y,z,w+.054,h+.064,.159,iron)
  face(x,y,z-.099,w,h,make(Math.max(256,Math.min(1536,w/h*155|0)),156,(c,W,H)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   c.shadowBlur=4;c.shadowColor=fg
   words(c,text,W/2,sub?56:81,sub?76:size,fg,W*.92)
   if(sub)words(c,sub,W/2,122,41,fg,W*.92)
  }))
 }
 function room(start,end,z,h,depth,wall,style){
  let w=end-start,x=(start+end)/2
  b(x,.11,z+depth/2,w,.116,depth+.12,0x6f6255)
  b(x,h,z+depth/2,w,.148,depth+.08,wall)
  b(x,h/2,z+depth,w,h,.148,wall,.795)
  for(let X of [start+.065,end-.065])b(X,h/2,z+depth/2,.137,h,depth,wall,.614)
  rim(x,h/2,z,w,h,.072,iron,.125)
  let count=Math.max(2,Math.round(w/(h>3?2.113:1.42)))
  for(let i=0;i<count;i++){
   const X=start+w/count*(i+.5)
   if(i)b(X-w/count/2,h/2,z-.069,.053,h,.074,metal)
   b(X,h-.119,z+1.136,.146,.039,1.61,hot)
   b(X,h-.119,z+depth*.78,.385,.036,.366,hot)
   b(X,.676,z+depth-.703,w/count-.062,1.049,.915,0x4d372a,.6)
   b(X,1.215,z+depth-.684,w/count,.065,.945,white)
   b(X,1.714,z+depth-.129,w/count*.74,.583,.124,style===0?0x423c36:0x794638)
   if(style===4){
    const plinth=.42+.27*(i%3)
    b(X,plinth*.5+.163,z+1.483,1.513,plinth,.92,[0x492d27,0xc7ad7f,0x302829][i%3],.48)
    b(X,plinth+.181,z+1.483,1.526,.033,.945,0xf5d791)
    for(let k=-3;k<=3;k++){
     let Y=.214+rand()*.284
     b(X+k*.184,plinth+.207+Y*.5,z+1.441,.119,Y,.128,[0x323434,0x734234,0x9c7053,0x694d59,0xb0a980][rand()*5|0],.38)
     b(X+k*.184,plinth+.224+Y,z+1.44,.093,.049,.108,0xa9804f)
    }
    b(X,h*.679,z+depth-.155,w/count-.153,h*.376,.078,0x33242a,-.73)
    b(X,h*.679,z+depth-.207,w/count-.273,h*.304,.076,[0x815d54,0x624042,0x957f6f,0xb38f7b][i%4],.628)
    b(X,h-.171,z+2.43,1.452,.036,.095,0xffefc8)
    b(X,h-.388,z+1.17,.035,.556,.033,iron)
    b(X,h-.724,z+1.161,.206,.113,.206,hot)
    face(X,plinth+.737,z+.965,1.514,1.635,light)
    face(X,.186,z+1.24,1.972,1.134,shade,0,true)
   }else if(style===1){
    b(X,1.593,z+1.456,w/count-.1,.045,.037,metal)
    for(let j=-2;j<=2;j++)b(X+j*.218,1.109,z+1.456,.185,.868,.527,[0x62484a,0x4f5357,0xc1b798,0x30363e][rand()*4|0],.5)
   }else if(style===2){
    for(let j=0;j<4;j++){
     b(X,.381+j*.367,z+1.522,w/count-.128,.062,.385,stone)
     for(let k=-3;k<=3;k++)b(X+k*.152,.565+j*.367,z+1.49,.136,.255,.178,[0xcbbf98,0x654b3a,0x8c3f30,0x396263][rand()*4|0])
    }
   }else{
    b(X,.565,z+1.241,.683,.844,.542,0x7c6751,.42)
    b(X,1.047,z+1.241,.72,.12,.571,0xd6ba83)
    if(style===0){
     b(X,.933,z+1.24,.794,.094,.581,0xd1b585)
     b(X,1.17,z+1.26,.418,.317,.148,0x27282b)
     b(X,1.17,z+1.174,.362,.254,.026,0x566271)
    }else if(style===3){
     const Y=1.215+rand()*.19
     b(X,Y,z+1.25,.467,.071,.367,0x473f35)
     b(X,Y+.133,z+1.21,.186,.241,.161,rand()>.5?0x97604a:0xb89d75)
     rim(X,Y+.12,z+1.023,.556,.497,.019,0xa9804f)
     b(X,1.094,z+1.244,.577,.044,.573,0xf5d995)
    }else{
     b(X,1.221,z+1.233,.288,.22,.245,0x242429)
     b(X,1.236,z+1.111,.245,.172,.022,0x525c64)
    }
   }
  }
  face(x,h*.504,z-.018,w-.129,h-.242,glass)
  face(x,.171,z-1.086,w+2.513,4.711,light,0,true)
  face(x,.174,z+.532,w+1.265,1.721,shade,0,true)
 }
 // Recess depths vary behind the fixed surveyed glazing. Separate interior
 // types use the same shell builder, but no shared stock or counter rows.
 function shell(a,e,z,h,D,col,spacing=2.3){
  const w=e-a,x=(a+e)/2
  b(x,.105,z+D*.5,w,.126,D+.06,0x65534a)
  b(x,h-.014,z+D*.5,w,.068,D+.08,col)
  b(x,h*.5,z+D,w,h,.103,col,.85)
  for(const X of [a+.049,e-.049])b(X,h*.5,z+D*.5,.103,h,D,col,.57)
  rim(x,h*.5,z,w,h,.071,iron,.136)
  for(let i=0;i<Math.ceil(w/spacing);i++){
   const X=a+w*(i+.5)/Math.ceil(w/spacing)
   b(X,h-.078,z+.824,.26,.048,.239,hot)
   b(X,h-.075,z+D*.67,.124,.033,D*.475,0xeadbca)
  }
  face(x,h*.515,z-.023,w-.143,h-.233,glass)
  face(x,.173,z+.244,w*1.127,1.85,shade,0,true)
  face(x,.167,z-.413,w+1.483,3.492,light,0,true)
 }
 function doors(x,z,w,h,c){
  rim(x,h*.5+.08,z,w,h-.11,.083,c,.159)
  b(x,h*.5,z,.043,h,.068,c)
  for(let t of [-1,1]){
   b(x+t*.14,1.136,z-.107,.036,.717,.041,0xc3b18d)
   for(let y of [.824,1.441])b(x+t*.14,y,z-.056,.041,.035,.144,metal)
   b(x+t*w*.26,.263,z,w*.47,.186,.08,c)
   b(x+t*w*.25,1.266,z-.019,w*.469,.03,.036,0xc2bcac)
  }
  face(x,h*.51,z+.027,w-.073,h-.209,glass)
 }
 function cash(x,z,width,trim){
  b(x,1.22,z,width,2.129,.342,0x343b42,.52)
  rim(x,1.226,z-.208,width-.051,2.062,.043,trim)
  b(x,1.957,z-.228,width*.87,.264,.073,trim)
  b(x,1.522,z-.245,width*.778,.497,.086,0x151a20)
  b(x,1.52,z-.304,width*.642,.372,.05,0x4e859d,.594)
  for(let i=0;i<4;i++)b(x,1.62-i*.069,z-.335,width*(i===0?.48:.309),.014,.018,0xb8d8dc)
  b(x,1.1,z-.362,width*.87,.102,.393,metal)
  b(x,.842,z-.218,width*.49,.079,.049,black)
 }
 function vitrine(x,z,w,y=1.067,brass=0xc0a174){
  b(x,y/2+.078,z,w,y-.156,.741,0x342723,.72)
  b(x,y,z,w+.07,.057,.809,brass)
  b(x,y-.692,z-.376,w-.075,.039,.064,metal)
  rim(x,y+.313,z-.41,w,.614,.024,brass)
  b(x,y+.618,z,w,.019,.778,0x968872)
  face(x,y+.326,z-.403,w-.03,.562,glass)
  face(x,.197,z,w*1.21,1.876,shade,0,true)
 }
 function podium(x,z,color){
  b(x,.522,z,.868,.675,.719,color,.67)
  b(x,.916,z,.899,.095,.772,0xbaa684)
 }
 function hkInterior(a,e,z){
  const x=(a+e)*.5,w=e-a
  if(a===12.97){
   shell(a,e,z,2.321,6.91,0x95a4a4,1.38)
   b(x,2.214,z+.135,w,.147,.109,0x1e548c)
   b(x,1.711,z+6.802,w-.273,.487,.06,0x29435e)
   for(let i=0;i<4;i++){
    const X=a+1.34+i*2.377
    b(X,.676,z+5.422,2.05,1.041,1.04,0x625b4c)
    b(X,1.223,z+5.292,2.076,.063,1.37,0x988c79)
    b(X,1.642,z+5,.764,.443,.121,0x20252a)
    b(X,1.723,z+.034,.062,1.041,.063,metal)
   }
   doors(x+.381,z+.547,2.741,2.201,0x979795)
   for(let i of [-1,1]){
    const X=x+.381+i*1.45
    b(X,1.231,z+.229,.135,2.16,.683,0x849399)
    b(X+i*1.435,1.141,z+.67,2.261,1.897,.066,0x32536c)
    for(let k=0;k<8;k++)b(X+i*1.436,1.909-k*.085,z+.629,k%3===0?1.48:1.121,.021,.014,0xc1d2ce)
    for(let j=-3;j<=3;j++)b(X+i*1.435+j*.284,.711,z+.625,.228,.31+(j+3)*.104,.023,0x668a99,.789)
   }
   cash(a+.634,z+.81,.966,0x4589ad)
   b(x+.114,1.317,z+1.451,.672,.624,.39,0x484b45,-.4,ball)
   b(x+.114,.65,z+1.451,.324,.934,.302,0x92765a)
   panel(x+1.03,4.31,z-1.26,6.808,1.17,'#184b81','#cadce2','內房通','NCB　南洋商業銀行')
   return
  }
  if(a===11.25||a===9.19){
   shell(a,e,z,2.329,4.61,a===9.19?0x4b4743:0x94775d)
   for(let i=0;i<8;i++){
    const Y=.189+.147*i,Z=z+.49+.379*i
    b(x,Y,Z,w-.19,.166,.39,0x594b3c)
    b(x,Y+.086,Z-.193,w-.23,.031,.045,i%3===0?hot:0xbfa571)
   }
   for(let s of [-1,1])b(x+s*(w*.5-.156),1.292,z+.161,.073,2.38,.222,0x77716b)
   return
  }
  if(a===5.05){
   shell(a,e,z,2.3,4.85,0x7b6646)
   doors(x,z+.885,1.187,2.279,0x886535)
   for(let side of [-1,1]){
    const X=x+1.29*side
    b(X,.362,z+.704,1.141,.374,.687,0x5f4d34)
    for(let k of [-1,1]){
     const Q=X+k*.25
     b(Q,1.166,z+.733,.038,1.232,.079,0xb29b72)
     b(Q,1.42,z+.733,.406,.694,.217,k===1&&side===-1?0x75402e:0x242939)
     b(Q,1.728,z+.728,.443,.138,.244,0x42434a)
     b(Q,1.62,z+.587,.149,.33,.039,0xc7bc9f)
     b(Q,1.603,z+.552,.05,.345,.03,0x5f2630)
    }
    b(X,1.78,z+3.53,1.293,.057,.071,0xc3b090)
    for(let j=0;j<8;j++)b(X-.489+j*.14,1.205,z+3.53,.099,1.103,.503,j%2?0x64493e:0x283438)
   }
   return
  }
  if(a===26.58){
   shell(a,e,z,2.298,3.93,0x545d63)
   doors(x,z+.413,1.423,2.22,0x454849)
   for(let t of [-1,1]){
    const X=x+t*2.335
    b(X,1.192,z+.817,2.797,2.107,.147,0x241f1f)
    for(let j=0;j<8;j++){
     b(X,.349+j*.214,z+.663,2.688,.037,.329,0xb0b5ad)
     for(let k=0;k<8;k++){
      const Q=X-1.149+k*.327
      for(let f of [-1,1])b(Q+f*.06,.434+j*.214,z+.543,.105,.063,.045,(k+j)%3===1?0x76513d:0x4d545d,0,ball)
     }
    }
   }
   return
  }
  if(a===40.34||a===47.19){
   shell(a,e,z,2.309,4.227,a===40.34?0x693d2c:0x484238)
   doors(x,z+.7,1.146,2.211,0x987c51)
   for(let j of [-1,1]){
    const Q=x+j*w*.295
    vitrine(Q,z+.838,w*.327,1.025)
    for(let i=0;i<5;i++){
     b(Q+(i-2)*.247,1.236,z+.829,.207,.317,.167,i%2?0x5a1824:0xf3dec1,.44,ball)
     b(Q+(i-2)*.247,1.274,z+.726,.124,.067,.025,0xfdc154)
    }
    b(Q,1.98,z+.68,w*.28,.042,.1,hot)
   }
   return
  }
  if(a===22.96||a===51.48){
   shell(a,e,z,2.311,3.884,0x373636)
   doors(x,z+.517,w*.558,2.238,iron)
   b(x,1.386,z+1.919,w*.922,2.614,.148,0x282d30)
   for(let j=0;j<23;j++)b(x,.278+j*.084,z+1.818,w*.89,.02,.046,metal)
   return
  }
  room(a,e,z,2.304,a===.45?4.836:3.421,a===.45?0xad9671:0x654432,2)
 }
 // 1 Yee Wo Street. Frontage chainage increases westward. Entrance positions
 // and module breaks follow the GLB and the rectified municipal shop image.
 axis(...mansion)
 const units=[
 [.45,5.05,'LOCK HEALTH','#252420','#efe6cf',2],[5.05,9.19,'Kwun Kee Tailor','#111620','#e5dbc5',1],
 [9.19,11.25,'','#aca8a0','#fff',0],[11.25,12.97,'Pricerite','#666767','#7bd339',2],
 [12.97,22.96,'NCB   南洋商業銀行','#d1d2d0','#193462',0],[22.96,26.58,'','#655849','#f6e6bb',0],
 [26.58,34.26,'四眼仔眼鏡','#cfd0bc','#262831',0],[34.26,40.34,'','#34241d','#f0dfa5',2],
 [40.34,47.19,'TSL   謝瑞麟','#181515','#f4e9ce',3],[47.19,51.48,'','#4b3821','#f8ead4',3],
 [51.48,56.12,'SUN','#d5c9ae','#282329',0]]
 for(let [a,e,word,bg,fg,style] of units){
  const x=(a+e)/2,w=e-a,d=5.421+x*.0082
  hkInterior(a,e,d)
  if(word)panel(x,2.806,d-.397,w-.116,1.01,bg,fg,word,a===5.05?'觀奇洋服':'')
  else {
   b(x,2.825,d-.408,w-.111,1.064,.135,0x292728)
   for(let k=-1;k<=1;k++)b(x+k*.49,2.648,d-.489,.216,.058,.079,0xbfb19d)
  }
  b(x,3.481,d-.657,w,.107,1.122,0x332f2c)
  b(x,5.768,d-.998,w,.28,1.914,0x514b43)
  for(let k=-1;k<=1;k++){
   b(x+k*w*.329,3.387,d-.877,.221,.033,.262,0xd4c199)
   b(x+k*w*.326,5.099,d-.182,.049,1.336,.054,0x8a8072)
  }
  b(x,4.692,d-.049,w,2.437,.22,0x252524,.361)
  for(let i=.5;i<w;i+=1.099){
   let X=a+i,H=4.46+rand()*.526
   b(X,H,d-.531,.907,.715,.779,rand()>.56?0x706c62:0x463f3d)
   b(X,H,d-.948,.797,.586,.083,0x272628)
   for(let j=-3;j<=3;j++)b(X,H+j*.07,d-.997,.768,.025,.045,0x615c59)
   b(X,3.525,d-.592,.031,.978,.037,metal)
  }
 }
 
 for(let [x,w,bg,fg,s,t] of [[12.11,2.965,'#84be47','#f7efcf','實惠','Pricerite'],[14.602,2.213,'#e2ddd7','#27387a','NCB','南洋商業銀行']]){
  const d=x<13?2.901:2.891
  b(x,4.639,d,.144,1.571,w,iron)
  for(const dir of [-1,1]){
    const g=new T.BoxGeometry(.042,.048,1.792).rotateX(dir*.735)
    b(x,4.64,d+w/2+.632,1,1,1,0x454041,0,g)
  }
  const sign=make(512,288,c=>{
   c.fillStyle=bg;c.fillRect(0,0,512,288)
   words(c,s,256,89,112,fg,441);words(c,t,256,206,89,fg,463)
  })
  for(let m of [-1,1])face(x+m*.087,4.639,d,w-.043,1.481,sign,-m*Math.PI/2)
  for(let y of [3.915,5.347])b(x,y,4.278,.075,.058,2.87,metal)
 }
 // Hong Kong Mansion. Continuous reveal and rolled mouldings follow the surveyed bay.
 // The spandrels occupy only the area outside the ellipse. Physical glazing stays at 5.902 m.
 room(56.12,66.86,5.92,5.97,3.83,0x39281e,3)
 function archQuad(a,b,c,d,colour,gain=1){
  const base=pos.length/3
  rgb.set(colour)
  for(const [x,y,z] of [a,b,c,d]){
   pos.push(A+u*x-v*z,y,B+v*x+u*z)
   uv.push((x+z*.78)*.31,(y+.44*z)*.31)
   colors.push(rgb.r*gain,rgb.g*gain,rgb.b*gain)
  }
  idx.push(base,base+1,base+2,base,base+2,base+3,base+2,base+1,base,base+3,base+2,base)
 }
 for(let j=0;j<3;j++){
  const x=57.902+j*3.565,h=3.575
  const point=(a,q,d)=>[x+(1.322+q)*Math.cos(a),h+(1.387+q)*Math.sin(a),d]
  const section=[[0,5.895,0x493224],[0,5.641,0x664a34],[.023,5.585,0x9a744e],[.036,5.57,0xc69660],[.055,5.566,0x936840],[.059,5.51,0x694931],[.087,5.484,0xb68c58],[.19,5.484,0xb18455],[.214,5.505,0xd7af74],[.227,5.56,0x805532],[.227,5.69,0x543925]]
  for(let k=0;k<48;k++){
   const a=k*Math.PI/48,c=(k+1)*Math.PI/48
   for(let i=1;i<section.length;i++){
    const [q,d,col]=section[i],[r,e]=section[i-1]
    archQuad(point(a,r,e),point(a,q,d),point(c,q,d),point(c,r,e),col,(.96-.22*Math.sin(a))*(i===1?.64:1))
   }
   const p=point(a,.226,5.685),q=point(c,.226,5.685)
   archQuad(p,[p[0],5.974,5.685],[q[0],5.974,5.685],q,0x6b4931,.87)
  }
  for(const k of [-1,1]){
   b(x+k*1.666,h*.5,5.752,.243,h,.144,0x654730)
   b(x+k*1.666,4.769,5.752,.243,2.393,.144,0x654730)
   b(x+k*1.435,1.879,5.686,.227,3.427,.367,0x9a7452,-.14)
   b(x+k*1.435,3.557,5.583,.284,.082,.296,0xc49764)
   b(x+k*1.435,.317,5.554,.261,.329,.315,0x75563e)
   b(x+k*1.298,1.888,5.811,.045,3.42,.142,0x412e23)
   b(x+k*1.435,1.956,5.493,.129,3.134,.028,0xad8156)
  }
  b(x,3.121,5.669,3.05,.155,.348,0x503829)
  b(x,3.018,5.674,2.64,.034,.113,hot)
  b(x,4.198,6.058,2.911,2.038,.157,0x433022,-.24)
  b(x,4.812,5.966,1.514,.025,.047,0x8c6b49)
  b(x,4.107,5.829,.046,1.69,.075,0x624630)
  b(x,3.983,5.817,2.535,.042,.083,0x836248)
  b(x,.182,5.66,2.73,.055,.54,0x846b50)
  b(x,.231,5.888,2.61,.074,.026,0x302321)
  for(let sign of [-1,1])b(x+sign*.092,1.367,5.823,.024,.732,.035,0xb9a373)
 }

 b(67.053,3.123,7.655,.968,5.733,3.487,0x645144)
 for(let y of [1.06,1.82,2.58])b(67.624,y,7.655,.11,.058,3.38,0xa9804f)
 // Animated billboard campaigns are intentionally simplified to a still
 // editorial treatment. No product artwork or performer images are copied.
 for(let [start,end] of [[-.84,14.26],[14.29,34.63],[34.65,45.18],[45.19,68.38]]){
  let x=(start+end)/2,d=3.351+x*.00535,w=end-start
  b(x,9.515,d-.165,w,7.079,.302,0x393a3d)
  rim(x,9.516,d-.329,w,7.064,.106,metal)
  const sign=make(1280,426,(c,W,H)=>{
   const g=c.createLinearGradient(0,0,W,H)
   g.addColorStop(0,'#8c171c');g.addColorStop(.6,'#d63a32');g.addColorStop(1,'#731920')
   c.fillStyle=g;c.fillRect(0,0,W,H)
   c.fillStyle='#ffffff13';c.beginPath();c.moveTo(0,0);c.lineTo(518,0);c.lineTo(984,426);c.lineTo(415,426);c.fill()
   words(c,'HSBC Life',W*.5,H*.448,111,'#ffe7de',963)
   words(c,'滙豐人壽',W*.5,H*.707,48,'#f0dbd3',816)
  })
  if(start>44||start<0)face(x,9.52,d-.332,w-.15,6.882,sign)
  else {
   const panelMap=make(1056,448,(c,W,H)=>{
    let g=c.createLinearGradient(0,0,W,H)
    g.addColorStop(0,start<20?'#224842':'#525954');g.addColorStop(1,start<20?'#51664a':'#784e42')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    words(c,start<20?'財富傳承':'未來財富',W*.5,206,94,'#e3dfd2',816)
    words(c,'HSBC Life',W*.5,321,45,'#f3eee5',854)
   })
   face(x,9.52,d-.332,w-.15,6.882,panelMap)
  }
  for(let i=.55;i<w-.37;i+=1.86){
   b(start+i,13.189,d-.87,.079,.075,1.34,metal)
   b(start+i,13.093,d-1.437,.763,.146,.35,iron)
   b(start+i,12.993,d-1.366,.562,.047,.27,hot)
   face(start+i,11.247,d-.481,3.15,6.349,light)
  }
 }
 // Projecting service bays, fan motors, grime bands and aluminium mullions.
 for(let [lo,hi] of [[-.55,13.96],[16.07,32.54],[34.63,51.21],[53.33,67.29]]){
  let W=hi-lo,n=lo>52?7:8
  for(let row=0;row<11;row++){
   let h=14.67+row*2.998
   for(let j=0;j<n;j++){
    let X=lo+W*(j+.5)/n,D=3.696+X*.005,w=W/n
    b(X,h,D,w-.23,1.611,.129,rand()<.115?0xb09b77:0x283037,.824)
    rim(X,h,D-.075,w-.235,1.626,.041,0x696963)
    b(X,h+.43,D-.11,w-.23,.043,.061,metal)
    b(X,h,D-.112,.035,1.55,.048,metal)
    b(X,h-.846,D-.128,w-.084,.079,.317,0x77736c)
    if(rand()>.226){
     const q=X+(rand()-.5)*.48
     b(q,h-.752,D-.399,.653,.419,.53,0x656259)
     b(q,h-.752,D-.691,.574,.342,.051,ink())
     for(let l=0;l<4;l++)b(q,h-.871+l*.081,D-.728,.557,.018,.024,0x7c776d)
    }
   }
  }
 }
 function ink(){return 0x202126}
 const surface=make(256,256,c=>{
  c.fillStyle='#fff';c.fillRect(0,0,256,256)
  for(let k=0;k<3286;k++){
   c.fillStyle='rgba(48,36,25,'+rand()*.103+')'
   c.fillRect(rand()*256,rand()*256,1+rand()*4,1+rand()**5*17)
  }
 },{vertexColors:true})
 surface.map.wrapS=surface.map.wrapT=T.RepeatWrapping
 function flush(){
  if(!pos.length)return
  let g=new T.BufferGeometry()
  g.setIndex(idx.slice());g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  root.add(new T.Mesh(g,surface));idx.length=pos.length=colors.length=uv.length=0
 }
 flush()
 // The clipped corner of Island Beverley. Bronze glazing and blue
 // stepped digital frontage visible from the diagonal crossing in 639.
 axis(1424.81,-413.90,1418.43,-416.17)
 b(L/2,9.869,-.115,L,10.608,.263,0x29241d,.68)
 for(let q=0;q<4;q++){
  b(L/2,5.367+q*2.165,-.273,L-.316,1.949,.148,0x19467d,.77)
  for(let i=0;i<7;i++)b((i+.5)*L/7,5.367+q*2.165,-.346,.021,1.949,.04,0x21334a)
 }
 panel(L/2,12.541,-.418,L-.32,1.343,'#cbd4e7','#1c3c78','Webull')
 panel(L/2,8.19,-.418,L-.611,1.395,'#234978','#f0f4fb','Webull')
 for(let [x,z,X,Z] of [[1436.68,-422.63,1425.31,-424.98],[1425.31,-424.98,1414.82,-427.14]]){
  axis(x,z,X,Z)
  const levels=x>1430?18:10
  b(L/2,21.031+levels*1.532,-.078,L,levels*3.06,.147,0x715631,-.732)
  for(let j=0;j<levels;j++){
   for(let i=0;i<8;i++){
    let X=(i+.5)*L/8
    b(X,22.493+j*3.06,-.167,L/8-.048,3.012,.068,rand()<.1?0xb1915a:rand()<.46?0x3e3529:0x272b2a,-.63)
    b(X,22.493+j*3.06,-.242,L/8,.041,.085,0x544a36)
   }
  }
 }
 flush()
 // The return at Island Beverley is a stepped and recessed arcade.
 for(let [x,z,X,Z] of [[1436.31,-423.74,1425.98,-420.09],[1425.98,-420.09,1423.92,-425.92],[1423.92,-425.92,1417.09,-423.51],[1417.09,-423.51,1415.94,-426.72]]){
  axis(x,z,X,Z)
  b(L*.5,1.979,-.168,L+.308,4.113,.398,0x362c2b,.524)
  const N=Math.max(2,Math.floor(L/1.301))
  for(let j=0;j<N;j++){
   let at=(j+.5)*L/N
   b(at,1.638,-.411,L/N-.064,2.807,.157,j%4===0?0x50342b:0x1f2229,.67)
   b(at,1.332,-.473,L/N-.057,.074,.135,0x7b7160)
   b(at,2.806,-.58,L/N*.733,.041,.237,hot)
   b(at,.737,-.558,L/N*.8,.977,.195,j%3===0?0x3c3024:0x2c3033,.324)
  }
  b(L*.5,3.359,-.462,L+.136,.591,.326,0x292730)
  b(L*.5,3.93,-.393,L+.254,.203,.82,0x817970)
  face(L*.5,1.623,-.694,L-.09,2.536,glass)
  face(L*.5,.172,-.907,L+1.278,3.896,light,0,true)
 }
 axis(1430.2,-419.79,1424.81,-413.90)
 b(L/2,11.828,-.095,L+.1,7.98,.181,0x112c59,.46)
 for(let j=0;j<12;j++)b(.316+j*.648,11.86,-.212,.027,7.886,.048,0x1e4572)
 panel(L/2,13.193,-.223,L-.256,1.718,'#244483','#ccd5f6','Webull')
 flush()
 // East Point Centre. The corner canopy, bent portals and broad illuminated
 // facade span between the two surveyed office towers.
 axis(...sogo)
 for(let [a,e] of [[12.62,28.13],[28.14,36.13],[36.18,50.4],[50.41,64.99],[65,73.46]]){
  const x=(a+e)/2,z=2.2+.0155*x
  const dep=x>50?2.348-(x-50)*.016:z
  if(a===36.18||a===12.62){
   shell(a,e,dep,3.695,a===36.18?7.941:5.851,a===36.18?0xaa8756:0x615443,1.545)
   for(let j=0;j<4;j++){
    const X=a+(j+.5)*(e-a)/4
    if(j===1||j===2){
     doors(X,dep+1.529,3.033,3.447,0x918163)
     const depth=a===36.18?7.65:5.54
     b(X,1.694,dep+depth,3.72,3.223,.072,0x463937,.46)
     for(let m of [-1,1]){
      b(X+m*.899,.739,dep+depth-.631,1.46,1.197,.711,m<0?0x847461:0x6c5444)
      b(X+m*.899,1.356,dep+depth-.654,1.511,.031,.735,0xffddb2)
      b(X+m*.899,2.349,dep+depth-.137,1.452,1.319,.071,0x756159,.67)
      for(let v=0;v<4;v++){
       b(X+m*.899,1.771+.304*v,dep+depth-.247,1.411,.032,.215,0xc0a07a)
       for(let k=0;k<6;k++)b(X+m*.899-.53+.199*k,1.875+.304*v,dep+depth-.25,.12,.087+.122*rand(),.108,[0x946757,0xc89f7d,0x75583c,0x523c35][(k+v)%4])
      }
     }
     b(X,2.989,dep+1.702,3.118,.227,.449,0x454443)
     for(let q of [-1,1])b(X+q*1.528,1.567,dep+1.577,.132,2.894,.291,0x706760)
    }
    else {
     vitrine(X,dep+.869,2.31)
     b(X,1.933,dep+1.531,2.461,1.941,.227,j===0?0x6f3133:0x383745,.796)
     b(X,2.937,dep+.79,2.392,.065,.132,0xf0d6aa)
     for(let k=-1;k<=1;k++)b(X+.61*k,1.491,dep+.923,.347,.789,.279,0xd4bb95,.447)
    }
    face(X,2.813,dep+.23,3.948,3.639,light)
   }
  }else room(a,e,dep,3.695,(a===65?5.22:4.183),a===28.14?0x5f5049:0x514336,4)
  for(let p=a+.381;p<e;p+=2.768){
   b(p,3.621,1.944,.558,.073,.503,hot)
   b(p,1.871,1.877,.077,3.71,.164,metal)
   b(p,.288,1.877,.147,.304,.245,0x3c3d3a)
   b(p,.173,1.877,.247,.061,.304,0x5b5450)
   b(p,.398,1.877,.151,.043,.236,0xb6a891)
   face(p,.188,1.841,1.23,.962,shade,0,true)
   face(p,.174,1.808,.547,.562,shade,0,true)
  }
 }
 shell(.39,11.017,3.073,6.792,7.75,0x66523e,1.346)
 for(let j=0;j<4;j++){
  const x=1.722+j*2.495
  doors(x,4.36,2.176,4.562,0x999992)
  b(x,4.949,6.795,2.45,.239,3.692,0x73674e)
  for(let k=0;k<4;k++)b(x-.741+k*.491,4.793,5.85,.141,.082,.14,0xffedc9)
  face(x,4.316,4.136,3.599,4.1,light)
 }
 for(let k of [1.17,9.963]){
  b(k,2.211,3.868,1.261,4.141,.352,0x8a6c48,.912)
  panel(k,2.572,3.544,1.104,1.348,'#e9d5b7','#864550','SOGO','FUN')
 }
 b(5.42,.178,1.911,10.51,.052,2.92,0x6d6860)
 face(5.352,.211,2.173,13.781,6.216,light,0,true)
 for(let i=0;i<4;i++){
  let x=1.722+i*2.495
  rim(x,2.456,2.922,2.147,4.557,.134,0x989788)
  b(x,4.724,2.816,2.044,.072,.236,hot)
  b(x,2.593,3.217,.073,4.855,.161,metal)
  b(x,1.88,2.81,.033,1.17,.041,0xa9804f)
 }
 
 for(let i=0;i<6;i++){
  const x=1.051+i*1.69
  b(x,5.638,3.058,1.55,1.547,.147,0x9d8669,.744)
  b(x,5.744,2.957,.871,.056,.029,0xe5b282)
 }
 b(5.714,6.759,1.751,11.926,.279,4.116,0x8a8787)
 for(let j=0;j<21;j++)b(.151+j*.56,6.593,1.563,.275,.037,1.374,j%4?0x766f62:hot)
 b(5.53,6.724,-.34,11.682,.152,.196,0xf7dab5)
 b(5.37,12.565,2.371,8.344,7.412,.331,0x93856f,-.82)
 const word=make(1024,340,(c,w,h)=>{
  c.shadowColor='#ffdf91';c.shadowBlur=25
  words(c,'SOGO',512,180,298,'#f4cc73',925)
  c.shadowBlur=0;words(c,'SOGO',512,178,291,'#1073ca',916)
 },{transparent:true,depthWrite:false,alphaTest:.078})
 face(5.446,12.318,2.116,7.484,2.7,word)
 for(let i=1;i<21;i++)b(1.29+i*.398,12.565,2.196,.013,7.12,.033,0x685f56)
 face(5.31,9.743,2.088,12,4.594,light)
 for(let x of [2.373,5.52,8.717]){
  face(x,9.089,2.055,5.969,2.611,light)
  b(x,8.971,2.109,3.017,.056,.244,hot)
 }
 axis(1401.94,-416.98,1391.06,-448.41)
 b(6.311,12.611,-.166,12.698,7.666,.372,0x706a65,-.522)
 face(6.605,12.354,-.377,7.431,2.641,word)
 b(6.26,9.087,-.361,12.617,.139,.272,hot)
 b(6.26,6.931,-1.014,12.79,.17,2.306,0x766f64)
 for(let j=0;j<6;j++)b(6.26,7.181+.307*j,-2.115+.31*j,12.775,.336,.471,0x605c54)
 b(6.26,6.831,-2.175,12.79,.097,.142,hot)
 for(let i=0;i<7;i++){
  let x=.702+i*1.817
  b(x,3.556,-.136,.093,6.729,.216,0xaba7a4)
  b(x,5.542,-.091,1.744,2.239,.095,0xb39471,.8)
  b(x,6.668,-.721,.264,.086,.372,hot)
 }
 face(6.317,9.5,-.428,14.1,4.062,light)
 axis(1402.045,-416.947,1400.31,-414.45)
 const roundel=make(384,384,c=>{
  c.beginPath();c.arc(192,192,163,0,Math.PI*2);c.fillStyle='#ffdf88';c.fill()
  c.lineWidth=25;c.strokeStyle='#087cc1';c.stroke();c.fillStyle='#107ac0'
  c.beginPath();c.moveTo(96,77);c.lineTo(288,77);c.lineTo(96,307);c.lineTo(288,307);c.closePath();c.fill()
 },{alphaTest:.27})
 b(L/2,12.554,-.036,L,7.6,.303,0x80766f,-.75)
 face(L/2,12.352,-.203,2.51,2.51,roundel)
 // The side and the top of both towers are wrapped with bands of dark windows.
 function fenestration(x,z,X,Z,base,N,m){
  axis(x,z,X,Z)
  b(L/2,base+N*1.751,-.053,L,3.5*N,.17,0x746e65,-.33)
  for(let j=0;j<N;j++){
   let y=base+1.708+j*3.5
   b(L/2,y,-.176,L,1.858,.147,0x14191d,.52)
   b(L/2,y-.988,-.234,L,.061,.163,0x818080)
   for(let i=0;i<m;i++){
    const x=(i+.5)*L/m
    if(rand()<.158)b(x,y,-.269,L/m-.115,1.641,.041,rand()<.6?0x91745a:0x7a8984,.83)
    b(i*L/m,y,-.243,.082,1.883,.126,0x645f5c)
   }
  }
 }
 fenestration(1390.81,-412.89,1351.69,-411.3,29.78,16,24)
 fenestration(1394.06,-416.5,1390.81,-412.89,29.78,16,3)
 fenestration(1393.33,-434.32,1394.06,-416.5,29.78,16,11)
 fenestration(1351.7,-411.23,1317.39,-409.83,29.78,16,21)
 axis(1393.33,-434.32,1394.06,-416.5)
 b(L/2,23.339,-.138,L,16.015,.312,0x89827b,-.33)
 for(let j=0;j<15;j++)b(L/2,15.687+j,-.314,L,.022,.038,0x686565)
 for(let i=0;i<16;i++)b(.511+i*1.1,23.27,-.322,.023,15.913,.052,0x685e5c)
 axis(1394.06,-416.5,1390.81,-412.89)
 b(L/2,23.311,-.421,L+.24,15.7,.849,0x84807d,.16)
 for(let i=0;i<16;i++)b(L/2,15.689+i,-.873,L+.219,.029,.071,0x655f5f)
 axis(1390.71,-412.28,1317.7,-409.29)
 // A reduced in-house retail message, laid out for the measured 73 m screen.
 // No third-party campaign photography, faces or moving footage.
 const led=make(2048,512,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,w,0)
  for(let [t,col] of [[0,'#972220'],[.35,'#c7342a'],[.65,'#b32c21'],[1,'#911520']])g.addColorStop(t,col)
  c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#ffdfa124'
  for(let i=0;i<9;i++){c.beginPath();c.ellipse(349,256,275+i*46,244+i*32,-.46,0,Math.PI*2);c.lineWidth=2;c.strokeStyle='#f8c18c59';c.stroke()}
  words(c,'SOGO',346,244,144,'#fff0ce',458)
  words(c,'THANKFUL WEEK',1293,191,122,'#fff0dc',1325)
  words(c,'崇 光 感 謝 週',1292,342,83,'#f4c391',914)
  c.fillStyle='#17102120'
  for(let j=0;j<h;j+=4)c.fillRect(0,j,w,1)
 },{fog:true})
 b(L/2,18.344,-.252,L,19.74,.534,black)
 face(L/2,18.352,-.572,L-.55,19.024,led)
 b(37.012,8.342,-.201,72.136,.139,.528,iron)
 for(let i=1;i<30;i++)b(i*2.391,5.961,.195,.037,4.66,.11,0x767674)
 for(let j=0;j<12;j++){
  let x=2+j*5.922
  b(x,3.788,.126,5.895,.19,1.34,0x8a8477)
  b(x,3.667,-.534,5.911,.053,.084,0xb7aa98)
  for(let i=0;i<4;i++)b(x+(i-1.5)*1.351,3.637,.265,.128,.085,.374,hot)
 }
 axis(...sogo)
 // The body below the media wall follows the podium's slight bend.
 for(let j=0;j<68;j++){
  const X=11.087+j*1.073
  b(X,6.113,.123-X*.014,1.066,4.626,.156,j%3===0?0x797976:0x827d76,-.49)
  b(X+.522,6.113,-.012-X*.014,.026,4.598,.051,metal)
 }
 b(11.718,1.86,1.756,1.891,3.636,.293,0x3c3835)
 b(29.169,1.879,1.77,2.443,3.686,.36,0x302c2b)
 for(let x of [11.129,12.212,28.223,29.958]){
  b(x,1.865,1.975,.049,3.584,.062,white)
 }
 face(42.81,6.38,-.814,7.511,2.559,word)
 b(39.079,3.613,-.711,56.629,.13,.749,0x545254)
 for(let k=0;k<5;k++){
  const x=12.631+k*12.4
  b(x,1.829,1.931,.598,3.645,.622,0x363437)
  b(x,1.879,1.578,.116,3.387,.062,0xaa9472)
  face(x,.216,1.562,3.147,2.263,shade,0,true)
 }
 room(73.399,91.02,1.808,2.405,4.332,0x584232,4)
 b(84.615,3.03,1.221,22.381,1.273,.421,0x464445)
 for(let j=0;j<3;j++){
  const X=91.785+j*1.694
  b(X,1.298,1.209,1.697,2.514,.532,0x292928,-.47)
  rim(X,1.337,.919,1.624,2.292,.089,stone)
  b(X,1.193,.834,.036,.791,.081,metal)
  b(X,2.273,.871,1.422,.058,.161,hot)
 }
 for(let x of [74,77.2,80.6,84,87.4,90.63]){
  b(x,1.337,1.419,.119,2.402,.29,0xa68f76)
  b(x+1.283,2.394,1.137,1.995,.052,.103,hot)
 }
 // Opaque west return of the podium; thin recessed panel seams
 // replace the old bled atlas at the end of the larger screen.
 for(let i=0;i<11;i++){
  const X=84.821+i*1.065
  b(X,11.553,-.092,1.059,15.656,.285,i%3?0x646873:0x656871,-.77)
  b(X+.524,11.524,-.26,.021,15.62,.044,0x494651)
 }
 for(let y of [3.763,8.653,13.721,18.871])b(90.327,y,-.241,11.723,.126,.217,0x39373d)
 // Moulded band around the glass display cases.
 for(let x of [76.2,82.7,88.21]){
  b(x,1.447,1.066,.191,2.754,.265,metal)
  b(x,1.447,.909,.057,2.653,.058,0xc0b595)
 }
 // Lower display windows sit under the long horizontal blade.
 for(let i=0;i<6;i++){
  let x=2+i*11.781
  face(x,.224,-1.892,17.76,7.395,light,0,true)
 }
 flush()
 // From the western end of East Point Centre to the Percival Street overpass.
 // Local x increases in the direction of travel. Where the banks are shut,
 // metallic grilles sit over the recessed door rather than a photograph.
 function grill(x,y,z,w,h){
  b(x,y,z,w,h,.121,0x2b2b2a,-.79)
  rim(x,y,z-.09,w,h,.088,metal)
  for(let k=0;k<h;k+=.09)b(x,y-h*.5+k,z-.078,w,.019,.035,k%1>.3?0x6c6664:0x555456)
 }
 function mullions(x,z,w,y,h,count,shade){
  const pitch=w/count
  b(x,y,z,w,h,.152,shade,.313)
  for(let j=0;j<count;j++){
   let X=x-w*.5+pitch*(j+.5)
   b(X,y,z-.135,pitch-.106,h-.189,.161,rand()<.117?0xa67b56:0x1d252d,.62)
   b(X,y+.11*h,z-.239,pitch,.044,.051,0x545861)
   if(j%3===1)for(let i=0;i<5;i++)b(X,y+.395*h-i*.124,z-.228,pitch-.187,.071,.067,0x504942)
  }
  rim(x,y,z-.23,w,h,.112,shade)
 }
 // The 2021 interior shows fretted instruments on trestles and an upright
 // keyboard against the wall. Geometry only; no interactive instrument.
 const body=new T.Shape()
 body.moveTo(0,0)
 body.bezierCurveTo(-.21,0,-.245,.19,-.153,.293)
 body.bezierCurveTo(-.068,.393,-.225,.483,-.126,.568)
 body.quadraticCurveTo(0,.663,.126,.568)
 body.bezierCurveTo(.225,.483,.068,.393,.153,.293)
 body.bezierCurveTo(.245,.19,.21,0,0,0)
 const guitar=new T.ExtrudeGeometry(body,{depth:.124,bevelEnabled:false,curveSegments:6})
 function strings(x,y,z,s,c){
  b(x,y,z,s,s,s,c,-.29,guitar)
  b(x,y+.76*s,z-.025,.054*s,.689*s,.045*s,0x322019)
  b(x,y+1.142*s,z-.02,.083*s,.166*s,.056*s,0x694427)
  for(let t of [-1,1])for(let j=0;j<3;j++)b(x+t*.056*s,y+(1.092+j*.046)*s,z-.028,.036,.021,.021,0xc8b690)
  b(x,y+.346*s,z-.027,.129*s,.127*s,.024,0x2b1814,0,ball)
  b(x,y+.197*s,z-.032,.176*s,.039*s,.018,0x2b1912)
  for(let t of [-1,1])b(x+t*.014*s,y+.627*s,z-.051,.004,.862*s,.007,0xd1c2a6)
  b(x,y+.68*s,z-.075,.115*s,.145*s,.011,0xe8d9b5)
  b(x,y-.061,z+.035,.337*s,.109,.339,iron)
 }
 axis(1304.91,-409.84,1291.05,-409.21)
 shell(.014,6.463,.014,4.761,5.48,0x765339)
 shell(6.474,L,.014,4.761,6.34,0xb19e82)
 panel(3.254,3.634,-.137,6.252,1.096,'#2e2320','#eee1cc','六福珠寶  LUKFOOK JEWELLERY','',83)
 doors(3.204,.682,1.489,2.988,0xb49462)
 for(let side of [-1,1]){
  const x=3.23+side*2.02
  vitrine(x,.911,2.136,.82)
  b(x,1.486,1.389,2.164,1.549,.107,side>0?0x4b141a:0xb08e5c,-.68)
  for(let i=-2;i<=2;i++){
   let H=1.213+.119*(2-Math.abs(i)),X=x+i*.376
   b(X,H,.979,.341,.621,.229,side>0?0x962e34:0xf3e6ca,.28,ball)
   for(let k=-3;k<=3;k++)b(X+.039*k,H-.087+.018*k*k,.836,.045,.043,.036,0xffc25e,0,ball)
   b(X,.998,.654,.18,.078,.014,0xd3b6a1)
  }
  b(x,2.689,1.024,2.26,.106,.821,0xb3865d)
  b(x,2.619,.774,2.152,.041,.067,hot)
  face(x,1.745,.637,2.848,3.252,light)
 }
 panel(10.158,3.817,-.146,7.22,1.218,'#c3baaa','#2e2928','YAMAHA')
 doors(10.066,.717,1.835,2.987,metal)
 for(let [X,z,K] of [[6.958,.909,5],[11.46,1.143,4],[7.246,2.615,4],[10.937,3.821,5]]){
  b(X+(K-1)*.236,.247,z+.046,K*.461,.158,.38,iron)
  for(let j=0;j<K;j++)strings(X+j*.472,.378,z,.853+rand()*.227,[0xbd6933,0x45251f,0xb78963,0x5c3e31,0xa64a29][j])
 }
 for(let i=0;i<8;i++){
  b(6.93+i*.871,2.951,5.923,.762,1.365,.155,0x755444)
  strings(6.93+i*.871,2.075,5.644,.936,i%2?0xdb9964:0x8f4930)
 }
 b(12.051,.764,4.954,2.49,1.151,.431,ink())
 b(12.051,1.075,4.628,2.43,.103,.441,0xe6dac6)
 for(let k=0;k<36;k++)if(![2,6].includes(k%7))b(10.908+.065*k,1.145,4.681,.041,.064,.227,black)
 b(12.018,.59,3.987,1.021,.185,.493,0x492625)
 for(let k of [-1,1])b(12.018+k*.43,.376,3.987,.066,.431,.064,black)
 for(let j=0;j<4;j++){
  b(7.56+j*1.841,3.095,.452,.109,.231,.109,metal)
  b(7.56+j*1.841,2.978,.452,.151,.027,.151,hot)
 }
 b(6.909,4.638,-.191,13.818,.141,.512,ink())
 b(6.921,10.019,-.719,13.919,10.324,.512,0x4a4136,-.387)
 for(let j=0;j<17;j++)b(.251+j*.813,10.019,-1.015,.059,10.219,.136,0x746b5a)
 for(let j=0;j<4;j++){
  mullions(6.917,-1.109,13.622,6.23+j*2.508,2.149,11,0x554737)
 }
 for(let j=0;j<8;j++)b(.312+j*1.78,4.432,-.524,.537,.057,.186,hot)
 face(6.891,.157,-1.844,15.149,6.437,light,0,true)
 // Twin structures behind the dark double-height watch boutique.
 axis(1291.03,-408.72,1278.06,-408.23)
 for(let j=0;j<2;j++){
  const x=3.261+6.522*j
  shell(x-3.237,x+3.222,.007,5.036,6.759,0x544134,1.317)
  doors(x,.934,2.149,3.118,0x939697)
  b(x,.614,4.311,3.718,.915,.938,0x573824)
  b(x,1.128,4.311,3.779,.109,.974,0x976d44)
  for(let q of [-1,1]){
   b(x+q*1.387,1.61,.471,.174,3.21,1.028,iron)
   b(x+q*2.084,1.841,.202,1.457,.069,.64,0xb09561)
  }
  if(j===0){
   b(x+1.836,.741,.332,.523,1.184,.257,0xca954c)
   b(x+1.836,1.169,.182,.439,.078,.011,hot)
  }
  for(let i=0;i<9;i++){
   b(x+(i%3-1)*1.838,3.039,1.436+Math.floor(i/3)*1.458,.094,.048,.094,0xe2c496)
  }
  for(let k of [-1,1]){
   const X=x+2.372*k
   b(X,1.154,.915,1.411,1.865,.097,0x281f1a,.66)
   rim(X,1.172,.418,1.416,1.874,.047,0x886b43,.411)
   b(X,.435,.616,1.322,.458,.581,0x413328,.24)
   b(X,2.043,.579,1.317,.042,.354,hot)
   face(X,1.362,.294,1.51,2.111,light)
   face(X,1.362,.269,1.294,1.43,glass)
   for(let h of [.689,1.131,1.568]){
    b(X,h,.617,1.312,.03,.493,0xc4a466)
    for(let t of [-1,0,1]){
     b(X+t*.413,h+.144,.555,.224,.238,.194,0x59412c)
     b(X+t*.413,h+.182,.421,.061,.196,.023,t%2?0x252528:0x58432b)
     b(X+t*.413,h+.183,.392,.152,.149,.042,0xe5b761,0,ball)
     b(X+t*.413,h+.183,.375,.084,.084,.014,t%2?0x182237:0xdbcdaa,0,ball)
    }
   }
  }
  b(x,4.031,-.206,6.523,1.721,.484,0x1c1f22,.44)
  b(x,5.289,-1.391,6.517,.407,3.223,0x222229,.58)
 }
 panel(3.237,3.779,-.494,6.313,1.071,'#202021','#fff1d3','BREITLING','',86)
 b(6.539,12.35,-3.224,12.948,14.735,.571,0x201e20,.72)
 for(let j=0;j<20;j++)b(.215+j*.654,12.334,-3.547,.033,14.598,.048,0x454344)
 for(let h of [6.821,10.235,13.649,17.063])mullions(6.511,-3.579,12.78,h,2.971,11,0x27282a)
 b(12.591,11.04,-2.241,.741,11.355,3.415,0x19191b,.12)
 const blade=make(256,1368,c=>{
  c.fillStyle='#17171a';c.fillRect(0,0,256,1368)
  c.translate(126,687);c.rotate(-Math.PI/2)
  words(c,'BREITLING',0,0,173,'#ffdfac',1187)
 })
 for(let k of [-1,1])face(12.591+k*.408,11.119,-2.256,3.231,10.997,blade,-k*Math.PI/2)
 flush()
 // Citibank illuminated glass skin. The slot adjacent to Bank of China is inset.
 axis(1278.03,-409.45,1263.76,-408.84)
 b(L*.5,1.318,-.609,L,2.681,.299,0x191e27)
 for(let i=0;i<5;i++){
  const x=1.459+i*2.826
  if(i===0){
   // Closed outer vestibule with inset service terminals.
   b(x,1.305,-1.133,2.751,2.621,.438,0x273544)
   cash(x-.56,-1.452,.978,0x245994)
   cash(x+.56,-1.452,.978,0x245994)
   b(x,2.502,-1.452,2.642,.103,.565,0xcfd6cf)
   face(x,.161,-1.655,3.21,2.892,light,0,true)
  }else if(i===1||i===3){
   b(x,1.241,-.794,2.55,2.289,.117,0x323739,.76)
   for(let t of [-1,1]){
    b(x+t*.679,1.093,-.861,1.187,1.467,.037,0x283443,.63)
    b(x+t*.33,.976,-.936,.036,.587,.078,0xad9872)
    b(x+t*.91,1.266,-.892,.409,.637,.039,t===-1?0x19495a:0x995a32)
   }
   face(x,1.242,-.902,2.547,2.224,glass)
   face(x,.16,-1.578,3.217,2.467,light,0,true)
   rim(x,1.222,-.887,2.52,2.24,.068,metal)
   b(x,1.28,-.895,.035,2.217,.056,metal)
   b(x,2.168,-.891,2.249,.064,.073,hot)
  }else grill(x,1.262,-.797,2.774,2.3)
 }
 b(L*.5,3.076,-1.901,L,1.206,2.291,0x858582,-.29)
 panel(L*.5,2.856,-3.113,4.57,.411,'#122238','#aacbf9','花旗銀行   citibank')
 b(L*.5,7.672,-1.907,L,8.476,1.268,0x15487b)
 const blue=make(1024,640,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#1188d9');g.addColorStop(.5,'#093b91');g.addColorStop(1,'#061439')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#0a0d1855'
  for(let i=0;i<11;i++)c.fillRect(9+i*100,0,3,640)
  for(let i=0;i<4;i++)c.fillRect(0,12+i*202,1024,2)
  words(c,'citibank',512,509,107,'#e5e5e7',423)
  c.beginPath();c.arc(408,513,102,4.006,5.391);c.strokeStyle='#e3172c';c.lineWidth=11;c.stroke()
 })
 face(L*.5,7.661,-2.578,14.159,8.243,blue)
 for(let j=0;j<11;j++)b(.334+j*1.356,7.645,-2.63,.039,8.219,.063,0x152e54)
 mullions(L*.5,-1.288,13.828,13.846,3.514,9,0x463d38)
 // Bank of China, metal fins and projecting blade registered to its east edge.
 axis(1263.74,-409.13,1243.06,-408.07)
 b(12.02,9.326,-.39,17.451,11.452,.56,0x361b1b,-.27)
 for(let j=0;j<80;j++){
  let X=3.374+j*.216
  b(X,9.388,-.792,.076,11.167,.495,(X<13.211||X>16&&j%2===1)?0x602321:0x9a9693,-.344)
 }
 b(12.059,3.29,-.572,17.571,1.19,.57,white)
 panel(12.166,3.365,-.916,14.786,1.012,'#bfbdb8','#2c2625','中國銀行（香港） BANK OF CHINA (HONG KONG)','',77)
 const emblem=make(384,384,c=>{
  c.beginPath();c.arc(192,192,159,0,Math.PI*2);c.strokeStyle='#991e24';c.lineWidth=42;c.stroke()
  c.strokeRect(127,127,130,130);c.fillStyle='#991e24'
  c.fillRect(172,38,40,103);c.fillRect(172,237,40,107)
 },{alphaTest:.26})
 face(16.829,9.327,-1.127,4.668,4.668,emblem)
 b(2.937,12.154,-1.587,.243,8.472,2.945,0x87817e)
 const bladeBOC=make(256,1090,c=>{
  c.fillStyle='#c4b6af';c.fillRect(0,0,256,1090)
  for(let j=0;j<4;j++)words(c,'中國銀行'[j],136,185+j*225,128,'#45372f',201)
 })
 for(let k of [-1,1])face(2.937+k*.145,12.15,-1.587,2.841,8.427,bladeBOC,-k*Math.PI/2)
 for(let j=0;j<7;j++){
  let X=4.278+j*2.439
  if(j===1){
   b(X,1.247,-.394,2.437,2.541,.317,0xb3afa7,.626)
   cash(X,-.831,1.115,0x8e232b)
   b(X,2.374,-.81,1.474,.067,.489,hot)
  }else if(j===0||j===4||j===5){
   b(X,1.426,-.257,2.429,2.58,.118,0x574c45,.462)
   rim(X,1.42,-.494,2.277,2.514,.084,0xa7a19b)
   for(let t of [-1,1]){
    b(X+t*1.131,1.417,-.486,.188,2.613,.507,0xadada7)
    b(X+t*.556,1.344,-.338,1.066,2.164,.078,0x383937,.421)
    b(X+t*.676,1.567,-.393,.521,.721,.052,t<0?0x883331:0x877257)
    b(X+t*.12,1.082,-.461,.044,.667,.125,metal)
   }
   face(X,1.429,-.511,2.241,2.453,glass)
  }else grill(X,1.414,-.282,2.407,2.571)
  if(j===2||j===3){
   b(X,1.426,-.407,1.572,1.937,.128,0x392523)
   b(X,1.43,-.492,1.473,1.806,.048,j===3?0x793331:0x463e39)
   b(X,1.523,-.531,1.318,.913,.046,j===2?0x896746:0xce9d77)
   for(let k=0;k<4;k++)b(X,2.274-k*.061,-.548,k%2?.707:1.102,.024,.044,0xe6ccac)
  }
  b(X,2.685,-.578,1.986,.048,.251,hot)
  face(X,.179,-.882,4.524,3.875,light,0,true)
 }
 b(1.526,6.18,-.213,3.376,12.363,.429,0x4a4744)
 for(let j=0;j<13;j++)b(.078+j*.248,8.465,-.477,.043,11.764,.063,metal)
 // Alliance House, CCB and the bridge-facing red entrance of Causeway Bay Plaza 1.
 axis(1243.15,-406.83,1232.77,-406.31)
 shell(0,L,.007,2.453,4.678,0x724e32,1.164)
 doors(L*.5,.63,2.09,2.407,0xac8a54)
 for(let q of [1.18,3.055,7.401,9.391]){
  vitrine(q,.974,1.745,.987,0x712225)
  b(q,1.572,1.668,1.671,1.39,.146,0x613130,.829)
  b(q,2.043,.844,1.751,.076,.619,hot)
  for(let i=-3;i<=3;i++){
   const Y=1.18+.1*Math.cos(i)
   b(q+i*.217,Y,.96,.133,.292,.141,0x6d1c1d)
   b(q+i*.217,Y+.061,.856,.114,.079,.056,0xe9a344,0,ball)
  }
 }
 panel(5.27,2.898,-.408,10.24,.849,'#342627','#d3cbc6','周生生   Chow Sang Sang','',96)
 panel(5.32,4.087,-2.094,10.349,1.276,'#a3a098','#413d37','聯合大廈    ALLIANCE HOUSE','',76)
 for(let h of [6.228,9.2,12.17,15.14,18.11,21.05])mullions(5.159,-.166,10.347,h,2.913,7,0x664838)
 axis(1231.36,-407.60,1223.92,-404.83)
 b(1.808,1.364,.583,3.626,2.723,.231,0x3b322c)
 b(1.772,1.264,.192,2.517,2.491,.091,0x1f2128,.839)
 rim(1.833,1.365,-.117,2.72,2.491,.085,metal)
 for(let t of [-1,1]){
  b(1.833+t*.215,1.03,-.17,.042,.711,.068,0xa88157)
  b(1.833+t*.729,1.598,.121,.544,.753,.039,0x806752)
 }
 face(1.833,1.292,-.119,2.62,2.461,glass)
 for(let j=0;j<2;j++)grill(4.664+j*2.078,1.347,-.277,2.054,2.618)
 panel(4.47,3.257,-.428,5.589,.932,'#acc1ca','#12395c','中國建設銀行 CCB','',88)
 b(1.037,3.928,-.242,1.927,2.197,.324,0x44352a)
 panel(.81,3.922,-.441,1.63,1.85,'#3d322b','#ceb479','CIRCLE','PLAZA',92)
 for(let x of [1.31,4.377,6.727]){
  face(x,.188,-.554,3.23,2.464,light,0,true)
  b(x,2.655,-.46,.52,.069,.191,hot)
 }
 axis(1231.50,-407.25,1223.37,-404.00)
 b(L/2,11.134,-.157,L+.073,9.17,.417,0x50494a)
 for(let t=0;t<3;t++)mullions(L/2,-.432,L-.124,8.177+t*2.921,2.734,6,0x555b61)
 b(L/2,6.696,-.583,L,.252,.31,0xaca59a)
 b(L/2,5.114,-.082,L-.1,2.762,.288,0x2f4256)
 b(1.017,1.759,-.631,1.681,3.409,.241,0x282728)
 rim(1.017,1.535,-.8,1.296,2.552,.072,metal)
 b(1.017,1.535,-.804,.027,2.558,.07,0x9e9178)
 b(L/2,4.996,-.291,L-.461,1.593,.095,0x6284a4,.513)
 panel(L/2,4.887,-.418,L*.666,.83,'#425f83','#bed4ed','CCB  亞洲')
 
 axis(1224.14,-401.43,1191.58,-387.05)
 b(L/2,3.713,.103,L,.619,.561,0x771c21)
 b(.332,1.704,-.143,.721,3.265,.546,0x74716e)
 for(let j=0;j<13;j++){
  let X=1.328+j*2.701
  if(j===0||j===4||j===11)grill(X,1.599,.13,2.646,2.971)
  else if(j>=7&&j<=9){
   // Recessed mall entrance behind the broad red portal. Side displays
   // use the 2022 interior photograph for finish and scale only.
   b(X,1.564,2.927,2.749,2.979,.162,0x3b3232)
   b(X,.163,1.254,2.721,.064,3.521,0xb39577)
   b(X,3.007,1.218,2.745,.123,3.411,0xaf926d)
   for(let k=0;k<8;k++){
    b(X,2.908,-.161+k*.399,2.724,.056,.039,0x766861)
    if(k%2===0)b(X,2.865,-.169+k*.399,.362,.038,.246,0xffdfab)
   }
   for(let k of [-1,1]){
    b(X+k*.64,1.62,2.741,1.197,2.558,.067,j===8?0x725443:0xc09461)
    b(X+k*.64,2.586,2.655,.916,.109,.059,0xf8ddb3)
    b(X+k*.062,1.565,-.123,.041,2.719,.078,0x99836a)
    b(X+k*.145,1.478,-.179,.031,.812,.045,0xd2b68a)
   }
   if(j!==8){
    const side=j===7?-1:1
    b(X+side*.579,.648,1.161,1.329,.936,2.702,0x8a7355)
    for(let k=0;k<7;k++){
     b(X+side*.359,1.213,.131+.314*k,.213,.176,.169,0x523d39)
     b(X+side*.25,1.25,.131+.314*k,.071,.111,.095,0xd8b486)
    }
    b(X+side*.552,1.717,1.155,1.294,.041,2.708,hot)
   }
   face(X,1.564,-.182,2.61,2.709,glass)
   face(X,.212,-.483,4.62,3.811,light,0,true)
  }else if(j<4||j===6){
   b(X,1.55,.483,2.671,2.965,.143,j===6?0x443936:0x43251d)
   b(X,.611,-.169,2.53,.875,.718,0x72513b)
   b(X,1.064,-.223,2.401,.07,.647,0xffda9b)
   for(let k=0;k<5+j%2;k++){
    let xx=X-1.003+k*(2/(4+j%2)),h=.171+.146*Math.cos(k+j)**2
    b(xx,1.11+h/2,-.289,.236,h,.193,0x5b2223)
    b(xx,1.13+h*.81,-.395,.119,.065,.032,0xf9c175)
   }
   for(let k of [-1,1]){
    b(X+k*.746,2.096,.216,.852,1.266,.122,j===3?0xb88765:0x855745)
    b(X+k*.746,2.673,-.131,.654,.057,.061,hot)
   }
   rim(X,1.52,-.525,2.485,2.711,.078,0x967454)
   face(X,1.544,-.549,2.563,2.725,glass)
  }else{
   b(X,1.561,.112,2.624,2.968,.163,0x292628)
   for(let k=0;k<8;k++)b(X-1.115+.318*k,1.48,-.204,.043,2.711,.131,0x5f544d)
   for(let k=0;k<6;k++)b(X,1.04+.287*k,-.313,2.38,.042,.253,0x9e8d79)
   b(X,2.815,-.342,2.345,.098,.112,hot)
   face(X,1.55,-.551,2.591,2.745,glass)
  }
  b(X+1.303,1.614,-.153,.119,3.126,.417,metal)
  b(X,3.154,.076,1.984,.087,.151,hot)
  face(X,.16,.199,4.243,4.243,light,0,true)
 }
 panel(6.313,3.216,-.258,7.728,.759,'#632222','#e3c59a','周大福  CHOW TAI FOOK','',97)
 b(23.583,5.442,-.356,10.213,4.22,.264,0x9c958a)
 for(let k of [-1,1]){
  b(23.583+4.674*k,5.797,-.498,.963,4.86,.68,0x8c262a)
  b(23.583+2.1*k,8.087,-.473,4.825,.65,.642,0x8c262a)
 }
 panel(23.596,4.552,-.807,9.691,1.15,'#bdb9ae','#651b23','Causeway Bay Plaza 1','銅鑼灣廣場一期',78)
 // Reflected commercial strip at the edge of the overpass, in front
 // of the original retained banded tower. Distant upper storeys stay intact.
 for(let j=0;j<5;j++){
  let y=6.419+j*3.842
  mullions(17.69,-.053,34.525,y,2.689,19,0x555351)
  b(17.68,y+1.836,-.053,34.565,.854,.214,0x777578,-.151)
 }
 b(23.58,5.97,-.822,8.27,2.119,.281,0x46444a)
 for(let i=-3;i<=3;i++){
  b(23.58+i*1.136,6.028,-1.033,1.053,1.611,.202,i%2?0x5c5247:0x292935)
  b(23.58+i*1.136,6.619,-1.152,.721,.043,.081,0xe3ca95)
 }
 for(let i=0;i<9;i++)b(2.411+i*3.789,4.276,-.313,3.738,.227,.653,0x712124)
 axis(1191.56,-389.85,1188.27,-393.46)
 b(L/2,2.165,-.279,L,4.152,.576,0x27282a)
 rim(L/2,1.712,-.559,L-.21,2.697,.143,0x735942)
 for(let i=1;i<4;i++)b(i*L/4,1.695,-.619,.051,2.812,.134,metal)
 b(L/2,3.329,-.686,L,.265,.211,0x7e1920)
 b(L/2,3.112,-.695,L-.148,.055,.096,0xeeb271)
 face(L/2,.158,-.759,6.31,2.967,light,0,true)
 flush()
 return root
}
