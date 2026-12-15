import * as T from 'three';
import {PaperScene} from './paper-scene.js';
import {ANIMALS,COLORS,LOCATIONS,splitAnimal,baseShape,decorations} from './animals.js';
const PI=Math.PI;
const mat=(c)=>new T.MeshStandardMaterial({color:c,roughness:.85,side:T.DoubleSide});
function add(parent,geo,material,x=0,y=0,z=0){const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(g,w,h,d,c,x=0,y=0,z=0){return add(g,new T.BoxGeometry(w,h,d),mat(c),x,y,z);}
function meshPaper(shape,c){return new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.025,bevelEnabled:false,curveSegments:12}),mat(c));}
function line(g,pts,c,dashed=false){const m=dashed?new T.LineDashedMaterial({color:c,dashSize:.08,gapSize:.05}):new T.LineBasicMaterial({color:c});const l=new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p=>new T.Vector3(...p))),m);if(dashed)l.computeLineDistances();g.add(l);return l;}
function clean(g){for(const o of [...g.children]){g.remove(o);o.traverse(m=>{m.geometry?.dispose();(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x?.dispose());});}}
function ellipse(g,rx,ry,c,x,y,z){const s=new T.Shape();s.absellipse(0,0,rx,ry,0,PI*2,false,0);return add(g,new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false,curveSegments:24}),mat(c),x,y,z);}
function tree(g,x,z,h,c){const t=new T.Group();t.position.set(x,.2,z);g.add(t);box(t,.15,h*.7,.14,'#a09175',0,h*.32,0);const crown=new T.Shape();crown.moveTo(0,h);crown.bezierCurveTo(-h*.55,h*.78,-h*.45,h*.3,-h*.14,h*.3);crown.lineTo(h*.14,h*.3);crown.bezierCurveTo(h*.5,h*.35,h*.45,h*.86,0,h);add(t,new T.ExtrudeGeometry(crown,{depth:.1,bevelEnabled:false,curveSegments:15}),mat(c),0,0,-.035);line(t,[[0,h*.38,.08],[0,h*.87,.08]],'#d5d7b8');return t;}
export class AnimalScene extends PaperScene{
 constructor(host,opts){super(host,opts);this.textures=new Map();this.forest=new T.Group();this.scene.add(this.forest);this.forest.visible=false;this.lanterns=[];this.residents=[];this.standing=0;this.renderer.setClearColor('#e9e3ee');this.scene.fog.color.set('#e9e3ee');this.target.set(0,1.95,.1);}
 async prepare(){await Promise.all(ANIMALS.map(async a=>{const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -2.2 2 4.4"><g transform="scale(1 -1)">${decorations(a)}</g></svg>`);await image.decode();const c=document.createElement('canvas');c.width=512;c.height=1024;c.getContext('2d').drawImage(image,0,0,512,1024);const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;this.textures.set(a.id,texture);}));}
 setLesson(a,c,f=0,cut=false){this.room.visible=true;this.forest.visible=false;this.autoMotion=false;this.beforeFrame=null;this.standing=0;super.setLesson(a,c,f,cut);}
 createHalf(a,c,sector,index){const x=new T.Group(),y=new T.Group(),d=new T.Group();x.add(y);y.add(d);const parts=splitAnimal(a),body=meshPaper(parts.body,c);body.castShadow=true;body.receiveShadow=true;d.add(body);const foot=new T.Group();foot.position.y=a.footY;d.add(foot);const flap=meshPaper(parts.foot,c);flap.castShadow=true;flap.receiveShadow=true;foot.add(flap);
  line(d,[[0,a.footY,sector.x?-.014:.033],[a.id==='turtle'?.74:.64,a.footY,sector.x?-.014:.033]],'#617f6a',true);
  const face=add(d,new T.PlaneGeometry(2,4.4),new T.MeshBasicMaterial({map:this.textures.get(a.id),transparent:true,side:T.DoubleSide,depthWrite:false,alphaTest:.01}),1,0,sector.x?-.012:.037);face.castShadow=false;
  return {x,y,d,sector,index,mesh:body,foot};
 }
 buildPaper(){if(!this.cut){super.buildPaper();return;}clean(this.paper);this.pieces=[];for(let i=0;i<2;i++){const p=this.createHalf(this.lesson,this.color,{x:!!i,y:false,d:false},i);this.paper.add(p.x);this.pieces.push(p);}this.foldLines=new T.Group();this.paper.add(this.foldLines);this.retained=new T.Group();this.paper.add(this.retained);this.positionPieces();}
 positionPieces(){super.positionPieces();for(const p of this.pieces){if(p.foot){p.foot.rotation.x=(p.sector.x?-1:1)*this.standing*PI/2;p.mesh.position.z=0;p.x.rotation.y=(p.sector.x?PI:0)+(p.sector.x?1:-1)*this.standing*.13+(p.sector.x?-PI*this.fold:0);}}
  if(this.standing>0)this.paper.position.y=2.12-this.standing*.69;
 }
 splitFeet(){for(const p of this.pieces)if(p.foot)p.foot.position.x=p.sector.x?0:.012;this.dirty=true;}
 setStand(value){this.standing=value;this.positionPieces();this.dirty=true;this.settled=0;}
 async standTo(value){const from=this.standing;await this.tween(this.reduced?1:1250,t=>this.setStand(from+(value-from)*t));}
 createResident(a,c){const group=new T.Group();for(let i=0;i<2;i++){const p=this.createHalf(a,c,{x:!!i,y:false,d:false},i);p.x.rotation.y=(i?PI:0)+(i?1:-1)*.13;p.foot.rotation.x=(i?-1:1)*PI/2;group.add(p.x);}return group;}
 buildForest(){
  clean(this.forest);this.lanterns=[];this.residents=[];const f=this.forest;
  box(f,8,.24,6.5,'#b3bda1',0,.03,-.3);box(f,7.9,.03,6.4,'#cdd5bb',0,.165,-.3);
  const back=new T.Shape();back.moveTo(-4,0);back.lineTo(-4,2.9);back.quadraticCurveTo(-1.5,3.8,0,2.8);back.quadraticCurveTo(2,4,4,3.2);back.lineTo(4,0);back.closePath();add(f,new T.ExtrudeGeometry(back,{depth:.05,bevelEnabled:false}),mat('#b6afc7'),0,.15,-3.35);
  for(const [x,z,h,c] of [[-3,-2.8,3.5,'#728e84'],[-1.5,-3,2.5,'#a1b1a2'],[3,-2.8,3.6,'#829b8c'],[3.45,-1.3,2.5,'#b1bfa2'],[-3.5,-.5,2.3,'#a3b89b'],[1.6,-3,2.8,'#99aaa2']])tree(f,x,z,h,c);
  // Paper moon, creek, bridge, and the low stage are separate 3D pieces.
  const moon=ellipse(f,.35,.35,'#f4e2af',2.45,3.45,-3.2);const river=new T.Shape();river.moveTo(-2.65,-3.3);river.bezierCurveTo(-.5,-2.3,-1.8,-1.4,-.85,-.9);river.bezierCurveTo(-.2,-.3,-.4,1.6,.7,2.9);river.lineTo(1.3,2.9);river.bezierCurveTo(.1,1.6,.55,-.2,-.35,-1.2);river.bezierCurveTo(-1.5,-1.8,.1,-2.6,-2.05,-3.3);river.closePath();const creek=meshPaper(river,'#9fbdc5');creek.rotation.x=-PI/2;creek.position.y=.205;f.add(creek);
  for(let i=0;i<7;i++)box(f,.17,.08,1.05,'#cbb492',-1.85+i*.17,.4,-.55);for(const z of [-1.1,0])line(f,[[-1.93,.79,z],[-1.34,.9,z],[-.75,.79,z]],'#aa957c');
  const pond=ellipse(f,.95,.7,'#91b6bc',2.4,.22,-.45);pond.rotation.x=-PI/2;const lily=ellipse(f,.18,.13,'#b1c29c',2.1,.28,-.2);lily.rotation.x=-PI/2;
  box(f,1.65,.17,1.05,'#c6b190',.2,.22,-1.9);box(f,1.6,.02,1,'#ead5ac',.2,.315,-1.9);
  box(f,1.2,.1,.4,'#b29a7d',-2.5,1.7,-2.1);box(f,.13,1.6,.12,'#94896d',-2.9,.95,-2.2);
  // Raised paper mushrooms and layered flowers.
  for(let i=0;i<4;i++){const x=1.3+i*.33,z=1.6+(i%2)*.35;box(f,.09,.28,.08,'#e3d6b6',x,.35,z);const cap=ellipse(f,.21,.12,['#c79587','#c4aac8'][i%2],x,.53,z);for(let j=0;j<3;j++)ellipse(f,.022,.022,'#fff2d8',x-.1+j*.09,.55,z+.045);}
  for(let i=0;i<7;i++){const x=-2.8+(i%4)*.43,z=.9+Math.floor(i/4)*.5;box(f,.023,.23,.024,'#849f7b',x,.31,z);for(let j=0;j<5;j++)ellipse(f,.05,.095,['#d6acc4','#e0c582'][i%2],x+Math.cos(j*1.256)*.07,.45+Math.sin(j*1.256)*.07,z);}
  line(f,[[-3.2,3.25,-2.2],[-1.5,2.7,-2.1],[.2,2.65,-1.9],[1.9,3.0,-2],[3.1,3.35,-2.4]],'#aaa087');for(let i=0;i<9;i++){const x=-3.1+i*.76,y=2.65+Math.pow((i-4)/5,2);const m=add(f,new T.SphereGeometry(.065,12,8),new T.MeshStandardMaterial({color:'#f5d991',emissive:'#f8bd62',emissiveIntensity:.35,roughness:.45}),x,y,-2.05);this.lanterns.push(m);}
  // Soft star cut-outs on the storybook sky.
  for(let i=0;i<8;i++){const x=-3.1+i*.83,y=3+(i%3)*.24;const s=new T.Shape();for(let j=0;j<8;j++){const a=j*PI/4,r=j%2?.018:.055;j?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r);}s.closePath();add(f,new T.ShapeGeometry(s),mat('#efe4c4'),x,y,-3.25);}
 }
 showForest(completed,colors,pending=null){
  this.mode='garden';this.room.visible=false;this.paper.visible=false;this.garden.visible=false;this.forest.visible=true;this.buildForest();this.yaw=-.08;this.pitch=0;this.view='front';this.settled=0;
  for(const i of completed){const a=ANIMALS[i],loc=LOCATIONS[a.location],g=this.createResident(a,COLORS[colors[i]??a.color]);const scale=i===2?.34:.38;g.scale.setScalar(scale);g.position.set(loc.x,loc.y+1.2*scale,loc.z);this.forest.add(g);this.residents.push(g);}
  if(pending!==null&&!completed.includes(pending)){const a=ANIMALS[pending],g=this.createResident(a,COLORS[colors[pending]??a.color]);g.position.set(0,.8,1.95);g.scale.setScalar(.4);this.forest.add(g);this.residents.push(g);}
  this.beforeFrame=now=>{for(const [i,m] of this.lanterns.entries())m.material.emissiveIntensity=.12+completed.length*.07+Math.sin(now*.0014+i)*.06;if(completed.length===6&&!this.reduced)this.residents.forEach((g,i)=>g.rotation.z=Math.sin(now*.0015+i)*.028);};this.autoMotion=true;this.dirty=true;
 }
 projectWorld(location){const v=new T.Vector3(location.x,location.y+.25,location.z);v.project(this.camera);return{x:(v.x+1)*this.host.clientWidth/2,y:(1-v.y)*this.host.clientHeight/2};}
 screenshot(){this.renderer.render(this.scene,this.camera);return this.renderer.domElement.toDataURL('image/png');}
}
