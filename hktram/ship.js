// Ship Street, 48–50 Johnston Road. Registered to Lands Department B356611528801063C0.
// See ship.md for the references and limits of the reconstruction.
export function buildShip(T,site){
 const group=new T.Group()
 group.name='Ship Street · 48–50 Johnston Road'
 group.position.set(-7.69,0,4.90)
 group.rotation.y=Math.atan2(.55654,-.83082)
 site.add(group)
 let seed=55082
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const meta=[],V=(...p)=>new T.Vector3(...p),up=V(0,1,0),q=new T.Quaternion(),M=new T.Matrix4()
 function tex(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map
 }
 function mesh(geo,material={},shaded=false){
  if(shaded){
   let p=geo.attributes.position,n=geo.attributes.normal,c=[]
   for(let i=0;i<p.count;i++){
    const a=Math.max(.23,.76+n.getY(i)*.24-n.getX(i)*.14+n.getZ(i)*.1-p.getY(i)*.24)
    c.push(a,a,a*.985)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(c,3));material.vertexColors=true
  }
  const batch={g:geo,m:new T.MeshBasicMaterial(material),s:[]}
  meta.push(batch);return batch
 }
 const box=mesh(new T.BoxGeometry(),{},true),rod=mesh(new T.CylinderGeometry(1,1,1,8),{},true)
 const add=(b,x,y,z,w,h,d,c,yaw=0)=>b.s.push([M.compose(V(x,y,z),q.setFromAxisAngle(up,yaw),V(w,h,d)).clone(),new T.Color(c)])
 const B=(x,y,z,w,h,d,c,b=box)=>add(b,x,y,z,w,h,d,c)
 function line(x,y,z,X,Y,Z,r,c){
  const a=V(x,y,z),b=V(X,Y,Z),v=b.clone().sub(a),l=v.length()
  rod.s.push([M.compose(a.lerp(b,.5),q.setFromUnitVectors(up,v.normalize()),V(r,l,r)).clone(),new T.Color(c)])
 }
 const plaster=mesh(new T.BoxGeometry(),{map:tex(512,512,(g,w,h)=>{
  g.fillStyle='#e9e8e5';g.fillRect(0,0,w,h)
  for(let i=0;i<3400;i++){
   g.fillStyle='rgba(47,37,33,'+rand()*.077+')';g.fillRect(rand()*w,rand()*h,rand()*10,rand()*23)
  }
  for(let i=0;i<48;i++){
   g.fillStyle='rgba(49,36,28,.085)';g.fillRect(rand()*w,0,rand()*5,rand()*290)
  }
 })},true)
 const wash=mesh(new T.PlaneGeometry(),{map:tex(128,128,g=>{
  const h=g.createRadialGradient(64,64,0,64,64,64)
  for(let [k,v] of [[0,.92],[.23,.48],[.61,.1],[1,0]])h.addColorStop(k,'rgba(255,255,255,'+v+')')
  g.fillStyle=h;g.fillRect(0,0,128,128)
 }),depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide})
 function letters(upper){
  const map=tex(3072,448,(g,w,h)=>{
   const name=upper?'會鄉同山鶴港香':'會商業刷印港香'
   function glyph(s,x,y,sz){
    g.textAlign='center';g.font='bold '+sz+'px "Songti TC","PMingLiU",serif'
    g.fillStyle='#542f19';g.fillText(s,x+7,y+8)
    let a=g.createLinearGradient(x,y-sz,x,y)
    a.addColorStop(0,'#ffefbe');a.addColorStop(.55,'#ebae5a');a.addColorStop(1,'#ffc777')
    g.fillStyle=a;g.fillText(s,x,y)
   }
   for(let i=0;i<7;i++)glyph(name[i],536+i*338,upper?288:219,169)
   if(!upper){
    let s='THE HONG KONG PRINTERS ASSOCIATION'
    g.font='bold 76px Helvetica';g.textAlign='center'
    for(let i=0;i<s.length;i++){
     let x=w/2+(i-(s.length-1)*.5)*60
     g.fillStyle='#4a2b16';g.fillText(s[i],x+4,351)
     g.fillStyle='#ffd699';g.fillText(s[i],x,346)
    }
   }
  })
  const b=mesh(new T.PlaneGeometry(),{map,alphaTest:.25})
  const y=upper?7.92:4.93
  add(b,5.51,y,.247,10.98,1.46,1,0xffefd4)
  add(b,5.536,y-.028,.199,10.98,1.46,1,0x643918)
 }
 const dark=0x1c191a,sill=0x6a5e58,iron=0x3d3a3a
 const tile=mesh(new T.BoxGeometry(),{map:tex(2048,256,(g,w,h)=>{
  g.fillStyle='#292529';g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=5)for(let x=0;x<w;x+=22){
   let a=47+rand()*10
   g.fillStyle='rgb('+a+','+a+','+(a+5)+')';g.fillRect(x,y,21.5,4.5)
  }
  for(let j=0;j<450;j++){g.fillStyle='#14120d20';g.fillRect(rand()*w,0,rand()*8,rand()*h)}
 })},true)
 // Charcoal mosaic fascia, raised gold lettering and intermediate glazing.
 B(5.5,6.3,.017,11.02,4.46,.03,dark)
 for(let top of [false,true]){
  const y=top?7.92:4.93
  B(5.51,y,.106,11.03,1.46,.157,0xece4d6,tile)
  B(5.51,y+.756,.155,11.08,.077,.345,0x595655)
  B(5.51,y+.695,.196,11.066,.05,.151,0x191b20)
  for(let x of [1.64,4.1,6.58,9.13]){
   B(x,y-.644,.245,.063,.105,.187,iron)
   B(x,y-.613,.339,.142,.062,.088,dark)
   add(wash,x,y-.16,.19,2.6,1.44,1,0x311c06)
  }
  letters(top)
 }
 const glass=mesh(new T.PlaneGeometry(),{map:tex(1792,256,(g,w,h)=>{
  let a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#251f20');a.addColorStop(.5,'#514848');a.addColorStop(1,'#30282b')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let i=0;i<35;i++){
   const x=rand()*w
   g.fillStyle='rgba(164,168,183,'+rand()*.1+')';g.fillRect(x,0,rand()*94,h)
   g.fillStyle='rgba(26,22,21,.33)';g.fillRect(x,126,rand()*180,130)
  }
  for(let i=0;i<4;i++){
   g.fillStyle='#e4c59770'
   for(let j=0;j<3;j++){
    let x=302+i*281+j*18;g.beginPath();g.moveTo(x,49);g.lineTo(x+78,83);g.lineTo(x+85,83);g.lineTo(x+8,49);g.fill()
   }
  }
  for(let i=0;i<25;i++){g.fillStyle='#9e8b7360';g.fillRect(1450+13*i,0,10,260)}
 })})
 add(glass,5.51,6.421,.05,10.42,1.51,1,0xc3bbb6)
 for(let j=0;j<21;j++){
  let x=.298+j*.521
  B(x,6.435,.097,j%5?.043:.077,1.56,.098,0x434040)
  if(j<20)B(x+.255,5.95,.117,.48,.021,.018,0x7c7060)
 }
 for(let y of [5.73,6.84,7.148])B(5.51,y,.103,10.44,.054,.119,0x605956)
 for(let x of [.16,10.855])B(x,6.43,.083,.311,1.6,.156,0x3a3232)
 // Upper residential frontage. Rows above the visible reference are extrapolated.
 function ac(x,y,z){
  B(x,y,z,.74,.47,.52,0x9b9891);B(x,y,z+.266,.536,.388,.02,0x23262a)
  for(let i=-5;i<6;i++)B(x+i*.046,y,z+.284,.021,.382,.018,0x766f67)
  for(let k of [-1,1]){B(x+k*.301,y-.248,z,.037,.044,.68,0x484342);line(x+.301*k,y-.225,z+.27,x+k*.301,y-.53,z-.246,.019,iron)}
 }
 for(let j=0;j<6;j++){
  let y=8.66+3.06*j
  for(let col=0;col<2;col++){
   let X=2.75+5.508*col,c=col?0x876f75:0x7b7380
   B(X,y+1.53,.034,5.508,3.06,.058,c,plaster)
   B(X,y+.77,.071,4.91,1.47,.038,0x16181e)
   for(let k=0;k<10;k++){
    let x=X-2.41+.482*k,t=rand()
    B(x+.24,y+.78,.093,.46,1.361,.017,t<.24?0x8d775e:t<.48?0x484449:0x282b33)
    if(t<.24)for(let a=0;a<8;a++)B(x+.24,y+.206+.156*a,.105,.461,.046,.017,0x554e48)
    B(x,y+.78,.131,.042,1.46,.061,0x666460)
   }
   for(let h of [.065,1.19,1.495])B(X,y+h,.129,4.93,.047,.059,0x867870)
   if(j===0||rand()>.35)ac(X+.8*col,y+2.3,.333)
   if(col===1&&j===0)ac(X-.37,y+2.3,.333)
  }
 }
 // Ship Street return on the oblique east face.
 for(let j=0;j<3;j++){
  let h=4.22+j*3.02
  for(let k=0;k<6;k++){
   let z=-.93-1.796*k,x=.079*z-.07
   B(x,h+1.514,z,.18,3.03,1.799,0x746977,plaster)
   if(k===1||k===3||k===5){
    B(x-.102,h+1.57,z,.068,1.46,1.34,0x302e33)
    for(let d of [-.622,-.201,.21,.632])B(x-.17,h+1.57,z+d,.076,1.405,.044,0x6e6d6e)
    B(x-.17,h+1.957,z,.07,.061,1.33,0x6e6965)
   }
   if(k%2===0&&k!==0){
    B(x-.388,h+1,z,.65,.529,.776,0x95897c)
    B(x-.729,h+1,z,.032,.438,.65,0x444349)
    for(let d=0;d<11;d++)B(x-.749,h+.812+d*.038,z,.024,.018,.655,0x797676)
    for(let d of [-.309,.309])B(x-.41,h+.699,z+d,.706,.054,.042,iron)
   }
  }
 }
 for(let z of [-.38,-3.57,-7.11]){
  let x=.08*z-.215
  line(x,4.22,z,x,13.21,z,.05,0x8b8480)
  line(x,4.22,z,.08*z,4.22,z,.049,0x8b8480)
  for(let h of [4.31,6.86,9.2,11.33])B(x+.04,h,z,.24,.037,.143,0x514e4a)
 }
 // One-way marker seen in 018, clamped onto the corner lamp column.
 const direction=mesh(new T.PlaneGeometry(),{map:tex(128,192,(g,w,h)=>{
  g.fillStyle='#d8dad9';g.fillRect(0,0,w,h)
  g.fillStyle='#1c5395';g.fillRect(4,4,w-8,h-8)
  g.fillStyle='#f0efeb';g.beginPath();g.moveTo(64,16);g.lineTo(114,83);g.lineTo(80,83);g.lineTo(80,166);g.lineTo(48,166);g.lineTo(48,83);g.lineTo(14,83);g.fill()
 })})
 B(-.398,2.899,-1.142,.35,.506,.035,0x565a5c)
 for(let y of [2.78,3.04])B(-.398,y,-1.23,.157,.034,.164,0x969389)
 add(direction,-.398,2.899,-1.119,.349,.505,1,0xf3f8ff)
 for(let k of [-1,1])for(let u of [-1,1])B(-.398+k*.15,.197,-1.232+u*.15,.037,.039,.037,0x66645f)
 B(-.398,.167,-1.232,.375,.043,.375,0x4a4945)
 // Dark enamel corner cladding, projecting casement trim and service pipes.
 for(let j=0;j<2;j++){
  for(let z of [-3.34,-6.93,-10.54]){
   B(z*.08-.255,5.08+j*3.03,z,.18,.075,1.44,0x6f6968)
   B(z*.08-.306,6.82+j*3.03,z,.27,.073,1.41,0x646269)
  }
 }
 for(let z of [-2.8,-4,-5.2,-6.4,-7.6,-8.8,-10]){
   B(z*.08-.064,1.51,z,.105,2.67,.062,0x272327)
   B(z*.08-.082,2.79,z,.154,.068,1.196,0x494643)
 }
 for(let z of [-3.7,-6.52,-9.71]){
  line(.08*z-.2,3.69,z,.08*z-.48,3.69,z,.02,iron)
  B(.08*z-.469,3.63,z,.133,.13,.211,0x353435)
  B(.08*z-.469,3.543,z,.12,.034,.192,0xffcd8b)
  add(wash,.08*z-.21,2.64,z,1.59,2.68,1,0x48311f,-Math.PI/2)
 }
 // Recessed retail bays retain the dated Lands sign panels.
 B(5.51,4.14,-1.208,11,.12,2.59,0x726c5f)
 for(let x of [.06,2.25,5.68,8.44,10.78]){
  B(x,3.958,-1.217,.133,.275,2.57,0x463d3e)
  B(x,4.027,-.25,.83,.078,.447,0x4a4141)
  B(x,3.979,-.252,.549,.022,.238,0xfae3bd)
 }
 const shutter=mesh(new T.PlaneGeometry(),{map:tex(512,1024,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  for(let [t,c] of [[0,'#201e20'],[.15,'#423e40'],[.34,'#595153'],[.76,'#3d3d40'],[1,'#272326']])grad.addColorStop(t,c)
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let i=0;i<40;i++){
   let y=i*h/40
   g.fillStyle='#0c0c0d9a';g.fillRect(0,y,w,3)
   g.fillStyle='#bdb6a640';g.fillRect(0,y+4,w,1.94)
  }
  for(let i=0;i<540;i++){
   g.fillStyle='rgba(7,8,8,'+.1*rand()+')';g.fillRect(w*rand(),h*rand(),3.4*rand(),h*rand()*.5)
  }
 })})
 for(let [l,r] of [[-.166,2.113],[2.137,5.63],[5.69,10.77]]){
  let x=(l+r)*.5,w=r-l
  B(x,1.325,-2.448,w,2.43,.052,0x49413d)
  add(shutter,x,1.352,-2.401,w-.047,2.385,1,x<3?0xbebfc2:x<5?0xe0e4dd:0xfdf1ee)
  B(x,.291,-2.365,.24,.093,.06,0x363230)
  B(x,.291,-2.321,.091,.034,.034,0x171619)
  B(x,.331,-2.356,w-.108,.042,.05,0x545252)
  for(let u of [l,r])B(u,1.479,-2.383,.06,2.62,.127,0x373337)
  B(x,.202,-2.317,w,.103,.4,0x726d64)
  B(x,2.558,-2.419,w,.059,.161,0x383639)
  add(wash,x,2.133,-2.31,w*1.22,3.401,1,0x422f1d)
 }
 for(let b of meta){
  const im=new T.InstancedMesh(b.g,b.m,b.s.length)
  b.s.forEach(([matrix,color],j)=>{im.setMatrixAt(j,matrix);im.setColorAt(j,color)})
  group.add(im)
 }
 return group
}
