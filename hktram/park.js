// Southorn Playground. Ground coordinates in metres east and south of 114.1711646,22.2765595.
// Footprints © OpenStreetMap contributors, ODbL, see track.md. Detail model based on photos.
export function buildPark(T,world){
 const root=new T.Group();root.name="Southorn Playground · 修頓遊樂場";world.add(root)
 let seed=1037,r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const V=(x,y,z)=>new T.Vector3(x,y,z),m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0)
 const mat=opts=>new T.MeshBasicMaterial(opts),plain=mat({}),batches=new Map()
 function batch(g,material=plain){batches.set(g,{material,forms:[],colors:[]});return g}
 function shades(g,m){
   let n=g.attributes.normal,p=g.attributes.position,colors=[]
   for(let i=0;i<n.count;i++){
    let v=Math.max(.22,.72+Math.sin(n.getX(i)*2.7)*.34+n.getY(i)*.25+p.getY(i)*.26)
    colors.push(v,v,v)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));m.vertexColors=true
   return batch(g,m)
 }
 const cube=shades(new T.BoxGeometry(),plain),pole=shades(new T.CylinderGeometry(1,1,1,9),plain),ball=shades(new T.SphereGeometry(1,10,7),plain)
 function form(g,c,p,rot,scale){let t=batches.get(g);t.forms.push(m.compose(p,rot,scale).clone());t.colors.push(new T.Color(c))}
 function texture(s,draw){let e=document.createElement('canvas');e.width=e.height=s;draw(e.getContext('2d'),s);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
 const leaf=texture(256,(g,s)=>{
  for(let j=0;j<34;j++){
   let a=r()*6.283,f=22+r()*85,x=128+Math.cos(a)*f,y=128+Math.sin(a)*f
   for(let i=0;i<24;i++){
    let t=i*2.4,rad=i*1.15;g.fillStyle='hsl('+(61+r()*45)+',24%,'+(20+r()*48)+'%)'
    g.beginPath();g.ellipse(x+Math.sin(t)*rad,y+Math.cos(t)*rad,2+r()*2,5+r()*5,t,0,6.29);g.fill()
   }
  }
 })
 const sprig=batch(new T.PlaneGeometry(),mat({map:leaf,alphaTest:.43,side:T.DoubleSide}))
 const halo=texture(128,g=>{let h=g.createRadialGradient(64,64,0,64,64,64);for(let [k,v] of [[0,1],[.08,.68],[.24,.21],[.52,.07],[1,0]])h.addColorStop(k,'rgba(255,255,255,'+v+')');g.fillStyle=h;g.fillRect(0,0,128,128)})
 const luminous=batch(new T.BoxGeometry(),mat({fog:false}))
 const glow=batch(new T.PlaneGeometry(),mat({map:halo,fog:false,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 const net=texture(128,g=>{g.strokeStyle='#15201f';g.lineWidth=2.2;g.beginPath();for(let i=-4;i<=4;i++){g.moveTo(i*32,0);g.lineTo(i*32+128,128);g.moveTo(i*32,0);g.lineTo(i*32-128,128)}g.stroke()})
 net.repeat.set(125,23)
 const fencing=batch(new T.PlaneGeometry(),mat({map:net,transparent:true,opacity:.84,side:T.DoubleSide,depthWrite:false}))
 const stone=texture(512,g=>{g.fillStyle='#878380';g.fillRect(0,0,512,512);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){let v=120+r()*90;g.fillStyle='rgb('+v+','+(v-6)+','+(v-12)+')';g.fillRect(i*64+(j%2)*32,j*32,62,30)}})
 stone.repeat.set(2,1)
 const masonry=shades(new T.BoxGeometry(),mat({map:stone}))
 const worn=texture(256,g=>{
   g.fillStyle='#ececec';g.fillRect(0,0,256,256)
   for(let i=0;i<6500;i++){
    let x=r()*256,y=r()*256
    g.fillStyle='rgba(63,40,24,'+(.025+.07*r())+')';g.fillRect(x,y,r()*6,r()*3)
   }
   for(let i=0;i<55;i++){g.fillStyle='#342d2514';g.fillRect(r()*256,0,r()*2,10+100*r())}
   let g1=g.createLinearGradient(0,0,0,256);g1.addColorStop(0,'#0000004f');g1.addColorStop(.13,'#eee0c005');g1.addColorStop(.82,'#00000005');g1.addColorStop(1,'#150b024f');g.fillStyle=g1;g.fillRect(0,0,256,256)
 })
 const painted=shades(new T.BoxGeometry(),mat({map:worn}))
 const dapple=texture(512,g=>{
  let n=4276
  const f=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296)
  for(let k=0;k<340;k++){
   let a=f()*6.28,rad=Math.sqrt(f())*207,x=256+Math.cos(a)*rad,y=256+Math.sin(a)*rad
   let h=g.createRadialGradient(x,y,0,x,y,45)
   h.addColorStop(0,'rgba(11,8,12,'+((1-rad/235)*.52)+')');h.addColorStop(1,'rgba(11,8,12,0)')
   g.fillStyle=h;g.fillRect(x-45,y-45,90,90)
   for(let j=0;j<24;j++){
    g.fillStyle='rgba(8,9,7,'+(.25*f())+')'
    g.beginPath();g.ellipse(x+f()*50-25,y+f()*50-25,4,9,a+f(),0,Math.PI*2);g.fill()
   }
  }
 })
 const filtered=batch(new T.PlaneGeometry(),mat({map:dapple,transparent:true,opacity:.84,depthWrite:false,side:T.DoubleSide}))
 const shade=batch(new T.PlaneGeometry(),mat({map:halo,transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide}))
 const patch=batch(new T.PlaneGeometry(),mat({map:halo,transparent:true,opacity:.43,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 function axes(a,b){
  let yaw=Math.atan2(a[1]-b[1],b[0]-a[0]),sin=Math.sin(yaw),cos=Math.cos(yaw)
  const pos=(x,y,z)=>V(a[0]+x*cos+z*sin,y,a[1]-x*sin+z*cos)
  function box(x,y,z,w,h,d,c,g=cube){form(g,c,pos(x,y,z),q.setFromAxisAngle(up,yaw),V(w,h,d))}
  function rod(x,y,z,X,Y,Z,width,c,g=pole,depth=width){
   let a=pos(x,y,z),b=pos(X,Y,Z),d=b.clone().sub(a)
   form(g,c,a.lerp(b,.5),q.setFromUnitVectors(up,d.clone().normalize()),V(width,d.length(),depth))
  }
  return {pos,box,rod,yaw}
 }
 
 // Court bounds from OSM ways 148859012, 148859018, 148859026, 148859035, 148859009.
 // Southorn. Keep the five original playing surfaces and their surveyed axes.
 const ring=batch(new T.TorusGeometry(.229,.0125,8,40).rotateX(Math.PI/2))
 const fix=batch(new T.CylinderGeometry(1,1,1,8))
 const grounds=axes([59.724,2.161],[158.096,-9.031])
 grounds.box(49,.079,-42.2,98,.16,84.2,0x713d35)
 for(let [a,b,L,football] of [[[63.591,-76.072],[106.052,-80.633],68.79,true],[[117.192,-50.291],[132.136,-51.985],28],[[113.4,-83.999],[128.324,-85.66],28],[[134.991,-52.284],[149.955,-53.934],28],[[131.137,-85.981],[146.091,-87.686],28]]){
  let {box,rod,pos,yaw}=axes(a,b),W=Math.hypot(a[0]-b[0],a[1]-b[1])
  box(W/2,.165,L/2,W+.8,.02,L+.8,football?0x82ac9f:0x52887f)
  for(let x of [0,W])box(x,.18,L/2,.105,.01,L,0xe5ebe1)
  for(let z of [0,L/2,L])box(W/2,.18,z,W,.01,.105,0xe5ebe1)
  for(let z of [0,L]){
   let w=football?3:1.8,h=football?2.2:3.2
   if(football){for(let x of [-w,w]){
    let dz=z===0?-1.26:1.26
    rod(W/2+x,.19,z,W/2+x,h,z,.05,0xede7dc)
    rod(W/2+x,.19,z+dz,W/2+x,h,z,.033,0xe4ebe4)
   }
   box(W/2,h,z,w*2,.1,.1,0xece9dc)
   for(let j=0;j<26;j++)box(W/2-3+j*.24,1.14,z+(z===0?-1:1),.013,1.92,.015,0xccdad4)
   for(let j=0;j<10;j++)box(W/2,.18+j*.208,z+(z===0?-1:1),6,.014,.016,0xc8cfca)}
   else {
    const X=W*.5,inward=z===0?1:-1,post=z-inward*.97,face=z+inward*1.20
    const y=.175+3.05,cy=y+.425,axisZ=face+inward*.388,paint=0x344b41,edge=0x1e2f2d
    rod(X,.176,post,X,4.141,post,.108,paint)
    rod(X,.176,post,X,.529,post,.204,0x887767)
    rod(X,.534,post,X,.571,post,.144,edge)
    for(let Y of [3.164,4.083]){
     rod(X,Y,post,X,Y,face,.048,paint)
     rod(X,Y-.064,post,X,Y+.065,post,.136,edge)
     for(let side of [-1,1]){
      rod(X,Y,post+inward*.09,X+.683*side,Y,face-inward*.094,.029,paint)
      box(X+side*.627,Y,face-inward*.076,.386,.082,.081,edge)
     }
    }
    rod(X,2.517,post,X,3.16,post+inward*.99,.041,paint)
    rod(X,3.195,post,X,4.068,face-inward*.087,.028,paint)
    rod(X,4.051,post,X,3.187,face-inward*.094,.027,paint)
    box(X,cy,face,1.8,1.059,.074,0xd2cec2)
    for(let side of [-1,1]){
     box(X+side*.872,cy,face, .053,1.054,.085,edge)
     box(X,cy+side*.502,face,1.8,.053,.086,edge)
     box(X+side*.67,cy,face-inward*.071,.055,1.049,.067,paint)
     box(X+side*.272,y+.217,face+inward*.043,.045,.451,.015,0x272728)
     box(X,y+.222+side*.202,face+inward*.043,.586,.045,.015,0x292728)
    }
    box(X,y-.033,face+inward*.078,.239,.182,.088,0x7f341e)
    box(X,y,face+inward*.149,.162,.034,.139,0xcc5620)
    form(ring,0xe8752b,pos(X,y,axisZ),q.identity(),V(1,1,1))
    // Interlaced tapered cord. Alternating diagonals meet at each knot.
    for(let layer=0;layer<4;layer++){
     const r=[.225,.191,.146,.126,.142],H=[0,.116,.224,.345,.417]
     for(let j=0;j<12;j++){
      const theta=(j+.5*(layer%2))*Math.PI/6
      for(let sign of [-1,1]){
       const end=theta+sign*Math.PI/12
       rod(X+r[layer]*Math.cos(theta),y-H[layer],axisZ+r[layer]*Math.sin(theta),
           X+r[layer+1]*Math.cos(end),y-H[layer+1],axisZ+r[layer+1]*Math.sin(end),
           layer===0?.0042:.0034,layer<2?0xbab5a6:0xa8a398,fix)
      }
     }
    }
   }
  }
 }
 // Covered stepped west grandstand 148859008, pitches on positive local z.
 {
  let {box,rod}=axes([53.81,-55.409],[60.342,-2.999])
  box(26.4,1.8,-.75,52.8,3.3,1.5,0x78695b,masonry)
  for(let i=0;i<7;i++)box(i*7.54+3.77,1.88,.01,7.51,3.38,.05,0x9c9282,masonry)
  for(let j=0;j<6;j++)box(26.4,2.4+j*.1,.07,51.3,.04,.07,0x3a3128)
  for(let j=0;j<12;j++){
   box(26.4,1.76-j*.125,-1.78-j*.56,52.8,3.48-j*.25,.58,0x9a9e96,painted)
   box(26.4,3.3-j*.25,-1.80-j*.56,52.8,.16,.06,0x484e49)
  }
  for(let n=0;n<5;n++){
   const x=6.38+n*10.11
   for(let j=0;j<12;j++){
    box(x,3.53-j*.25,-1.78-j*.56,1.14,.089,.556,0x686e66)
    box(x,3.56-j*.25,-2.017-j*.56,1.14,.047,.06,0xc0b694)
   }
   for(let k of [-1,1]){
    let u=x+k*.682
    rod(u,4.34,-1.55,u,1.56,-7.967,.032,0x606966)
    for(let j=0;j<4;j++)rod(u,3.34-j*.82,-1.6-j*2.09,u,4.32-j*.924,-1.6-j*2.09,.026,0x505755)
   }
  }
  for(let i=0;i<9;i++){
   let x=i*6.5+.4
   box(x,5.24,-.76,.25,3.65,.23,0x556853)
   box(x,6.85,-4,.22,.24,8.6,0x404c4a)
   rod(x,5.5,-.76,x,6.8,-3.3,.055,0x6c726a)
   box(x,6.706,-4.1,.108,.068,4.2,0xffffef,luminous)
  }
  box(26.4,7.03,-4.25,53,.27,9.15,0xc0bdae)
  box(26.4,6.79,-8.7,53,.47,.09,0xb9bdb6)
  box(52.94,6.8,-4.25,.12,.62,9.1,0x938e82,painted)
  for(let j=0;j<87;j++)box(53.015,6.81,.19-j*.104,.033,.6,.035,0x827e75)
  for(let j=0;j<3;j++)box(52.9,3.45+j*.35,-.8,.11,.15,.65,0x777971)
  for(let j=0;j<17;j++)box(53.28,3.5-j*.19,-.85-j*.425,.91,.25,.45,0x736e65,painted)
  rod(53.69,4.5,-.8,53.69,1.23,-8.04,.115,0x918c81)
  for(let j=0;j<15;j++)box(53.73,3.75-j*.19,-1-j*.425,.12,1.28,.45,0x918c81,painted)
  for(let j=0;j<17;j++){
   box(52.89,.96,-.33-j*.45,.084,1.77,.465,0x8a8076,masonry)
   box(53.05,.65,-.3-j*.45,.065,.86,.465,0x827968)
  }
 }
 const wire=0x15211d
 function tree(x,z,h,spread,frame=grounds){
  const {rod,pos}=frame
  const right=frame!==grounds
  const flat=q.setFromAxisAngle(V(1,0,0),-Math.PI/2)
  form(filtered,0xffffff,pos(x+.55,.194,z+(right?.35:1.38)),flat,V(right?7.2:10.2,right?4.64:8.9,1))
  form(shade,0x171315,pos(x+.4,.194,z+.85),flat,V(1.73,5.26,1))
  if(!right && z>-4)form(filtered,0xffffff,pos(x,.69,.085),q.setFromAxisAngle(up,grounds.yaw),V(5.4,1.06,1))
  for(let j=0;j<7;j++){
   let a=j*2*Math.PI/7
   rod(x+.42*Math.cos(a),.19,z+.42*Math.sin(a),x,.51+r()*.48,z,.097,0x35261f)
  }
  form(shade,0x0c0a09,pos(x,.179,z),q.setFromAxisAngle(V(1,0,0),-Math.PI/2),V(12,8,1))
  let bx=x+(r()-.5)*2.85,bz=z+r()-.5
  const formIndex=Math.sin(82*x)
  const trunk=(ax,ay,az,bx,by,bz,k,col)=>{
   const a=formIndex*k,bend=Math.cos(ay*3.1+ax*1.7)*.31
   const cx=ax+(bx-ax)*.47+bend,cz=az+(bz-az)*.5+a*.5,cy=ay+(by-ay)*.48
   rod(ax,ay,az,cx,cy+.05,cz,k,col)
   rod(cx,cy-.05,cz,bx,by,bz,k*.87,col)
   rod(cx,cy+.06,cz,bx+.13,by+.11,bz-.09,k*.43,0x26201a)
   for(let r=0;r<3;r++){
    const s=r*1.89+formIndex
    rod(ax+k*.75*Math.cos(s),ay,az+k*.65*Math.sin(s),cx+k*.7*Math.cos(s),cy,cz+k*.72*Math.sin(s),k*.21,r===0?0x1d1916:0x29201b)
   }
  }
  let mid=x+.36*(bx-x)+.22+Math.sin(x*.37)*.54
  trunk(x,.05,z,mid,h*.216,z,.29+.07*formIndex,0x231f19)
  trunk(mid,h*.204,z,bx,h*.43,bz,.232+.055*formIndex,0x221b19)
  for(let i=0;i<4;i++){
   let u=i*1.37
   rod(x+.23*Math.cos(u),.32,z+.23*Math.sin(u),mid+.19*Math.cos(u),h*.218,z+.19*Math.sin(u),.047,0x201918)
  }
  for(let j=0;j<7;j++){
   let a=j*2.4+formIndex*3.65,dx=spread*(.33+.057*formIndex)*Math.cos(a),dz=spread*(.33-.085*formIndex)*Math.sin(a),X=bx+dx,H=h*(.72+r()*.25+.046*Math.sin(a)),Z=bz+dz
   trunk(bx,h*.41,bz,X,h*.61,Z,.119+.039*Math.sin(a),0x251f19)
   rod(X,h*.61,Z,X+dx*.59,H,Z+dz*.59,.087,0x382c26)
   for(let i=0;i<3;i++){
    let bend=.35+r()*.42,dx1=X+dx*bend,dz1=Z+dz*bend,H1=H+.8*r()-.54
    rod(X,h*.61,Z,dx1,H1,dz1,.042,0x30261c)
    rod(dx1,H1,dz1,dx1+.58*(r()-.5),H1+.68,dz1+r()-.5,.023,0x392f23)
   }
   for(let k=0;k<32;k++){
    let f=r()*6.28,l=r()*spread*.34,dy=(r()-.5)*3.2,w=1+r()*2.15
    let p=pos(X+dx*.4+l*Math.sin(f),H+dy,Z+dz*.4+l*Math.cos(f))
    let tint=new T.Color([0x45543a,0x413811,0x324738,0x647856,0x415529][Math.floor(r()*5)])
    let sun=Math.max(0,Math.min(1,(6.9-p.y)*.62))*(.32+.86*r())
    tint.multiplyScalar(.27+r()*.53)
    tint.g*=.82+.21*Math.sin(x*2.571);tint.r*=.93+.28*Math.cos(x*3.39)
    const edge=Math.max(0,Math.sin(p.x*.61+p.z*.44)*.07)
    tint.r+=edge*.42;tint.g+=edge*.22
    tint.r+=sun*(right?.125:.09);tint.g+=sun*.067;tint.b+=sun*.024
    form(sprig,tint,p,q.setFromEuler(new T.Euler(r()*2-1,r()*3,r()*6.28)),V(w,w*.88,1))
   }
  }
 }
 // Perforated street enclosure and alternating piers, gate at west end.
 for(let i=0;i<21;i++){
  const {box,rod}=grounds,x=10.7+i*4.13
  box(x,1.68,0,.259,3.1,.285,0xb15439,painted)
  if(i===0||i===11){for(let u=0;u<37;u++)box(x+.18+u*.103,1.29,0,.039,2.24,.046,0x76412e)
    for(let y of [.22,1.52,2.38])box(x+2.07,y,0,4,.08,.1,0x914b31)
    continue
  }
  box(x+2.065,.68,0,3.96,1.12,.16,0x916a4b,painted)
  for(let j=0;j<4;j++)box(x+2.065,1.26+j*.326,0,4,.154,.198,0xbe8e66)
  for(let j=0;j<12;j++)box(x+.122+j*.354,1.75,0,.171,1.02,.217,0x9e7654)
  for(let j=0;j<14;j++){
   let u=j/14,v=(j+1)/14
   rod(x+u*4.13,2.39+.71*4*u*(1-u),0,x+v*4.13,2.39+.71*4*v*(1-v),0,.113,0xd9ac82)
  }
  if(i%2===1)tree(x+1.62+1.03*Math.sin(i*2.61),-2.14-.72*Math.cos(i),10.8+r()*2.9+Math.sin(i*1.42)*1.26,6.72+r()*2.19+1.21*Math.cos(i*2.52))
  if(i%2===0){
   rod(x,.2,-1,x,4.12,-1,.047,0x463028)
   box(x,4.37,-1,.277,.145,.28,0x603933,ball);rod(x,4.07,-1,x,4.42,-1,.068,0x724537)
   box(x,4.195,-1,.26,.24,.26,0xffe8c4,ball)
   box(x,4.16,-.65,2.26,2.26,1,0xf2cf9e,glow)
   box(x,4.16,-.61,6.1,6.1,1,0x80401f,glow)
   form(patch,0xffb775,grounds.pos(x,.168,1.5),q.setFromAxisAngle(V(1,0,0),-Math.PI/2),V(7.4,6.7,1))
   box(x,3.05,.18,6.95,4.15,1,0x945523,glow)
  }
 }
 tree(-4.45,-3.4,16.2,12.4);tree(-3.18,-9.5,17.2,12.9);tree(-7.8,-11.44,11.2,7.6)
 tree(3.9,-5.48,11.6,7.12)
 // The rooftop photo shows one broad mature tree immediately before the Swatow turn.
 // The trunk lies in the pavement between the railing and the building line.
 const sw=axes([74.94,22.91],[80.55,22.25])
 tree(0,0,7.92,5.6,sw)
 sw.box(0,.16,0,1.28,.044,1.28,0x382b20)
 for(let s of [-1,1]){
  sw.box(0,.224,.656*s,1.36,.122,.082,0x988e78)
  sw.box(.656*s,.224,0,.083,.122,1.36,0x877e6c)
 }
 for(let i=0;i<58;i++){
  let a=r()*6.28,d=1.2+r()*3
  form(shade,0x191618,sw.pos(Math.cos(a)*d,.158,Math.sin(a)*d*.53),q.setFromAxisAngle(V(1,0,0),-Math.PI/2),V(1.4,1.2,1))
 }
 // West service yard, from the three rooftop views. Keep the grille open to view.
 {
  const {box,rod,pos}=grounds
  for(let i=0;i<3;i++){
   const x=1.85+i*1.8,z=-2.9
   for(let j=0;j<13;j++)box(x+j*.15,1.41,z,.047,2.38,.14,0x817d72)
   for(let j=0;j<=14;j++)box(x+.9,.25+j*.166,z,1.82,.046,.139,0x77796e)
   box(x+.9,2.63,z,1.85,.11,.241,0x979789,painted)
   box(x+.9,.267,z,1.85,.23,.217,0x706957,painted)
   box(x+.9,1.25,z-.54,1.87,2.34,.08,0x182524)
   box(x,1.443,z,.135,2.55,.19,0x938e7e,painted)
  }
  box(7.32,1.392,-3.7,.158,2.49,1.55,0x465149)
  box(7.32,2.664,-3.75,.204,.12,1.95,0x89897d)
  box(7.309,1.76,-2.772,.287,.364,.022,0xbdbab0)
  // Moss-stained corrugated cover, green awning and ladder behind the wall.
  for(let j=0;j<26;j++)box(1.89+j*.088,2.725,-3.602,.081,.05+.022*(j%2),1.349,0x818077)
  for(let j=0;j<17;j++)box(4.11+j*.151,2.66+.267*Math.sin(j*.182),-3.96,.157,.066,1.67,0x11635b)
  for(let x of [4.37,4.9])rod(x,1,-4.75,x,3.559,-4.75,.025,0x8b9187)
  for(let j=0;j<6;j++)box(4.64,2.094+j*.27,-4.75,.548,.028,.037,0x929990)
  box(-.58,.565,-3.353,4.868,.81,.213,0x807267,masonry)
  for(let k=0;k<5;k++){
   let x=.26+k*1.461,z=-2.403
   rod(x,.151,z,x,.475,z,.286,0x633932)
   rod(x,.433,z,x,.52,z,.327,0x8f5943)
   rod(x,.52,z,x,.551,z,.282,0x2a211d)
   form(shade,0x160f0e,pos(x,.171,z),q.setFromAxisAngle(V(1,0,0),-Math.PI/2),V(1.56,1.57,1))
   for(let j=0;j<3;j++){
    let bend=.26*Math.sin(k+j*3.47),h=1.33+.39*Math.cos(k*2+j)
    rod(x,.505,z,x+bend,h,z+.063,.017,0x555727)
    for(let a=0;a<7;a++)form(sprig,0x679348,pos(x+bend+.219*Math.sin(a),h+.31*Math.cos(a),z+.122*Math.sin(k*a)),q.setFromEuler(new T.Euler(a,j,k+a)),V(.43,.749,1))
   }
  }
  // Distinct slender palms under the mature crown.
  for(let j=0;j<5;j++){
   let x=-2.8+j*.86,bx=x+1.14*Math.cos(j*1.55),h=4.2+1.13*Math.sin(j*1.75)
   rod(x,.24,-4.48,bx,h,-4.378,.084,0x464338)
   for(let a=0;a<8;a++){
    let rad=a*.785+j
    for(let k=1;k<6;k++){
     let f=k*.2
     form(sprig,0x4a7037,pos(bx+1.61*f*Math.cos(rad),h+.59*Math.sin(f*3.62),-4.378+1.479*f*Math.sin(rad)),q.setFromEuler(new T.Euler(.32+f,rad,f-.5)),V(.721,.519,1))
    }
   }
  }
 }
 // The east stand of trees has a broad multi-stem crown in the upper-deck views.
 {
  const {pos,box,rod}=grounds
  let fanSeed=3051
  const fr=()=>((fanSeed=(Math.imul(1664525,fanSeed)+1013904223)>>>0)/4294967296)
  for(let j=0;j<11;j++){
   let x=52.39+.4*Math.cos(j),z=-2.28+.48*Math.sin(j),u=(j-5)*1.42,X=x+u,H=10.64+fr()*4.08-Math.abs(u)*.356,Z=z+3.7*Math.cos(j*2.78)
   let m=x+.44*u+.55*Math.sin(j+1.7),n=z+.32*(Z-z),y=H*.64
   rod(x,.15,z,x+.22*u,3.73,n,.269,0x28221b)
   rod(x+.22*u,3.46,n,m,y,n,.188,0x30251e)
   rod(m,y-.12,n,X,H,Z,.127,0x2f251f)
   for(let k=0;k<5;k++){
    let dx=1.8*(fr()-.5),dy=fr()*1.75,dz=2.31*(fr()-.5)
    rod(m,y-.08,n,X+dx,H+dy,Z+dz,.056,0x332722)
    for(let a=0;a<10;a++){
     let f=fr()*6.28,p=pos(X+dx+1.62*Math.cos(f),H+dy+1.65*fr()-.76,Z+dz+1.44*Math.sin(f))
     form(sprig,[0x3e4929,0x4d542f,0x282f24,0x272e20,0x474434][a%5],p,q.setFromEuler(new T.Euler(fr(),f,fr()*4)),V(2.46,1.82,1))
    }
   }
  }
  // Red-brown folding gate leaves between the uprights, centre seam and lock.
  for(let i of [0,11]){
   let x=10.7+i*4.13
   for(let t of [.13,2.02,2.113,3.996])box(x+t,1.335,.043,.069,2.458,.092,0x65342b)
   for(let y of [.38,1.97])for(let t of [.17,3.95])box(x+t,y,.114,.172,.082,.039,0x787469)
   box(x+2.066,1.288,.097,.31,.1,.044,0x876951)
   for(let h of [1.17,1.4])box(x+2.061,h,.155,.039,.28,.032,0x39332b)
  }
  // Basketball-side entrance and play equipment seen through the screen in F47.
  for(let x of [68.5,72.63,88.94,93.07]){
   box(x,1.676,.06,.78,3.11,.48,0x786454,masonry)
   box(x,3.24,.06,.87,.113,.557,0xa29380,painted)
   for(let i=0;i<5;i++)for(let j=0;j<3;j++)box(x-.22+j*.22,2.23+i*.201,.307,.13,.134,.023,0x363431)
  }
  for(let x of [62,70,76,81]){
   box(x,1.14,-9.2,2.58,.17,1.99,0x376146)
   for(let side of [-1,1])for(let t of [-1,1])rod(x+side*1.13,.18,-9.2+t*.88,x+side*1.13,3.407,-9.2+t*.88,.054,0x35564a)
   for(let i=0;i<9;i++)box(x,3.31+i*.087,-9.2,2.9-i*.306,.094,2.31-i*.241,0x722c43)
   for(let i=0;i<10;i++)box(x+1.19+i*.18,1.12-i*.091,-9.2,.205,.127,.688,0x467341)
  }
  // Infill close to the east sports building.
  box(96.2,1.448,-.09,5.66,2.571,.291,0x82786c,masonry)
  for(let x of [93.51,98.49])box(x,1.606,-.067,.42,2.996,.398,0x9a765d,painted)
  for(let i=0;i<4;i++)box(89.23,3.59+i*.51,-1.21,3.28,.472,.134,0x6c6761,painted)
 }
 // Fine diamond screen and structural diagonals behind the wall.
 {
  const {box,rod}=grounds
  box(34.15,4.41,-6.06,43.9,8.43,1,0xffffff,fencing)
  for(let i=0;i<=18;i++){
   let x=12.2+i*2.44
   box(x,4.4,-6.1,.088,8.5,.089,wire)
   if(i%2===0&&i<18)for(let y of [.22,4.42]){
    rod(x,y,-6.1,x+4.88,y+4.2,-6.1,.046,wire)
    rod(x+4.88,y,-6.1,x,y+4.2,-6.1,.046,wire)
   }
  }
  for(let j=0;j<5;j++)box(34.15,.22+j*2.1,-6.1,43.96,.064,.062,wire)
 }
 // White floodlights in front of the darker northern tree line.
 // Offset the nearest array to clear the west canopy. Distances are visual estimates.
 for(let [x,z,h] of [[11,-11,11],[11,-32,11.4],[11,-54,11.1],[11,-79,11.2],[28,-81,10.35],[48,-81,10.3],[56,-13,10.4],[56,-40,10.5],[56,-68,10.45],[76,-38,10.2],[94,-20,10.4],[94,-69,10.5]]){
  form(patch,0xf2fcff,grounds.pos(x+(x<=11?9:-9),.193,z+7),q.setFromAxisAngle(V(1,0,0),-Math.PI/2),V(49,48,1))
  const {rod,box}=grounds
  rod(x,.15,z,x,h,z,.102,0xebe9de)
  rod(x,.15,z,x,1.69,z,.17,0x737473)
  box(x,h-.03,z,1.76,.11,.13,0x636964)
  for(let k=-1;k<=1;k++){
   box(x+k*.463,h+.24,z,.43,.45,.3,0x929699)
   box(x+k*.463,h+.24,z+.164,.398,.402,.04,0xffffff,luminous)
   box(x+k*.463,h+.24,z+.245,2.25,2.08,1,0xeaf5ff,glow)
  }
  box(x,h+.24,z+.31,9.7,8.7,1,0xb0ccf2,glow)
  box(x,h+.19,z+.33,16.7,14.3,1,0x495d81,glow)
  box(x,h+.23,z+.35,12.8,.36,1,0x8296a3,glow)
  box(x,h+.20,z+.37,.36,9.7,1,0x7f929f,glow)
  box(x,h*.63,z+.8,13,h*1.66,1,0x4b5e6e,glow)
 }
 // Rear edge and illuminated enclosure below the lamp heads.
 for(let i=0;i<=16;i++){
  let x=11+2.8*i
  grounds.box(x,3.12,-79.8,.102,6.04,.113,0x678674)
  if(i<16)grounds.box(x+1.4,1.04,-79.8,2.8,1.77,.14,i%2?0xc38259:0xaf704e)
 }
 grounds.box(33.5,4.04,-79.8,45,4.63,1,0xffffff,fencing)
 for(let k=0;k<3;k++)grounds.box(33.5,2+2*k,-79.8,45,.079,.103,0x50725f)
 for(let i=0;i<7;i++)tree(13.6+i*6.08,-82.8,6.8+r()*1.32,5.3)

 for(let i=0;i<8;i++)grounds.box(11,6.7,-10-i*6.52,6,3.8,1,0x99a7a0,glow)
 // Johnston Road turn, southwest planter and low rails. Position inferred from the rooftop.
 {
  const {box,rod,pos}=axes([45.61,6.89],[48.86,6.73])
  for(let [x,z,w,d] of [[1.56,-.72,3.18,1.21],[.55,-1.82,1.16,1.18]]){
   box(x,.3,z,w,.31,d,0x65625c,painted)
   box(x,.465,z,w+.025,.078,d+.025,0xaf9c83,painted)
   box(x,.51,z,w-.19,.03,d-.19,0x352820)
   for(let j=0;j<160;j++){
    let h=.54+.38*r()
    form(sprig,r()<.52?0x789348:0x497749,pos(x+(r()-.5)*(w-.23),h,z+(r()-.5)*(d-.27)),q.setFromEuler(new T.Euler(.42-r(),r()*3.1,r()*1.1)),V(.65,.61,1))
   }
  }
  for(let x of [0,1.5,3.1])rod(x,.4,-.1,x,1.18,-.1,.036,0x515251)
  for(let h of [.68,1.16])rod(.03,h,-.1,3.11,h,-.1,.037,0x8d8875)
  for(let z of [-.2,-1.4,-2.4])rod(.01,.42,z,.01,1.19,z,.03,0x575655)
  for(let h of [.68,1.16])rod(.01,h,-.18,.01,h,-2.4,.04,0x928f86)
  rod(.08,.15,-6.75,.08,1.04,-6.75,.285,0xce5317)
  rod(.08,1.04,-6.75,.08,1.26,-6.75,.28,0x231e1a)
  box(.08,1.27,-6.75,.29,.14,.29,0xed6619,ball)
  for(let i=0;i<3;i++){
   let x=4.4+i*1.3
   rod(x,.14,-7.67,x,.58,-7.67,.35,0x807561)
   rod(x,.53,-7.67,x,.6,-7.67,.4,0xa39984)
   for(let k=0;k<16;k++)form(sprig,0x608a54,pos(x+r()*.4-.2,.7+r()*.21,-7.67),q.setFromEuler(new T.Euler(r(),r()*2,r())),V(.64,.57,1))
  }
 }
 for(const [g,{material,forms,colors}] of batches){
  if(!forms.length)continue
  let im=new T.InstancedMesh(g,material,forms.length)
  forms.forEach((t,i)=>{im.setMatrixAt(i,t);im.setColorAt(i,colors[i])})
  root.add(im)
 }
 return root
}
