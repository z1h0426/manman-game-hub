import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const PI=Math.PI, clamp=THREE.MathUtils.clamp;
const mat=(color, extras={})=>new THREE.MeshStandardMaterial({color,roughness:.48,...extras});
const gold=()=>mat('#d6ae69',{metalness:.75,roughness:.24});
const rounded=(w,h,d,r=.08)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/3,h/3,d/3));
function mesh(geo,material,parent,x=0,y=0,z=0){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(parent,w,h,d,color,x,y,z,r=.08){return mesh(rounded(w,h,d,r),typeof color==='string'?mat(color):color,parent,x,y,z);}
function ball(parent,color,x,y,z,sx,sy,sz){const m=mesh(new THREE.SphereGeometry(1,28,20),typeof color==='string'?mat(color):color,parent,x,y,z);m.scale.set(sx,sy,sz);return m;}
function tube(parent,points,r,color){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),36,r,10,false),typeof color==='string'?mat(color):color,parent);}
function starGeometry(r=.35,depth=.08){const s=new THREE.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,rr=i%2?r*.43:r;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();return new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.018});}
function canvasTexture(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
async function svgTexture(svg){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();return canvasTexture(800,1120,(ctx,w,h)=>ctx.drawImage(im,0,0,w,h));}
function label(parent,text,w,h,x,y,z,color='#725b74',bg='#f8efdf'){
 const t=canvasTexture(768,192,(ctx,cw,ch)=>{ctx.fillStyle=bg;ctx.fillRect(0,0,cw,ch);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='500 52px "PingFang SC",sans-serif';ctx.fillText(text,cw/2,ch/2);});
 return mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.65}),parent,x,y,z);
}
function pegTexture(){return canvasTexture(512,512,(c,w,h)=>{c.fillStyle='#e8dccd';c.fillRect(0,0,w,h);for(let y=32;y<h;y+=64)for(let x=32;x<w;x+=64){c.fillStyle='#f7ecdd';c.beginPath();c.arc(x,y+2,6,0,PI*2);c.fill();c.fillStyle='#ac9881';c.beginPath();c.arc(x,y,5,0,PI*2);c.fill();c.fillStyle='#72614f';c.beginPath();c.arc(x,y-1,3.3,0,PI*2);c.fill();}});}
function woodTexture(){return canvasTexture(1024,512,(c,w,h)=>{c.fillStyle='#d8b58f';c.fillRect(0,0,w,h);let n=67;for(let i=0;i<350;i++){n=(n*16807)%2147483647;const y=n%h;c.strokeStyle=`rgba(113,72,40,${.025+(n%8)/180})`;c.lineWidth=.5+(n%3);c.beginPath();c.moveTo(0,y);c.bezierCurveTo(290,y+(n%10),700,y-5,w,y+3);c.stroke();}for(let x=0;x<w;x+=256){c.fillStyle='#a17d5817';c.fillRect(x,0,2,h);}});}
function packetTexture(p,index){return canvasTexture(800,1120,(c,w,h)=>{
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f5e8f7');g.addColorStop(.15,p.color);g.addColorStop(.6,p.dark);g.addColorStop(.8,p.color);g.addColorStop(1,'#e6dcf3');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.strokeStyle='#fff1d099';c.lineWidth=3;c.strokeRect(36,48,w-72,h-96);
 c.textAlign='center';c.fillStyle='#fff4d9';c.font='600 24px sans-serif';c.fillText('MANMAN’S STARLIGHT COLLECTION',w/2,135);
 c.font='700 92px "Songti SC",serif';c.fillText('小马宝莉',w/2,260);
 c.font='500 32px "PingFang SC",sans-serif';c.fillText(p.name,w/2,330);
 const glow=c.createRadialGradient(400,600,10,400,600,240);glow.addColorStop(0,'#fff4de88');glow.addColorStop(1,'#fff4de00');c.fillStyle=glow;c.fillRect(100,360,600,490);
 c.save();c.translate(400,590);c.strokeStyle='#ffefcebb';c.lineWidth=3;c.beginPath();c.arc(0,0,172,0,PI*2);c.stroke();c.rotate(-.12);c.fillStyle='#fff0bd';c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?58:140;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.restore();
 for(let i=0;i<20;i++){const x=70+(i*79)%660,y=390+(i*113)%410;c.fillStyle='#fff6db';c.fillRect(x,y,3,3);}
 c.font='400 25px sans-serif';c.fillText('THREE FRIENDS · EACH ONE UNIQUE',400,880);c.font='500 32px sans-serif';c.fillText('NO.00'+(index+1)+'  /  3 张不同角色',400,970);
 for(const y of [5,1065]){c.fillStyle='#ded1e4';c.fillRect(0,y,w,50);for(let x=0;x<w;x+=7){c.fillStyle=x%14?'#ad98b54a':'#fff8ef77';c.fillRect(x,y,2,50);}}
 });}
