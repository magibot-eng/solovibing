// South-facing surfaces on the north side of the track. See north.md for the measured planes.
// Map © Lands Department, Government of the Hong Kong SAR and relevant organisations.
const cuts=[
 ['B36094153520',412.8628,-49.485,421.0464,-54.2975,2.653,'noodle'],
 ['B36102153730',421.0483,-54.2975,429.5249,-59.6725,5.09,'gateway'],
 ['B36117153670',432.8198,-62.1647,444.6088,-69.6647,3.519,'coffee'],
 ['B36348155070',659.1049,-193.8151,669.8178,-197.26,3.197,'gym'],
 ['B36348155070',669.4663,-198.3522,674.9389,-200.11,2.929,'leasing'],
 ['B36348155070',675.2905,-199.0182,686.0034,-202.4636,2.346,'cafe'],
 ['B36369155060',686.4506,-202.4636,690.4878,-203.7565,2.528,'fish'],
 ['B36369155060',690.8803,-203.8483,695.7436,-205.405,2.074,'pawn']
].map(([id,x,z,X,Z,top,kind])=>{
 const length=Math.hypot(X-x,Z-z)
 return {id,x,z,top,kind,length,u:(X-x)/length,v:(Z-z)/length}
})
// Recognize a plane by its chord and the two base endpoints. Preserve every non-contact face.
// Clip the part above the lintel in situ, interpolating the source UV and normal at each cut.
export function maskNorth(T,g,id){
 const parts=cuts.filter(b=>id?.startsWith(b.id))
 if(!parts.length||!g.index)return false
 const p=g.attributes.position,I=g.index.array,drop=new Map(),found=[]
 for(const b of parts){
  const matches=[]
  function on(j){
   let x=p.getX(j)-b.x,z=p.getZ(j)-b.z,t=x*b.u+z*b.v
   return t>=-.015&&t<=b.length+.015&&Math.abs(z*b.u-x*b.v)<.012
  }
  for(let i=0;i<I.length;i+=3){
   const tri=[I[i],I[i+1],I[i+2]],h=tri.map(j=>p.getY(j))
   if(Math.min(...h)>.13||Math.max(...h)<b.top-.014||!tri.every(on))continue
   matches.push(i)
  }
  if(matches.length!==(b.kind==='pawn'?3:2))continue
  for(const i of matches)drop.set(i,b.top)
  found.push(b.kind)
 }
 if(!found.length)return false
 const fields=Object.entries(g.attributes).map(([key,a])=>[key,a,Array.from(a.array)]),out=[]
 let count=p.count
 for(let i=0;i<I.length;i+=3){
  const t=[I[i],I[i+1],I[i+2]],h=drop.get(i)
  if(!h){out.push(...t);continue}
  const polygon=[]
  for(let k=0;k<3;k++){
   let a=t[k],b=t[(k+1)%3],Y=p.getY(a),Z=p.getY(b)
   if(Y>=h)polygon.push(a)
   if((Y<h&&Z>h)||(Y>h&&Z<h)){
    let r=(h-Y)/(Z-Y)
    for(const [,att,arr] of fields)for(let j=0;j<att.itemSize;j++){
     let x=att.array[a*att.itemSize+j],y=att.array[b*att.itemSize+j]
     arr.push(x+r*(y-x))
    }
    polygon.push(count++)
   }
  }
  for(let j=1;j+1<polygon.length;j++)out.push(polygon[0],polygon[j],polygon[j+1])
 }
 for(const [name,a,arr] of fields)g.setAttribute(name,new T.BufferAttribute(new a.array.constructor(arr),a.itemSize,a.normalized))
 g.setIndex(out);g.userData.northOpenings=found
 return true
}
export function buildNorth(T,site){
 const root=new T.Group();root.name='Fleming Road and Tonnochy Road upper-deck storefront study';site.add(root)
 const V=(...a)=>new T.Vector3(...a),q=new T.Quaternion(),M=new T.Matrix4(),batches=[]
 let seed=472,wall,ang,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function tex(w,h,draw){
  const e=document.createElement('canvas');e.width=w;e.height=h
  draw(e.getContext('2d'),w,h)
  let map=new T.CanvasTexture(e);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map
 }
 function batch(g,opts={},shade=true){
  if(shade){
   let c=[],p=g.attributes.position,n=g.attributes.normal
   for(let i=0;i<p.count;i++){
    let f=Math.max(.25,.727+n.getY(i)*.146+n.getZ(i)*.133+n.getX(i)*.103-p.getY(i)*.196)
    c.push(f,f*.983,f*.951)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));opts.vertexColors=true
  }
  let b={g,m:new T.MeshBasicMaterial(opts),items:[]};batches.push(b);return b
 }
 const cube=batch(new T.BoxGeometry()),tube=batch(new T.CylinderGeometry(1,1,1,10)),bulb=batch(new T.SphereGeometry(1,10,6),{},false)
 const halo=tex(128,128,g=>{let h=g.createRadialGradient(64,64,0,64,64,64);for(let [i,a] of [[0,1],[.14,.6],[.45,.17],[1,0]])h.addColorStop(i,'rgba(255,255,255,'+a+')');g.fillStyle=h;g.fillRect(0,0,128,128)})
 const glow=batch(new T.PlaneGeometry(),{map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide},false)
 const shade=batch(new T.PlaneGeometry(),{map:halo,transparent:true,depthWrite:false,side:T.DoubleSide},false)
 const stone=batch(new T.BoxGeometry(),{map:tex(256,256,g=>{
  g.fillStyle='#e8e5e2';g.fillRect(0,0,256,256)
  for(let j=0;j<3400;j++){g.fillStyle='rgba(38,31,25,'+rand()*.082+')';g.fillRect(rand()*256,rand()*256,1+rand()*5,1+rand()*4)}
  for(let j=0;j<50;j++){g.fillStyle='#34323813';g.fillRect(rand()*256,0,rand()*4,rand()*112)}
 })})
 const metal=batch(new T.BoxGeometry(),{map:tex(512,128,g=>{
  const h=g.createLinearGradient(0,0,512,0)
  for(let [i,c] of [[0,'#a09c97'],[.24,'#fdf7e3'],[.3,'#ddd3c9'],[.43,'#aaa59d'],[.55,'#fdf8ed'],[.92,'#a19fa0'],[1,'#d2d3ce']])h.addColorStop(i,c)
  g.fillStyle=h;g.fillRect(0,0,512,128)
 })})
 const pane=batch(new T.PlaneGeometry(),{map:tex(512,512,g=>{
  let h=g.createLinearGradient(0,0,0,512)
  h.addColorStop(0,'#19161b');h.addColorStop(.25,'#61636a');h.addColorStop(.74,'#3e4851');h.addColorStop(1,'#272324')
  g.fillStyle=h;g.fillRect(0,0,512,512)
  for(let j=0;j<10;j++){g.fillStyle='#dbeeff0b';g.fillRect(rand()*512,0,15+rand()*45,512)}
 }),transparent:true,depthWrite:false,opacity:.15},false)
 const dark=0x211d1e,steel=0x8e877d,brass=0xa98256,timber=0x74412d,white=0xffedc4
 function pos(x,y,z){let {x:a,z:b,u,v}=wall;return V(a+x*u-z*v,y,b+x*v+z*u)}
 function B(x,y,z,w,h,d,c,b=cube,rx=0,rz=0){
  b.items.push([M.compose(pos(x,y,z),q.setFromEuler(new T.Euler(rx,ang,rz,'YXZ')),V(w,h,d)).clone(),new T.Color(c)])
 }
 function panel(x,y,z,w,h,map){
  let o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
  o.position.copy(pos(x,y,z));o.rotation.y=ang;root.add(o)
 }
 function words(x,y,z,w,h,bg,fg,word,size=.61){
  panel(x,y,z,w,h,tex(768,Math.max(60,Math.min(896,768*h/w)),(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H);g.font='bold '+size*H+'px Helvetica, "PingFang HK",sans-serif'
   g.fillStyle=fg;g.textBaseline='middle';g.textAlign='center';g.shadowColor=fg;g.shadowBlur=H*.045;g.fillText(word,W*.5,H*.51,W*.91)
  }))
 }
 function lamp(x,y,z,r=.047){
  B(x,y,z,r,r*.82,r,white,bulb)
  B(x,y,z+.049,r*13,r*14,1,0xffb261,glow)
 }
 function frame(a,b,h,spacing,c=steel){
  let n=Math.max(1,Math.round((b-a)/spacing))
  for(let i=0;i<=n;i++)B(a+i*(b-a)/n,(h+.139)*.5,.041,i===0||i===n?.103:.049,h-.126,.109,c,metal)
  for(let y of [.245,h-.092,h-.457])B((a+b)/2,y,.049,b-a,.046,.111,c,metal)
  B((a+b)/2,(h+.162)/2,.109,b-a,h-.162,1,0xffffff,pane)
 }
 function room(w,h,depth,color){
  B(w/2,(h-.24)/2,-depth,w+.118,h+.368,.129,color,stone)
  B(w/2,.109,-depth/2,w+.075,.173,depth+.284,0xa28b78,stone)
  B(w/2,h-.036,-depth/2,w+.044,.138,depth+.23,0x8b7154)
  for(let x of [.045,w-.045])B(x,(h-.161)*.5,-depth*.5,.111,h+.275,depth+.244,color,stone)
  B(w/2,.239,.076,w,.145,.148,dark)
  B(w/2,h-.024,.044,w,.11,.269,dark)
  for(let x=.44;x<w;x+=1.286){
   B(x,h-.136,-.55,.137,.059,.18,white)
   lamp(x,h-.176,-.55,.034)
   B(x,h*.577,-depth+.115,2.674,2.92,1,0x9c682e,glow)
   B(x,.171,.639,3.273,2.399,1,0x734424,glow,-Math.PI/2)
  }
  B(w/2,.173,.202,w,.795,1,0x160f0f,shade,-Math.PI/2)
 }
 function chairs(a,b,depth){
  for(let j=a;j<b;j+=1.345){
   B(j,.564,depth,.047,.695,.04,steel,tube)
   B(j,.921,depth,.939,.064,.627,0xb8976b)
   for(let k of [-1,1]){
    B(j+.34*k,.53,depth+.395*k,.375,.109,.387,timber)
    B(j+.34*k,.741,depth+.541*k,.366,.507,.06,timber)
    for(let u of [-.133,.133])B(j+.34*k+u,.348,depth+.373*k,.036,.375,.034,dark)
    B(j+k*.19,1.046,depth,.052,.153,.048,0xe5cf94,tube)
   }
   B(j,1.776,depth,.008,.568,.008,0x38271d)
   lamp(j,1.54,depth,.075)
  }
 }
 function menu(x,y,z,w,h){
  B(x,y,z,w,h,.093,0xd1bfa1)
  B(x,y+h*.338,z+.062,w*.863,.104,.033,0x963227)
  for(let i=0;i<7;i++)B(x-w*.083,y+h*(.18-i*.076),z+.057,w*(.496+rand()*.198),h*.023,.026,0x614436)
 }
 for(wall of cuts){
  let {length:w,top:h,kind}=wall;ang=Math.atan2(-wall.v,wall.u)
  if(kind==='noodle'){
   room(w,h,2.764,0x583524);frame(.715,2.922,h,1.1);frame(5.047,w-.66,h,1.35)
   for(let [x,W] of [[.355,.71],[3.964,2.128],[w-.307,.614]]){
    B(x,1.373,.055,W,2.52,.19,0xb09a72,stone)
    lamp(x,1.989,.182,.072)
   }
   B(3.54,1.48,.166,1.029,2.169,.139,0x694129)
   for(let x=3.08;x<4.019;x+=.067)B(x,1.451,.249,.034,2.126,.048,0xae7748)
   B(3.53,1.412,.311,.68,.73,.073,0xaa2f1e,bulb)
   chairs(5.629,8.75,-1.524);menu(1.594,1.125,-.372,.669,1.166)
  }
  if(kind==='gateway'){
   room(w,3.18,1.972,0x665342)
   B(w/2,4.019,-.061,w,2.202,.201,0x9d917d,stone)
   B(w/2,5.079,.066,w,.137,.18,0x615e50)
   words(2.91,4.09,.117,5.598,.775,'#246052','#ffeb9e','李 祥',.674)
   for(let j=0;j<12;j++)B(.319+j*.443,1.159,-.572,.391,1.857,.597,[0x6c4a3c,0xbb976e,0x937154,0x955447][j%4])
   B(2.77,1.084,-.216,5.32,.071,.117,0xc7a46f)
   B(3.03,2.363,-.441,5.728,.057,.138,0xffedb4)
   for(let i=0;i<3;i++)menu(1.1+i*1.343,1.355,-.101,.51,.717)
   B(5.964,1.582,.077,.317,3.172,.282,0x9c9a95,stone)
   frame(6.15,9.461,3.096,1.6)
   B(8.08,3.316,.164,4.006,.455,.769,0xd3cbb2,metal)
   B(8.49,2.974,.167,2.318,.299,.091,0x231e21)
   B(7.61,.699,-1.087,2.026,.97,.586,0x6b5034)
   lamp(7.532,2.627,-.954,.092)
   B(9.775,1.621,.032,.594,3.066,.151,0xb7ae9d,stone)
  }
  if(kind==='coffee'){
   room(w,h,3.47,0x422a22)
   for(let [x,W] of [[.505,1.01],[4.991,1.333],[10.233,.478],[13.546,.891]]){
    B(x,1.818,.061,W,3.529,.192,0x797369,stone)
    for(let y of [.775,1.639,2.521])B(x,y,.162,W,.022,.014,0x343234)
   }
   frame(1.031,4.298,h,1.052,0x494844);frame(5.642,9.991,h,1.34,0x554846);frame(10.481,13.106,h,1.2)
   chairs(6.195,9.823,-1.396)
   for(let i=0;i<11;i++){let x=5.792+i*.398,y=2.78+.26*Math.sin(i*3.44);B(x,(3.45+y)*.5,-1.18,.014,3.45-y,.012,dark);lamp(x,y,-1.18,.056)}
   B(2.753,1.041,-1.154,3.08,1.185,.576,0x503627)
   B(2.753,1.673,-1.151,3.08,.08,.621,0xb6a075)
   for(let j=0;j<12;j++)B(1.418+j*.241,1.827,-1.142,.071,.214,.064,j%3===0?0x615437:0xddc99f,tube)
   menu(4.819,1.343,.251,.573,.906);menu(5.32,1.441,.257,.391,.786)
   words(8.613,2.455,.159,.693,.569,'#262525','#ffecc1','H G',.45)
   B(8.604,2.445,.191,1.268,.921,1,0x8e6335,glow)
  }
  if(kind==='gateway'){
   B(w/2,6.289,.027,w-.044,2.402,.086,0x23292a)
   for(let j=0;j<=7;j++)B(.041+j*(w-.082)/7,6.293,.086,.063,2.406,.091,0x464b48,metal)
   for(let x of [1.026,6.45]){
    words(x,5.913,.153,1.482,.511,'#1a2121','#bbb294','gateway',.728)
    ;[0xa03124,0xd7842a,0xccb64b,0x53885d,0x445189,0x553058].forEach((c,i)=>B(x+1.63,6.157-i*.094,.153,1.041,.098,.043,c))
   }
  }
  if(kind==='gym'){
   room(w,h,2.77,0x493732)
   for(let [a,b] of [[0,1.319],[3.32,7.324],[9.434,w]]){
    B((a+b)/2,1.645,.031,b-a,3.108,.147,0x805952,stone)
    for(let y=.51;y<3.14;y+=.47)B((a+b)/2,y,.112,b-a,.012,.018,0x443530)
   }
   for(let i=0;i<9;i++)B(2.319,.224+.166*i,-.17-.271*i,2,.175,.286,0x836c62,stone)
   for(let x of [1.38,3.24])B(x,1.801,-1.211,.042,.053,2.811,0xb7afa1,metal,.55)
   B(2.327,2.961,-.441,1.881,.056,.121,0xb290c9)
   B(2.336,2.747,-1.813,2.4,1.357,1,0x9366bd,glow)
   words(3.715,1.932,.144,.592,1.84,'#543772','#fff7f5','AF',.224)
   words(5.348,1.966,.148,1.974,.781,'#e6bd45','#aa2218','旺舖招租',.514)
   words(5.348,1.334,.148,1.974,.494,'#b83726','#fff0b5','SHOP FOR LEASE',.431)
   B(8.374,1.604,-.134,2.113,2.957,.126,0x655e5b,metal)
   for(let j=0;j<33;j++)B(8.377,.316+.082*j,-.054,2.087,.026,.043,0x443f3a)
   B(8.373,3.013,.046,2.163,.329,.313,0x5a514d)
  }
  if(kind==='leasing'){
   room(w,h,2.44,0x42413b);frame(.105,w-.105,h,1.25,0x886947)
   for(let x of [w*.5-.096,w*.5+.096])B(x,1.197,.175,.027,.741,.029,brass,tube)
   for(let j=0;j<4;j++){
    let x=.765+j*1.418
    B(x,1.441,-.818,1.281,2.468,.105,[0x912f23,0x3b504f,0x445a66,0x587a76][j])
    for(let i=0;i<4;i++)menu(x+(i%2-.5)*.54,1.076+Math.floor(i/2)*.793,-.701,.458,.631)
   }
  }
  if(kind==='cafe'){
   room(w,h,3.16,0x674131);frame(1.251,3.237,h,1.9,brass);frame(4.189,6.055,h,1,brass);frame(7.411,w-.642,h,1.44,brass)
   for(let [a,b] of [[0,1.249],[3.234,4.192],[6.051,7.42],[w-.652,w]]){
    let x=(a+b)/2
    B(x,1.231,.03,b-a,2.253,.166,timber,stone)
    for(let j=0;j<7;j++)for(let s of [-1,1])B(x+s*(b-a)*.222,.459+j*.271,.128,(b-a)*.501,.036,.039,0xf6d1a2,cube,0,-s*.451)
   }
   chairs(8.112,10.42,-1.683)
   B(2.233,.516,-.446,1.957,.701,.817,timber)
   for(let j=0;j<3;j++){
    let y=.881+j*.414
    B(2.243,y,-.425,1.96,.055,.739,0xb69772)
    B(2.241,y+.303,-.344,1.849,.035,.044,white)
    for(let k=0;k<4;k++){
     B(1.574+k*.445,y+.053,-.325,.195,.041,.156,0xe1d6bd,bulb)
     B(1.574+k*.445,y+.105,-.325,.133,.067,.118,[0xbd6729,0x7c823c,0xc99556][(j+k)%3],bulb)
    }
   }
   menu(9.639,1.263,-.484,.656,.985)
  }
  if(kind==='fish'){
   room(w,h,2.489,0x5b4131)
   B(w/2,2.347,.082,w,.184,.372,0x922920)
   B(.537,1.756,.087,.412,.412,.071,0xffbe43,bulb)
   words(.537,1.756,.168,.539,.537,'#ffbc39','#a43119','麵',.794)
   B(2.642,.666,-.361,3.143,.94,.716,0x986548,stone)
   B(2.642,1.151,-.358,3.162,.063,.754,0xaaa59e,metal)
   for(let j=0;j<5;j++){
    menu(1.394+j*.536,1.833,-1.323,.491,.739)
    B(1.647+j*.48,1.257,-.366,.184,.153,.184,steel,tube)
   }
   for(let x of [.053,1.083,w-.067])B(x,1.254,.045,.118,2.324,.157,0xa92a1d)
  }
  if(kind==='pawn'){
   room(w,h,1.903,0x594133)
   for(let [a,b] of [[0,.554],[1.66,2.587],[w-.18,w]])B((a+b)/2,1.124,.044,b-a,1.954,.151,0x863b32,stone)
   B(1.096,1.117,-.126,1.123,1.929,.097,0x443d3a,metal)
   B(1.556,1.069,-.022,.034,.434,.031,brass,tube)
   for(let j=0;j<4;j++){
    B(3.758,.422+j*.397,-.64,2.229,.052,.472,steel)
    for(let i=0;i<14;i++)B(2.756+.153*i,.586+j*.397,-.66,.137,.195+rand()*.112,.221,[0x62452e,0x874330,0x99876d,0x46545d][Math.floor(rand()*4)])
   }
   for(let x=2.623;x<w-.149;x+=.116)B(x,1.104,.03,.02,1.894,.027,0x645e56)
   for(let y of [.37,.932,1.67])B(3.758,y,.051,2.295,.023,.032,0x736c63)
   B(3.749,2.026,.168,2.461,.143,.594,0x39332e)
  }
 }
 for(const b of batches){
  if(!b.items.length)continue
  const m=new T.InstancedMesh(b.g,b.m,b.items.length)
  b.items.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)})
  root.add(m)
 }
 return root
}
