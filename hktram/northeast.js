// Tung Hing Building, from the measured southwest podium corner.
// Keep the LandsD fascia, party walls, soffit and tower. Open the glass and retail planes only.
export function maskNorthEast(T,g,id){
 if(!id?.startsWith('B3592415322')||!g.index||g.index.count!==1200)return false
 const f=g.index,p=g.attributes.position
 const omit=new Set([77,78,79,80,81,318,319,320,321,328,329,330,331,334,335,346,347])
 const out=[]
 for(let i=0;i<400;i++){
  const a=[f.getX(3*i),f.getX(3*i+1),f.getX(3*i+2)]
  if(!omit.has(i)){out.push(...a);continue}
  if(!a.every(j=>{
   const x=p.getX(j)-241.97,z=p.getZ(j)+17.09
   return Math.abs(.9938*x-.1114*z)<.026||Math.abs(.1114*x+.9938*z)<.026
  }))return false
 }
 g.setIndex(out)
 return true
}
export function buildNorthEast(T,site){
 const root=new T.Group()
 root.position.set(241.97,0,-17.09);root.rotation.y=.11164
 root.name='Tung Hing Building · 東興大廈';site.add(root)
 const geo=new T.BoxGeometry(),verts=geo.attributes.position,norm=geo.attributes.normal,col=new T.Color()
 const wall=new T.MeshBasicMaterial({vertexColors:true})
 const buckets=new Map(),materials={}
 let seed=19241,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const light=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 function canvas(key,w,h,draw,glow=false){
  if(materials[key])return materials[key]
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=glow?light.clone():wall.clone();mat.map=map;return materials[key]=mat
 }
 const soft=canvas('glow',128,128,c=>{
  let g=c.createRadialGradient(64,64,0,64,64,64)
  for(let [a,k] of [[0,1],[.25,.72],[.55,.27],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+k+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 },true)
 let side=0
 function put(m,x,y,z,c,k,u,v){
  let b=buckets.get(m);if(!b){b={p:[],c:[],t:[]};buckets.set(m,b)}
  if(side)b.p.push(-z,y,x);else b.p.push(x,y,z)
  col.set(c).multiplyScalar(k);b.c.push(col.r,col.g,col.b);b.t.push(u,v)
 }
 function B(x,y,z,w,h,d,c,shine=1){
  for(let j=0;j<36;j++){
   const i=geo.index.getX(j),u=verts.getX(i),v=verts.getY(i),r=verts.getZ(i)
   const k=norm.getZ(i)>0?1:norm.getY(i)>0?1.12:norm.getY(i)<0?.46:.68
   put(wall,x+w*u,y+h*v,z+d*r,c,k*shine*(1+v*.16),0,0)
  }
 }
 function P(m,x,y,z,w,h,c=0xffffff,gain=1,horizontal=false){
  for(let i of [0,1,2,0,2,3]){
   let u=i===1||i===2?1:0,v=i>=2?1:0
   put(m,x+(u-.5)*w,horizontal?y:y+(v-.5)*h,horizontal?z-(v-.5)*h:z,c,gain,u,v)
  }
 }
 function floor(x,z,w,d,c,intensity){P(soft,x,.177,z,w,d,c,intensity,true)}
 function sign(name,x,y,z,w,h,text,bg,fg,vertical=false){
  let mat=canvas(name,vertical?256:1024,vertical?1024:256,(g,W,H)=>{
   let grad=g.createLinearGradient(0,0,W,0);grad.addColorStop(0,bg);grad.addColorStop(1,bg)
   g.fillStyle=grad;g.fillRect(0,0,W,H)
   g.font='bold '+(vertical?154:173)+'px "PingFang HK",Arial';g.textAlign='center';g.textBaseline='middle'
   g.translate(W/2,H/2);g.fillStyle=fg;g.shadowColor=fg;g.shadowBlur=6
   if(vertical&&text==='JP Books'){g.rotate(Math.PI/2);g.font='bold 166px Georgia';g.fillText(text,0,0,880)}
   else if(vertical)[...text].forEach((s,i)=>g.fillText(s,0,(i-1.5)*222,206))
   else g.fillText(text,0,0,W*.94)
  })
  P(mat,x,y,z,w,h)
 }
 function shelves(type,n){
  return canvas(type+n,512,256,(g,w,h)=>{
   const books=type==='print',rows=books?5:4
   g.fillStyle=books?'#704e39':'#afc1c3';g.fillRect(0,0,w,h)
   for(let j=0;j<rows;j++){
    let H=h/rows,Y=(j+1)*H
    for(let x=0;x<w;){
     const dx=books?6+rand()*12:32,dy=books?31+rand()*16:49,p=rand()
     g.fillStyle=(books?['#bd8b5c','#74391e','#f0b980','#c75031','#544539','#233233','#e3d6b3']:['#465a6e','#d9f7ff','#d6bec2','#10252d','#134c65','#7b5b51'])[Math.floor(p*(books?7:6))]
     g.fillRect(x,Y-dy-4,dx-1,dy)
     g.fillStyle=books?'#f2d29590':'#edfaffab'
     g.fillRect(x+2,Y-dy+1,dx-5,books?3:10)
     if(!books){g.fillStyle='#192339a0';g.fillRect(x+6,Y-dy+14,dx-13,26)}
     x+=dx
    }
    g.fillStyle=books?'#281d18':'#536873';g.fillRect(0,Y-5,w,5)
    let shade=g.createLinearGradient(0,Y-H,0,Y);shade.addColorStop(0,'#08060999');shade.addColorStop(1,'#1c192100')
    g.fillStyle=shade;g.fillRect(0,Y-H,w,H)
   }
  })
 }
 const ivory=0x7b726e,trim=0x493e39,frame=0x262327
 function bookFloor(west){
  const lo=west?-18.31:0,hi=west?0:18.96
  const spans=west?[[-17.36,-14.1],[-12.77,-9.19],[-7.97,-4.1],[-3.36,-1.38]]:[[1.48,4.76],[5.64,9.39],[10.26,13.22],[14.13,17.9]]
  B((lo+hi)/2,8.74,-1.22,hi-lo,8.68,.12,0x352e2e)
  let y0=4.41
  for(let j=0;j<3;j++){
   const bot=4.52+2.91*j,top=bot+1.96,mid=(top+bot)*.5
   B((lo+hi)/2,(y0+bot)/2,.025,hi-lo,bot-y0,.12,ivory)
   B((lo+hi)/2,bot-.035,.122,hi-lo,.068,.12,0x645b53)
   let cursor=lo
   for(let [i,[a,b]] of spans.entries()){
    const x=(a+b)*.5,w=b-a
    B((cursor+a)/2,mid,.022,a-cursor,top-bot,.116,ivory)
    cursor=b
    for(let p of [a,b])B(p,mid,-.46,.072,1.96,1.11,trim)
    B(x,bot+.02,-.46,w,.06,1.11,trim);B(x,top-.02,-.46,w,.06,1.11,trim)
    for(let yy of [bot+.06,top-.06])B(x,yy,.058,w,.084,.07,frame)
    const louvre=west?(i===3&&j>0||i===0&&j===2):(i===0&&j===2||i===3&&j===2)
    if(louvre){
     for(let k=a+.08;k<b;k+=.109)B(k,mid,.04,.043,1.81,.072,0x51464a)
     if(!west&&i===3)sign('life',x,mid,.097,w-.12,1.55,'Life','#362e2f','#b29c89')
     continue
    }
    const dim=(i===0&&west||(!west&&i===2&&j===0))
    const stacks=rand()>.35
    B(x,mid,-1.16,w,1.93,.06,dim?0x302926:0x976d4c)
    if(stacks)P(shelves('print',i+j),x,mid-.22,-1.115,w,1.46,0xffffff,dim?.18:.47)
    else{
     B(x,mid-.06,-1.09,w*.95,.53,.04,0xffd695,.68)
     for(let q=0;q<4;q++){
      let xx=x+w*(q*.23-.345)
      B(xx,mid-.28,-.93,w*.13,1.17,.3,0x3f3228)
      P(shelves('print',q),xx,mid-.28,-.771,w*.12,1.13,0xffffff,.62)
     }
    }
    B(x,top-.16,-.96,w,.25,.09,dim?0x625244:0xd7ad7b)
    for(let k=0;k<3;k++){
     let xx=a+w*(.12+k*.37)
     B(xx,top-.24,-.63,.19,.063,.117,dim?0xbc9166:0xfff3bc)
     P(soft,xx,top-.31,-.43,.87,.81,0xffbf78,dim?.12:.5)
    }
    for(let k=0;k<2;k++){
     let xx=a+w*(.27+k*.48)
     B(xx,bot+.34,-.32,w*.39,.65,.17,0x60402e,.61)
     if(rand()>.35)P(shelves('print',j+2),xx,bot+.34,-.225,w*.38,.59,0xffffff,.44)
     else B(xx,bot+.34,-.225,w*.38,.59,.045,0x39342e)
    }
    for(let k=1;k<=2;k++)B(a+w*k/3,mid,.052,.025,1.83,.05,0x48413e)
    if(west&&j===0&&i===2)sign('press',x-.57,mid,.118,2.51,1.63,'三聯書店','#292630','#f8eac9')
    if(!west&&j===0&&i===0)sign('knowledge',x,mid,.115,w,1.63,'Knowledge','#292630','#d2c5b2')
   }
   B((cursor+hi)/2,mid,.022,hi-cursor,1.96,.116,ivory)
   y0=top
  }
  B((lo+hi)/2,(y0+13.12)/2,.022,hi-lo,13.12-y0,.116,ivory)
 }
 // Street-level retail recessed within the two facade planes.
 function shop(a,b,deep,c,tint,type){
  const w=b-a,x=(a+b)*.5
  B(x,1.36,-deep,w,2.72,.12,0x252628)
  B(x,.134,-deep*.5,w,.05,deep,c,.48)
  B(x,2.65,-deep*.5,w,.095,deep,0xd6dad8)
  for(let p of [a,b])B(p,1.37,-deep/2,.09,2.7,deep+.12,frame)
  for(let j=0;j<Math.ceil(w/2.5);j++){
   let xx=a+w*(j+.5)/Math.ceil(w/2.5),ww=w/Math.ceil(w/2.5)
   if(type==='phone')P(shelves(type,j),xx,1.23,-deep+.085,ww-.14,2.07,0xffffff,.86)
   else if(type==='counter'){
    B(xx,1.36,-deep+.079,ww-.03,2.48,.026,tint)
    B(xx,1.88,-deep+.132,ww-.04,.56,.1,c,.95)
    for(let p=-1;p<=1;p++)B(xx+p*ww*.27,1.86,-deep+.202,ww*.245,.42,.018,tint,.67+.6*rand())
   }else if(type==='bank'){
    if(j<3){
     B(xx,1.37,-.96,ww-.01,2.52,.034,0x49453f)
     for(let t=0;t<24;t++)B(xx,.25+t*.097,-.91,ww-.02,.025,.038,0x83776d)
     B(xx+ww*.4,1.38,-.38,.056,2.52,.08,0x62574f)
     B(xx,1.16,-.36,ww,.05,.09,0xcdc2a9)
    }else{
     B(xx,1.33,-.86,ww-.03,2.6,.12,0x514947)
     B(xx,2.13,-.71,1.21,.52,.13,0xfbf3d2)
     B(xx,2.13,-.60,1.1,.38,.11,0xc43a21)
     B(xx,1.06,-.66,1.08,1.61,.27,0x726b67)
     B(xx,1.46,-.505,.77,.52,.06,0x1c2c30)
     B(xx,1.46,-.46,.65,.42,.05,0x8ccbcb)
     B(xx,1.10,-.41,.79,.057,.38,0x25232a)
     B(xx,.84,-.51,.43,.076,.03,0x292226)
    }
   }
   B(xx,2.52,-.6,ww*.74,.072,.23,c)
   B(xx,2.49,-deep+.22,ww*.81,.07,.17,c)
   B(xx,1.32,.07,.043,2.53,.055,frame)
   if(j>0)B(xx-.5*ww,1.32,.057,.045,2.53,.045,0x5e5650)
   if(type==='phone'){
    if(j!==1){
     B(xx+.19,.58,-.46,ww*.53,.88,.35,tint)
     P(shelves(type,j+2),xx+.19,.6,-.27,ww*.5,.82)
    }
   }else if(type==='counter'){
    B(xx,.62,-.41,ww-.12,.93,.57,tint)
    B(xx,1.08,-.42,ww-.045,.065,.66,0xaea698)
    B(xx,1.26,-.44,ww-.12,.3,.39,0xa27547)
    for(let p=-1;p<=1;p++)B(xx+p*ww*.29,1.44,-.41,ww*.22,.091,.26,c)
   }
  }
  B(x,.16,.08,w,.096,.14,0x827e73)
  B(x,2.67,.053,w,.09,.21,frame)
  floor(x,1.06,w+2.9,4.6,c,.163)
 }
 for(let west of [true,false]){
  side=west?1:0
  bookFloor(west)
  // Slab projects over the pavement. Keep the offset in the registered building mesh.
  const u=west?-9.15:9.49,w=west?18.3:18.96
  B(u,13.035,1.55,w,.076,3.12,0xb5aa9b)
  B(u,13.2,3.08,w,.3,.084,0x908b86)
  for(let k=0;k<6;k++){
   const x=(west?-18.3:0)+w*(k+.5)/6
   B(x,12.975,1.53,.14,.085,3.04,0x837b6d)
   B(x,12.942,1.75,.32,.048,.12,0xe6d9c0)
   P(soft,x,12.984,1.8,2.93,2.15,0xb9d4df,.55,true)
  }
  // Thin, weathered concrete strip between window rows. Sash depths on the upper floors.
  for(let k=0;k<10;k++){
   const h=14.79+k*3.18
   B(u,h-1.45,3.12,w,.123,.082,0x706761)
   for(let i=0;i<5;i++){
    const x=(west?-18.3:0)+w*(i+.5)/5
    const ww=w/5-.48
    B(x,h,3.115,ww,1.51,.11,0x28262b)
    for(let j=-1;j<2;j++){
     const xx=x+j*ww/3
     const warm=rand()<.12
     B(xx,h,3.19,ww/3-.088,1.39,.06,warm?(rand()<.5?0xd7b783:0x98c1c4):0x272833,.54+.63*rand())
     if(warm)B(xx,h+.48,3.231,ww/3-.1,.05,.027,0xffedc8)
     B(xx,h+.26,3.24,ww/3,.06,.043,0x4b4848)
    }
    B(x,h-.79,3.23,ww+.11,.102,.22,0x746d61)
    if(rand()<.58){
     B(x-.7,h-.63,3.43,.72,.48,.47,0x77746a)
     B(x-.7,h-.63,3.675,.54,.37,.028,0x343339)
     for(let t=-2;t<=2;t++)B(x-.7,h-.63+.063*t,3.695,.53,.014,.025,0x77756a)
    }
   }
  }
 }
 side=1
 shop(-12.11,-7.24,2.31,0xffe8ba,0x573b2d,'counter')
 shop(-7.24,-.04,1.89,0xe0f9ff,0x698490,'phone')
 B(-3.35,3.54,.611,7.87,1.68,.136,0x313033)
 sign('mobile',-5.42,3.564,.702,3.53,1.54,'手機配件','#eaf5ff','#2a2a3c')
 sign('outlet',-2.69,3.564,.702,1.95,1.54,'OUTLET','#202330','#edfbff')
 sign('sale',-.586,3.564,.702,2.26,1.54,'特 賣 場','#eaf5ff','#2a2a3c')
 sign('tea',-9.68,3.564,.68,4.79,1.56,'海 天 堂','#291c1d','#ffd284')
 for(let [x,msg] of [[-6.98,'充電線'],[-4.16,'手機殼'],[-1.14,'保護貼']]){
  B(x,1.31,.158,.79,2.31,.09,0x363537)
  for(let j=0;j<9;j++)sign('accessory'+msg+j%2,x,2.29-j*.231,.21,.76,.215,j%2?msg:['Phone Case','Earphone','Keyboard','USB Cable','Adapter','Power Bank','USB Hub','Speaker','Battery'][j],j%2?'#f7f3ee':'#1b2131',j%2?'#26232a':'#e2e5ee')
 }
 P(soft,-3.35,3.5,.77,10,3,0xc1e9ff,.09)
 floor(-4.1,2.11,9.8,5.6,0xb3e1ff,.23)
 side=0
 shop(.03,5.54,1.86,0xffe5bc,0x76402e,'counter')
 shop(5.54,16,1.32,0xf4eee3,0x625f5c,'bank')
 shop(16,18.94,.92,0xffeba2,0x675532,'counter')
 sign('bakery',2.49,3.56,.62,6.03,1.58,'絕　味','#87251e','#ffed99')
 sign('bank',10.77,3.56,.62,10.41,1.58,'華僑永亨銀行    OCBC WING HANG','#b5341e','#fffdeb')
 // Blade on the two exposed faces of the corner.
 B(.277,8.69,.03,1.6,8.53,1.27,0x20232c)
 sign('blade-south',.269,8.68,.677,1.5,8.05,'三聯書店','#171e28','#ebf4ff',true)
 P(soft,.27,8.69,.69,2.46,10.02,0xb9dfff,.064)
 side=1
 sign('blade-west-facing',.03,8.68,.536,1.22,8.05,'JP Books','#171d28','#e7f6ff',true)
 P(soft,.03,8.69,.56,2.13,9.96,0xb9dfff,.077)
 // Alternate building entrance on the north end of the street face.
 sign('entry',-13.1,3.53,.643,1.94,1.56,'東興大廈','#b8b9b0','#282630')
 B(-15.79,8.75,.13,4.85,8.63,.21,0xa59d8d)
 B(-15.79,7.57,.272,4.42,5.14,.12,0x6a803e)
 B(-15.79,9.47,.353,4.42,1.14,.07,0xabb685)
 for(let j=0;j<4;j++)B(-15.72+j*.09,6.13+j*.5,.36,2.49,.055,.04,0xb5c284)
 for(let j=0;j<6;j++)B(-17.52+.7*j,9.47,.412,.44,.69,.05,0x63705f,.7+rand()*.5)
 for(let j=0;j<8;j++)B(-17.55+.5*j,11.37,.3,.32,1.8,.034,0xa9b697,.37+rand()*.64)
 side=0
 // Attached eastern wing. Preserve the measured retail texture below the canopy.
 for(let j=0;j<4;j++){
  let x=20.15+j*2.37
  B(x,6.79,2.14,2.35,.119,.115,0x717067)
  B(x,5.845,1.14,2.35,.07,2,0x6b645f)
  B(x,5.79,1.46,1.25,.05,.13,0xffe8be)
  for(let level=0;level<2;level++){
   B(x,8.31+level*3.06,.114,2.05,1.87,.082,0x2b2e32)
   for(let pane=0;pane<3;pane++)B(x-.69+pane*.69,8.31+level*3.06,.17,.635,1.77,.043,rand()<.23?0xb5a182:0x424751)
  }
 }
 // Warm spill on the underside of the canopy and cool shop light beyond the pavement.
 floor(6.3,3.3,11.5,7.8,0xde965c,.058)
 side=1
 floor(-3.1,3.4,10.2,7.9,0xa9dbff,.105)
 P(soft,-3.3,.032,5.8,11.7,7.8,0x99ccf6,.055,true)
 side=0
 for(const [m,b] of buckets){
  const g=new T.BufferGeometry()
  for(const [k,attr,size] of [['position','p',3],['color','c',3],['uv','t',2]])g.setAttribute(k,new T.Float32BufferAttribute(b[attr],size))
  const mesh=new T.Mesh(g,m);mesh.name='Tung Hing · '+(m.map?'lettering and fittings':'masonry and joinery')
  root.add(mesh)
 }
}