function ponyModel(p){
 const g=new THREE.Group();const skin=new THREE.MeshPhysicalMaterial({color:p.body,roughness:.31,clearcoat:.85,clearcoatRoughness:.22});
 const hair=new THREE.MeshPhysicalMaterial({color:p.mane,roughness:.3,clearcoat:.9});
 if(p.kind==='dragon'){
  ball(g,skin,0,.65,0,.35,.5,.28);ball(g,skin,.03,1.3,0,.43,.4,.35);ball(g,p.accent,.03,.65,.25,.22,.36,.1);
  for(let i=0;i<5;i++)mesh(new THREE.ConeGeometry(.12,.25,7),mat(p.mane),g,-.24+i*.11,1.63+Math.sin(i)*.08,-.06);
  for(const x of [-.27,.27]){ball(g,skin,x,.13,.08,.23,.13,.25);ball(g,skin,x*1.5,.7,.13,.13,.25,.13);}
  ball(g,skin,.12,1.16,.28,.35,.18,.18);
 }else{
  ball(g,skin,0,.8,0,.48,.39,.3);
  ball(g,skin,.22,1.13,.02,.26,.4,.25);
  ball(g,skin,.26,1.53,.02,.48,.44,.35);
  ball(g,skin,.49,1.31,.21,.32,.21,.24);
  for(const x of [-.27,.28])for(const z of [-.18,.18]){
   const leg=mesh(new THREE.CylinderGeometry(.13,.145,.57,20),skin,g,x,.35,z);leg.rotation.z=x<0?-.06:.04;ball(g,skin,x,.1,z,.16,.1,.17);
  }
  for(const x of [-.05,.58]){const ear=mesh(new THREE.ConeGeometry(.16,.43,24),skin,g,x,1.98,-.015);ear.rotation.z=x<.2?.22:-.17;ball(g,p.accent,x,2.0,.07,.075,.13,.03);}
  ball(g,hair,.2,1.81,-.09,.51,.23,.35);
  tube(g,[[-.12,1.84,-.1],[-.33,1.48,-.06],[-.3,1.0,-.05],[-.4,.77,.05]],.16,hair);
  tube(g,[[-.4,.9,-.05],[-.78,.89,-.08],[-.68,.47,.06],[-.87,.22,.12]],.19,hair);
  const accents=p.hair==='rainbow'?['#ec785e','#efbf57','#87be94','#80abd9']: [p.accent];
  accents.forEach((c,i)=>tube(g,[[-.1+i*.055,1.96,.09],[-.25+i*.04,1.6,.1],[-.21+i*.03,1.1,.1],[-.34+i*.04,.8,.14]],.032,c));
  if(p.hair==='curly'||p.hair==='curl')for(let i=0;i<5;i++)ball(g,hair,-.25+Math.sin(i)*.1,1.6-i*.17,.04,.19,.18,.21);
  if(['unicorn','alicorn'].includes(p.kind)){const horn=mesh(new THREE.ConeGeometry(.09,.44,24),mat(p.body,{metalness:.18}),g,.33,2.05,.24);horn.rotation.z=-.13;}
  if(['pegasus','alicorn'].includes(p.kind))for(const side of [-1,1]){
   const wing=new THREE.Group();wing.position.set(-.15,1.02,side*.28);wing.rotation.x=side*.3;g.add(wing);
   ball(wing,skin,-.08,.06,0,.25,.23,.09);
   for(let i=0;i<4;i++){const feather=ball(wing,skin,-.3+i*.1,.18+i*.05,side*.025,.1,.29,.07);feather.rotation.z=-.6+i*.12;}
  }
  if(p.id==='applejack'){mesh(new THREE.CylinderGeometry(.58,.58,.065,48),mat('#bd996d'),g,.22,2.04,0);mesh(new THREE.CylinderGeometry(.32,.38,.28,40),mat('#bc9567'),g,.22,2.2,0);}
  if(p.id==='trixie'){mesh(new THREE.ConeGeometry(.38,.74,32),mat('#7485bb'),g,.15,2.23,0);mesh(new THREE.CylinderGeometry(.5,.5,.04,32),mat('#7485bb'),g,.15,1.89,0);}
  if(['celestia','luna','cadance'].includes(p.id)){
   const crown=mesh(new THREE.TorusGeometry(.28,.025,8,32),gold(),g,.24,1.94,0);crown.rotation.x=PI/2;
   for(let i=0;i<5;i++)mesh(new THREE.ConeGeometry(.045,.19,8),gold(),g,.24+Math.cos(i*PI*2/5)*.28,2.02,Math.sin(i*PI*2/5)*.26);
  }
 }
 const eyeY=p.kind==='dragon'?1.33:1.57;
 for(const x of [p.kind==='dragon'?-.14:.02,p.kind==='dragon'?.2:.45]){
  ball(g,'#fffaf5',x,eyeY,.322,.105,.17,.045);ball(g,p.eye,x+.018,eyeY,.362,.057,.12,.018);ball(g,'#39324e',x+.029,eyeY,.379,.029,.09,.014);ball(g,'#ffffff',x+.01,eyeY+.055,.394,.024,.031,.01);
 }
 g.rotation.y=-.18;g.scale.setScalar(.85);return g;
}

