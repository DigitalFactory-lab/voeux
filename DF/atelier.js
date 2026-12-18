function workshop(){
const T=THREE,canvas=document.getElementById('world');
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
renderer.setSize(Math.min(1400,Math.max(800,innerWidth*devicePixelRatio)),Math.min(1400,Math.max(800,innerWidth*devicePixelRatio)),false);
const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,6,-6,.1,80);
camera.position.set(0,3+Math.sin(.36)*30,Math.cos(.36)*30);camera.lookAt(0,3,0);
const navy=0x1d2541,mauve=0x8933ff,white=0xfffefa,grey=0xc4c9d8,black=0x172039,violet=0x7464cd,teal=0x0b979d;
const group=(root,x=0,y=0,z=0)=>{const a=new T.Group();a.position.set(x,y,z);root.add(a);return a};
const room=group(scene), cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,8),mats=new Map(),fixed=[];
function mesh(p,geo,color,x,y,z,w=1,h=1,d=1){
 if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.65}));
 const m=new T.Mesh(geo,mats.get(color));m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m
}
const box=(p,x,y,z,w,h,d,c)=>mesh(p,cube,c,x,y,z,w,h,d);
const ball=(p,x,y,z,r,c)=>mesh(p,sphere,c,x,y,z,r,r,r);
const cyl=(p,x,y,z,r,h,c,n=48)=>mesh(p,new T.CylinderGeometry(r,r,h,n),c,x,y,z);
const ambient=new T.HemisphereLight(0xfffaff,0xb6b8eb,1.53);scene.add(ambient);
const sun=new T.DirectionalLight(0xfff4ea,1.87);sun.position.set(-5,10,6);scene.add(sun);
const rim=new T.DirectionalLight(0xc0e2ff,1.1);rim.position.set(5,3,-4);scene.add(rim);
const tex=document.createElement('canvas');tex.width=tex.height=128;
const ctx=tex.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#11173d80');grad.addColorStop(.52,'#17244943');grad.addColorStop(1,'#19244700');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
const shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false}),plane=new T.PlaneGeometry();
function shadow(p,x,z,w,d,y=.012){const m=new T.Mesh(plane,shadowMat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.scale.set(w,d,1);p.add(m)}
cyl(room,0,-.55,0,4.52,.59,navy,120);cyl(room,0,-.83,0,4.42,.09,black,120);
cyl(room,0,-.265,0,4.54,.085,mauve,120);cyl(room,0,-.12,0,4.52,.23,white,120);
cyl(room,0,-.03,0,4.43,.06,0xf6f5fb,120);
for(let i=0;i<60;i++){let a=i*Math.PI/30;box(room,4.515*Math.sin(a),-.56,4.515*Math.cos(a),.045,.14,.026,i%5===0?mauve:0x55597e).rotation.y=a}
const wall=group(room,0,0,-2.36);
for(let j=0;j<6;j++){
 const widths=j%2?[.5,1,1,1,1,1,.5]:[1,1,1,1,1,1];let x=-3;
 for(let w of widths){box(wall,x+w/2,j*.36+.18,0,w-.017,.345,.19,white);x+=w}
}
box(wall,0,2.17,0,6.12,.08,.23,white);
for(let i of [-1,1]){box(wall,i*3,1.11,0,.1,2.23,.27,mauve);box(wall,i*3,.52,.78,.16,1.04,1.5,white)}
for(let i=0;i<4;i++) box(wall,-.57+i*.38,1.64,.112,.29,.15+.13*i,.04,[navy,violet,mauve,teal][i]);
for(let i=0;i<12;i++){box(room,-.15,.011,-1.7+i*.42,.067,.012,.22,mauve)}
function table(x,z,w){
 shadow(room,x+.08,z,w*1.35,1.68);
 for(let i of [-1,1])for(let j of [-1,1])box(room,x+i*(w/2-.09),.405,z+j*.31,.07,.81,.07,navy);
 box(room,x,.83,z,w,.12,.87,white);
}
table(-1.72,-1.66,2.36);
const heads=[];
function printer(x,c){
 const m=group(room,x,.9,-1.66);
 box(m,0,.09,0,.91,.18,.72,navy);box(m,0,.54,-.315,.88,.84,.065,0x444b69);
 for(let i of [-1,1])box(m,i*.41,.57,0,.09,.91,.69,0xb7bed5);
 box(m,0,1.05,0,.91,.135,.73,navy);
 box(m,0,.22,.025,.69,.07,.55,grey);box(m,0,.32,.045,.34,.15,.3,c);
 box(m,0,.69,.2,.77,.04,.05,grey);
 const h=group(m,0,.65,.2);heads.push(h);box(h,0,0,0,.19,.24,.14,navy);box(h,0,-.135,0,.045,.06,.05,c);
 box(m,.18,.105,.37,.18,.071,.015,teal);
 const spool=cyl(m,0,1.36,-.04,.245,.21,c,24);spool.rotation.x=1.57;
 cyl(m,0,1.36,.075,.09,.04,navy).rotation.x=1.57
}
printer(-2.28,mauve);printer(-1.17,teal);
table(1.59,-1.65,2.45);
box(room,1.55,1.27,-1.64,2,.75,.73,navy);box(room,1.55,1.44,-1.258,1.58,.26,.025,0x6a829e);
box(room,1.55,1.7,-1.71,2,.13,.8,white);box(room,1.52,1.775,-1.69,1.51,.03,.52,mauve);
box(room,2.36,1.19,-1.252,.18,.08,.05,mauve);
const tree=group(room,2.81,0,.51);shadow(tree,.08,.02,2.3,1.8);
cyl(tree,0,.29,0,.155,.58,0x774335);
for(let i=0;i<4;i++){
 let r=.99-i*.176;
 mesh(tree,new T.ConeGeometry(r,1.25-i*.06,8),[0x075b64,0x047777,0x078a87,0x18a49d][i],0,1.02+i*.51,0);
 for(let j=0;j<7;j++){let a=j*.898+i*2.35;ball(tree,Math.sin(a)*r*.82,.56+i*.51,Math.cos(a)*r*.82,.079,[mauve,white,0xffcf53][j%3])}
}
function spark(p,x,y,z,r,c){
 const shape=new T.Shape();
 for(let i=0;i<8;i++){const a=i*Math.PI/4,b=r*(i%2?.33:1);shape[i?'lineTo':'moveTo'](Math.sin(a)*b,Math.cos(a)*b*1.22)}
 shape.closePath();return mesh(p,new T.ExtrudeGeometry(shape,{depth:.07,bevelEnabled:false}),c,x,y,z)
}
spark(tree,0,3.18,0,.305,0xffb52b);
function gift(x,z,r,c,b){shadow(room,x,z,1.6*r,1.6*r);box(room,x,r*.5,z,r,r,r,c);box(room,x,r*.5,z,r*.2,r+.02,r+.012,b);box(room,x,r*.5,z,r+.016,r+.02,r*.2,b);for(let i of [-1,1])box(room,x+i*r*.12,r*1.08,z,r*.23,r*.13,r*.14,b).rotation.z=i*.48}
gift(2.61,1.7,.58,mauve,white);gift(3.19,1.45,.39,violet,white);gift(2.04,1.57,.45,white,teal);
table(-2.64,.96,1.68);
box(room,-2.64,1.15,.91,.09,.5,.1,navy);box(room,-2.64,1.52,.86,1.19,.74,.1,navy);box(room,-2.64,1.52,.92,1.07,.62,.03,0xe6e1ff);
for(let i=0;i<5;i++)box(room,-2.68,1.52,.946,.046,.048,.03,mauve).position.set(-2.68+Math.sin(i*1.25)*.21,1.52+Math.cos(i*1.25)*.21,.946);
box(room,-2.68,.936,1.24,.72,.061,.2,grey);
cyl(room,-2.04,1.05,1.18,.114,.29,mauve);
const people=[];
function person(x,z,dir,shirt,skin,hair,style){
 const p=group(room,x,0,z);p.rotation.y=dir;
 shadow(p,.06,.02,1.15,.88);
 for(let i of [-1,1]){box(p,i*.136,.386,0,.195,.65,.23,navy);box(p,i*.136,.08,.05,.22,.16,.36,style%2?white:0x232339)}
 const body=group(p,0,.67,0);box(body,0,.31,0,.56,.63,.36,shirt);
 box(body,0,.65,0,.21,.17,.23,skin);
 const head=group(body,0,.93,0);box(head,0,0,0,.45,.46,.43,skin);box(head,0,.214,-.015,.49,.15,.48,hair);
 box(head,-.197,.115,-.02,.108,.2,.45,hair);box(head,.207,.085,-.04,.086,.22,.37,hair);
 box(head,0,.036,-.205,.48,.35,.08,hair);
 if(style%2){box(head,0,-.155,-.24,.52,.54,.2,hair);box(head,-.19,-.17,-.064,.14,.54,.32,hair)}
 if(style===3)box(head,0,.35,-.1,.29,.23,.28,hair);
 if(style===2){box(head,0,.25,0,.55,.124,.52,mauve);box(head,0,.35,0,.41,.13,.41,mauve);ball(head,0,.49,0,.107,white)}
 for(let i of [-1,1])box(head,i*.098,.008,.222,.04,.06,.027,black);
 if(style===4){box(head,0,-.179,.197,.44,.126,.08,hair)}
 const arms=[];
 for(let i of [-1,1]){
 const arm=group(body,i*.352,.51,0);box(arm,0,-.145,0,.174,.465,.26,shirt);box(arm,0,-.45,.01,.16,.16,.19,skin);arms.push(arm)
 }
 people.push({body,head,arms,style});
}
person(-1.12,-.57,.94,violet,0x995733,0x2d1f2c,1);
person(1.40,-.44,-.58,teal,0xf0b58a,0x512b24,4);
person(-1.53,2.1,.54,mauve,0xf6bd8b,0x643a2b,3);
person(1.14,1.14,-.41,0x5550aa,0xc17b53,0x26202b,0);
person(.52,2.91,.05,teal,0xf7c69d,0xc38442,2);
const letters=new T.ShapePath();
for(let [op,...pts] of yearPaths){
 if(op==='qCurveTo'){
 for(let i=0;i<pts.length-1;i++){let pt=pts[i],n=pts[i+1];letters.quadraticCurveTo(...pt,...(i===pts.length-2?n:[(n[0]+pt[0])/2,(n[1]+pt[1])/2]))}
 }else if(op==='closePath')letters.currentPath.closePath();else letters[op](...pts[0])
}
const geo=new T.ExtrudeGeometry(letters.toShapes(false),{depth:150,bevelSegments:3,bevelSize:8,bevelThickness:8,curveSegments:12});geo.center();
const year=mesh(scene,geo,mauve,0,5.55,0,.00258,.00258,.00258);year.rotation.x=-.19;
const stars=[[-3.4,4.68,.25,teal],[3.32,5.15,.29,violet],[-2.15,7.26,.14,mauve],[1.76,7.36,.145,teal],[-3.95,3.55,.14,mauve],[3.99,3.66,.14,mauve]].map(([x,y,r,c])=>spark(scene,x,y,0,r,c));
const batches=new Map();
room.updateMatrixWorld(true);
room.traverse(a=>{
 if(!a.isMesh||a.geometry!==cube)return;
 let b=a;while(b!==room){if(heads.includes(b)||people.some(p=>p.body===b))return;b=b.parent}
 if(!batches.has(a.material))batches.set(a.material,[]);batches.get(a.material).push(a)
});
for(const [mat,items] of batches){const inst=new T.InstancedMesh(cube,mat,items.length);items.forEach((m,i)=>{inst.setMatrixAt(i,m.matrixWorld);m.removeFromParent()});room.add(inst)}
return (t,spin,drag,cheer)=>{
 room.rotation.y=-.395+.135*Math.sin(t*.53)+spin+drag;
 year.rotation.y=-.14+.15*Math.sin(t*.52)+spin;
 year.position.y=5.59+.08*Math.sin(t*1.4);
 stars.forEach((s,i)=>{s.rotation.y=.48*Math.sin(t*1.6+i);s.rotation.z=.14*Math.cos(t*2+i)});
 people.forEach(({body,head,arms,style},i)=>{
 body.position.y=.67+.022*Math.sin(t*3+i)+cheer*.16*Math.abs(Math.sin(t*5+i));
 head.rotation.y=.31*Math.sin(t*1.7+i*2);head.rotation.z=.08*Math.sin(t*1.6+i);
 arms[0].rotation.z=-.16-.09*Math.sin(t*2+i)-cheer*2.1;
 arms[1].rotation.z=(style===2||style===3?2.16+.42*Math.cos(t*4+i):.28+.17*Math.sin(t*2+i)+cheer*2.1)
 });
 heads.forEach((m,i)=>m.position.x=Math.sin(t*2+i)*.235);
 renderer.render(scene,camera)
}
}
