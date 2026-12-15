import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {baseShape,sectors,COLORS} from './animals.js';
const PI=Math.PI,clamp=T.MathUtils.clamp;
const material=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.8,...extra});
function add(parent,geometry,mat,x=0,y=0,z=0){const m=new T.Mesh(geometry,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(parent,w,h,d,color,x=0,y=0,z=0,r=.05){return add(parent,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),typeof color==='string'?material(color):color,x,y,z);}
function tube(parent,points,r,color){return add(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),20,r,7,false),material(color));}
function disposeGroup(group){for(const child of [...group.children]){group.remove(child);child.traverse(o=>{if(o.isMesh||o.isLine){o.geometry?.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material])m?.dispose();}});}}
function leaf(parent,color,x,y,z,scale=1){const shape=new T.Shape();shape.moveTo(0,0);shape.bezierCurveTo(-.6,.4,-.4,1.2,0,1.5);shape.bezierCurveTo(.5,1.0,.5,.4,0,0);const obj=add(parent,new T.ExtrudeGeometry(shape,{depth:.025,bevelEnabled:false,curveSegments:12}),material(color,{side:T.DoubleSide}),x,y,z);obj.scale.setScalar(scale);return obj;}
function flower(parent,color,x,y,z,scale=.4){const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);for(let i=0;i<5;i++){const l=leaf(g,color,0,0,0,.6);l.rotation.z=i*PI*2/5;}add(g,new T.SphereGeometry(.13,14,10),material('#e2bf69'),0,0,.07);return g;}
function line(parent,points,color='#698f77',dashed=false){const g=new T.BufferGeometry().setFromPoints(points.map(p=>new T.Vector3(...p)));const l=new T.Line(g,dashed?new T.LineDashedMaterial({color,dashSize:.065,gapSize:.04}):new T.LineBasicMaterial({color}));if(dashed)l.computeLineDistances();parent.add(l);return l;}
function paperMesh(shape,color){return new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.018,bevelEnabled:false,curveSegments:12}),material(color,{side:T.DoubleSide}));}
export class PaperScene{
 constructor(host,{onFrame,reduced=false}={}){
  this.host=host;this.onFrame=onFrame;this.reduced=reduced;this.fold=0;this.cut=false;this.jobs=[];this.view='front';this.yaw=0;this.pitch=0;this.zoom=1;this.spread=false;this.mode='lesson';this.dragging=false;this.dirty=true;this.settled=0;
  this.renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.3));this.renderer.setClearColor('#edf1e7');this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFShadowMap;this.renderer.shadowMap.autoUpdate=false;this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=.97;host.append(this.renderer.domElement);
  this.renderer.domElement.setAttribute('aria-label','满满的可转动3D剪纸观察台');this.renderer.domElement.setAttribute('role','img');
  this.scene=new T.Scene();this.scene.fog=new T.Fog('#edf1e7',18,40);this.camera=new T.PerspectiveCamera(35,1,.1,60);this.target=new T.Vector3(0,1.9,0);
  this.scene.add(new T.HemisphereLight('#fff9e9','#a8b5a2',2.0));const light=new T.DirectionalLight('#fff5df',2.8);light.position.set(-3.5,7,6);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-6,right:6,top:6,bottom:-5});light.shadow.normalBias=.018;light.shadow.bias=-.0003;this.scene.add(light);const fill=new T.DirectionalLight('#e6e8ff',.9);fill.position.set(4,4,-2);this.scene.add(fill);
  this.room=new T.Group();this.scene.add(this.room);this.buildRoom();this.paper=new T.Group();this.scene.add(this.paper);this.paper.position.set(0,2.1,.6);this.garden=new T.Group();this.scene.add(this.garden);this.garden.visible=false;this.scraps=new T.Group();this.scene.add(this.scraps);
  this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(host);this.resize();this.bind();this.animate=this.animate.bind(this);requestAnimationFrame(this.animate);
 }
 buildRoom(){
  const r=this.room;const floor=add(r,new T.PlaneGeometry(100,100),material('#e7eadf'),0,-.5,0);floor.rotation.x=-PI/2;
  box(r,10.2,.4,6.6,'#d4c3a9',0,-.18,-.1,.12);box(r,10.15,.05,6.55,'#f4e4ca',0,.04,-.1,.02);
  box(r,8.1,4.9,.16,'#d7e1d2',0,2.47,-2.95,.07);box(r,8.2,.15,.35,'#bdcbb7',0,.07,-2.86);
  // Layered paper mountains in the background make near and far visible.
  for(let i=0;i<3;i++){const shape=new T.Shape();shape.moveTo(-3.9,0);shape.lineTo(-3.9,1.2);shape.quadraticCurveTo(-2.5,2.2,-1,1.2);shape.quadraticCurveTo(.2,.3,1.7,1.4);shape.quadraticCurveTo(3,2.1,3.9,1);shape.lineTo(3.9,0);shape.closePath();add(r,new T.ExtrudeGeometry(shape,{depth:.025,bevelEnabled:false}),material(['#bfceb9','#a9bfa6','#95af98'][i]),0,.1,-2.78+i*.11).scale.y=1-i*.12;}
  const sun=add(r,new T.CylinderGeometry(.46,.46,.06,40),material('#f0d698'),2.1,3.57,-2.73);sun.rotation.x=PI/2;
  // Work mat, with one thin stitched outline instead of many separate meshes.
  box(r,5.5,.075,4.15,'#bdcfc2',0,.12,.2,.03);box(r,5.32,.013,3.96,'#d7e4d6',0,.167,.2,.006);
  line(r,[[-2.5,.181,-1.63],[2.5,.181,-1.63],[2.5,.181,2.03],[-2.5,.181,2.03],[-2.5,.181,-1.63]],'#a6bdab',true);
  for(let i=0;i<4;i++){const p=box(r,1.42,.035,1.55,['#c9b8d6','#e8bc9b','#d2dfc1','#e5d49f'][i],-3.65,.12+i*.045,.7,.009);p.rotation.y=-.2+i*.06;}
  // Child-sized round-handle scissors as a tabletop object.
  const scissors=new T.Group();r.add(scissors);scissors.position.set(3.5,.18,.7);scissors.rotation.x=-PI/2;scissors.rotation.z=.28;
  for(const x of [-.24,.24]){const ring=add(scissors,new T.TorusGeometry(.21,.065,10,28),material('#cc8f78'),x,-.45,.015);ring.scale.y=1.2;const blade=box(scissors,.095,1.08,.03,material('#c8ccca',{metalness:.45,roughness:.4}),x*.65,.19,0,.012);blade.rotation.z=x<0?-.25:.25;}
  add(scissors,new T.SphereGeometry(.075,12,8),material('#8e9b8e'),0,0,.035);
  const pot=add(r,new T.CylinderGeometry(.35,.25,.5,24),material('#e6c6a5'),-3.25,.31,-1.65);for(let i=0;i<4;i++){const l=leaf(r,['#89ac91','#9ebc99'][i%2],-3.25,.55,-1.65,.55);l.rotation.z=-.6+i*.4;l.rotation.y=i*.8;}
  box(r,1.3,.17,.7,'#cfb8d7',3.25,.12,-1.65,.05);box(r,1.38,.04,.77,'#e2d1e6',3.25,.24,-1.65,.015);
  // Small paper flowers, leaving the centre clear for the child's work.
  for(let i=0;i<3;i++)flower(r,['#dc9e8b','#ddbc70','#b59ac7'][i],-2.6+i*.28,.45,-2.5,.22);
 }
 setLesson(lesson,color,fold=0,cut=false){this.mode='lesson';this.garden.visible=false;this.paper.visible=true;this.lesson=lesson;this.color=color;this.cut=cut;this.fold=fold;this.spread=false;this.zoom=1;this.buildPaper();this.dirty=true;}
 buildPaper(){
  disposeGroup(this.paper);this.pieces=[];const l=this.lesson;const shape=baseShape(l,this.cut);sectors(l).forEach((sector,i)=>{
   const x=new T.Group(),y=new T.Group(),d=new T.Group();this.paper.add(x);x.add(y);y.add(d);const mesh=paperMesh(shape,this.color);mesh.castShadow=true;mesh.receiveShadow=true;d.add(mesh);this.pieces.push({x,y,d,sector,index:i,mesh});
  });
  this.foldLines=new T.Group();this.paper.add(this.foldLines);
  if(!this.cut){line(this.foldLines,[[0,-1.8,.029],[0,1.8,.029]],'#719b82',true);if(l.layers>2)line(this.foldLines,[[-1.8,0,.031],[1.8,0,.031]],'#719b82',true);}
  this.retained=new T.Group();this.paper.add(this.retained);if(this.cut){const z=.018*l.layers+.02;
   if(l.layers===2){const pts=baseShape(l,true).getPoints(1);const p0=pts[0],pn=pts[pts.length-2];line(this.retained,[[0,p0.y,z],[0,pn.y,z]],'#678e70');}
  }
  this.positionPieces();
 }
 positionPieces(){
  const n=this.lesson.layers===2?1:this.lesson.layers===4?2:3;
  const f1=clamp(this.fold*n,0,1),f2=clamp(this.fold*n-1,0,1),f3=clamp(this.fold*n-2,0,1);
  this.pieces.forEach(p=>{
   p.x.rotation.y=p.sector.x?PI*(1-f1):0;p.y.rotation.x=p.sector.y?PI*(1-f2):0;p.d.quaternion.setFromAxisAngle(new T.Vector3(1,1,0).normalize(),p.sector.d?PI*(1-f3):0);
   p.mesh.position.z=p.index*(this.spread?.085:.023)*Math.min(1,this.fold*3);
  });
  const cx=this.lesson.layers===8?1.2:.9,cy=this.lesson.layers===2?0:this.lesson.layers===8?.6:.9;
  this.paper.position.set(-cx*f1,2.12-cy*(this.lesson.layers===8?f3:f2),.6);
  this.foldLines.visible=!this.cut&&this.fold<.02;this.retained.visible=this.cut&&this.fold>.95;
 }
 setFold(f){this.fold=clamp(f,0,1);this.positionPieces();this.dirty=true;}
 cutPaper(){this.cut=true;this.buildPaper();this.dirty=true;}
 async finishCut(){this.cutPaper();{disposeGroup(this.scraps);for(let i=0;i<7;i++){const shape=new T.Shape();shape.moveTo(0,0);shape.lineTo(.12+((i*17)%20)/100,0);shape.lineTo(.05,.23);shape.closePath();const m=paperMesh(shape,this.color);this.scraps.add(m);m.position.set(-.8+(i%3)*.7,2.1+(i%2)*.7,.8);m.userData.start=m.position.clone();}}
  await this.tween(this.reduced?1:600,t=>{this.scraps.children.forEach((m,i)=>{m.position.y=m.userData.start.y-t*2.2;m.position.x=m.userData.start.x+Math.sin(i)*t*.5;m.rotation.z=t*(i-3);m.scale.setScalar(1-t*.6);});});disposeGroup(this.scraps);
 }
 setWings(angle){for(const p of this.pieces)p.x.rotation.y=p.sector.x?Math.PI+angle:-angle;this.dirty=true;}
 setColor(color){this.color=color;for(const p of this.pieces)p.mesh.material.color.set(color);this.dirty=true;}
 setView(view){this.view=view;this.yaw=0;this.pitch=0;this.dirty=true;this.settled=0;}
 setSpread(value){this.spread=value;this.positionPieces();this.dirty=true;}
 async foldTo(target){const from=this.fold;await this.tween(this.reduced?1:1400,t=>this.setFold(from+(target-from)*t));}
 tween(ms,step){return new Promise(resolve=>this.jobs.push({start:performance.now(),ms,step,resolve}));}
 project(point){const v=new T.Vector3(point.x,point.y,.018*this.lesson.layers+.07);this.paper.localToWorld(v);v.project(this.camera);return {x:(v.x+1)*this.host.clientWidth/2,y:(1-v.y)*this.host.clientHeight/2};}
 paperInGarden(lesson,color,x,y,z,scale,rotation=0){const g=new T.Group();for(const sector of sectors(lesson)){const m=paperMesh(baseShape(lesson,true),color);if(sector.x)m.scale.x=-1;if(sector.y)m.scale.y=-1;if(sector.d){const swap=new T.Matrix4().set(0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1);m.geometry.applyMatrix4(swap);}m.castShadow=true;g.add(m);}this.garden.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);g.rotation.z=rotation;return g;}
 showGarden(lessons,saved){
  this.mode='garden';this.paper.visible=false;this.garden.visible=true;disposeGroup(this.garden);this.yaw=-.12;this.pitch=0;this.view='front';this.zoom=1;this.settled=0;
  const base=box(this.garden,5.2,.14,3.25,'#afc4a4',0,.3,.4,.06);box(this.garden,4.95,.025,3.0,'#d4dfbc',0,.385,.4,.01);
  const positions=[[-1.65,1.08,1.05,.28,-.12],[-1.45,1.72,-.55,.34,.1],[.6,2.12,.65,.38,-.16],[1.7,1.4,-.8,.3,.1],[0,1.16,-.8,.38,0],[1.7,2.48,-.7,.31,.12]];
  for(let i=0;i<lessons.length;i++){
   const pos=positions[i];if(saved.complete.includes(i)){
    const color=COLORS[saved.colors[i]??lessons[i].color];const item=this.paperInGarden(lessons[i],color,...pos);if(i===2)item.userData.butterfly=true;
    tube(this.garden,[[pos[0],.4,pos[2]],[pos[0],pos[1]-.3,pos[2]]],.022,'#7d9c75');
   }else{const bud=add(this.garden,new T.SphereGeometry(.11,14,10),material('#c7d1b7'),pos[0],.55,pos[2]);bud.scale.y=1.5;}
  }
  // Folded house, with real front and side planes.
  box(this.garden,1.05,.88,.75,'#f1d7ab',0,.83,-.9,.025);const roof=box(this.garden,1.29,.1,.64,'#d59a80',-.24,1.42,-.9,.015);roof.rotation.z=.45;const roof2=box(this.garden,1.29,.1,.64,'#e3b29a',.24,1.42,-.9,.015);roof2.rotation.z=-.45;box(this.garden,.29,.48,.018,'#a1b6a0',0,.63,-.51,.005);
  for(const x of [-2.25,2.25]){leaf(this.garden,'#8fae83',x,.38,-.7,.55);leaf(this.garden,'#adc19a',x,.38,-.6,.4).rotation.z=.5;}
  this.dirty=true;
 }
 resize(){const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.dirty=true;this.settled=0;}
 bind(){let start=null;const c=this.renderer.domElement;c.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY,yaw:this.yaw,pitch:this.pitch};c.setPointerCapture(e.pointerId);this.dragging=true;});c.addEventListener('pointermove',e=>{if(!start)return;this.yaw=clamp(start.yaw+(e.clientX-start.x)*.005,-1.05,1.05);this.pitch=clamp(start.pitch+(e.clientY-start.y)*.003,-.15,.55);this.dirty=true;this.settled=0;});c.addEventListener('pointerup',()=>{start=null;this.dragging=false;});c.addEventListener('pointercancel',()=>{start=null;this.dragging=false;});}
 animate(now){
  requestAnimationFrame(this.animate);if(document.hidden||this.host.offsetParent===null)return;
  this.beforeFrame?.(now);const active=this.jobs.length>0;this.jobs=this.jobs.filter(j=>{const t=clamp((now-j.start)/j.ms,0,1);j.step(t*t*(3-2*t));if(t===1){j.resolve();return false;}return true;});
  const baseYaw=this.view==='side'?.62:this.view==='top'?.12:0;const elev=this.view==='top'?.54:this.mode==='garden'?.25:.14;
  const distance=this.mode==='garden'?9.4:9.2;const mobile=this.host.clientWidth<480;const dist=distance*(mobile?1.13:1);const target=this.mode==='garden'?new T.Vector3(0,1.4,.2):this.target;
  const desired=new T.Vector3(target.x+Math.sin(baseYaw+this.yaw)*Math.cos(elev+this.pitch)*dist,target.y+Math.sin(elev+this.pitch)*dist,target.z+Math.cos(baseYaw+this.yaw)*Math.cos(elev+this.pitch)*dist);
  this.camera.position.lerp(desired,this.reduced?1:.2);this.camera.lookAt(target);this.camera.updateMatrixWorld();
  if((this.dirty||active||this.settled<22||this.autoMotion)&&now-(this.last||0)>(active?30:this.autoMotion?100:60)){
   this.last=now;if(this.dirty||active||this.settled<2)this.renderer.shadowMap.needsUpdate=true;this.renderer.render(this.scene,this.camera);this.onFrame?.();this.dirty=false;this.settled++;
  }
 }
 screenshot(){this.renderer.render(this.scene,this.camera);return this.renderer.domElement.toDataURL('image/png');}
}