export class DeskScene {
 constructor(host,{art,cardSvg,onTap,onDragTear,reduced=false}){
  this.host=host;this.art=art;this.cardSvg=cardSvg;this.onTap=onTap;this.onDragTear=onDragTear;this.reduced=reduced;this.jobs=[];this.textures=new Map();this.view='desk';this.yaw=0;this.pitch=0;this.spin=0;this.disposed=false;
  this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
  this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFShadowMap;this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.05;
  host.append(this.renderer.domElement);this.renderer.domElement.setAttribute('aria-label','可以拖动视角的3D洞洞板开卡桌');this.renderer.domElement.setAttribute('role','img');
  this.scene=new THREE.Scene();this.scene.background=new THREE.Color('#eee5dc');this.scene.fog=new THREE.Fog('#eee5dc',22,45);
  this.camera=new THREE.PerspectiveCamera(37,1,.1,70);this.target=new THREE.Vector3(.3,1.6,-.1);
  const pm=new THREE.PMREMGenerator(this.renderer);const room=new RoomEnvironment();const env=pm.fromScene(room,.04);this.scene.environment=env.texture;room.dispose();pm.dispose();
  this.scene.add(new THREE.HemisphereLight('#fff5eb','#b7a4cb',2.3));
  const key=new THREE.DirectionalLight('#fff0d8',3.6);key.position.set(-4,9,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-9;key.shadow.camera.right=9;key.shadow.camera.top=8;key.shadow.camera.bottom=-8;key.shadow.bias=-.0003;key.shadow.normalBias=.025;this.scene.add(key);
  const fill=new THREE.DirectionalLight('#d4d3ff',1.5);fill.position.set(6,5,-1);this.scene.add(fill);
  const glow=new THREE.PointLight('#ffdfac',20,12,2);glow.position.set(4,3.5,0);this.scene.add(glow);
  this.props=new THREE.Group();this.scene.add(this.props);this.buildRoom();
  this.display=new THREE.Group();this.scene.add(this.display);this.toy=new THREE.Group();this.scene.add(this.toy);
  this.particles=new THREE.Group();this.scene.add(this.particles);for(let i=0;i<14;i++){const m=mesh(starGeometry(.045,.008),gold(),this.particles,Math.sin(i*4)*2,1+(i%5)*.4,Math.cos(i*3)*1.5);m.userData.phase=i;}
  this.particles.visible=false;this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(host);this.resize();this.bindInput();this.animate=this.animate.bind(this);requestAnimationFrame(this.animate);
 }
 buildRoom(){
  const p=this.props;
  const floor=mesh(new THREE.PlaneGeometry(100,100),mat('#e4d9cf'),p,0,-.55,0);floor.rotation.x=-PI/2;
  const wood=woodTexture();wood.wrapS=wood.wrapT=THREE.RepeatWrapping;wood.repeat.set(2,2);
  box(p,14,.45,8.1,new THREE.MeshStandardMaterial({map:wood,roughness:.55}),0,-.18,-.2,.16);
  const peg=pegTexture();peg.wrapS=peg.wrapT=THREE.RepeatWrapping;peg.repeat.set(3,1.5);
  box(p,14,6,.18,new THREE.MeshStandardMaterial({map:peg,roughness:.85}),0,2.9,-4.1,.06);
  box(p,14,.14,.32,'#bea288',0,.12,-3.96,.04);
  box(p,7.8,.12,4.8,'#9986af',.5,.1,.1,.06);box(p,7.64,.025,4.64,'#c0add1',.5,.18,.1,.01);
  // The fine stitch is real geometry on the raised work mat.
  const stitchMat=mat('#ede2f1');for(let i=0;i<50;i++){const x=-3.13+i*.147;box(p,.07,.008,.012,stitchMat,x,.199,-2.08,.003);box(p,.07,.008,.012,stitchMat,x,.199,2.27,.003);}
  for(let i=0;i<26;i++){const z=-1.94+i*.16;box(p,.012,.008,.07,stitchMat,-3.1,.199,z,.003);box(p,.012,.008,.07,stitchMat,4.1,.199,z,.003);}
  const matText=label(p,'A LITTLE MAGIC FOR MANMAN',2.7,.27,1.4,.201,2.01,'#79658f','#c0add1');matText.rotation.x=-PI/2;
  box(p,6.5,.17,.75,'#ceac89',-.3,3.4,-3.66,.05);
  for(const x of [-2.6,2.1])box(p,.08,.7,.08,gold(),x,3.01,-3.66,.015);
  // Arch-shaped rainbow sculpture on the shelf.
  ['#dca7b7','#e4c89d','#aebfab','#a5b6d3'].forEach((c,i)=>{const r=.64-i*.105;const arch=mesh(new THREE.TorusGeometry(r,.064,10,52,PI),mat(c),p,-.55,3.51,-3.61);arch.rotation.z=0;});
  const frame=new THREE.Group();frame.position.set(-2.25,4.02,-3.56);frame.rotation.z=-.08;p.add(frame);box(frame,1.2,1.04,.09,'#faf1df',0,0,0,.03);label(frame,'满满的小小收藏屋',1.05,.25,0,-.23,.052);mesh(starGeometry(.23,.04),gold(),frame,0,.16,.06);
  mesh(new THREE.CylinderGeometry(.27,.21,.48,40),mat('#d2b39a'),p,1.15,3.73,-3.6);
  for(let i=0;i<5;i++){const leaf=ball(p,'#a6b69e',1.15+Math.sin(i*3)*.2,4.12+i*.06,-3.6+Math.cos(i*3)*.13,.12,.32,.065);leaf.rotation.z=Math.sin(i)*.6;}
  const hanging=new THREE.Group();p.add(hanging);hanging.position.set(3.2,3.15,-3.85);hanging.rotation.z=.09;box(hanging,1.13,1.5,.08,'#f6eddf',0,0,0,.03);box(hanging,.94,1.3,.02,'#b8a2cd',0,0,.055,.006);mesh(starGeometry(.28,.04),gold(),hanging,0,.08,.08);box(hanging,.28,.32,.06,gold(),0,.8,.1,.02);
  // Brass lamp and its warm pool of light.
  mesh(new THREE.CylinderGeometry(.55,.6,.12,48),mat('#ceb892',{metalness:.5,roughness:.35}),p,4.85,.12,-1.1);
  tube(p,[[4.85,.18,-1.1],[4.85,1.9,-1.1],[4.45,3,-1.1],[3.65,3.25,-1.05]],.055,gold());
  const shade=mesh(new THREE.ConeGeometry(.62,.7,48,1,true),mat('#dfc9a1',{side:THREE.DoubleSide,metalness:.22}),p,3.65,3.05,-1.05);shade.rotation.z=-.2;
  const lightDisk=mesh(new THREE.CircleGeometry(.5,40),new THREE.MeshBasicMaterial({color:'#fff3ce',side:THREE.DoubleSide}),p,3.72,2.72,-1.05);lightDisk.rotation.x=PI/2;
  // Empty card box and small stationery, without repeated character pictures.
  box(p,1.5,.17,2.1,'#d6b6bd',-4.9,.2,1.02,.07);box(p,1.34,.06,1.94,'#f1dfdc',-4.9,.3,1.02,.02);
  const tag=label(p,'满满的收藏',1.25,.3,-4.9,.34,1.02,'#96727d','#f1dfdc');tag.rotation.x=-PI/2;
  const note=box(p,1.4,.03,.9,'#fff2d6',-4.7,.12,-1.25,.008);note.rotation.y=-.15;
  for(let i=0;i<3;i++){const pen=mesh(new THREE.CylinderGeometry(.035,.035,1.35,12),mat(['#c5b1d6','#b2c8bd','#deb3bc'][i]),p,-4.6+i*.2,.16,2.7);pen.rotation.z=PI/2;pen.rotation.y=.1;}
  mesh(new THREE.CylinderGeometry(.72,.77,.12,60),mat('#c4b0d6'),p,2.7,.28,.9);
  mesh(new THREE.CylinderGeometry(.66,.69,.035,60),gold(),p,2.7,.365,.9);
  const little=label(p,'FRIENDSHIP IS MAGIC',1.2,.14,2.7,.388,1.13,'#907059','#e2c897');little.rotation.x=-PI/2;
 }
 async prepare(cards,packs){
  this.cardTextures=new Map(await Promise.all(cards.map(async c=>[c.id,await svgTexture(this.cardSvg(c))])));
  this.packTextures=packs.map(packetTexture);
  this.backTexture=canvasTexture(800,1120,(c,w,h)=>{c.fillStyle='#8e75b0';c.fillRect(0,0,w,h);c.strokeStyle='#f2d5a0';c.lineWidth=4;c.strokeRect(35,35,w-70,h-70);c.textAlign='center';c.fillStyle='#f7dfb3';c.font='210px serif';c.fillText('✦',400,500);c.font='700 66px "Songti SC",serif';c.fillText('友谊的魔法',400,680);c.font='22px sans-serif';c.fillText('MANMAN’S UNIQUE COLLECTION',400,750);});
  this.ready=true;
 }
 clearDisplay(){for(const o of [...this.display.children])this.display.remove(o);for(const o of [...this.toy.children])this.toy.remove(o);this.card=null;this.packet=null;this.particles.visible=false;this.spin=0;}
 makeCard(c){
  const g=new THREE.Group();box(g,2.04,2.87,.048,gold(),0,0,0,.02);
  const front=new THREE.MeshPhysicalMaterial({map:this.cardTextures.get(c.id),roughness:.25,metalness:.15,clearcoat:1,clearcoatRoughness:.12,iridescence:.25,iridescenceIOR:1.3,iridescenceThicknessRange:[100,300]});
  mesh(new THREE.PlaneGeometry(1.99,2.82),front,g,0,0,.026);
  const back=mesh(new THREE.PlaneGeometry(1.99,2.82),new THREE.MeshStandardMaterial({map:this.backTexture,roughness:.4}),g,0,0,-.026);back.rotation.y=PI;
  for(let i=0;i<4;i++){const sparkle=mesh(starGeometry(.036,.006),gold(),g,(i%2?1:-1)*.85,(i<2?1:-1)*1.24,.042);sparkle.rotation.z=PI/4;}
  g.userData.card=true;return g;
 }
 showPack(index){
  this.clearDisplay();this.kind='pack';this.index=index;this.display.position.set(.45,2.1,.8);
  const g=new THREE.Group();this.display.add(g);this.packet=g;
  const material=new THREE.MeshPhysicalMaterial({map:this.packTextures[index],metalness:.5,roughness:.25,clearcoat:.9,clearcoatRoughness:.18});
  this.body=box(g,2.12,2.95,.11,material,0,-.12,0,.04);mesh(new THREE.PlaneGeometry(2.11,2.94),material,g,0,-.12,.06);
  this.strip=new THREE.Group();g.add(this.strip);this.strip.position.set(0,1.43,0);box(this.strip,2.14,.25,.12,mat('#d9c7e1',{metalness:.8,roughness:.3}),0,0,0,.02);
  for(let i=0;i<55;i++)box(this.strip,.009,.24,.008,mat(i%2?'#f7edf8':'#ac96bc',{metalness:.65}),-1.04+i*.039,0,.067,.002);
  const tab=box(g,.38,.22,.045,mat('#f1dfb1',{metalness:.6}),1.09,1.32,.11,.015);tab.rotation.z=-.12;g.rotation.z=-.1;
  this.toy.visible=false;
 }
 showCard(c,flipped,remaining=0){
  this.clearDisplay();this.kind='card';this.display.position.set(.25,2.14,.9);this.card=this.makeCard(c);this.display.add(this.card);this.card.rotation.y=flipped?0:PI;this.flipped=flipped;
  for(let i=0;i<remaining;i++){const stack=box(this.display,2,2.82,.028,mat('#a991c6'),.03*(i+1),-.02*(i+1),-.06*(i+1),.012);stack.rotation.z=(i+1)*-.025;}
  if(flipped)this.showToy(c);this.toy.visible=flipped;
 }
 showToy(c){for(const o of [...this.toy.children])this.toy.remove(o);const p=this.art.profiles.find(p=>p.id===c.id);this.toy.add(ponyModel(p));this.toy.position.set(2.65,.4,.93);this.toy.rotation.y=-.15;this.toy.visible=true;}
 summary(){this.clearDisplay();this.kind='summary';this.toy.visible=false;}
 async tear(){if(!this.packet)return;const strip=this.strip,body=this.body,packet=this.packet;await this.tween(this.reduced?1:950,t=>{strip.position.x=-t*1.25;strip.position.y=1.43+t*.9;strip.rotation.z=t*1.1;strip.rotation.y=t*1.3;packet.rotation.z=-.1+t*.08;if(t>.55){const k=(t-.55)/.45;packet.position.y=-k*.9;packet.scale.setScalar(1-k*.12);}});}
 async flip(c){if(!this.card)return;const card=this.card;await this.tween(this.reduced?1:900,t=>{card.rotation.y=PI*(1-t);card.position.y=Math.sin(t*PI)*.12;});this.flipped=true;this.showToy(c);this.particles.visible=true;setTimeout(()=>{this.particles.visible=false;},1800);}
 async takeAway(){const display=this.display;await this.tween(this.reduced?1:400,t=>{display.position.x=.25+t*2.7;display.position.y=2.14-t*.3;display.scale.setScalar(1-t*.3);});display.scale.setScalar(1);}
 tween(ms,step){return new Promise(resolve=>this.jobs.push({start:performance.now(),ms,step,resolve}));}
 setView(view){this.view=view;this.yaw=0;this.pitch=0;}
 resize(){const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();}
 bindInput(){
  const canvas=this.renderer.domElement;let start=null,moved=false;const ray=new THREE.Raycaster();
  canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect(),pt=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pt,this.camera);const hit=ray.intersectObjects(this.display.children,true).length>0;start={x:e.clientX,y:e.clientY,yaw:this.yaw,pitch:this.pitch,spin:this.spin,hit};moved=false;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.hypot(dx,dy)>8)moved=true;if(start.hit&&this.kind==='pack'){if(dx < -85){start=null;this.onDragTear?.();return;}this.packet.rotation.z=-.1+clamp(dx/600,-.2,.2);}else if(start.hit&&this.kind==='card'&&this.flipped){this.spin=start.spin+dx*.012;}else{this.yaw=clamp(start.yaw+dx*.0025,-.5,.5);this.pitch=clamp(start.pitch+dy*.002,-.18,.22);}});
  canvas.addEventListener('pointerup',()=>{if(start?.hit&&!moved)this.onTap?.();start=null;});canvas.addEventListener('pointercancel',()=>{start=null;});
 }
 animate(now){
  if(this.disposed)return;requestAnimationFrame(this.animate);
  this.jobs=this.jobs.filter(j=>{const t=clamp((now-j.start)/j.ms,0,1),e=1-Math.pow(1-t,3);j.step(e);if(t===1){j.resolve();return false;}return true;});
  const mobile=this.host.clientWidth<760;const distance=this.inspectMode?7.5:mobile?14.2:12.4;const elevation=this.view==='top'?1.02:this.view==='close'?.34:.47;const yaw=(this.view==='top'?.04:.16)+this.yaw;
  const desired=new THREE.Vector3(this.target.x+Math.sin(yaw)*Math.cos(elevation+this.pitch)*distance,this.target.y+Math.sin(elevation+this.pitch)*distance,this.target.z+Math.cos(yaw)*Math.cos(elevation+this.pitch)*distance);
  if(this.inspectMode){desired.x+=.8;desired.y-=.15;}this.camera.position.lerp(desired,this.reduced?1:.075);this.camera.lookAt(this.target);
  this.display.quaternion.copy(this.camera.quaternion);
  if(this.kind==='card'&&this.card&&this.flipped)this.card.rotation.y=this.spin+(this.reduced?0:Math.sin(now*.0006)*.055);
  if(this.toy.visible)this.toy.rotation.y=-.15+(this.reduced?0:Math.sin(now*.0004)*.12);
  for(const m of this.particles.children){m.rotation.y=now*.001+m.userData.phase;m.position.y=1.5+(m.userData.phase%5)*.34+Math.sin(now*.002+m.userData.phase)*.15;}
  if(this.ready&&this.host.offsetParent!==null&&!document.hidden&&(this.jobs.length||now-(this.lastRender||0)>(this.reduced?100:33))){this.lastRender=now;this.renderer.render(this.scene,this.camera);}
 }
}
