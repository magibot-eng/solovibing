// Frontage locations from Lands Department model 11-SW-14B. See east.md.
export function maskEast(T,g,id){
 if(!(id||'').startsWith('B357641526002')||!g.index)return false
 const p=g.attributes.position,idx=g.index,keep=[]
 // Replace only the glazed wall at the northeast corner of The Johnston.
 for(let i=0;i<idx.count;i+=3){
  const tri=[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]
  const front=tri.every(k=>p.getX(k)>93.29&&p.getX(k)<106.28&&Math.abs(p.getZ(k)-21.58-(106.19-p.getX(k))*.108)<.085)
  const side=tri.every(k=>p.getZ(k)<28.24&&p.getZ(k)>21.42&&Math.abs(p.getX(k)-106.19-(p.getZ(k)-21.58)*.098)<.091)
  if(!((front||side)&&tri.every(k=>p.getY(k)<4.08)&&tri.some(k=>p.getY(k)<.1)))keep.push(...tri)
 }
 if(idx.count-keep.length>=6&&idx.count-keep.length<=42){g.setIndex(keep);return true}
 return false
}
export function buildEast(T,site){
 const group=new T.Group();group.name='Amoy Street · 2026';site.add(group)
 let seed=73072,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const positions=[],colors=[],indices=[],col=new T.Color(),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(.5,6,4)
 let x0,z0,u,v
 function axis(x,z,dx,dz){x0=x;z0=z;u=dx/Math.hypot(dx,dz);v=dz/Math.hypot(dx,dz)}
 function B(x,y,z,w,h,d,c,fall=0,g=cube){
  const {position:p,normal:n}=g.attributes,i0=positions.length/3;col.set(c)
  for(let i=0;i<p.count;i++){
   let X=x+w*p.getX(i),Z=z+d*p.getZ(i)
   positions.push(x0+u*X-v*Z,y+h*p.getY(i),z0+v*X+u*Z)
   const f=(1+fall*p.getY(i))*(.81-.191*n.getZ(i)+.154*n.getY(i))
   colors.push(col.r*f,col.g*f,col.b*f)
  }
  for(let i of g.index.array)indices.push(i+i0)
 }
 const S=(x,y,z,d,c)=>B(x,y,z,d,d,d,c,0,sphere)
 function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
 function tex(g){const m=new T.CanvasTexture(g.canvas);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m}
 function panel(x,y,z,w,h,material,flat=false){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),material)
  o.position.set(x0+u*x-v*z,y,z0+v*x+u*z);o.rotation.order='YXZ'
  if(flat){o.rotation.y=-Math.atan2(v,u);o.rotation.x=-Math.PI/2}
  else o.rotation.y=Math.PI-Math.atan2(v,u)
  group.add(o)
 }
 const g=canvas(128,128),grad=g.createRadialGradient(64,64,0,64,64,64)
 for(let [a,b] of [[0,.55],[.28,.26],[.68,.09],[1,0]])grad.addColorStop(a,'rgba(255,195,121,'+b+')')
 g.fillStyle=grad;g.fillRect(0,0,128,128)
 let glow=new T.MeshBasicMaterial({map:tex(g),transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const glass=shopGlass(T)
 const frame=0x342924,stone=0x8d7d6b,gold=0xffc637,light=0xffefbd
 function rim(x,y,z,w,h,d,c){
  for(let k of [-1,1]){B(x+k*w*.5,y,z,d,h,d,c);B(x,y+k*h*.5,z,w+d,d,d,c)}
 }
 const fascia=canvas(1024,192)
 for(let i=0;i<15;i++)for(let j=0;j<4;j++){
  let x=i*80,y=j*64
  for(let k=0;k<2;k++){
   fascia.beginPath();fascia.moveTo(x-44,y-32+k*32);fascia.lineTo(x,y-52+k*32);fascia.lineTo(x+44,y-32+k*32);fascia.lineTo(x+44,y+k*32);fascia.lineTo(x,y-20+k*32);fascia.lineTo(x-44,y+k*32);fascia.closePath()
   fascia.fillStyle=k?'#a07848':'#eedbb0';fascia.fill();fascia.lineWidth=3;fascia.strokeStyle='#554331';fascia.stroke()
  }
 }
 fascia.fillStyle='#372b21';fascia.beginPath();fascia.arc(257,94,77,0,Math.PI*2);fascia.fill();fascia.strokeStyle='#ffd361';fascia.lineWidth=10;fascia.stroke()
 fascia.fillStyle='#fff8dd';fascia.font='bold 83px "PingFang HK"';fascia.textAlign='center';fascia.fillText('秋',257,121)
 fascia.shadowBlur=11;fascia.shadowColor='#160b03';fascia.font='bold 108px "PingFang HK"';fascia.fillText('秋 田 冰 室',602,111)
 fascia.font='bold 46px Helvetica';fascia.fillText('A K I T A   C A F E',600,168)
 let band=new T.MeshBasicMaterial({map:tex(fascia),color:0xdbd6cd})
 // Measured front 93.34,22.97 to 106.19,21.58. Amoy Street return to 106.82,28.05.
 axis(93.34,22.97,12.85,-1.39)
 B(6.45,.154,3.29,12.95,.039,6.81,0x694e39)
 B(6.45,2.1,6.54,12.96,4.1,.18,0x996540,-.7)
 B(.06,2.11,3.27,.15,4.06,6.53,stone)
 B(6.46,3.79,3.26,12.94,.24,6.53,0xbd9270)
 const contact=glow.clone();contact.color.set(0x070604);contact.blending=T.NormalBlending;contact.opacity=1.0
 let seedD=251
 const randD=()=>((seedD=Math.imul(seedD,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<8;j++){
  let x=.88+j*1.568
  B(x,1.07,5.06,1.55,1.72,.73,0x73442f,.66);B(x,1.963,5.06,1.55,.101,.78,0xe2ae76)
  B(x,.76,5.06,1.54,.41,.82,0x522c20)
  if(j===1||j===5){
   B(x,2.36,4.98,1.06,.74,.36,0x252329)
   B(x,2.31,4.78,.97,.5,.045,0x51504d)
   for(let i=0;i<5;i++)B(x-.33+i*.18,2.657,4.762,.071,.047,.043,i===3?0xc57049:0xad9e7a)
  }else for(let l=-2;l<3;l++){
   if(randD()>.71)continue
   const h=.17+.29*randD(),b=x+l*.246+randD()*.032,c=[0x643832,0x57422a,0x5c6541,0x392c24,0x756044][Math.floor(randD()*5)]
   B(b,2.017+h/2,4.871,.125,h,.128,c,.38)
   B(b,2.06+h,4.871,.073,.107,.07,0x352c21)
   if(randD()>.4)B(b,2.02+h/2,4.803,.091,h*.43,.009,0xb7a472)
  }
  B(x,2.53,6.33,1.25,.85,.14,frame)
  B(x,2.53,6.221,1.16,.783,.084,j%2?0xc2a179:0xab6944)
  B(x,3.62,3.52,.095,.047,5.83,light)
  if(j%2===0){
   B(x,3.21,1.37,.014,.82,.014,frame);S(x,2.86,1.37,.218,light)
   B(x,2.93,1.37,.251,.081,.251,0x745440)
   panel(x,2.83,1.17,1.63,1.28,glow)
  }
  if(j===2||j===6)continue
  const z=1.59+.46*(j%2)+randD()*.32
  panel(x,.184,z,3.216,1.836,contact,true)
  B(x,.214,z,.529,.071,.447,frame)
  B(x,.945,z,.963,.052,.747,0x412525)
  for(let k of [-1,1]){
   B(x+k*.591,.566,z,.321,.114,.812,0xb37742,.35)
   B(x+k*.696,1.195,z,.104,.026,.795,0xcd9560)
   B(x+k*.615,.24,z,.258,.155,.706,0x291e1b)
   for(let n=0;n<5;n++)B(x+k*.638,.912,z+n*.14-.286,.019,.485,.01,0x502423)
  }
  if(j%3===0){
   B(x,1.138,z+.227,.177,.176,.135,0x503a29)
   B(x,1.246,z+.213,.145,.034,.078,0xddd3b9)
  }else if(j%3===1){
   for(let k of [-1,1])B(x+.071*k,1.136,z+.22,.09,.167,.093,k>0?0x753326:0x533726)
   B(x,1.08,z+.21,.34,.054,.174,0x392318)
  }
  B(x,1.011,z,.924,.074,.706,0xb36e47);B(x,.598,z,.093,.821,.099,frame)
  for(let k of [-1,1]){B(x+k*.589,.438,z,.271,.54,.78,0x895037);B(x+k*.696,.907,z,.097,.58,.77,0x81452d)}
 }

 for(let j=0;j<2;j++){
  if(j===1)axis(106.19,21.58,.63,6.47)
  let W=j?6.5:12.925
  let bays=j?[[.05,6.46]]:[[.04,7.63],[7.73,10.92],[11,12.89]]
  B(W/2,4.62,-.201,W,1.384,.193,0x514333)
  for(let [a,b] of bays){
   const x=(a+b)/2,w=b-a
   B(x,4.626,-.307,w-.03,1.233,.113,0xa08052)
   if(w>4)panel(x,4.625,-.389,w-.124,1.149,band)
   else for(let i=0;i<6;i++)B(x,4.108+i*.188,-.378,w-.18,.052,.019,0xd1aa6a)
   for(let m of [-1,1])B(x+m*(w*.5-.096),1.946,-.164,.206,3.89,.398,stone,-.4)
   B(x,.354,-.092,w,.404,.258,stone)
   panel(x,2.031,-.07,w-.19,3.026,glass)
   rim(x,2.031,-.156,w-.32,3.045,.143,frame)
   rim(x,2.031,-.249,w-.38,3.015,.049,gold)
   for(let k=1;k<Math.ceil(w/2.36);k++)B(a+k*w/Math.ceil(w/2.36),2.02,-.113,.068,3.03,.084,frame)
   B(x,3.711,-.117,w,.367,.27,frame)
   panel(x,.16,-.3,w*1.46,4.08,glow,true)
   panel(x,4.62,-.431,w*1.02,1.78,glow)
   // Upper level clerestory and visible pendant lighting behind dark frames.
   B(x,6.742,-.064,w,2.996,.148,0x42332e)
   B(x,6.696,-.156,w-.478,2.133,.074,0x735341,1.19)
   B(x,7.612,-.261,w-.395,.092,.071,0x33201a)
   for(let l=0;l<3;l++)B(x,5.86+l*.097,-.262,w-.365,.034,.032,0x362322)
   panel(x,6.7,-.307,w-.478,2.103,glass)
   B(x,6.326,-.204,w-.51,.704,.047,0x422a20,.5)
   rim(x,6.7,-.221,w-.364,2.212,.158,frame)
   for(let k=a+.84;k<b-.54;k+=1.86){
    B(k,5.372,-.467,.252,.091,.411,light)
    B(k,7.495,-.241,.015,.514,.012,frame);S(k,7.216,-.241,.127,light)
    B(k,6.117,-.253,.404,.408,.051,0x643f31)
    B(k,6.39,-.258,.693,.051,.061,0x9b7350)
    B(k,6.484,-.259,.132,.158,.045,0xd6b085)
    B(k+.171,6.472,-.259,.062,.131,.038,0x35221b)
    B(k,7.483,-.256,.967,.022,.032,0xddba8e)
    B(k,6.711,-.279,.039,2.074,.072,frame)
   }
  }
  B(W/2,5.41,-.364,W,.094,.665,frame)
  B(W/2,8.276,-.179,W,.329,.475,stone)
  for(let r=0;r<4;r++)B(W/2,8.135+.139*r,-.304,W,.063,.3,0xb4a083)
 }
 // Lee Tung Avenue recessed portico, clear opening and southern return wall.
 axis(118.9,26.84,12.94,-1.38)
 for(let x of [1.126,11.907]){
  B(x,7.737,-.111,2.21,15.22,.254,0xafa28a,-.34)
  for(let s of [-.843,-.432,0,.432,.843])B(x+s,7.737,-.25,.016,15.19,.035,0x6b6361)
  for(let h=1;h<16;h+=1.39)B(x,h,-.251,2.211,.022,.024,0x756855)
  panel(x,.154,-.33,5.5,3.8,glow,true)
 }
 B(6.5,16.058,-.117,13.026,1.721,.38,stone)
 B(6.5,15.102,1.277,8.45,.165,3.294,0xe5c892)
 B(6.5,18.912,1.624,8.61,4.089,.335,0xdba55b,-.82)
 for(let x of [3,5.35,7.65,10]){
  B(x,14.981,.543,.279,.083,.276,light)
  panel(x,14.956,.513,2.478,2.625,glow)
 }
 for(let j=0;j<7;j++){
  B(6.498,.223+j*.155,-1.709+j*.372,8.562,.18,.385,stone)
  B(6.498,.296+j*.155,-1.915+j*.372,8.46,.031,.026,light)
 }
 for(let i=0;i<11;i++){
  let x=2.58+i*.784
  B(x,17.297,.411,.032,.828,.041,frame)
  S(x,17.195,.658,.746,0x273927)
 }
 B(6.5,17.712,.411,8.435,.072,.074,frame)
 panel(6.52,.159,-2.278,14.894,6.329,glow,true)
 // Secondary pools below real shop bands, along the existing road lamps,
 // and on the lamp-lit north wall of the Southorn Stadium block.
 axis(0,0,.9943,-.1061)
  glow=glow.clone();glow.opacity=.45
 for(let [x,z,W] of [[93,31.8,13],[109,31.85,7],[151,30.06,14],[170,29.62,15],[186,29.29,12],[201,29.05,17],[165,9.15,14],[188,8.78,18],[207,8.81,15]]){
   const south=z>20
   panel(x,.159,z,W,5.084,glow,true)
   panel(x,.032,z+(south?-3.9:4.76),W,6.427,glow,true)
 }
 for(let x of [148,173,198,219]){
  panel(x,.041,18.1,13.323,9.152,glow,true)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices)
 group.add(new T.Mesh(geo,shopFinish(new T.MeshBasicMaterial({vertexColors:true}),94.22,1.56)))
 return group
}

// An analytic approximation of facing lights reflected in glazing.
// View vector in pane coordinates keeps the reflected bands aligned as the
// tram moves. Glass surfaces retain transmission through to the interiors.
export function shopGlass(T){
 const m=new T.MeshBasicMaterial({color:0x3a4957,opacity:.15,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 m.userData.storeGlass=true
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 paneEye;varying vec2 paneTc;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   paneEye=transpose(mat3(modelViewMatrix))*(-(modelViewMatrix*vec4(position,1.)).xyz);
   paneTc=uv;`)
  s.fragmentShader='varying vec3 paneEye;varying vec2 paneTc;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec3 dir=normalize(paneEye);
   float grazing=pow(1.-abs(dir.z),3.);
   vec2 rayXY=dir.xy/max(.27,abs(dir.z));
   float h=rayXY.y+.015*sin(2.*rayXY.x);
   float row=exp(-abs(h-.065)*16.);
   vec2 grid=vec2(rayXY.x*6.,h*7.);
   vec2 q=abs(fract(grid)-.5);
   float band=(1.-smoothstep(.17,.28,q.x))*(1.-smoothstep(.11,.21,q.y));
   float variation=fract(52.982*fract(dot(floor(grid),vec2(.06711,.00583))));
   float reflected=band*step(.67,variation)*(1.-smoothstep(-.22,.12,h));
   float glint=exp(-abs(fract(rayXY.x*1.23)-.64)*58.)*exp(-abs(h+.19)*4.);
   float edge=smoothstep(.34,.51,abs(paneTc.y-.5));
   diffuseColor=vec4(vec3(.042,.063,.085)+vec3(.102,.128,.151)*row+vec3(.49,.38,.27)*reflected+vec3(.64,.48,.29)*glint, .136+.276*grazing+.066*edge+.062*glint);
  `)
 }
 return m
}
// Vary illumination over merged surfaces in local coordinates. Periodic
// light falloff follows the spacing of the overhead fixtures in each shop.
export function shopFinish(material,phase,pitch){
 material.customProgramCacheKey=()=> 'dining-finish'
 material.onBeforeCompile=s=>{
  s.uniforms.lampGrid={value:[phase,pitch]}
  s.vertexShader='varying vec3 dining;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n dining=position;')
  s.fragmentShader=`
  varying vec3 dining;
  uniform vec2 lampGrid;
  float mottling(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.103,.121,.146));
    v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);
  }
  float grain(vec2 p){
    vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(mottling(a),mottling(a+vec2(1.,0.)),u.x),mix(mottling(a+vec2(0.,1.)),mottling(a+1.),u.x),u.y);
  }`+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  vec2 q=vec2(dining.x+.73*dining.z,dining.y+.413*dining.z);
  float h=dining.y;
  float rough=grain(q*31.)*.16+grain(q*4.1)*.19;
  float lamp=.5+.5*cos(6.283185*(dining.x-lampGrid.x)/lampGrid.y);
  float tint=.86+.14*sin(q.x*.77+h*.23);
  float level=.56+.44*smoothstep(.16,1.73,h);
  float inside=1.-smoothstep(3.05,3.61,h);
  float sheen=.5+.5*cos(q.y*147.+grain(q*4.)*4.);
  vec3 c=diffuseColor.rgb;
  float emit=smoothstep(.51,.82,max(c.r,max(c.g,c.b)));
  float gain=mix(.77+.16*lamp,.56+.47*lamp,inside)*(.812+rough)*level;
  c*=mix(vec3(gain)*vec3(1.,.975,.935+.088*tint),vec3(.896),emit);
  c+=vec3(.013,.01,.007)*sheen*lamp*(1.-emit);
  diffuseColor.rgb=c;`)
 }
 return material
}
