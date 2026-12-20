import {finishMap} from './micro.js'
// Local dry-ground A/B for V2p. Call applySurface(T,shader) at the end of
// groundShade, after the field / reflection bindings and the lamp loop exist.
// Uses the existing Poly Haven Asphalt 02 CC0 maps. UV scale, paver dimensions,
// dielectric response and light calibration are visual assumptions, not a survey.
// Paint, studs, rails and crossing labels are separate draws. Do not patch those.

export function applySurface(T, shader) {
  shader.uniforms.microField={value:finishMap()}
  const src = 'uniform sampler2D microField;\n'+shader.fragmentShader
  if (src.includes('float gsCoverage =')) return
  const lamp = /uniform\s+vec3\s+stlamps\[(\d+)\]/
  const count = Number(src.match(lamp)?.[1])
  // The ground programs have different field transforms and fixture counts.
  // Avoid using uniforms.map.value here: Three sets that binding at draw time.
  const bay = src.includes('940.,-462.') || count === 32
  const before = /vec3\s+spark\s*=\s*vec3\(0\.\);/
  const during = /spark\s*\+=\s*golden\s*\*[^;]+;/
  const end = /diffuseColor\.rgb\s*=\s*\(c\*light\*dust[^;]*local\.a;/
  if (!count || ![before, during, end].every(p => p.test(src))) {
    throw new Error('applySurface needs the assembled V2p groundShade fragment')
  }

  // Position here is already in each site's metre frame. Use the distance to
  // a smooth approximation of the street axis to exclude parallel streets.
  const zone = bay ? `
     float gsDX = p.x - 1232.0;
     float gsBend = sqrt(gsDX*gsDX + 52.0);
     float gsMid = -389.55 - .055*gsDX + .176*(gsBend-gsDX);
     float gsSlope = -.055 + .176*(gsDX/gsBend-1.0);
     float gsCoverage = smoothstep(1190.,1206.,p.x)*(1.-smoothstep(1344.,1360.,p.x))
                      * (1.-smoothstep(19.,27.,abs(p.z-gsMid)));
     vec2 gsOrigin = vec2(1280.,-392.);
     vec2 gsBond = vec2(.99902,-.04425);
  ` : `
     float gsDX = max(0.,p.x-2.);
     float gsMid = .645*p.x - .0072*gsDX*gsDX;
     float gsSlope = .645 - .0144*gsDX;
     float gsCoverage = smoothstep(-8.,-3.,p.x)*(1.-smoothstep(17.,22.,p.x))
                      * (1.-smoothstep(15.,21.,abs(p.z-gsMid)));
     if(p.x>155.){
       gsSlope=-.116;
       gsMid=-1.55+gsSlope*(p.x-219.);
       gsCoverage=smoothstep(165.,180.,p.x)*(1.-smoothstep(260.,277.,p.x))*(1.-smoothstep(9.,13.,abs(p.z-gsMid)));
     }
     vec2 gsOrigin = vec2(7.,4.);
     vec2 gsBond = vec2(.86537,.50114);
  `

  const prepare = `
     ${zone}
     // Take derivatives before any per-pixel branching. In V2p, procedural
     // aggregate has 0.11 UV/m and paving has 0.37 UV/m, both with a mild
     // fixed rotation. This distinguishes materials even on graded streets.
     vec2 gsDx = dFdx(p.xz), gsDy = dFdy(p.xz);
     float gsRate = (dot(dFdx(vMapUv),dFdx(vMapUv))+dot(dFdy(vMapUv),dFdy(vMapUv)))
                  / max(1.e-12,dot(gsDx,gsDx)+dot(gsDy,gsDy));
     float gsPaver = step(.055,gsRate);
     float gsBed = 0.;
     #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
       gsBed = (1.-gsPaver)*smoothstep(.17,.25,vColor.r);
     #endif
     vec2 gsLoc = p.xz-gsOrigin;
     vec2 gsAlong = normalize(vec2(1.,gsSlope));
     vec2 gsAcross = vec2(-gsAlong.y,gsAlong.x);
     vec2 gsBondV = vec2(-gsBond.y,gsBond.x);
     mat2 gsBasis = mat2(gsBond, gsBondV);
     mat2 gsToBond = transpose(gsBasis);
     vec2 gsTileDx = gsToBond*gsDx;
     vec2 gsTileDy = gsToBond*gsDy;
     vec2 gsAA = max(vec2(.0003),abs(gsTileDx)+abs(gsTileDy));
     vec2 gsRefl = groundUV.xy/max(.0001,groundUV.w);
     vec2 gsRX = dFdx(gsRefl), gsRY = dFdy(gsRefl);
     vec3 gsN = vec3(0.,1.,0.);
     vec3 gsBase = c;
     float gsRough = .78, gsAO = 1., gsJoint = 0.;
     vec3 gsLampDelta = vec3(0.), gsSpec = vec3(0.);
     if (gsCoverage>0.) {
       // Two registered spatial frequencies, no noise varying with time or eye.
       // Keep the broad 6 m variation. A 2.6 m detail tile gives ~2.5 mm
       // texels and the second, rotated read breaks up long repeats.
       mat2 gsRot = mat2(.932327,.361615,-.361615,.932327);
       vec2 gsUv = (gsToBond*gsLoc)/2.60;
       vec2 gsUdx = gsTileDx/2.60, gsUdy = gsTileDy/2.60;
       vec2 gsMacro = gsRot*gsUv*.433+vec2(.17,.71);
       vec2 gsMdx = gsRot*gsUdx*.433, gsMdy = gsRot*gsUdy*.433;
       vec3 gsAl = textureGrad(mineral,gsUv,gsUdx,gsUdy).rgb;
       vec3 gsArm = textureGrad(wear,gsUv,gsUdx,gsUdy).rgb;
       vec3 gsTn = textureGrad(pebbles,gsUv,gsUdx,gsUdy).xyz*2.-1.;
       vec3 gsCoarse = textureGrad(pebbles,gsMacro,gsMdx,gsMdy).xyz*2.-1.;
       float gsBroad = textureGrad(mineral,gsMacro,gsMdx,gsMdy).g;
       // All three maps are sampled as data by V2p. Use measured median
       // colour as a relative detail signal, leaving the vertex albedo intact.
       float gsStone = dot(gsAl,vec3(.2126,.7152,.0722));
       float gsFine = clamp((gsStone-.350)*2.06,-.31,.38);
       // Registration is in world metres. Preserve rough patches at 15–60 cm as fine aggregate recedes.
       vec2 gsPatchUv = gsMacro*.363+vec2(.52,.317);
       vec3 gsPatchAl = textureGrad(mineral,gsPatchUv,gsMdx*.363,gsMdy*.363).rgb;
       float gsPatch = clamp((dot(gsPatchAl,vec3(.25,.62,.13))-.35)*1.38,-.21,.19);
       float gsMeso = clamp((gsBroad-.35)*1.65,-.26,.26);
       float gsWear = textureGrad(wear,gsMacro,gsMdx,gsMdy).g-.77;
       gsAO *= clamp(1.+gsWear*.32,.89,1.12);
       vec2 gsBump = gsTn.xy/max(.5,gsTn.z) +
                     .37*transpose(gsRot)*gsCoarse.xy/max(.5,gsCoarse.z);
       float gsVariance = clamp(1.-dot(gsTn,gsTn),0.,.20);
       gsAO = clamp(.99+.52*(gsArm.r-.72),.78,1.06);

       if(gsPaver>.5) {
         // Running bond: 200 x 100 mm centres, 4 mm joints, ~3 mm bevel.
         // Reuse the existing colour tile, sampling its centres so the old
         // grout cannot show through on a second, offset grid.
         vec2 gsCell = gsToBond*gsLoc/vec2(.20,.10);
         float gsParity = mod(floor(gsCell.y),2.);
         gsCell.x -= .5*gsParity;
         vec2 gsId = floor(gsCell);
         vec2 gsD = (fract(gsCell)-.5)*vec2(.20,.10);
         vec2 gsEdge = vec2(.10,.05)-abs(gsD);
         vec2 gsF = smoothstep(vec2(.002)-.5*gsAA,vec2(.002)+.5*gsAA,gsEdge);
         float gsResolve = 1.-smoothstep(.018,.093,max(gsAA.x,gsAA.y));
         gsJoint = (1.-gsF.x*gsF.y)*gsResolve;
         vec2 gsBevel = sign(gsD)*(1.-smoothstep(vec2(.0015),vec2(.005)+.5*gsAA,gsEdge));
         vec2 gsIdUV = (gsId+vec2(.50+.50*gsParity,.5))/vec2(12.,24.);
         vec3 gsTile = textureLod(map,gsIdUV,1.).rgb;
         vec3 gsMean = textureLod(map,vec2(.5),9.).rgb;
         gsBase = mix(gsMean,gsTile,gsResolve)*(1.-.67*gsJoint);
         float gsBrickTone = textureGrad(map,vMapUv*.35,dFdx(vMapUv)*.35,dFdy(vMapUv)*.35).g;
         gsBase *= clamp(.99+.5*gsFine+.7*gsMeso+gsPatch+.39*(gsBrickTone-gsMean.g),.53,1.45);
         vec2 gsRelief = gsBasis*(.22*gsBump+.24*gsResolve*gsBevel);
         gsN = normalize(vec3(gsRelief.x,1.,gsRelief.y));
         gsRough = clamp(.70+.47*(gsArm.g-.77)+.18*gsJoint+.40*gsVariance,.57,.94);
         gsAO *= 1.-.18*gsJoint;
       }else{
         // Suppress the procedural high-frequency speckle, keeping broad
         // weathering. The lighter concrete tram bed is less corrugated.
         vec3 gsFlat = textureLod(map,vec2(.5),10.).rgb;
         vec3 gsTone = mix(gsFlat,c,.51);
         gsBase = gsTone*clamp(1.+gsFine*mix(.95,.66,gsBed)+gsMeso*.84+gsPatch*1.14,.55,1.52);
         vec2 gsRelief = gsBasis*gsBump;
         gsRelief -= gsAlong*(.19*dot(gsRelief,gsAlong));
         gsRelief *= mix(.62,.35,gsBed);
         gsN = normalize(vec3(gsRelief.x,1.,gsRelief.y));
         gsRough = clamp(.78+1.12*(gsArm.g-.77)+.23*gsWear-.06*gsBed+.38*gsVariance,.56,.94);
       }
     }
  `

  const lampResponse = `
         if(gsCoverage>0.){
           // Correct the existing lamp contribution, preserving the original
           // outside this patch and leaving both shop light fields untouched.
           float gsNL = max(0.,dot(gsN,ray));
           float gsNV = max(.055,dot(gsN,v));
           float gsFalloff = 64./(64.+ds)*(1.-smoothstep(660.,1050.,ds));
           gsLampDelta += golden*1.36*(gsNL*gsFalloff-cone);
           vec3 gsH = normalize(v+ray);
           float gsNH = clamp(dot(gsN,gsH),0.,1.);
           // Broad anisotropic GGX, dielectric F0. Smith masking limits
           // glints at oblique angles. Filtering the normal increases alpha.
           float gsAlpha = gsRough*gsRough;
           float gsAx = gsAlpha*(1.-.12*(1.-gsPaver));
           float gsAy = gsAlpha*(1.+.12*(1.-gsPaver));
           vec2 gsTilt = vec2(dot(gsH.xz,gsAlong)/gsAx,dot(gsH.xz,gsAcross)/gsAy);
           float gsTerm = dot(gsTilt,gsTilt)+gsNH*gsNH;
           float gsD = 1./max(.001,3.141593*gsAx*gsAy*gsTerm*gsTerm);
           float gsK = .5*gsAlpha;
           float gsV = .25/((gsNV*(1.-gsK)+gsK)*(gsNL*(1.-gsK)+gsK));
           float gsF = .038+.962*pow(1.-clamp(dot(gsH,ray),0.,1.),5.);
           gsSpec += golden*(gsFalloff*gsNL*gsD*gsV*gsF*1.36);
         }
  `

  const finish = `
     if(gsCoverage>0.){
       // Map the normal tilt back into projected coordinates through the
       // local screen Jacobian. Never smear edge texels across the street.
       float gsDet = gsDx.x*gsDy.y-gsDx.y*gsDy.x;
       vec2 gsSlopeUV = vec2(0.);
       if(abs(gsDet)>1.e-10){
         vec2 gsStep = vec2(gsN.x*gsDy.y-gsN.z*gsDy.x,
                            gsN.z*gsDx.x-gsN.x*gsDx.y)/gsDet;
         gsSlopeUV = gsRX*gsStep.x+gsRY*gsStep.y;
       }
       vec2 gsSample = gsRefl+clamp(gsSlopeUV*.84,vec2(-.009),vec2(.009));
       vec2 gsBorder = min(gsSample,vec2(1.)-gsSample);
       float gsValid = smoothstep(.012,.073,min(gsBorder.x,gsBorder.y))*step(.001,groundUV.w);
       float gsView = clamp(dot(gsN,v),.0,1.);
       float gsFr = .038+.962*pow(1.-gsView,5.);
       float gsReturn = mix(gsFr,.038,gsRough*.73)*(1.-gsRough*.61);
       vec3 gsSky = textureLod(reflection,clamp(gsSample,vec2(.003),vec2(.997)),2.5+2.2*gsRough).rgb;
       // This reflector is registered to the road plane only.
       vec3 gsBounce = max(gsSky-.012,vec3(0.))*gsValid*weight*(1.-gsPaver)*gsReturn;
       float gsShade = clamp(local.a,0.,1.);
       vec3 gsIrr = max(light+gsLampDelta,vec3(0.));
       vec3 gsDiff = gsBase*gsIrr*gsAO*(.945+.11*gsShade);
       vec3 gsOut = (gsDiff+gsSpec*gsAO+gsBounce)*gsShade;
       diffuseColor.rgb = mix(diffuseColor.rgb,gsOut,gsCoverage);
     }
     // Preserve the old irradiance, camera exposure, pavement boundaries and markings.
     // Reuse the packed mineral, ARM and normal set in their original linear/data spaces.
     float txMix = 1.;
     vec2 txPos=mat2(.95448,.29827,-.29827,.95448)*(p.xz-vec2(696.,-205.));
     vec2 txDeriv=max(vec2(.00025),fwidth(txPos));
     float txScale=max(txDeriv.x,txDeriv.y);
     float txNear=1.-smoothstep(.052,.205,txScale);
     vec2 txUV=txPos/2.57;
     vec2 txMacro=mat2(.7324,.681,-.681,.7324)*txUV*.247+vec2(.41,.14);
     vec2 txDx=dFdx(txUV),txDy=dFdy(txUV),txMx=dFdx(txMacro),txMy=dFdy(txMacro);
     if(txMix*txNear>.0001){
       vec3 txDirt=textureGrad(microField,txUV,txDx,txDy).rgb-.5;
       vec3 txBaseLayer=textureGrad(microField,txMacro,txMx,txMy).rgb-.5;
       float txFine=txDirt.r*.694;
       float txChips=txDirt.g*.52;
       float txBreak=.72*txBaseLayer.g+.266*txDirt.g;
       vec3 txARM=vec3(.721-.16*txDirt.b,.77+.38*txDirt.b,0.);
       vec3 txNrm=vec3(normalXY*1.45,1.);
       float txResolve=1.-smoothstep(.027,.12,min(txDeriv.x,txDeriv.y));
       float txFilter=1.-smoothstep(.014,.071,txScale);
       vec3 txBase=diffuseColor.rgb;
       float txRough=clamp(.782+.83*(txARM.g-.77)+.18*(surface.g-.77),.636,.921);
       float txEdge=0.;
       if(gsPaver>.5){
         // Staggered, 200 by 100 mm, 4 mm joints. Integrate the joint width over the pixel footprint.
         vec2 txCell=txPos/vec2(.20,.10);
         txCell.x-=.5*mod(floor(txCell.y),2.);
         vec2 txID=floor(txCell);
         vec2 txD=(fract(txCell)-.5)*vec2(.20,.10);
         vec2 txDist=vec2(.10,.05)-abs(txD);
         vec2 txGap=clamp((.002+.5*txDeriv-txDist)/txDeriv,0.,1.)-clamp((-.002+.5*txDeriv-txDist)/txDeriv,0.,1.);
         float txMortar=min(1.,txGap.x+txGap.y)*txResolve;
         float txRand=fract(52.982*.00001+52.982*fract(dot(mod(txID,317.),vec2(.06711056,.00583715))));
         float txTone=(txRand-.5)*.364*(1.-smoothstep(.04,.119,txScale));
         float txCourse=fract(52.982*fract(dot(floor(txID*vec2(.5,.33)),vec2(.06711,.005837))));
         txTone+=.14*(txCourse-.5)*txResolve;
         // Preserve the working night light and color ratios. Temper the old random paving variation.
         vec3 txMeanAlbedo=textureLod(map,vec2(.5),9.).rgb;
         float toneRatio=clamp(txMeanAlbedo.g/max(.003,texture2D(map,vMapUv).g),.79,1.24);
         vec3 txPaving=txBase*mix(1.,toneRatio,.63);
         txPaving*=clamp(1.048+txTone+1.38*txFine+.43*txBreak+.29*(txARM.r-.72),.68,1.4);
         txPaving*=1.-.89*txMortar;
         txRough=clamp(.707+.39*txTone+.64*(txARM.g-.77)+.18*txMortar,.59,.924);
         txEdge=dot(sign(txD)*(1.-smoothstep(vec2(.001),.006+txDeriv,txDist)),vec2(.33,.62))*txFilter;
         txBase=mix(txBase,txPaving,.78*(1.-gsCoverage));
         txBase*=1.+txEdge*.143+.17*txChips;
       }else{
         float txBed=1.-smoothstep(.002,.012,abs(p.y));
         // Replace large tiled patches with two decorrelated bands of aggregate.
         float txVariation=(txFine*1.41+txChips*.425+txBreak*.43+.6*(txARM.r-.721));
         txVariation*=mix(1.,.63,txBed);
         txRough=clamp(txRough-.054*txBed,.613,.95);
         vec2 txStrip=txPos*vec2(.094,.93);
         float txRun=textureGrad(microField,txStrip,txDx*vec2(.24,2.39),txDy*vec2(.24,2.39)).g-.5;
         // Trowelled bed vs bituminous carriageway. Leave existing joints in their mapped positions.
         float txPatch=clamp(1.+.97*txVariation+.215*txRun,.672,1.352);
         txBase*=mix(vec3(1.044,1.039,1.024),vec3(1.059,1.048,1.012),txBed)*txPatch;
       }
       // A broad change in reflected energy. Avoid aliasing at the grazing limit.
       vec2 txSlope=txNrm.xy*txFilter*mix(.27,.21,gsPaver);
       float txResponse=dot(txSlope,vec2(.35,.64))+.32*txEdge;
       float txSheen=(.78-txRough)*.36;
       txBase*=clamp(1.+txResponse+txSheen,.78,1.18);
       diffuseColor.rgb=mix(diffuseColor.rgb,txBase,txNear*txMix);
     }

  `
  shader.fragmentShader = src
    .replace(before, s => s + prepare)
    .replace(during, s => s + lampResponse)
    .replace(end, s => s + finish)
}
