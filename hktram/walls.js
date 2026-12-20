import {shopFinish,shopGlass} from './east.js'
// Johnston Road from Ship Street. Visible facade dimensions are measured in the projected model.
export function buildWalls(T,site){
 const g=new T.Group();site.add(g)
 const mesh=new T.BoxGeometry(),pos=[],colors=[],idx=[],rgb=new T.Color(),glass=shopGlass(T)
 let X,Z,U,V,seed=1154
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function axis(x,z,X2,Z2){
  X=x;Z=z;let L=Math.hypot(X2-x,Z2-z);U=(X2-x)/L;V=(Z2-z)/L
  return L
 }
 function box(x,y,z,w,h,d,c,variation=.2){
  const p=mesh.attributes.position,n=mesh.attributes.normal,a=pos.length/3
  rgb.set(c)
  for(let i=0;i<p.count;i++){
   let u=x+w*p.getX(i),v=z+d*p.getZ(i)
   pos.push(X+u*U-v*V,y+h*p.getY(i),Z+u*V+v*U)
   const l=.72+.16*n.getY(i)+.18*n.getZ(i)+variation*p.getY(i)
   colors.push(rgb.r*l,rgb.g*l,rgb.b*l)
  }
  for(let j of mesh.index.array)idx.push(a+j)
 }
 function glaze(x,y,z,w,h){
  let p=new T.Mesh(new T.PlaneGeometry(w,h),glass)
  p.position.set(X+x*U-z*V,y,Z+x*V+z*U);p.rotation.y=-Math.atan2(V,U);g.add(p)
 }
 const steel=0x807b72,trim=0xbdb6a1,black=0x1d2024
 function ac(x,y,z){
  box(x,y,z,.74,.51,.47,0x9f9990)
  box(x,y,z+.245,.636,.398,.035,0x1a2123)
  for(let i=-4;i<=4;i++)box(x,y+.043*i,z+.273,.641,.014,.021,0x6a655b)
  for(let k of [-1,1])box(x+k*.237,y-.275,z,.047,.066,.63,0x373636)
  box(x+.4,y-.192,z-.049,.03,.36,.031,steel)
 }
 function windowBay(x,y,z,w,h,count,color){
  box(x,y,z,w+.12,h+.124,.1,0x423f39)
  box(x,y-h*.5-.049,z+.15,w+.21,.1,.38,trim)
  box(x,y+h*.5+.048,z+.126,w+.2,.086,.319,color)
  const pitch=w/count
  let light=rand()<.24
  for(let i=0;i<count;i++){
   const u=x-w/2+pitch*(i+.5)
   let curtain=light?(rand()<.65?0xc1a486:0x7c6d58):(rand()<.51?0x343943:0x242933)
   box(u,y,z+.062,pitch-.026,h-.012,.031,curtain,.59)
   box(u-pitch/2,y,z+.098,.044,h,.058,steel)
   if(i%2===1)box(u,y+.19*h,z+.099,pitch,.043,.068,steel)
   if(light&&i===0)box(u,y+h*.426,z+.091,pitch*.78,.042,.014,0xf4d59a)
  }
  box(x+w*.5,y,z+.098,.047,h,.056,steel)
  if(X>-50&&z<.4)glaze(x,y,z+.142,w,h)
 }
 // Frame 016. Grey first storey, four upper bands of weathered green mosaic tile.
 axis(-17.2,-.6,-25.96,-6.39)
 for(let j=0;j<5;j++){
  let y=4.58+(j+.5)*3.29
  box(5.24,y,.024,10.53,3.29,.106,j?0x4a5a50:0x8c8b86,.31)
  for(let i=0;i<3;i++){
   let x=1.77+i*3.48
   windowBay(x,y+.1,.111,2.59,1.52,4,0x989f97)
   if(i===0||rand()>.35)ac(x+.802,y-.72,.521)
   if(i===0&&j===0)ac(x-.71,y+.965,.493)
  }
  for(let k of [.21,3.449,7.06,10.266])box(k,y,.221,.069,3.304,.083,0x9b9487)
  box(5.22,y-1.43,.111,10.42,.067,.14,0x776d5d)
 }
 // Frames 014 and 015. Long window strip, exposed condenser row and upper dark railing.
 axis(-26.86,-4.87,-44.02,-16.25)
 box(10.31,8.43,.05,20.628,5.5,.16,0x726c66,.29)
 box(10.31,5.412,.962,20.43,.251,1.915,0x91857b)
 box(10.31,5.55,1.884,20.44,.084,.101,0xbcb6ac)
 for(let j=0;j<5;j++){
  let x=2.14+j*4.081
  windowBay(x,7.16,.185,3.83,1.634,6,0xaca59b)
  windowBay(x,10.41,.201,3.94,1.27,5,0x48433e)
  box(x,8.649,.274,4.066,1.374,.238,0xa79e91,.52)
  if(j%2===0)box(x+1.12,8.98,.406,.015,.821,.024,0x766254)
  for(let i=-1;i<2;i++)if(rand()>.19)ac(x+i*1.15,6.21,.647)
  box(x,9.487,.32,4.066,.131,.443,steel)
  box(x,11.172,.31,4.066,.085,.501,black)
  for(let i=0;i<8;i++)box(x+(i-3.5)*.497,9.702,.513,.023,.39,.023,0x3a3938)
 }
 for(let y of [5.87,7.807,8.03])box(10.4,y,.457,20.32,.056,.071,0x726a64)
 for(let j=0;j<17;j++){
  let x=.72+j*1.164
  if(j!==5&&j!==13)ac(x,4.869,.83+rand()*.37)
  if(j%2===1)box(x,4.579,1.035,.955,.064,1.207,0x3b3333)
 }
 // The 49 Johnston Road lintel. Cover the distorted recess texture but keep the doorway clear.
 axis(-12.91,-20.04,-3.82,-19.17)
 box(2.178,3.913,.224,4.383,1.545,.295,0x897663,.44)
 for(let j=0;j<12;j++)box(2.178,3.218+j*.122,.384,4.391,.016,.053,0x554538)
 box(2.165,3.15,.176,4.419,.164,.781,black)
 box(4.87,3.597,.185,.975,2.083,.226,0x544c41)
 for(let x of [.65,1.94,3.19])box(x,3.052,.406,.306,.034,.094,0xffe9ba)
 // The three measured angled returns of the far northern tower have very low texel density.
 for(const [a,b,c,d,H] of [[-66.82,-59.34,-71.98,-59.78,49],[-56.89,-52.94,-62.30,-53.39,38.37],[-56.02,-63.39,-56.89,-52.94,52.89]]){
  const w=axis(c,d,a,b),levels=Math.round((H-5.62)/3.16),dy=(H-5.62)/levels
  for(let j=0;j<levels;j++){
   let y=5.62+dy*(j+.5)
   box(w/2,y,.038,w,dy,.141,0x484546,.16)
   if(w<7){
    windowBay(w*.5,y,.152,w-.86,1.41,5,0x7c807e)
    if(rand()<.49)ac(.81,y-.591,.536)
   }else{
    box(w*.51,y,.16,w*.88,.174,.145,0x393940)
    box(1.42,y,.19,.73,1.1,.14,0x31363a)
   }
  }
 }
 const signMaterial=(words,fg,bg,sub="")=>{
   const c=document.createElement("canvas");c.width=896;c.height=256
   const cx=c.getContext('2d')
   cx.fillStyle=bg;cx.fillRect(0,0,896,256)
   cx.textBaseline='middle';cx.textAlign='center'
   cx.font="bold 147px 'PingFang HK'";cx.fillStyle=fg
   cx.fillText(words,448,sub?94:135,827)
   if(sub){cx.font='bold 59px Helvetica';cx.fillText(sub,448,202,813)}
   let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
   return new T.MeshBasicMaterial({map})
 }
 function front(x,y,z,w,h,mat){
   const f=new T.Mesh(new T.PlaneGeometry(w,h),mat)
   f.position.set(X+x*U-z*V,y,Z+x*V+z*U);f.rotation.y=-Math.atan2(V,U);g.add(f)
 }
 axis(-18.07,.96,-26.86,-4.85)
 // Inside the actual realty bay, exposed rear wall through the door gap.
 box(2.409,1.75,-2.099,4.82,3.29,.116,0x514133,.85)
 box(2.41,.161,-1.06,4.9,.099,2.46,0x70564a)
 for(let u of [.03,4.766,6.082,10.415]){
  box(u,2.2,-1,.112,4.46,2.42,0x5b514c,.52)
  box(u,2.19,.02,.136,4.47,.416,0x353339,.32)
 }
 box(2.41,3.66,.031,4.72,1.593,.214,0x93732f)
 front(2.415,3.655,.153,4.639,1.41,signMaterial('美聯物業','#18172a','#df9a2a','MIDLAND REALTY'))
 box(2.391,2.86,.11,4.71,.224,.117,0x312e2b)
 for(let r=0;r<3;r++)box(.74+r*1.51,2.723,.109,1.16,.029,.053,0xecdaac)
 box(4.013,1.46,-.28,1.185,2.61,.075,0x15232a)
 for(let r=0;r<6;r++)box(4.082,.364+r*.353,-.225,.87,.29,.032,r%2?0x797467:0x83705a)
 box(2.45,1.04,-1.493,3.18,.147,.44,0x916646)
 for(let u of [.134,1.218,3.403,4.1,4.69])box(u,1.441,.079,.044,2.658,.134,0x2b2f31)
 glaze(2.39,1.443,.141,4.624,2.57)
 box(3.609,1.32,.219,.042,.587,.053,0xb7a98c)
 const ads=document.createElement('canvas');ads.width=896;ads.height=768
 const ctx=ads.getContext('2d')
 ctx.fillStyle='#21201e';ctx.fillRect(0,0,896,768)
 for(let j=0;j<5;j++)for(let i=0;i<6;i++){
  ctx.save();ctx.translate(149*i+4,j*153+3)
  ctx.fillStyle=['#c7bdaf','#ada999','#b6aba0'][Math.floor(rand()*3)];ctx.fillRect(0,0,139,144)
  ctx.fillStyle=i%2?'#243746':'#713529';ctx.fillRect(2,5,135,14)
  for(let z=0;z<3;z++){
   let x=4+z*44;ctx.fillStyle=['#766656','#655f52','#6f6863','#615956'][rand()*4|0]
   ctx.fillRect(x,26,42,55);ctx.fillStyle='#c5af8b';ctx.fillRect(x+3,29,13+rand()*14,26+rand()*21)
   ctx.fillStyle='#433830';ctx.fillRect(x+22,64,17,8)
  }
  ctx.fillStyle='#4b4240';for(let z=0;z<5;z++)ctx.fillRect(5,90+z*8,42+rand()*85,4)
  ctx.fillStyle='#a23e2c';ctx.fillRect(64,127,62,10);ctx.restore()
 }
 const adMap=new T.CanvasTexture(ads);adMap.anisotropy=8;adMap.colorSpace=T.SRGBColorSpace
 front(1.752,1.452,-.127,3.037,2.315,new T.MeshBasicMaterial({map:adMap}))
 box(5.419,1.47,-1.289,1.31,2.751,.09,0x272327)
 for(let i=0;i<6;i++)box(5.422,.24+i*.162,-.19-i*.197,1.136,.178,.217,0x5f5956)
 box(5.422,3.622,-.211,1.36,1.618,.093,0x443328)
 box(8.228,3.56,.056,4.328,1.734,.178,0x43302a)
 // Preserve the dated shopfront plane beyond this return. Add reveals and shade its windows.
 for(let u of [6.2,7.26,8.23,9.21,10.29])box(u,1.542,.141,.043,2.76,.211,0x413831)
 for(let v of [.26,2.685])box(8.237,v,.17,4.06,.055,.145,0x3d3333)
 glaze(8.239,1.49,.22,4.067,2.224)
 box(8.235,2.964,.195,4.136,.156,.494,0x514138)
 front(8.235,3.63,.17,4.066,.742,signMaterial('餃 掂','#d1b992','#60392a'))
 for(let i=0;i<8;i++)box(6.49+i*.493,3.126,.205,.039,.033,.041,0xffdda4)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.setIndex(idx)
 g.add(new T.Mesh(geometry,shopFinish(new T.MeshBasicMaterial({vertexColors:true}),0,3.48)))
}
