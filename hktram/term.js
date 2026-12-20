// Local storefront axes in the trimmed 10D models. Same door openings and fascia boundaries as in the plate register.
export function fitTerminal(T,site){
 const origin=[
  [1505.5664,-341.5612,.94549,.32566,24.296],
  [1549.7133,-358.9157,-.94362,-.33104,30.476],
  [1528.5979,-333.5801,.94518,.32656,11.063]]
 const metal=0x776e65,steel=0x423d38,brass=0xa87c48,coal=0x222125
 const C=new T.Color(),cube=new T.BoxGeometry()
 for(let st=0;st<3;st++){
  const [x,z,u,v,L]=origin[st]
  const root=new T.Group();root.name=['SmarTone return','Commercial Press','Yee Wo restaurant'][st]
  root.position.set(x+L*u,0,z+L*v);root.rotation.y=Math.atan2(v,-u);site.add(root)
  let P=[],colors=[],indices=[]
  function block(l,r,lo,hi,a,b,color,shade=.21){
    const j=P.length/3,p=cube.attributes.position,n=cube.attributes.normal
    C.set(color)
    for(let i=0;i<p.count;i++){
     const w=p.getX(i),h=p.getY(i),d=p.getZ(i)
     P.push((l+r)/2+(r-l)*w,(lo+hi)/2+(hi-lo)*h,(a+b)/2+(b-a)*d)
     let f=.74+.246*n.getZ(i)+.11*n.getX(i)+.25*n.getY(i)+h*shade
     colors.push(C.r*f,C.g*f,C.b*f)
    }
    for(const k of cube.index.array)indices.push(k+j)
  }
  function print(l,r,lo,hi,d,paint){
   const w=r-l,h=hi-lo,c=document.createElement('canvas')
   c.width=Math.min(1336,Math.round(w*147));c.height=Math.round(c.width*h/w)
   const g=c.getContext('2d'),W=c.width,H=c.height
   paint(g,W,H)
   const tex=new T.CanvasTexture(c);tex.anisotropy=4;tex.colorSpace=T.SRGBColorSpace
   const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
   o.position.set((l+r)/2,(lo+hi)/2,d);root.add(o)
  }
  function board(l,r,lo,hi,d,bg,text,sub='',fg='#f7ecd6',anchor=.5,span=.86){
   block(l,r,lo,hi,-.031,d,coal)
   print(l+.016,r-.016,lo+.023,hi-.023,d+.012,(g,W,H)=>{
    let wash=g.createLinearGradient(0,0,0,H)
    g.fillStyle=bg;g.fillRect(0,0,W,H)
    wash.addColorStop(0,'#160a0781');wash.addColorStop(.21,'#ffdeb509');wash.addColorStop(.79,'#ffdead08');wash.addColorStop(1,'#050b0c5b')
    g.fillStyle=wash;g.fillRect(0,0,W,H)
    g.fillStyle=fg;g.font='bold '+Math.floor(H*(sub?.377:.485))+'px "Helvetica Neue", "PingFang HK",sans-serif';g.textAlign='center';g.textBaseline='middle'
    g.shadowColor='#ffcca33b';g.shadowBlur=4;g.fillText(text,anchor*W,H*(sub?.404:.542),W*span)
    if(sub){g.font='600 '+Math.round(H*.171)+'px Helvetica, sans-serif';g.fillText(sub,W*anchor,H*.749,W*span)}
   })
   block(l,r,lo-.037,lo+.015,.005,d+.048,0x251f1e)
   block(l+.066,r-.066,lo-.032,lo+.003,d+.053,d+.072,0x55442e)
  }
  function pillar(k,H,c){
   block(k-.071,k+.07,.173,H,-.078,.131,c)
   block(k-.066,k-.048,.207,H-.013,.134,.154,metal)
   block(k-.08,k+.081,.166,.29,-.131,.143,0x292724)
  }
  function shades(l,r,h,c){
   const N=Math.round((r-l)/1.66)
   block(l,r,h-.157,h-.089,-.03,.413,0x483e35)
   for(let j=0;j<N;j++){
     const center=l+(j+.5)*(r-l)/N
     block(center-.176,center+.176,h-.197,h-.158,.212,.352,0x9b927e)
   }
  }
  function vitrine(l,r,z,h,frame){
   // Small bevels and inset cupboard joinery break up the big display blocks.
   block(l,r,.218,.248,z-.028,z+.044,frame)
   block(l,r,h,h+.031,z-.034,z+.029,frame)
   for(let x of [l,r])block(x-.013,x+.013,.252,h,z-.03,z+.044,frame)
   for(let x=l+.079;x<r-.05;x+=.342){
    block(x,x+.202,.31,.697,z-.024,z+.019,frame)
    block(x+.101,x+.163,.62,.635,z+.02,z+.048,brass)
   }
  }
  if(st===0){
   board(.022,5.707,2.785,4.184,.175,'#1d4e7c','中國移動','China Mobile','#e6f5fa',.657,.53)
   print(.16,1.372,2.891,4.07,.21,(g,w,h)=>{
    g.fillStyle='#95ac35';g.fillRect(0,0,w,h)
    g.fillStyle='#f2f1dc';g.font='bold '+Math.floor(h*.51)+'px Helvetica';g.fillText('a',w*.16,h*.44)
    g.fillText('nd',w*.141,h*.821,w*.718);g.fillStyle='#d44930';g.beginPath();g.arc(w*.69,h*.276,w*.143,0,7);g.fill()
   })
   board(5.755,12.845,2.638,4.19,.208,'#972018','SmarTone','','#fff0da',.77,.356)
   block(7.986,9.923,2.591,2.927,.27,.81,0x26364c)
   block(8.024,9.881,2.726,2.874,.812,.826,0x859cb1)
   block(8.091,9.834,2.687,2.708,.813,.825,coal)
   board(16.47,19.429,2.717,4.185,.159,'#201e1c','McDonald’s','','#e8ddc8',.679,.544)
   print(16.621,17.516,2.88,3.97,.197,(g,w,h)=>{
    g.fillStyle='#201e1c';g.fillRect(0,0,w,h)
    g.fillStyle='#edb139';g.beginPath()
    g.moveTo(.071*w,.914*h)
    g.bezierCurveTo(.057*w,.114*h,.331*w,-.243*h,.5*w,.453*h)
    g.bezierCurveTo(.669*w,-.243*h,.943*w,.114*h,.929*w,.914*h)
    g.lineTo(.817*w,.914*h)
    g.bezierCurveTo(.815*w,-.054*h,.574*w,-.058*h,.557*w,.855*h)
    g.lineTo(.443*w,.855*h)
    g.bezierCurveTo(.426*w,-.058*h,.185*w,-.054*h,.183*w,.914*h)
    g.fill()
   })
   board(19.479,24.21,2.594,4.16,.173,'#5d5042','SUPREME')
   for(let s of [.09,5.679,12.834,16.379,19.411,24.19])pillar(s,2.63,steel)
   for(let [a,b,y] of [[0,5.68,2.794],[5.82,7.9,2.617],[10.01,12.802,2.632],[16.49,19.328,2.72]])shades(a,b,y,0xd5d9d5)
   // Replace the struck-white shelf edges and tiled panels at the terminal only.
   // The phone and electrical shops have separate bays and a clear aisle at the entry.
   const cabinet=(x,w,z,body,top,count)=>{
    block(x-w/2,x+w/2,.176,.26,z-.578,z-.025,0x242128)
    block(x-w/2,x+w/2,.257,.883,z-.61,z,body,.63)
    block(x-w/2-.03,x+w/2+.03,.883,.951,z-.652,z+.044,top)
    for(let i=0;i<count;i++){
     const a=x-w*.5+(i+.5)*w/count
     block(a-.078,a+.078,.957,1.015,z-.329,z-.177,0x373435)
     block(a-.063,a+.063,1.01,1.206,z-.267,z-.221,0x32353b)
     block(a-.052,a+.052,1.043,1.185,z-.217,z-.204,[0x847358,0x557681,0x7c5643,0x585565][i%4])
    }
    for(let k=0;k<3;k++){
     let a=x-w/2+k*w/3
     block(a+.016,a+w/3-.018,.29,.792,z+.004,z+.021,body,.52)
     block(a+w/6-.047,a+w/6+.047,.703,.747,z+.03,z+.052,0x776b5f)
    }
   }
   cabinet(1.314,1.631,-.374,0x354e62,0x998d78,3)
   cabinet(4.249,1.427,-.568,0x3a5369,0x978c7a,3)
   cabinet(6.941,1.533,-.427,0x69332e,0x92806b,3)
   cabinet(11.336,2.008,-.452,0x703531,0x9c8673,4)
   // Backlit rear graphics use the same measured inset as the enclosing bays. Lettering
   // is omitted where the image does not resolve it. No repeated white line geometry.
   function displayField(l,r,h,D,warm){
    print(l,r,.196,h,D,(g,W,H)=>{
     const back=g.createLinearGradient(0,0,0,H)
     back.addColorStop(0,warm?'#41251d':'#273139');back.addColorStop(.23,warm?'#826f59':'#5d6c74')
     back.addColorStop(.68,warm?'#534036':'#354048');back.addColorStop(1,'#161b1e')
     g.fillStyle=back;g.fillRect(0,0,W,H)
     const spots=warm?4:3
     for(let k=0;k<spots;k++){
      const x=W*(k+.482)/spots
      const pool=g.createRadialGradient(x,0,1,x,H*.11,H*.62)
      pool.addColorStop(0,warm?'#f2cca0':'#bfd1d7')
      pool.addColorStop(.57,warm?'#c9865930':'#c8e3f12a')
      pool.addColorStop(1,'#3d323000')
      g.fillStyle=pool;g.fillRect(W*k/spots,0,W/spots,H)
     }
     let xa=W*(warm?.647:.07),w=W*(warm?.29:.316),y=.139*H,bh=.537*H
     g.fillStyle='#242328';g.fillRect(xa-3,y-3,w+6,bh+6)
     const sc=g.createLinearGradient(xa,y,xa+w*.94,y+bh*.42)
     sc.addColorStop(0,warm?'#a04f3e':'#2c5666')
     sc.addColorStop(1,warm?'#824832':'#8cafbd')
     g.fillStyle=sc;g.fillRect(xa,y,w,bh)
     g.save();g.beginPath();g.rect(xa,y,w,bh);g.clip()
     for(let k=0;k<7;k++){
      g.beginPath();g.lineWidth=3;g.strokeStyle=warm?'#db986e':'#a1c6d2'
      g.ellipse(xa+.839*w,y+bh,w*.7,bh*(.51+k*.061),k*.1,0,7);g.stroke()
     }
     g.restore();g.fillStyle='#e3dace';g.font='600 '+Math.floor(bh*.108)+'px Helvetica'
     g.fillText(warm?'SmarTone':'中國移動',xa+.084*w,y+.21*bh,w*.7)
     g.fillStyle='#222529';g.fillRect(0,H*.71,W,H*.299)
    })
    const left=warm?l+.21:l+(r-l)*.536,right=warm?l+(r-l)*.366:r-.18
    for(let k=0;k<3;k++){
     const y=1.12+.342*k
     block(left,right,y,y+.035,D+.065,D+.22,0x72685f)
     for(let j=0;j<6;j++){
       let a=left+.049+(right-left-.037)*j/6
       block(a,a+.119,y+.042,y+.237,D+.102,D+.15,[0x5c5543,0x837462,0x34393e,0x745343,0x4d626a][(k*2+j)%5])
       block(a+.026,a+.093,y+.136,y+.194,D+.154,D+.166,0xa89a87)
     }
    }
    for(let k of [left,right])block(k-.021,k+.021,1.029,2.191,D+.016,D+.24,0x494549)
    block(left,right,2.128,2.206,D+.091,D+.244,0x584c42)
    block(left+.063,right-.064,2.094,2.129,D+.158,D+.224,0xb3a88c)
   }

   displayField(.139,5.574,2.65,-.694,false)
   displayField(5.871,12.643,2.453,-.673,true)

  }else if(st===1){
   board(15.247,19.558,2.426,3.594,.209,'#245124','watsons')
   board(10.84,15.192,3.083,4.454,.221,'#b54b1d','豐澤  FORTRESS')


   // The nearest branch has the large beige sign over the first 19 metres, supported on short outriggers.
   board(23.789,30.459,2.371,3.507,.313,'#373131','商 務 印 書 館')
   for(let y of [2.401,2.629,2.863])block(10.91,15.12,y,y+.038,.023,.145,0x62594d)
   for(let k of [6.596,10.812,15.185,19.675,24.488,30.412])pillar(k,2.421,0x3a3432)
   shades(6.826,15.054,2.493,0xe4dfac);shades(15.272,19.649,2.397,0xd4dbe0)
   for(let left of [11.423,13.689])vitrine(left,left+1.342,-.285,.885,0x9d5735)
   // Keep the fine original bookcase, add shelf lips and different spine heights in the foreground.
   for(let j=0;j<5;j++){
    const l=23.853+j*1.259
    block(l,l+.043,.211,2.235,-.06,.012,0x413328)
    for(let y=.391;y<2.15;y+=.415)block(l,l+1.217,y,y+.021,-.083,-.008,0x6e5033)
   }
  }else{
   // Surface 328 retains two baked views of the same projection above the fascia.
   // Hold the opening and clipped eave silhouette. Occlude printed duplicates within that plane only.
   block(3.237,10.965,4.19,4.39,-.01,.16,0x30261e)
   block(3.239,9.415,4.26,5.802,-.01,.145,0x372922)
   for(let j=0;j<10;j++){
    let a=9.415+.153*j,h=5.802-.145*j
    block(a,a+.153,4.282,h,-.002,.142,0x322820)
   }
   for(let x of [3.316,4.252,5.154]){
    block(x,x+.858,5.112,5.764,.15,.22,0x302e2a)
    for(let j=0;j<7;j++)block(x+.036,x+.822,5.163+j*.082,5.184+j*.082,.223,.241,0x544a3e)
   }
   board(3.237,10.94,3.043,4.467,.182,'#30241c','快樂蜂','Jollibee    ·    CHICKEN    BURGERS    SPAGHETTI','#efd9b6',.61,.628)
   block(5.756,9.269,4.504,5.626,.124,.249,0x6d2420)
   block(5.779,9.248,4.511,4.559,.241,.269,0x9a764d)
   block(3.231,10.965,2.941,3.025,.041,.38,0x372924)
   for(let j=0;j<4;j++){
    const x=3.5+1.882*j
    block(x,x+1.773,2.871,2.927,.046,.284,0x5c4437)
    block(x+.311,x+1.473,2.85,2.882,.102,.206,0xa08469)
   }
   for(let i=0;i<11;i++){
    const X=3.31+i*.683
    block(X,X+.603,2.257,2.692,-.114,-.047,i%3===0?0x9b5b37:0x967951)
    block(X+.015,X+.594,2.533,2.59,-.04,-.012,0x552611)
   }
   shades(3.317,10.892,3.052,0xe6ba7b)
   for(let s of [3.302,6.698,10.972])pillar(s,2.895,0x543926)
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices)
  root.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true})))
 }
}
