// Southorn Mansion, Johnston and Luard Roads. See luard.md for survey, sources and assumptions.
export function maskLuard(T,g,id){
 if(id?.startsWith('B3567715318')&&g.index?.count===1809){
  const idx=g.index.array,keep=[]
  for(let i=0;i<603;i++)if((i<320||i>324)&&i!==599)keep.push(idx[i*3],idx[i*3+1],idx[i*3+2])
  g.setIndex(keep);return true
 }
 if(!id?.startsWith('B3568715311')||!g.index||g.index.count!==806*3)return false
 // Registered triangle numbers in the exact Lands Department mesh. The neon sign remains intact.
 let a=g.index.array,p=g.attributes.position
 if(Math.abs(p.getX(a[0])-26.1)>.055||Math.abs(p.getZ(a[0])+10.12)>.055)return false
 const keep=[]
 for(let k=0;k<806;k++){
  if(k===353||k===354||k<11||k===740||k===335||k===336||k===328||k===329||k===351||k===352||(k>=778&&k<=783)||k===770||k===771)continue
  keep.push(a[3*k],a[3*k+1],a[3*k+2])
 }
 g.setIndex(keep);return true
}
export function buildLuard(T,site){
 const group=new T.Group();group.name='盧押道 · Boston Restaurant';site.add(group)
 let seed=783,rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),q=new T.Quaternion(),mat4=new T.Matrix4()
 const batches=[],basic=opts=>new T.MeshBasicMaterial(opts)
 function texture(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
 }
 function shape(g,opts={},shade=true){
  if(shade){
   const p=g.attributes.position,n=g.attributes.normal,a=[]
   for(let j=0;j<p.count;j++){
    let v=.725+n.getY(j)*.165+n.getX(j)*.12+n.getZ(j)*.159-.24*p.getY(j)
    a.push(v,v*.985,v*.972)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(a,3));opts.vertexColors=true
  }
  let b={g,m:basic(opts),list:[]};batches.push(b);return b
 }
 const plane=(map,options={})=>shape(new T.PlaneGeometry(),{map,...options},false)
 const cube=shape(new T.BoxGeometry()),tube=shape(new T.CylinderGeometry(1,1,1,9)),bulb=shape(new T.SphereGeometry(1,9,6),{},false)
 const halo=texture(128,128,g=>{
  let s=g.createRadialGradient(64,64,0,64,64,64);for(let [k,v] of [[0,1],[.12,.63],[.32,.28],[.66,.063],[1,0]])s.addColorStop(k,'rgba(255,255,255,'+v+')')
  g.fillStyle=s;g.fillRect(0,0,128,128)
 })
 const glow=plane(halo,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const dirt=plane(halo,{transparent:true,depthWrite:false,side:T.DoubleSide})
 const worn=shape(new T.BoxGeometry(),{map:texture(512,512,(g,w,h)=>{
  g.fillStyle='#dfdbd9';g.fillRect(0,0,w,h)
  for(let i=0;i<3500;i++){g.fillStyle='rgba(32,26,31,'+rand()*.092+')';g.fillRect(rand()*w,rand()*h,rand()*12,rand()*14)}
  for(let i=0;i<120;i++){g.fillStyle='rgba(35,24,14,'+rand()*.076+')';g.fillRect(rand()*w,0,rand()*5,h*rand())}
 })})
 const glassMat=basic({color:0x63818d,transparent:true,opacity:.36,depthWrite:false})
 glassMat.userData.storeGlass=true
 let ox,oz,ux,uz,yaw
 function align(x,z,X,Z){let w=Math.hypot(X-x,Z-z);ox=x;oz=z;ux=(X-x)/w;uz=(Z-z)/w;yaw=Math.atan2(-uz,ux)}
 const pos=(x,y,z)=>V(ox+x*ux-z*uz,y,oz+x*uz+z*ux)
 function B(x,y,z,w,h,d,c,b=cube,angle=0,tilt=0){
  q.setFromEuler(new T.Euler(tilt,yaw+angle,0,'YXZ'))
  b.list.push([mat4.compose(pos(x,y,z),q,V(w,h,d)).clone(),new T.Color(c)])
 }
 function L(x,y,z,X,Y,Z,r,c){
  let a=pos(x,y,z),b=pos(X,Y,Z),v=b.clone().sub(a),h=v.length()
  tube.list.push([mat4.compose(a.lerp(b,.5),q.setFromUnitVectors(up,v.normalize()),V(r,h,r)).clone(),new T.Color(c)])
 }
 function pane(x,y,z,w,h){
  let m=new T.Mesh(new T.PlaneGeometry(w,h),glassMat)
  if(y>3){m.material=glassMat.clone();m.material.userData.storeGlass=false;m.material.opacity=.14}
  m.position.copy(pos(x,y,z));m.rotation.y=yaw;group.add(m)
 }
 function spill(x,z,w,d,c,h=.162){B(x,h,z,w,d,1,c,glow,0,-Math.PI/2)}
 function occlude(x,z,w,d){B(x,.158,z,w,d,1,0x120c12,dirt,0,-Math.PI/2)}
 function plate(x,y,z,w,h,bg,rows){
  const p=plane(texture(1024,Math.round(1024*h/w),(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   for(let [word,fp,v,col,fam='Helvetica',u=.5,max=.92] of rows){
    g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.round(fp*H)+'px '+fam
    g.fillStyle=col;g.shadowColor=col;g.shadowBlur=fp*H*.12;g.fillText(word,u*W,H*v,W*max);g.shadowBlur=0;g.fillText(word,u*W,H*v,W*max)
   }
  }))
  B(x,y,z,w,h,1,0xffffff,p)
 }
 const steel=0x726961,wood=0x593736,iron=0x282526,cream=0xb7916a,gold=0xffda9b
 function room(a,b,y,h,d,color){
  let w=b-a,x=(a+b)*.5
  B(x,y+h/2,-d,w+.13,h+.04,.085,color,worn)
  for(let k of [a,b])B(k,y+h/2,-d*.5,.08,h,d+.06,color,worn)
  B(x,y,-d*.5,w,.06,d+.16,0x827569,worn)
  B(x,y+h,-d*.5,w,.065,d+.09,0x766a5b)
  for(let k of [a,b])B(k,y+h/2,.029,.115,h,.14,iron)
  for(let k of [y,y+h])B(x,k,.019,w,.074,.13,iron)
  pane(x,y+h/2,.065,w,h)
 }
 function lamp(x,y,z,r,c=gold){
  B(x,y,z,r,r*.86,r,c,bulb)
  B(x,y,z+.09,r*13,r*13,1,c,glow)
 }
 function dining(a,b){
  let mid=(a+b)*.5,w=b-a
  B(mid,4.5,-1.51,w+.06,2.119,.052,0x4e3434)
  room(a+.06,b-.06,3.92,1.49,1.39,0x261d21)
  for(let i=0;i<5;i++)B(mid,3.5+i*.087,.085,w,.08,.061,0x4d3330)
  let i=0
  for(let x=a+.66;x<b-.22;x+=1.35,i++){
   B(x,4.66,.072,.045,1.53,.065,iron)
   const c=Math.sin(x*21.5),inv=x>7.7&&x<9.6
   if(inv){
    for(let u=0;u<11;u++)B(x-.59+u*.113,4.63,-.039,.091,1.398,.036,0x443430)
    continue
   }
   const depth=-.88+.17*c
   B(x,4.074,depth,.87,.057,.522,0x826447)
   B(x,4.017,-1.21,.92,.41,.113,0x4e3129)
   if(i%2===0){
    L(x,5.39,-.843,x,5.09,-.843,.009,iron)
    B(x,5.065,-.843,.36,.165,.32,0x71462b)
    lamp(x,4.977,-.843,.055,0xffbe72)
    B(x,4.83,-1.339,1.36,1.39,1,0x815232,glow)
   }
   if(c>.25){
    B(x-.138,4.224,depth,.077,.225,.084,0x2b421f)
    B(x+.06,4.151,depth,.104,.119,.125,0xc0a57e)
   }else{
    B(x,4.16,depth,.19,.081,.12,0x7a4726)
    B(x,4.214,depth,.14,.038,.074,0xcbad8b)
   }
   B(x+.342,4.748,-1.32,.342,.53,.025,0x402721)
  }
 }
 // Recessed first-storey restaurant windows, two warm strips and wall units.
 function hvac(x,y,z){
  B(x,y,z,.76,.525,.51,0xaaa297,worn);B(x,y,z+.27,.53,.403,.03,iron)
  for(let i=0;i<12;i++)B(x-.247+i*.045,y,z+.293,.021,.405,.02,0x847e76)
  for(let k of [-.3,.3]){
   B(x+k,y-.297,z,.035,.033,.69,steel);L(x+k,y-.52,z-.28,x+k,y-.28,z+.27,.023,steel)
  }
  L(x-.397,y,z,x-.53,y-.04,z,.031,0xb3a594)
  L(x-.53,y-.04,z,x-.53,y-.46,z,.033,0xb3a594)
 }
 function flats(w){
  B(w/2,7.65,.095,w,2.39,.135,0x766f70,worn)
  for(let x=.41;x<w-.57;x+=2.11){
   B(x+.63,7.89,.187,1.55,1.247,.046,0x22222b)
   for(let j=0;j<4;j++){
    B(x+.075+j*.37,7.89,.223,.353,1.15,.036,rand()>.42?0x625852:0x363743)
    B(x-.11+j*.37,7.89,.256,.045,1.21,.056,steel)
   }
   B(x+.62,8.234,.255,1.53,.042,.064,steel)
   B(x+.62,7.24,.239,1.66,.085,.192,steel)
  }
  for(let y of [6.63,6.73])L(.04,y,.209,w,y,.209,.035,0x8a7c70)
  for(let x=.67;x<w-.59;x+=2.66)hvac(x,6.987,.537)
 }
 // The neighbour's original fascia carried lettering stretched sideways across its soffit.
 align(-4.16,-15.08,4.73,-9.15)
 for(let i=0;i<31;i++){
  const x=.166+i*.327
  B(x,3.335,-.68,.327,.388,1.33,i%2?0x55483f:0x52463f,worn)
  B(x,3.349,-.017,.304,.25,.046,0x342e2c)
  if(i%5===2){
   B(x,3.124,-.538,.165,.024,.201,0xfff1d8)
   B(x,3.063,-.471,1.26,.724,1,0x997350,glow)
   spill(x,-.03,2.71,3.26,0x856549)
  }
 }
 B(5.02,3.524,-.016,10.067,.076,.114,0x79634c)
 B(5.01,3.139,-.023,10.102,.06,.092,0x342e2c)
 for(let i=0;i<5;i++){
  const x=.21+i*2.26
  B(x,1.624,-1.225,.09,2.93,.174,0x352d29)
  L(x,3.07,-1.171,x,3.118,-.08,.031,0x9c8871)
 }
 // South elevation. Wall positions are tied to mesh breaks, not a straight extrusion.
 align(4.85,-11.36,15.58,-3.85)
 B(6.55,6.004,.048,13.1,.887,.128,0x653832)
 for(let y of [5.635,6.003,6.348]){
  B(6.55,y,.127,13.1,.034,.033,0xffda82)
  B(6.55,y,.162,14,.62,1,0x97541a,glow)
 }
 plate(6.55,6.003,.168,12.98,.693,'#875138',[['Boston',.86,.49,'#fffac9','Georgia',.222,.242],['Restaurant',.39,.638,'#fff5ba','Georgia',.434,.168],['波 士 頓 餐 廳',.71,.5,'#fffacc','"Songti TC",serif',.779,.359]])
 for(let x of [.348,5.74,12.56])B(x,4.52,-.064,x===.348?.7:1.02,2.2,.326,0x9c6552,worn)
 align(4.96,-11.53,15.70,-4.01)
 dining(.65,5.25);dining(6.237,12.11)
 align(5.12,-11.74,10.05,-8.30);flats(6.03)
 align(10.05,-8.30,16.24,-4.87);flats(7.08)
 // Two retail bays under the long bronze fascia.
 function retail(w,frame){
  room(0,w,.185,2.29,2.51,frame?0xada491:0x826d5c)
  B(w*.5,3.003,.096,w,1.103,.222,frame?0xe6d8b7:0x52331c)
  if(frame)plate(w/2,2.968,.235,w-.05,.994,'#c5bca7',[['銳 鷹 鏡 畫 公 司',.514,.374,'#251c1e'],['YUI YING  FRAMING  GALLERY',.198,.811,'#352723']])
  else B(w/2,2.99,.49,w*1.28,1.41,1,0xaa7d48,glow)
  for(let x=.43;x<w;x+=.74){
   B(x,2.391,-.7,.52,.032,.134,0xfff5cf)
   B(x,2.023,-2.43,1.94,1.85,1,0xffecc2,glow)
   if(!frame){
    B(x,.632,-1.16,.696,.84,.58,0x70432a)
    B(x,1.062,-1.16,.724,.067,.746,0xd9bb83)
    B(x,.571,-.613,.339,.132,.328,0xb06330)
    L(x,.225,-.614,x,.603,-.614,.045,iron)
    lamp(x,1.956,-1.253,.053)
    continue
   }
   if(x>2.2&&x<3.65){
    B(x,1.165,-.912,.73,2.011,.062,0x2f2b26)
    B(x,1.169,-.859,.641,1.906,.039,0x807466)
    B(x,1.64,-.82,.474,.55,.024,0xae915e)
    B(x,1.22,-.815,.32,.101,.018,0x554439)
    continue
   }
   if(x>5.52){
    B(x,1.203,-1.032,.581,1.812,.088,0x433927)
    for(let u=0;u<15;u++)B(x-.222+u*.031,1.139,-.978,.026,1.61,.065,u%2?0x896c49:0xb99560)
    continue
   }
   B(x,1.242,-.918,.51,1.87,.055,0x886144)
   for(let j=0;j<3;j++){
    B(x,.641+j*.588,-.882,.425,.509,.04,[0x94b0ae,0xccb487,0xc6c5ae][Math.floor(rand()*3)])
    B(x,.65+j*.588,-.852,.29,.031,.014,0x867c6a)
    for(let u=0;u<9;u++)B(x+(u-4)*.036,.59+j*.588,-.85,.025,.078+rand()*.198,.016,[0x595958,0xaf6b44,0x3c5650][Math.floor(rand()*3)])
   }
  }
  for(let x=.86;x<w;x+=1.59)B(x,1.28,.073,.034,2.23,.043,0x766960)
  spill(w*.5,.59,w*1.3,3.36,0xad8550)
 }
 align(5.13,-11.76,10.09,-8.29);retail(6.04,false)
 align(9.81,-7.89,15.58,-3.85);retail(7.03,true)
 // Johnston Road name board and the chamfered MARINO frontage.
 B(.12,2.13,.798,1.57,.43,.06,iron)
 plate(.12,2.13,.836,1.55,.408,'#b6afa0',[['Johnston Road',.359,.266,'#242223'],['35–61 莊士敦道',.348,.72,'#29242a']])
 for(let x of [-.505,.746])L(x,.143,.799,x,2.23,.799,.029,steel)
 align(16.24,-4.87,20.48,-7.57)
 B(2.51,5.985,-.019,5.12,.81,.102,0x875b52,worn)
 B(2.51,7.636,-.119,5.12,2.49,.236,0x766e70,worn)
 flats(5.12)
 for(let x of [.19,4.826])B(x,4.54,.031,.456,2.116,.152,0x915648,worn)
 dining(.42,4.6)
 B(2.52,5.96,.07,5.22,.802,.16,wood)
 for(let h of [5.635,6.003,6.348])B(2.54,h,.167,5.12,.031,.032,0xffcd66)
 room(.04,5.018,.18,2.41,1.81,0x755444)
 B(2.51,3.038,.144,5.18,1.02,.391,0x796457)
 for(let i=0;i<69;i++)B(.01+i*.074,3.032,.35,.037,1,.087,0x473a36)
 plate(2.52,3.041,.406,4.397,.775,'#554337',[['M A R I N O',.672,.53,'#fff2cd']])
 for(let x of [.73,2.4,4.04]){
  B(x,1.252,-1.02,1.19,1.67,.151,0x593627)
  for(let j=0;j<4;j++)B(x,.636+j*.361,-.906,1.22,.036,.366,0xcba470)
  for(let i=0;i<4;i++)for(let k=-2;k<=2;k++){
   let u=x+k*.213,h=.759+i*.361
   B(u,h,-.815,.154,.155,.144,[0x734636,0xcca779,0xb19574,0x483432,0x383132][Math.floor(rand()*5)])
   B(u,h+.087,-.813,.166,.029,.147,0xcdaf8b)
   B(u,h,-.732,.074,.034,.012,0xd3c5aa)
  }
  B(x,1.255,.096,.071,2.38,.093,0x9c7858)
  lamp(x,2.51,-.392,.049)
 }
 spill(2.5,.54,6.21,3.11,0xd0995f)
 // Two-board join at the chamfered corner.
 align(15.58,-3.85,16.24,-4.87)
 B(.609,1.239,.058,1.211,2.19,.129,0x60423c,worn)
 for(let i=0;i<17;i++)B(.035+i*.071,1.231,.141,.031,2.08,.034,0x795044)
 B(.61,3.035,.097,1.241,1.043,.233,0x9b7b5e,worn)
 B(.61,4.497,.054,1.227,2.047,.147,0x875447,worn)
 B(.61,5.991,.074,1.24,.854,.161,wood)
 for(let h of [5.635,6.003,6.348])B(.61,h,.167,1.249,.03,.029,0xe5ad6a)
 // Corner display glazing, red fascia and the three rails of window cards.
 align(20.48,-7.57,26.1,-10.12)
 room(.012,6.142,.18,2.43,2.49,0xf1dabc)
 dining(.29,5.767)
 for(let x of [.04,.29,5.79,6.073]){
  L(x,3.5,.178,x,6.47,.178,.022,0x48423f)
 }
 B(3.044,5.988,.032,6.14,.871,.145,0x8f676a,worn)
 for(let x of [.146,5.938])B(x,4.54,.041,x<2?.37:.69,2.12,.17,0x945855,worn)
 B(3.077,3.043,.137,6.258,.906,.285,0x9a2917)
 plate(3.089,3.021,.292,6.174,.833,'#a03414',[['❀',.74,.49,'#fff1c4','serif',.082,.122],['陽光女傭',.535,.492,'#fff5cf','"PingFang HK"',.311,.32],['SUNLIGHT EMPLOYMENT',.324,.55,'#fff2c3','Helvetica',.72,.457]])
 for(let x of [.622,2.11,3.69,5.57]){
  B(x,2.572,-.965,.71,.022,.114,0xfff3d7)
  B(x,2.185,-2.42,2.4,2.211,1,0xf3c788,glow)
  B(x,3.013,.305,2.55,1.68,1,0x9b481f,glow)
 }
 plate(3.26,1.737,-2.41,1.385,1.019,'#a48764',[['❀',.422,.277,'#fffad8'],['SUNLIGHT',.179,.638,'#ffffdc'],['陽光女傭',.119,.842,'#fff5dc']])
 B(3.14,.657,-1.445,3.31,.94,.748,0xad8060)
 B(3.14,1.125,-1.436,3.41,.062,.816,0xf3d097)
 for(let x of [.94,1.72,2.49,3.29,4.12]){
  B(x,.672,-.791,.455,.129,.46,wood);L(x,.221,-.791,x,.659,-.791,.041,iron)
  B(x,.941,-.598,.467,.465,.081,0x9a5132)
 }
 for(let x of [.196,3.115,4.284,5.476])B(x,1.375,.071,.057,2.361,.042,iron)
 for(let x of [.37,2.936])L(x,.182,-.234,x,2.23,-.234,.017,steel)
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  let x=.581+i*.424,y=.75+j*.536
  B(x,y,-.176,.419,.526,.066,0x2f2623)
  B(x,y,-.136,.379,.487,.021,0xfff5d5)
  B(x-.109,y+.138,-.119,.111,.162,.012,0xd9b996)
  for(let m=0;m<6;m++)B(x+.015,y-.016-m*.032,-.118,.28-rand()*.096,.009,.011,0x917567)
 }
 B(5.872,1.389,.091,.604,2.417,.093,0xffefba)
 B(4.966,1.422,.098,.791,1.472,.079,iron);B(4.966,1.422,.145,.722,1.392,.036,0xa2c5cf)
 plate(4.966,1.422,.17,.694,1.36,'#99b9c3',[['❀',.161,.33,'#fbf4c9'],['陽光女傭',.086,.62,'#515762']])
 for(let x of [.29,1.55,2.77,3.96,5.28])occlude(x,.072,1.97,.926)
 B(4.063,1.238,.177,.047,.54,.037,steel)
 for(let y of [1.01,1.46])B(4.063,y,.139,.059,.041,.104,steel)
 for(let y of [3.57,3.689,5.581,6.351])L(.035,y,.134,6.174,y,.134,.031,0x78665e)
 flats(6.05)
 spill(3,.709,8.13,4.502,0xe18b53)
 spill(5.98,.93,4.4,2.91,0xae231d)
 // Luard return, right-angle blade and low shop entrances.
 align(26.1,-10.12,27.03,-20.76)
 B(.027,4.5,.07,.501,2.146,.226,0x62383b,worn)
 B(1.46,3.013,.18,2.95,.939,.365,0x882b1f)
 room(.012,2.86,.172,2.407,1.058,0xe4d8bc)
 B(.68,1.339,.104,1.28,2.358,.079,0xffebaa)
 plate(.684,1.392,.151,1.206,2.244,'#eae5c6',[['❀',.118,.278,'#bc693c'],['SUNLIGHT',.073,.417,'#a55129'],['陽光女傭',.044,.507,'#6a5152']])
 for(let x of [1.72,2.25])for(let y of [1.05,1.84]){
  B(x,y,.098,.489,.703,.092,0x302922);B(x,y,.151,.441,.645,.018,0xfff5d1)
 }
 B(2.388,.606,.119,.279,.45,.086,iron)
 dining(.279,4.431);dining(4.926,10.33)
 B(4.67,4.497,.022,.62,2.134,.146,0x744138,worn)
 B(5.344,5.991,.69,10.665,.899,.108,0x43302d)
 for(let h of [5.635,6.003,6.348])B(5.34,h,.761,10.687,.023,.036,0xa67744)
 B(5.318,6.467,.352,10.666,.069,.768,0x553b33)
 flats(10.6)
 B(1.25,4.46,.357,4.53,5.57,1,0xbc203f,glow)
 B(.43,5.397,.426,3.81,4.292,1,0x30398a,glow)
 B(3.03,4.611,.21,4.516,2.61,1,0x664a32,glow)
 for(let x of [1.18,3.28,6.65,9.36])lamp(x,4.565,.092,.026)
 // Recessed gate and property office on the Luard side.
 B(3.996,1.45,.116,2.203,2.535,.056,0x282323)
 for(let j=0;j<61;j++)B(3.996,.179+j*.041,.162,2.13,.032,.042,0x5b5352)
 B(6.716,1.35,.08,3.197,2.412,.062,0x34312b)
 for(let i=0;i<7;i++)for(let j=0;j<6;j++){
   let x=5.363+i*.424,y=.469+.352*j
   B(x,y,.124,.391,.314,.022,rand()>.45?0xc6bda0:0x819f9a)
   B(x,y+.04,.141,.26,.101,.014,0x625e58)
   B(x,y-.067,.141,.29,.036,.016,0x846458)
 }
 B(6.646,3.096,.192,3.124,.887,.36,0x1f4838)
 plate(6.646,3.095,.387,3.064,.804,'#1b573b',[['盈 豐 物 業',.49,.284,'#fffdd7'],['RICHLAND REALTY',.244,.769,'#d2ffd2']])
 plate(7.863,2.99,.489,1.39,.769,'#574032',[['修 頓 大 廈',.284,.368,'#191715'],['SOUTHORN MANSION',.112,.71,'#cab490']])
 B(7.836,1.284,.309,1.216,2.506,.36,0x95775f)
 for(let x=7.368;x<8.34;x+=.091)B(x,1.362,.512,.046,2.207,.035,0xb5b3a8)
 // The main entrance is recessed in the measured end bay.
 room(8.56,10.567,.232,2.14,2.871,0xcab397)
 for(let i=0;i<14;i++)B(9.608,1.14+i*.071,-2.771,1.821,.033,.062,0x554d49)
 for(let x of [8.89,9.615,10.178])lamp(x,2.273,-.7,.059)
 for(let k=0;k<6;k++){
  B(10.242,.274+k*.162,-.35-k*.278,.579,.159,.275,0xaa9e8c)
  B(10.242,.361+k*.162,-.22-k*.278,.594,.026,.033,0xfff4a0)
 }
 B(9.54,4.545,.068,2.528,2.156,.219,0x312527)
 plate(9.542,4.514,.19,2.201,1.48,'#977c59',[['波 士 頓 餐 廳',.156,.282,'#2c2220'],['Boston',.433,.538,'#201915','Georgia'],['Restaurant',.161,.784,'#2c2220']])
 B(9.58,4.46,.201,3.055,2.409,1,0x936e3b,glow)
 spill(9.53,.68,3.51,3.04,0xab8e69)
 // Double-sided projecting sign. Chinese characters follow opposite reading orders on the two faces.
 function neon(reverse){
  let map=texture(1536,896,(g,w,h)=>{
   g.fillStyle='#061331';g.fillRect(0,0,w,h)
   g.lineJoin='round';g.lineCap='round'
   function trace(fn,ink,core){
    for(let [width,blur,c] of [[22,85,ink],[14,39,ink],[8,13,ink],[3,8,core]]){
     g.lineWidth=width;g.shadowBlur=blur;g.strokeStyle=c;g.shadowColor=ink;fn()
    }
   }
   trace(()=>g.strokeRect(26,24,w-52,h-48),'#0046fa','#7feaff')
   g.textAlign='center';g.textBaseline='middle'
   g.font='italic bold 235px "Snell Roundhand",cursive'
   trace(()=>g.strokeText('Boston',704,165,1165),'#00a959','#92ffba')
   g.font='94px Helvetica'
   trace(()=>g.strokeText('R E S T A U R A N T',891,351,1109),'#009f47','#bcff99')
   g.font='bold 235px "Kaiti TC", "Songti TC", serif'
   let label=reverse?'廳餐頓士波':'波士頓餐廳'
   for(let i=0;i<5;i++)trace(()=>g.strokeText(label[i],201+282*i,634,227),'#df120a','#ffed89')
  })
  return plane(map)
 }
 for(let side of [-1,1]){
  if(side===1)align(27.75,-6.49,26.4,-9.42)
  else align(25.91,-9.19,27.26,-6.27)
  B(1.612,4.62,.039,3.228,1.868,1,0xffffff,neon(side===1))
  for(let x of [.12,3.11])B(x,4.62,.042,.019,1.803,.026,0x38adff)
  B(1.59,4.199,.053,4.28,2.082,1,0x841723,glow)
  B(1.57,5.132,.053,4.4,1.81,1,0x107a4d,glow)
  for(let x of [.111,3.12])B(x,4.68,.048,1.243,3.714,1,0x0a359a,glow)
  B(1.609,3.708,.066,5.15,.84,1,0x1765fe,glow)
 }
 align(26.1,-10.12,27.75,-6.49)
 for(let h of [3.816,4.015,5.421])L(0,h,.092,1.082,h,.092,.037,iron)
 for(let z of [.11,.25])L(.052,6.39,z,2.893,5.557,z,.013,iron)
 L(.011,4.1,.142,1.21,3.797,.142,.022,iron)
 B(2.226,3.657,-.035,3.08,.038,.25,0x293861)
 spill(2.31,.27,6.89,4.01,0x683887)
 // The local road name board is visible behind the blade in June 2025 view 195.
 align(30.55,-1.42,30.68,-3.178)
 for(let x of [.156,1.566]){
  L(x,.139,0,x,2.513,0,.038,0x938986)
  L(x,.144,0,x,.244,0,.068,0x645d58)
  occlude(x,0,.679,.571)
 }
 B(.864,2.337,0,1.637,.431,.063,0x3e3e41)
 plate(.864,2.337,.038,1.554,.386,'#c6c0ae',[['Luard Road',.424,.271,'#19191d'],['盧 押 道',.384,.728,'#19191d']])
 align(30.68,-3.178,30.55,-1.42)
 plate(.88,2.337,.038,1.554,.386,'#c6c0ae',[['Luard Road',.424,.271,'#19191d'],['盧 押 道',.384,.728,'#19191d']])
 for(let b of batches){
  let im=new T.InstancedMesh(b.g,b.m,b.list.length)
  b.list.forEach(([m,c],i)=>{im.setMatrixAt(i,m);im.setColorAt(i,c)})
  group.add(im)
 }
 return group
}
