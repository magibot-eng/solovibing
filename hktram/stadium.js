// Southorn Stadium / Southorn Garden podium. B358641531301063C0.
// The local U axis follows the face. +Z points toward Johnston Road.
import {shopGlass,shopFinish} from './east.js'
export function stadiumCut(g,id){
 if(!id?.startsWith('B35864153130')||g.index?.count!==7272)return
 const trim=new Set([2322,2323,2329,2330,2334,2335,2336,2337,2341,2342])
 const a=g.index.array,k=[]
 for(let i=0;i<a.length;i+=3)if(!trim.has(i/3))k.push(a[i],a[i+1],a[i+2])
 g.setIndex(k)
}
export function buildStadium(T,site){
 const root=new T.Group();site.add(root);root.position.set(158.5,0,-8.9);root.rotation.y=.114
 const q=new T.Quaternion(),m=new T.Matrix4(),solid=new T.BoxGeometry(),sphere=new T.SphereGeometry(.5,12,8)
 const cream=0xd3c6ac,ash=0x666767,jet=0x1d1d20,iron=0x37414a,steel=0x807f77
 const ivory=0xfff9ea,light=0xffe4ad
 const p=[],c=[],ix=[],color=new T.Color()
 let seed=1702
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function B(x,y,z,w,h,d,rgb,dep=0,g=solid){
  const pos=g.attributes.position,n=g.attributes.normal,i0=p.length/3
  color.set(rgb)
  for(let i=0;i<pos.count;i++){
   p.push(x+w*pos.getX(i),y+h*pos.getY(i),z+d*pos.getZ(i))
   const k=(.78+n.getX(i)*.066+n.getY(i)*.14+n.getZ(i)*.2)*(1.+pos.getY(i)*dep)
   c.push(color.r*k,color.g*k,color.b*k)
  }
  for(const a of g.index.array)ix.push(i0+a)
 }
 function draw(w,h,paint,opts={}){
  let el=document.createElement('canvas');el.width=w;el.height=h;paint(el.getContext('2d'),w,h)
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshBasicMaterial({map,...opts})
 }
 const glass=shopGlass(T)
 function panel(x,y,z,w,h,material,flat=false){
  let mesh=new T.Mesh(new T.PlaneGeometry(w,h),material);mesh.position.set(x,y,z);if(flat)mesh.rotation.x=-Math.PI*.5
  root.add(mesh)
 }
 function sign(x,y,z,w,h,txt,bg,fg,neon=0){
  const mat=draw(1024,160,(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   g.font='600 109px "PingFang HK",Helvetica';g.fillStyle=fg;g.textBaseline='middle';g.textAlign='center'
   g.shadowColor=fg;g.shadowBlur=neon;g.fillText(txt,W*.5,H*.51,W*.94)
  })
  B(x,y,z-.095,w+.062,h+.064,.17,iron)
  panel(x,y,z,w,h,mat)
 }
 const wash=draw(128,128,(g,w,h)=>{
  let k=g.createRadialGradient(64,64,0,64,64,64)
  for(const [u,a] of [[0,1],[.23,.68],[.56,.27],[1,0]])k.addColorStop(u,'rgba(245,236,216,'+a+')')
  g.fillStyle=k;g.fillRect(0,0,w,h)
 },{color:0xfdeaca,transparent:true,opacity:.125,depthWrite:false,blending:T.AdditiveBlending})
 const shade=wash.clone();shade.blending=T.NormalBlending;shade.color.set(0x0d0d10);shade.opacity=.89
 // Recessed bays. Cutting these glass faces exposes rooms instead of a second texture behind the windows.
 function bay(a,b,h,wall,lit){
  let w=b-a,x=(a+b)/2
  B(x,.197,-1.87,w,.087,4.44,wall)
  B(x,h-.055,-1.8,w,.1,4.42,wall)
  B(x,h*.5,-3.95,w,h,.14,wall,.74)
  for(let i of [-1,1]){
   let X=x+i*(w/2-.043)
   B(X,h*.5,-1.74,.101,h,4.62,wall,.55)
   B(X,h*.5,.427,.115,h,.22,steel,-.31)
   panel(X,.157,.251,1.6,1.3,shade,true)
   for(let k=0;k<4;k++)B(X-i*.08,.1+h*(k+1)/5,-1.7,.131,.027,4.12,ash)
  }
  panel(x,h*.5+.118,.364,w-.065,h-.242,glass)
  for(let y of [.261,h-.105])B(x,y,.41,w,.049,.048,steel)
  if(lit){
   for(let j=-1;j<2;j++){
    B(x,h-.123,-1.3+j*1.18,w*.82,.031,.114,ivory)
    panel(x,h-.23,.456,w,.63,wash)
   }
   panel(x,.168,1.12,w*1.57,4.33,wash,true)
  }
 }
 bay(20.60,29.94,3.2,0xb7ad94,true)
 sign(25.26,3.76,.606,9.43,1.04,'香港遊樂場協會   HONG KONG PLAYGROUND ASSOCIATION','#e8ca1a','#201912')
 sign(25.26,2.886,.577,8.46,.481,'SOUTHORN STADIUM　修 頓 場 館','#141926','#fffcf5',13)
 for(let j=0;j<7;j++)B(21.24+j*1.335,1.4,.426,.048,2.46,.071,steel)
 for(let j=0;j<16;j++)B(21+j*.565,.224,-1.72,.013,.042,4.14,ash)
 for(let k=0;k<4;k++){
  B(22.25+k*1.97,.874,1.04,.043,1.42,.043,steel)
  B(22.25+k*1.97,.203,1.04,.32,.048,.32,jet)
  B(22.25+k*1.97,1.547,1.04,.086,.074,.086,steel,0,sphere)
 }
 for(let k of [22.68,24.69,26.48,28.13]){
  B(k,1.213,.54,.039,.51,.043,0x796d5b)
  B(k,1.81,-3.86,1.3,1.02,.024,0x456142)
  B(k,1.81,-3.834,1.16,.9,.023,0xd2b988)
 }
 for(let j of [-1,1]){
  B(26.9+j*.61,.71,-1.88,.048,1.04,.046,ash)
  B(26.9,.949+j*.177,-1.88,1.81,.052,.78,0x604537)
 }
 for(let j=0;j<6;j++)B(21.44,.589+j*.285,.502,.85,.254,.045,j%2?0xc5d8e6:0x708e98)
 // The small retail widths are taken from the return lines in the source mesh.
 bay(29.94,33.39,2.92,0x69574a,false)
 sign(31.67,3.32,.652,3.37,.603,'PERFECT MOMENT','#1b1919','#ece7df',5)
 for(let j=0;j<47;j++)B(31.67,.23+.057*j,.26,3.29,.052,.067,j%4?0x695f57:0x575650)
 bay(33.39,36.47,2.724,0xb9b9a7,true)
 sign(34.93,3.15,.601,2.98,.689,'Good Mask　香港製造','#dfedf1','#284881')
 for(let k of [-1,1])for(let j=0;j<5;j++){
  B(34.92+k*1.24,.502+j*.367,-1.71,.471,.045,3.79,ivory)
  for(let n=0;n<14;n++)B(34.91+k*1.21,.672+j*.367,-.08-n*.244,.412,.26,.205,[0xabc6bf,0x765b54,0x503750,0xaa8088,0xc5d8cc][rand()*5|0],.55)
 }
 bay(36.47,39.36,2.725,0x624936,true)
 sign(37.9,3.211,.592,2.76,.817,'中原地產','#5b2228','#ff6363',12)
 sign(37.9,2.715,.603,2.76,.199,'CENTALINE PROPERTY','#291c24','#ff5143',6)
 for(let row=0;row<3;row++)for(let col=0;col<4;col++){
  const X=37.064+.5*col,Y=.707+row*.602,Z=-.05-.08*rand()
  B(X,Y,Z,.467,.546,.076,0x2b292d)
  const sheet=draw(128,148,(g,w,h)=>{
   g.fillStyle='#dedcd5';g.fillRect(0,0,w,h)
   g.fillStyle='#9f3a36';g.fillRect(0,3,w,17);g.fillRect(5,115,92,7)
   for(let i=0;i<3;i++){
    g.fillStyle=['#927b63','#6f8785','#747078'][(col+i+row)%3];g.fillRect(4+40*i,35,38,45)
    g.fillStyle='rgba(226,212,181,.6)';g.fillRect(9+40*i,42,9+rand()*19,27)
   }
   for(let i=0;i<4;i++){g.fillStyle='#6c7577';g.fillRect(6,85+i*7,75+rand()*41,2)}
  })
  panel(X,Y,Z+.04,.437,.517,sheet)
 }
 for(let x of [36.85,38.98])B(x,1.38,.411,.039,2.63,.046,jet)
 bay(39.36,42.08,2.9,0x604b39,false)
 sign(40.72,3.268,.57,2.66,.582,'景緻找換','#732823','#ffca77',3)
 for(let j=0;j<36;j++)B(40.72,.275+j*.07,.215,2.55,.067,.093,0x494644)
 for(let x of [30.8,34.4,36.1,38.82,40.87]){
  B(x,3.912,.604,.932,.519,.719,0x53514e)
  for(let k=0;k<8;k++)B(x,3.715+.048*k,.973,.738,.018,.02,0x88847c)
 }
 // Bank at eastern corner. Bluish enamel and cool strip light visible in the night references.
 B(53.18,2.165,.298,7.16,4.19,.319,0xb6aea2,-.65)
 sign(53.13,3.722,.581,6.852,.667,'NCB　南洋商業銀行','#b3b0a6','#ecffff',10)
 B(53.124,3.271,.523,6.35,.062,.098,0x56d7e2)
 B(53.124,.394,.535,6.35,.048,.098,0xd6fcfc)
 B(52.6,1.956,.523,2.301,1.517,.078,0x385278)
 B(52.6,1.956,.568,2.013,1.253,.033,0x6f91a4)
 for(let x of [50.74,53.75,55.37])panel(x,.163,.735,5.27,3.82,wash,true)
 // Curtain-wall frame across the photographed podium.
 for(let i=0;i<46;i++){
  const x=.62+i*1.242
  const max=x<18.86?Math.min(12.94,13.17-.36*(x-7.2)):x>42.44?Math.min(12.95,9.32+.41*(x-42.44)):4.44
  if(max>5.01){
   B(x,(max+4.39)/2,.844,.053,max-4.39,.06,0x6d726d)
   for(let h=4.62;h<max;h+=1.27)B(x+.618,h,.841,1.248,.039,.063,0x63656a)
  }
 }
 // Omit the baked campaign with people. Neutral material on the same unmeasured banner face.
 B(30.64,11.78,1.074,23.94,14.94,.082,0x474449,.83)
 for(let j=0;j<37;j++)B(18.85+j*.648,11.78,1.126,.018,14.94,.022,0x34323a)
 const merged=new T.BufferGeometry()
 merged.setAttribute('position',new T.Float32BufferAttribute(p,3))
 merged.setAttribute('color',new T.Float32BufferAttribute(c,3))
 merged.setIndex(ix)
 root.add(new T.Mesh(merged,shopFinish(new T.MeshBasicMaterial({vertexColors:true}),28,2.67)))
}
