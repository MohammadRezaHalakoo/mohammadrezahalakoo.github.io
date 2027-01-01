import {useEffect,useRef,useState} from 'react';
import {specialistsFor,type Signal} from './company-office-specialists';
import type * as T from 'three';
export type ImmersiveDept={id:string;code:string;en:string;fa:string;color:string;missionEn:string;missionFa:string};
type Props={departments:ImmersiveDept[];selected:string;onSelect:(id:string)=>void;lang:'fa'|'en';motion:'running'|'paused';theme:'dark'|'light'};
type Actor={id:string;department?:string;en:string;fa:string;taskEn:string;taskFa:string};
type Runtime={inspect(id:string|null):void;select(id:string):void;motion(value:boolean):void;focus(value:boolean):void;theme(value:boolean):void;dispose():void};
type Station={id:string;robot:T.Group;arm:T.Object3D;eyes:T.Mesh[];signal:Signal;cue:T.Object3D[];offset:number};
const colors=[0x4ab4a1,0xf3bd59,0x699ef7,0xa88be3,0x70c7d5,0xe688a1,0x5ab989,0xe7a857,0x74a7e8,0xbc96f5,0x65bfc5,0xea9a91,0x58c4ae,0x6daee9,0xefd06c];
const coords=(i:number)=>({x:(i%5-2)*6.5,z:(Math.floor(i/5)-1)*7.2});
function construct(THREE:typeof T,host:HTMLDivElement,departments:ImmersiveDept[],labels:Map<string,HTMLButtonElement>,callback:(id:string)=>void,onInspect:(id:string|null)=>void):Runtime{
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;renderer.setClearColor(0x101923);
 renderer.domElement.className='immersive-canvas';renderer.domElement.setAttribute('aria-hidden','true');host.prepend(renderer.domElement);
 const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xfff0ce,0x465b68,2.1));const sun=new THREE.DirectionalLight(0xffe6c6,3);sun.position.set(-14,28,12);scene.add(sun);const fill=new THREE.DirectionalLight(0x80b6ed,1.3);fill.position.set(12,9,-14);scene.add(fill);
 const camera=new THREE.OrthographicCamera(-21,21,15,-15,.1,180);const geometryPool=new Map<string,T.BufferGeometry>();const materials=new Map<string,T.Material>();
 const geom=(key:string,make:()=>T.BufferGeometry)=>{if(!geometryPool.has(key))geometryPool.set(key,make());return geometryPool.get(key)!};
 const boxGeo=()=>geom('box',()=>new THREE.BoxGeometry(1,1,1)),sphereGeo=()=>geom('sphere',()=>new THREE.SphereGeometry(1,12,8)),cylGeo=()=>geom('cyl',()=>new THREE.CylinderGeometry(1,1,1,12)),capsuleGeo=()=>geom('capsule',()=>new THREE.CapsuleGeometry(.5,.4,4,10));
 function mat(color:number,emissive=0,rough=.72){const key=color+'-'+emissive+'-'+rough;if(!materials.has(key))materials.set(key,new THREE.MeshStandardMaterial({color,roughness:rough,metalness:.07,emissive:emissive?color:0,emissiveIntensity:emissive}));return materials.get(key)!}
 function mesh(parent:T.Object3D,geometry:T.BufferGeometry,x:number,y:number,z:number,sx:number,sy:number,sz:number,color:number,em=0,rough=.72){const m=new THREE.Mesh(geometry,mat(color,em,rough));m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m}
 const box=(p:T.Object3D,x:number,y:number,z:number,sx:number,sy:number,sz:number,c:number,em=0)=>mesh(p,boxGeo(),x,y,z,sx,sy,sz,c,em);
 const ell=(p:T.Object3D,x:number,y:number,z:number,sx:number,sy:number,sz:number,c:number,em=0,r=.72)=>mesh(p,sphereGeo(),x,y,z,sx,sy,sz,c,em,r);
 const cap=(p:T.Object3D,x:number,y:number,z:number,sx:number,sy:number,sz:number,c:number)=>mesh(p,capsuleGeo(),x,y,z,sx,sy,sz,c);
 function roundBody(parent:T.Object3D,color:number,boss=false){
  const g=new THREE.Group();parent.add(g);const visor=0x152636;const trim=0xe6ecdf;
  ell(g,0,.065,0,.46,.028,.4,0x152332); // contact shadow
  const legA=cap(g,-.22,.19,.04,.22,.38,.26,color);const legB=cap(g,.22,.19,.04,.22,.38,.26,color);
  ell(g,0,.62,0,.43,.46,.36,color,0,.4);
  ell(g,0,.96,0,.53,.49,.43,color,0,.36);
  // Convex dark visor with two unmistakable glowing eyes, original simple character.
  ell(g,0,.99,.32,.43,.26,.18,visor,0,.22);
  const eyes=[ell(g,-.15,1.0,.485,.057,.085,.025,boss?0xffe6a3:0x9deaff,1.7),ell(g,.15,1.0,.485,.057,.085,.025,boss?0xffe6a3:0x9deaff,1.7)];
  const antenna=mesh(g,cylGeo(),0,1.49,0,.031,.2,.031,trim);ell(g,0,1.61,0,.075,.075,.075,color,.42);
  cap(g,-.46,.65,.0,.20,.47,.21,color).rotation.z=-.42;
  const arm=new THREE.Group();arm.position.set(.39,.73,.02);g.add(arm);cap(arm,.11,-.11,0,.19,.42,.19,color).rotation.z=.52;
  ell(g,0,.55,.29,.12,.08,.033,boss?0xfef5d0:trim,.05);
  if(boss){g.scale.setScalar(1.38);const pin=box(g,0,.54,.33,.15,.035,.02,0xffd66a,.2);pin.rotation.z=.12;}
  return{g,arm,eyes,legA,legB}
 }
 box(scene,0,-.37,0,34,.5,22,0x1e3440);box(scene,0,-.07,0,33.3,.16,21.4,0x354956);box(scene,0,-.25,12.1,5.8,.46,3.8,0x233d48);box(scene,0,.025,12.1,5.55,.08,3.52,0x637c7c);box(scene,0,.085,13.8,5.4,.12,.08,0xe0b75e,.2);
 // continuous aisle surface, brass inlays and low walls; each pod is part of one floor
 for(const z of [-3.6,3.6]){box(scene,0,.025,z,32.8,.03,1.65,0x263e48);for(let x=-15;x<=15;x+=1.2)box(scene,x,.055,z,.35,.024,.035,0xcca86b,.05);}
 const roomFloors:T.Mesh[]=[];const stations:Station[]=[];const positions=new Map<string,{center:T.Vector3;label:T.Vector3}>();const roomBorders:T.Mesh[][]=[];
 function station(parent:T.Group,role:Signal,color:number,x:number,z:number,i:number){
  // Low wooden workstation, legs, notebook and monitor: room-specific signals emitted as physical shapes.
  const base=new THREE.Group();base.position.set(x,0,z);parent.add(base);
  box(base,0,.57,.53,1.55,.16,1.08,0xa8b5a2);for(const dx of [-.61,.61])for(const dz of [.12,.92])box(base,dx,.29,dz,.085,.52,.085,0x3c5961);
  box(base,0,.73,.72,.95,.18,.11,0x3c5361);box(base,0,1.06,.77,1.18,.69,.14,0x253641);box(base,0,1.06,.851,1.03,.54,.025,0x172b37);
  // monitor faces toward user/camera front (-z); bot sits behind desk toward front.
  box(base,0,.7,.13,.55,.035,.22,0xe8e6d3);box(base,.54,.7,.13,.12,.04,.16,0xd3c5a5);
  const robot=roundBody(base,color);robot.g.position.set(-.49,0,1.43);robot.g.rotation.y=1.05+.12*(i%3-1);
  const cue:T.Object3D[]=[];
  const onScreen=(xx:number,yy:number,ww:number,hh:number,cc=color)=>{const a=box(base,xx,yy,.875,ww,hh,.018,cc,.8);cue.push(a);return a};
  const smallNode=(xx:number,yy:number)=>{const a=ell(base,xx,yy,.886,.044,.044,.02,color,1.2);cue.push(a);return a};
  const horizontal=(n:number)=>{for(let k=0;k<n;k++)onScreen(-.1,1.23-k*.10,.43+(k%2)*.25,.025)};
  if(role==='code'||role==='text'||role==='book'||role==='stamp'){horizontal(4);onScreen(.37,.91,.036,.13,0xffe19c);}
  else if(role==='chart'||role==='wave'||role==='candles'){for(let k=0;k<6;k++)onScreen(-.39+k*.15,.9+.08*(k%3),.07,.2+.06*(k%3));}
  else if(role==='api'||role==='network'||role==='split'){onScreen(-.37,1.06,.18,.28);onScreen(.37,1.06,.18,.28);onScreen(0,1.06,.47,.022,0xd7e9ef);smallNode(0,1.06);}
  else if(role==='scan'){onScreen(0,1.18,.63,.025);horizontal(3);}
  else if(role==='check'){const a=onScreen(-.12,1.02,.08,.26);a.rotation.z=-.65;const b=onScreen(.13,1.08,.08,.38);b.rotation.z=.8;}
  else if(role==='server'||role==='grid'||role==='layout'){for(let x=0;x<3;x++)for(let y=0;y<2;y++)onScreen(-.30+x*.30,.92+y*.23,.20,.15);}
  else if(role==='video'||role==='motion'){onScreen(-.16,1.07,.36,.29);onScreen(.22,1.07,.15,.18);onScreen(0,.82,.7,.023,0xd7e9ef);smallNode(-.3,.82);}
  const id=parent.name+'-'+i;stations.push({id,robot:robot.g,arm:robot.arm,eyes:robot.eyes,signal:role,cue,offset:i*.7+parent.position.x*.18+parent.position.z*.13});
 }
 departments.forEach((d,i)=>{const {x,z}=coords(i),g=new THREE.Group();g.name=d.id;g.position.set(x,0,z);scene.add(g);const color=colors[i%colors.length];const room=box(g,0,.1,0,5.75,.18,5.25,0x536d70);room.userData.department=d.id;roomFloors.push(room);
  const borderMat=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.06,roughness:.7});materials.set('border-'+i,borderMat);const borders=[[-2.8,0,.09,5.2],[2.8,0,.09,5.2],[0,-2.57,5.7,.09]].map(([xx,zz,sx,sz])=>{const b=new THREE.Mesh(boxGeo(),borderMat);b.position.set(xx,.24,zz);b.scale.set(sx,.22,sz);g.add(b);return b});roomBorders.push(borders);
  // Back wall, low side returns and open door toward aisle.
  box(g,0,.48,-2.5,5.62,.65,.12,0x95a8a2);box(g,-2.78,.32,-1.7,.11,.36,1.5,0x80969a);box(g,2.78,.32,-1.7,.11,.36,1.5,0x80969a);
  box(g,-1.83,.24,2.53,1.85,.22,.09,color);box(g,1.83,.24,2.53,1.85,.22,.09,color);
  const roles=specialistsFor(d.id);roles.forEach((role,j)=>station(g,role.signal,color,(j-1)*1.78,-.18,j));
  // Original miniature room-specific props distinguish the function beyond workstation colors.
  const shelf=box(g,-2.16,.63,-1.75,.66,.9,.42,0x485d67);
  if(d.id==='infra'||d.id==='backend'){for(let k=0;k<3;k++){box(g,-2.16,.30+k*.27,-1.50,.52,.08,.026,0x87d9a8,.65);}}
  else if(d.id==='learning'||d.id==='models'){for(let k=0;k<3;k++)box(g,-2.35+k*.17,.70,-1.46,.11,.36,.15,colors[(i+k+1)%colors.length]);}
  else if(d.id==='content'||d.id==='vision'||d.id==='marketing'){box(g,2.15,.85,-1.6,.45,.27,.25,0x263e48);ell(g,2.15,.85,-1.43,.16,.13,.04,color,.3);mesh(g,cylGeo(),2.15,.47,-1.6,.04,.62,.04,0x455b67);}
  else if(d.id==='speech'){mesh(g,cylGeo(),2.1,.5,-1.65,.035,.7,.035,0x455b67);cap(g,2.1,.88,-1.65,.18,.28,.18,color);}
  else if(d.id==='research'){for(let k=0;k<3;k++)box(g,2.2,.25+k*.25,-1.6,.21,.16,.55,color);}
  else{mesh(g,cylGeo(),2.15,.28,-1.55,.23,.38,.23,0x6d7f80);ell(g,2.15,.56,-1.55,.31,.32,.28,0x68a36b);}
  const wallBoard=(kind:string)=>{box(g,0,1.15,-2.36,2.5,1.05,.14,0x263e48);for(let n=0;n<5;n++){const h=kind==='chart'?.15+n*.10:.032;box(g,-.87+n*.43,.86+h/2,-2.265,.28,h,.025,color,.38)}};
  if(['engineering','agents','design'].includes(d.id)){box(g,0,.60,-1.55,2.35,.17,.87,0xb7c4aa);for(const xx of [-.85,.85]){box(g,xx,.25,-1.6,.09,.55,.09,0x435f65);box(g,xx,.28,-1.02,.37,.11,.34,color);box(g,xx,.46,-.87,.37,.34,.08,color)}wallBoard('grid');}
  else if(['infra','backend'].includes(d.id)){for(const xx of [-.80,.20,1.20]){box(g,xx,.9,-1.8,.65,1.75,.65,0x263e48);for(let k=0;k<4;k++){box(g,xx,.33+k*.33,-1.46,.50,.10,.03,0x78ddb0,.7);ell(g,xx+.20,.33+k*.33,-1.435,.035,.035,.02,0xffd57f,.65)}}}
  else if(['content','marketing','vision'].includes(d.id)){box(g,0,1.15,-2.34,2.5,1.05,.12,d.id==='vision'?0xdbe0cb:0x93b7b0);for(let k=0;k<3;k++)box(g,-.78+k*.78,1.15,-2.25,.62,.56,.035,colors[(i+k+1)%colors.length],.05);mesh(g,cylGeo(),1.45,.42,-1.58,.04,.78,.04,0x304c58);box(g,1.45,.92,-1.58,.48,.29,.26,0x304c58);ell(g,1.45,.92,-1.40,.16,.13,.04,0xffe6aa,.15);}
  else if(d.id==='speech'){for(let k=0;k<7;k++)box(g,-1.7+k*.56,1.0,-2.34,.40,1.15,.16,k%2?0x466775:0x64879a);for(let k=0;k<4;k++)box(g,-.9+k*.6,1.0+Math.sin(k)*.1,-2.245,.34,.05,.024,color,.55);}
  else if(d.id==='learning'||d.id==='models'){box(g,0,.8,-1.9,2.8,1.4,.45,0x506969);for(let k=0;k<8;k++)box(g,-1.22+k*.34,.93,-1.64,.21,.56,.15,colors[(i+k)%colors.length]);box(g,0,.37,-1.64,2.6,.08,.2,0xd4ddcc);}
  else if(d.id==='research'||d.id==='seo'||d.id==='frontend'||d.id==='quality'){wallBoard(d.id==='research'||d.id==='seo'?'chart':'grid');box(g,0,.63,-1.45,2.3,.12,.62,0xc0c9b5);box(g,0,.31,-1.45,.1,.56,.1,0x486873);}
  void shelf;
  positions.set(d.id,{center:new THREE.Vector3(x,0,z),label:new THREE.Vector3(x,1.22,z-2.35)});
 });
 // Gold coordinator at the central aisle. This is a conceptual overseer, not active telemetry.
 const boss=roundBody(scene,0xf2bc43,true);boss.g.position.set(0,0,12.1);boss.g.rotation.y=.35;box(scene,0,.62,11.02,2.4,.18,.72,0xd1c4a0);box(scene,-.85,.29,11.02,.12,.58,.12,0x405c64);box(scene,.85,.29,11.02,.12,.58,.12,0x405c64);box(scene,0,.99,10.96,1.35,.55,.13,0x253641);box(scene,0,.99,11.045,1.18,.40,.025,0x20323d);const coordinatorCue=[-1,0,1].map(n=>box(scene,n*.31,1.0,11.07,.18,.12,.02,0xffd66a,.65));const ringGeo=geom('ring',()=>new THREE.TorusGeometry(.92,.032,5,32));const ring=mesh(scene,ringGeo,0,.095,12.1,1,1,1,0xf9d789,.5);ring.rotation.x=Math.PI/2;
 const corridorRoutes=[
 {color:0x77c8b3,points:[[-13,-5.22],[-13,-3.6],[-6.5,-3.6],[-6.5,-5.22],[-6.5,-3.6],[-13,-3.6],[-13,-5.22]],speed:0.72},
 {color:0xa99ce7,points:[[13,-5.22],[13,-3.25],[6.5,-3.25],[6.5,-5.22],[6.5,-3.25],[13,-3.25],[13,-5.22]],speed:.66},
 {color:0xe798ad,points:[[-13,2.0],[-13,3.3],[-13,3.75],[-6.5,3.75],[-6.5,2.0],[-6.5,3.75],[-13,3.75],[-13,2.0]],speed:.76},
 {color:0x7dc7e7,points:[[13,2.0],[13,3.85],[6.5,3.85],[6.5,2.0],[6.5,3.85],[13,3.85],[13,2.0]],speed:.7}
 ] as const;
 const walkers=corridorRoutes.map((r,i)=>{const a=roundBody(scene,r.color);a.g.scale.setScalar(.78);const points=r.points.map(([x,z])=>new THREE.Vector3(x,0,z));const segments=points.slice(1).map((p,j)=>p.distanceTo(points[j]));const length=segments.reduce((n,x)=>n+x,0);a.g.position.copy(points[0]);return{...a,points,segments,length,speed:r.speed,offset:i*.24*length}});
 function moveWalker(w:typeof walkers[number],t:number){let d=(t*w.speed+w.offset)%w.length;let n=0;while(n<w.segments.length-1&&d>w.segments[n]){d-=w.segments[n];n++}const a=w.points[n],b=w.points[n+1];w.g.position.lerpVectors(a,b,d/w.segments[n]);w.g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);const stride=Math.sin(t*7+w.offset);w.legA.rotation.x=stride*.42;w.legB.rotation.x=-stride*.42;w.arm.rotation.x=-stride*.23;w.g.position.y=.045*Math.abs(stride);}
 // Batch identical geometry/material into native instanced draws. Original mesh hierarchy is
 // retained only as transform source; room picking meshes stay independent.
 const dynamicRoots=new Set<T.Object3D>([...stations.flatMap(st=>[st.robot,...st.cue]),boss.g,ring,...coordinatorCue,...walkers.map(w=>w.g)]);
 const isDynamic=(obj:T.Object3D):boolean=>{let p:T.Object3D|null=obj;while(p){if(dynamicRoots.has(p))return true;p=p.parent}return false};
 const groups=new Map<string,{objects:T.Mesh[];dynamic:boolean}>();
 scene.traverse(obj=>{if(!(obj instanceof THREE.Mesh)||roomFloors.includes(obj)||Array.isArray(obj.material))return;const dynamic=isDynamic(obj);const key=obj.geometry.uuid+'|'+obj.material.uuid+'|'+dynamic;const group=groups.get(key)??{objects:[],dynamic};group.objects.push(obj);groups.set(key,group)});
 scene.updateMatrixWorld(true);
 const batches:{inst:T.InstancedMesh;objects:T.Mesh[];dynamic:boolean}[]=[];
 for(const group of groups.values()){if(group.objects.length<2)continue;const first=group.objects[0];const inst=new THREE.InstancedMesh(first.geometry,first.material,group.objects.length);inst.frustumCulled=false;if(group.dynamic)inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);group.objects.forEach((obj,i)=>{inst.setMatrixAt(i,obj.matrixWorld);obj.visible=false});inst.instanceMatrix.needsUpdate=true;scene.add(inst);batches.push({inst,objects:group.objects,dynamic:group.dynamic})}
 const dynamicBatches=batches.filter(b=>b.dynamic);host.dataset.instancedBatches=String(batches.length);host.dataset.instancedObjects=String(batches.reduce((n,b)=>n+b.objects.length,0));
 const actors=[...stations.map(st=>({id:st.id,root:st.robot,arm:st.arm,eyes:st.eyes,radius:.48})),...walkers.map((w,i)=>({id:'courier-'+i,root:w.g,arm:w.arm,eyes:w.eyes,radius:.39})),{id:'coordinator',root:boss.g,arm:boss.arm,eyes:boss.eyes,radius:.65}];
 const activePoint=new THREE.Vector3();let inspected:string|null=null,pinned=false;const projected=new THREE.Vector3();
 const positionCallout=()=>{const actor=actors.find(a=>a.id===inspected);if(!actor)return;actor.root.getWorldPosition(activePoint);activePoint.y+=actor.radius*3.1;projected.copy(activePoint).project(camera);host.style.setProperty('--actor-x',(projected.x*.5+.5)*viewportW+'px');host.style.setProperty('--actor-y',(-projected.y*.5+.5)*viewportH+'px');};
 const projectActorTargets=()=>{host.dataset.actorTargets=JSON.stringify(actors.map(a=>{a.root.getWorldPosition(activePoint);activePoint.y+=a.radius*1.95;projected.copy(activePoint).project(camera);return [a.id,Math.round((projected.x*.5+.5)*viewportW),Math.round((-projected.y*.5+.5)*viewportH)]}));};
 const renderScene=()=>{scene.updateMatrixWorld(true);for(const batch of dynamicBatches){batch.objects.forEach((obj,i)=>batch.inst.setMatrixAt(i,obj.matrixWorld));batch.inst.instanceMatrix.needsUpdate=true}renderer.render(scene,camera);positionCallout()};
 let selected=departments[0].id,focused=false,running=false,light=false,frame=0,last=0,elapsed=0,raf=0,disposed=false,viewportW=1,viewportH=1;const camTarget=new THREE.Vector3();
 const labelsProject=()=>{for(const [id,p] of positions){const label=labels.get(id);if(!label)continue;const v=p.label.clone().project(camera),visible=v.z>=-1&&v.z<=1&&Math.abs(v.x)<.99&&Math.abs(v.y)<.99&&(!focused||id===selected)&&(viewportW>=900||focused||id===selected);label.style.left=(v.x*.5+.5)*viewportW+'px';label.style.top=(-v.y*.5+.5)*viewportH+'px';label.hidden=!visible;}const badge=host.querySelector<HTMLElement>('.immersive-coordinator-label');if(badge){const v=new THREE.Vector3(0,.15,13.95).project(camera);badge.style.left=(v.x*.5+.5)*viewportW+'px';badge.style.top=(-v.y*.5+.5)*viewportH+'px';badge.hidden=focused||viewportW<640;}}
 const resize=()=>{if(disposed)return;const rect=host.getBoundingClientRect();viewportW=Math.max(1,rect.width);viewportH=Math.max(1,rect.height);renderer.setSize(viewportW,viewportH,false);const aspect=viewportW/viewportH;const target=focused?(positions.get(selected)?.center??new THREE.Vector3()):new THREE.Vector3(0,0,0);camTarget.copy(target);camera.position.copy(target).add(new THREE.Vector3(29,34,32));camera.lookAt(target.x,focused ? .55 : 0,target.z);const halfH=focused?Math.max(4.0,4.0/aspect):Math.max(14.8,18.0/aspect);camera.left=-halfH*aspect;camera.right=halfH*aspect;camera.top=halfH;camera.bottom=-halfH;camera.updateProjectionMatrix();camera.updateMatrixWorld();labelsProject();renderScene();projectActorTargets();}
 const select=(id:string)=>{selected=id;roomBorders.forEach((bs,i)=>{for(const b of bs){const m=b.material as T.MeshStandardMaterial;m.emissiveIntensity=departments[i].id===id?1.15:.06}});resize()}
 const focus=(value:boolean)=>{focused=value;resize()}
 const theme=(value:boolean)=>{light=value;renderer.setClearColor(light?0xcbdadd:0x101923);resize()}
 const animate=(now:number)=>{if(disposed)return;raf=requestAnimationFrame(animate);if(!running||document.hidden){last=now;return}if(now-last<33)return;elapsed+=Math.min(.10,(now-last)/1000);last=now;frame++;
  const t=elapsed;for(const st of stations){const phase=t*1.35+st.offset;st.robot.position.x=-.49+.08*Math.sin(phase*.75);st.robot.position.z=1.43+.06*Math.cos(phase*.85);st.arm.rotation.x=Math.sin(phase*1.65)*.22-.10;st.robot.rotation.y=1.05+.12*Math.sin(phase*.65);const blink=(Math.sin(phase*.48)>.996)?.15:1;st.eyes.forEach(e=>e.scale.y=.085*blink);
   st.cue.forEach((c,j)=>{if(!c.userData.base){c.userData.base={x:c.position.x,y:c.position.y,sx:c.scale.x,sy:c.scale.y};}const a=c.userData.base as {x:number;y:number;sx:number;sy:number};const f=.55+.45*Math.sin(phase*1.5+j*.72);c.position.x=a.x;c.position.y=a.y;c.scale.x=a.sx;c.scale.y=a.sy;
    if(st.signal==='chart'||st.signal==='wave'||st.signal==='candles')c.scale.y=a.sy*(.48+.85*f);
    else if(st.signal==='api'||st.signal==='network'||st.signal==='split'){if(j===st.cue.length-1)c.position.x=a.x+Math.sin(phase*1.4)*.36}
    else if(st.signal==='scan'){if(j===0)c.position.y=1.18+Math.sin(phase)*.18}
    else if(st.signal==='code'||st.signal==='text'||st.signal==='book'||st.signal==='stamp'){c.scale.x=a.sx*(.58+.42*f)}
    else if(st.signal==='check')c.scale.y=a.sy*(.80+.20*f)
    else if(st.signal==='video'||st.signal==='motion'){if(j===st.cue.length-1)c.position.x=a.x+(.50*f)}
    else c.scale.y=a.sy*(.65+.35*f);});
  }
  walkers.forEach(w=>moveWalker(w,t));boss.arm.rotation.x=.24*Math.sin(t*.8);boss.g.position.x=.8*Math.sin(t*.18);boss.g.rotation.y=.35+.16*Math.sin(t*.3);ring.position.x=boss.g.position.x;ring.scale.setScalar(1+.06*Math.sin(t*1.8));coordinatorCue.forEach((c,i)=>c.scale.y=.12*(.65+.35*Math.sin(t*1.8+i)));
  const active=actors.find(a=>a.id===inspected);if(active){active.arm.rotation.z=-.6+.24*Math.sin(t*7);active.eyes.forEach(e=>e.scale.y=.112);}actors.forEach(a=>{if(a!==active){a.arm.rotation.z=0;if(!stations.some(st=>st.robot===a.root))a.eyes.forEach(e=>e.scale.y=.085);}});const renderStart=performance.now();renderScene();host.dataset.renderFrames=String(frame);host.dataset.motionTick=t.toFixed(3);host.dataset.actorReaction=active?JSON.stringify([active.id,Number(active.arm.rotation.z.toFixed(3)),Number(active.eyes[0].scale.y.toFixed(3))]):'';host.dataset.cpuRenderMs=(performance.now()-renderStart).toFixed(2);host.dataset.drawCalls=String(renderer.info.render.calls);host.dataset.triangles=String(renderer.info.render.triangles);host.dataset.walkerPositions=JSON.stringify(walkers.map(w=>[Number(w.g.position.x.toFixed(3)),Number(w.g.position.z.toFixed(3))]));host.dataset.stationSample=JSON.stringify(stations.slice(0,3).map(st=>[Number(st.robot.position.x.toFixed(3)),Number(st.robot.position.z.toFixed(3)),Number(st.arm.rotation.x.toFixed(3))]));
 };
 const ray=new THREE.Raycaster();const pointer=new THREE.Vector2();const rayCenter=new THREE.Vector3();const actorSphere=new THREE.Sphere();const intersection=new THREE.Vector3();
 const pick=(event:MouseEvent|PointerEvent)=>{const rect=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-rect.left)/rect.width*2-1,-((event.clientY-rect.top)/rect.height)*2+1);ray.setFromCamera(pointer,camera);let nearest=Infinity;let id:string|null=null;for(const actor of actors){actor.root.getWorldPosition(rayCenter);rayCenter.y+=actor.radius*1.95;actorSphere.set(rayCenter,actor.radius*1.13);const hit=ray.ray.intersectSphere(actorSphere,intersection);if(hit){const dist=ray.ray.origin.distanceTo(hit);if(dist<nearest){nearest=dist;id=actor.id}}}return id;};
 const inspect=(id:string|null,pin=false)=>{pinned=pin;if(inspected===id)return;inspected=id;host.dataset.inspectedActor=id||'';positionCallout();onInspect(id);};
 const onPointerMove=(event:PointerEvent)=>{if(event.pointerType==='touch')return;const id=pick(event);renderer.domElement.style.cursor=id?'pointer':'crosshair';if(id||!pinned)inspect(id);};const onPointerLeave=()=>{if(!pinned)inspect(null)};
 const onClick=(event:MouseEvent)=>{const actor=pick(event);if(actor){inspect(actor,true);return;}inspect(null);const hit=ray.intersectObjects(roomFloors,false)[0];if(hit?.object.userData.department)callback(String(hit.object.userData.department));};
 renderer.domElement.addEventListener('pointermove',onPointerMove);renderer.domElement.addEventListener('pointerleave',onPointerLeave);renderer.domElement.addEventListener('click',onClick);
 const observer=new ResizeObserver(resize);observer.observe(host);resize();select(selected);host.dataset.scene='three';host.dataset.specialists=String(stations.length);host.dataset.departments=String(roomFloors.length);host.dataset.renderer=renderer.getContext().constructor.name;host.dataset.walkers=String(walkers.length);raf=requestAnimationFrame(animate);
 return {inspect(id){inspect(id,true)},select,motion(value){running=value;last=performance.now();host.dataset.activeMotion=value?'running':'paused';if(!value){renderScene();projectActorTargets();}},focus,theme,dispose(){disposed=true;cancelAnimationFrame(raf);observer.disconnect();renderer.domElement.removeEventListener('click',onClick);renderer.domElement.removeEventListener('pointermove',onPointerMove);renderer.domElement.removeEventListener('pointerleave',onPointerLeave);batches.forEach(b=>b.inst.dispose());geometryPool.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();}};
}
export default function CompanyImmersiveFloor({departments,selected,onSelect,lang,motion,theme}:Props){
 const host=useRef<HTMLDivElement>(null),labels=useRef(new Map<string,HTMLButtonElement>()),runtime=useRef<Runtime|null>(null),onSelectRef=useRef(onSelect);
 const [status,setStatus]=useState<'loading'|'ready'|'fallback'>('loading'),[focused,setFocused]=useState(false),[inspected,setInspected]=useState<string|null>(null);
 const latest=useRef({selected,motion,theme,focused});latest.current={selected,motion,theme,focused};onSelectRef.current=onSelect;
 useEffect(()=>{let canceled=false;setFocused(window.matchMedia('(max-width:640px)').matches);(async()=>{try{const THREE=await import('three');if(canceled||!host.current)return;runtime.current=construct(THREE,host.current,departments,labels.current,id=>onSelectRef.current(id),setInspected);const v=latest.current;runtime.current.select(v.selected);runtime.current.focus(v.focused);runtime.current.theme(v.theme==='light');runtime.current.motion(v.motion==='running');setStatus('ready')}catch(error){if(!canceled){console.warn('3D office unavailable; semantic room selection retained',error);setStatus('fallback')}}})();return()=>{canceled=true;runtime.current?.dispose();runtime.current=null}},[departments]);
 useEffect(()=>runtime.current?.select(selected),[selected]);useEffect(()=>runtime.current?.motion(motion==='running'),[motion]);useEffect(()=>runtime.current?.focus(focused),[focused]);useEffect(()=>runtime.current?.theme(theme==='light'),[theme]);
 const tr=(en:string,fa:string)=>lang==='fa'?fa:en;
 const actorList:Actor[]=[...departments.flatMap(d=>specialistsFor(d.id).map((r,i)=>({...r,id:d.id+'-'+i,department:d.id}))),...[
  ['Evidence courier','پیک شواهد','Carry a public evidence reference between workstations.','ارجاع شواهد عمومی را میان ایستگاه‌ها جابه‌جا می‌کند.'],
  ['Handoff courier','پیک تحویل','Illustrate a structured handoff between specialist roles.','تحویل ساختاریافته میان نقش‌های تخصصی را نمایش می‌دهد.'],
  ['Review courier','پیک بازبینی','Illustrate delivery of a review checklist to a neighboring department.','تحویل چک‌لیست بازبینی به بخش مجاور را نمایش می‌دهد.'],
  ['Release courier','پیک انتشار','Illustrate a verified release receipt moving through the office.','جابه‌جایی رسید انتشار احرازشده در دفتر را نمایش می‌دهد.'],
 ].map(([en,fa,taskEn,taskFa],i)=>({id:'courier-'+i,en,fa,taskEn,taskFa})),{id:'coordinator',en:'Gold coordinator',fa:'هماهنگ‌کننده طلایی',taskEn:'Illustrate task planning, specialist routing and verification before delivery.',taskFa:'برنامه‌ریزی وظیفه، هدایت متخصصان و احراز پیش از تحویل را نمایش می‌دهد.'}];
 const active=actorList.find(a=>a.id===inspected);const inspectRole=(id:string)=>{const a=actorList.find(a=>a.id===id);if(a?.department&&a.department!==selected){onSelect(a.department);runtime.current?.select(a.department);}if(a&&!a.department&&focused){setFocused(false);runtime.current?.focus(false);}setInspected(id||null);runtime.current?.inspect(id||null);};
 return <section className="immersive-office" onKeyDown={e=>{if(e.key==='Escape'){setInspected(null);runtime.current?.inspect(null)}}} aria-label={tr('Illustrative 3D operations office','دفتر عملیات سه‌بعدی نمایشی')} data-scene-state={status}>
 <div className="immersive-toolbar"><label className="immersive-dept-control"><span>{tr('Choose department','انتخاب بخش')}</span><select value={selected} onChange={event=>onSelect(event.target.value)}>{departments.map(d=><option key={d.id} value={d.id}>{d.code} · {tr(d.en,d.fa)}</option>)}</select></label><button type="button" className="office-button" aria-pressed={focused} onClick={()=>setFocused(x=>!x)}>{focused?tr('Full floor','کل طبقه'):tr('Inspect room','نمای نزدیک')}</button><label className="immersive-role-control"><span>{tr('Inspect specialist','بررسی متخصص')}</span><select aria-label={tr('Inspect specialist','بررسی متخصص')} value={inspected||''} onChange={event=>inspectRole(event.target.value)}><option value="">{tr('Choose or hover a robot','انتخاب یا اشاره به ربات')}</option>{departments.map(d=><optgroup key={d.id} label={tr(d.en,d.fa)}>{actorList.filter(a=>a.department===d.id).map(a=><option key={a.id} value={a.id}>{tr(a.en,a.fa)}</option>)}</optgroup>)}<optgroup label={tr('Coordination','هماهنگی')}>{actorList.filter(a=>!a.department).map(a=><option key={a.id} value={a.id}>{tr(a.en,a.fa)}</option>)}</optgroup></select></label></div>
 <div className="immersive-scene" ref={host}><div className="immersive-hud"><span className="scene-dot"/>{tr('Illustrative scene','صحنه نمایشی')}<span>15 / 45</span></div><span className="immersive-coordinator-label" aria-hidden="true">{tr('Gold coordinator','هماهنگ‌کننده طلایی')}</span><div className="immersive-labels">{departments.map(d=><button key={d.id} ref={el=>{if(el)labels.current.set(d.id,el);else labels.current.delete(d.id)}} type="button" className={'immersive-room-label '+d.color} data-room={d.id} aria-pressed={selected===d.id} onClick={()=>onSelect(d.id)}>{d.code}<span>{tr(d.en,d.fa)}</span></button>)}</div>{active&&<aside className="immersive-actor-callout" role="status" data-actor={active.id}><small>{tr('Illustrative responsibility','مسئولیت نمایشی')}</small><strong>{tr(active.en,active.fa)}</strong><span>{tr(active.taskEn,active.taskFa)}</span></aside>}{status==='loading'&&<div className="immersive-state" role="status">{tr('Preparing miniature office…','در حال آماده‌سازی دفتر مینیاتوری…')}</div>}{status==='fallback'&&<div className="immersive-state" role="status">{tr('3D rendering unavailable on this device. Choose a department above to inspect roles and public evidence.','رندر سه‌بعدی در این دستگاه در دسترس نیست؛ از انتخابگر بالا نقش‌ها و شواهد عمومی را مرور کن.')}</div>}</div><p className="immersive-caption">{tr('45 original desk specialists, 4 conceptual corridor couriers and one gold coordinator. Animation illustrates responsibilities, not live operations.','۴۵ متخصص میزکار اصیل، ۴ پیک مفهومی راهرو و یک هماهنگ‌کننده طلایی. موشن مسئولیت‌ها را نشان می‌دهد، نه عملیات زنده.')}</p>
 </section>
}

