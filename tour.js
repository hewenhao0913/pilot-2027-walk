try{
const qa=location.hash==='#check'
const T=await import('./three.module.js')
const photos=await Promise.all(Array.from([0,1,6,7,8,10],async(i)=>{let src='./p'+i+'.jpg';if(i>1)return {src};let img=new Image();img.src=src;await img.decode();return img}))

const $=id=>document.getElementById(id),PI=Math.PI,TAU=PI*2,{sin,cos,hypot,abs,min,max}=Math,clamp=(v,l,h)=>max(l,min(h,v))
const small=matchMedia("(pointer:coarse)").matches||innerWidth<860;const R=new T.WebGLRenderer({canvas:$('view'),antialias:!small,preserveDrawingBuffer:true}),S=new T.Scene(),C=new T.PerspectiveCamera(69,1,.045,150)
R.setPixelRatio(min(devicePixelRatio,small?1.16:1.65));S.background=new T.Color(0x25252d);S.fog=new T.FogExp2(0xf2decb,.005)
function resize(){let w=$("view").clientWidth,h=$("view").clientHeight;C.aspect=w/h;C.updateProjectionMatrix();R.setSize(w,h,false)}
resize();window.addEventListener('resize',resize)
S.add(new T.HemisphereLight(0xfff6ed,0xecdacb,2.18));const sun=new T.DirectionalLight(0xfff6ed,1.02);sun.position.set(-4,9,5);S.add(sun)
let seed=702;function rand(){return (seed=seed*16807%2147483647)/2147483647}
function canvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function texture(a){let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());return t}
function pattern(kind){
 let a=canvas(512,512),g=a.getContext('2d');g.fillStyle=['#a37c5c','#d8c8bc','#4c4744','#e4d8ca'][kind];g.fillRect(0,0,512,512)
 if(!kind){for(let i=0;i<1900;i++){g.fillStyle=rand()>.5?'#38201115':'#ffdca213';g.fillRect(rand()*512,0,rand()*3,512)}}
 if(kind===1){return a;for(let i=0;i<180;i++){g.beginPath();g.strokeStyle=['#aa876c66','#fff6de88','#8776906a','#73526749'][i%4];g.lineWidth=rand()*8;g.ellipse(rand()*512,rand()*512,80+rand()*150,10+rand()*60,rand()*PI,0,TAU);g.stroke()}}
 if(kind===2){for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%4===0?'#c9c1b4':i%2?'#494646':'#58524e';g.fillRect(i*128,j*128,128,128);g.strokeStyle='#cabbaa';g.strokeRect(i*128,j*128,128,128)}}
 for(let i=0;i<30000;i++){g.fillStyle=rand()>.5?'#ffffff12':'#2214090f';g.fillRect(rand()*512,rand()*512,rand()*4,2)}
 return a
}
const pats=[0,1,2,3].map(pattern),mats=new Map(),batches=new Map(),box=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,20),obj=new T.Object3D(),walls=[],tables=[],furn=[],screens=[]
function mat(c){if(typeof c!=='string')return c;if(!mats.has(c))mats.set(c,c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshLambertMaterial({color:c}));return mats.get(c)}
function tex(i,x,z){let t=texture(pats[i]);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,z);return new T.MeshLambertMaterial({map:t})}
let furniture=false
function add(x,y,z,w,h,d,c,angle=0,geo=box){
 let m=mat(c),key=m.uuid+geo.uuid+furniture;if(!batches.has(key))batches.set(key,{geo,m,furniture,arr:[]})
 obj.position.set(x,y,z);obj.rotation.set(0,angle,0);obj.scale.set(w,h,d);obj.updateMatrix();batches.get(key).arr.push(obj.matrix.clone())
}
function cyl(x,y,z,d,h,c){add(x,y,z,d,h,d,c,0,round)}
function wall(x,z,w,d,c,h=6){add(x,h/2,z,w,h,d,c);walls.push([x,z,w/2,d/2])}
const dark='#242329',gold='#c49555',cream='#e9dccc',warm='!#fff4d7',wood=tex(0,3,1),stone=tex(3,2,2),hall=24.56

function painted(w,h,fn,rx=1,ry=1,shine=0){
 let a=canvas(w,h),g=a.getContext('2d');fn(g,w,h)
 let t=texture(a);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.repeat.set(rx,ry)
 return shine?new T.MeshPhongMaterial({map:t,shininess:shine,specular:0x5c5143}):new T.MeshLambertMaterial({map:t})
}
function pool(g,x,y,r,c){let f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,'rgba(255,248,221,0)');g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r)}
function shade(g,w,h){let f=g.createLinearGradient(0,0,0,h);for(let [q,c] of [[0,'#24172455'],[.12,'#fff1d311'],[.64,'#59453208'],[.95,'#361a1833'],[1,'#1c121184']])f.addColorStop(q,c);g.fillStyle=f;g.fillRect(0,0,w,h)}
const carpet=painted(768,480,(g,w,h)=>{
 let src=photos[0];g.filter='brightness(1.26) saturate(1.14)'
 for(let j=0;j<h;j++){let v=j/h,u=128+v*79;g.drawImage(src,(222-u)*src.width/468,v*(src.height-3),2*u*src.width/468,2,0,j,w,1)}
 g.filter='none'
 for(let i=0;i<45000;i++){g.fillStyle=rand()>.5?'#ffffff14':'#2d183312';g.fillRect(rand()*w,rand()*h,2,1)}
},10,16)
const tiles=painted(512,512,(g,w,h)=>{g.fillStyle='#d5ccbd';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){g.fillStyle='#a09789';g.fillRect(i*128,0,1,h);g.fillRect(0,i*128,w,1)}pool(g,255,256,256,'#fff8ea57')},16,21,32)
const wallMat=painted(512,512,(g,w,h)=>{
 g.fillStyle='#e1d2c5';g.fillRect(0,0,w,h);shade(g,w,h)
 for(let i=1;i<4;i++){g.fillStyle='#48332a69';g.fillRect(0,i*128,w,1.1);g.fillRect(i*128,0,1.2,h)}
 for(let x of [64,320]){pool(g,x,0,113,'#fff9ec');pool(g,x,48,184,'#fff9e977')}
},2,1)
const fluted=painted(256,512,(g,w,h)=>{g.fillStyle='#d4c4b4';g.fillRect(0,0,w,h);for(let i=0;i<256;i+=4){g.fillStyle='#846f63';g.fillRect(i,0,1,512)}shade(g,w,h);pool(g,128,0,250,'#fffde6')},1,1,23)
const ceiling=painted(512,512,(g,w,h)=>{g.fillStyle='#c9bba9';g.fillRect(0,0,w,h);pool(g,256,256,300,'#fff6e7af');for(let x of [40,472])for(let y of [40,472])pool(g,x,y,100,'#fffdf4')},1,1,14)
const meshGold=painted(256,256,(g,w,h)=>{g.fillStyle='#baa282';g.fillRect(0,0,w,h);for(let i=0;i<256;i+=8)for(let j=0;j<256;j+=8){g.fillStyle=rand()<.32?'#fffae5':'#877253';g.fillRect(i,j,4,4)}},2,2,45)
function crystals(x,z){
 for(let j of [-1,1]){add(x+j*3.82,5.72,z,.13,.11,7.9,'#514b49');for(let a=-3;a<=3;a+=1.5)cyl(x+j*3.82,5.65,z+a,.085,.06,warm)}
 add(x,5.69,z,2.45,.08,2.45,meshGold)
 for(let j=0;j<17;j++){add(x-1.2+j*.15,5.55,z,.028,.25,2.39,meshGold);add(x,5.55,z-1.2+j*.15,2.39,.25,.026,meshGold)}
 for(let j of [-1,1])add(x+j*3.48,5.47,z,.31,.49,.34,dark)
}
const satin=painted(1024,256,(g,w,h)=>{for(let i=0;i<w;i++){let v=168+26*cos(i*.13)+17*sin(i*.061+sin(i*.11))+12*sin(i*.245);g.fillStyle='rgb('+v+','+(v*.877)+','+(v*.82)+')';g.fillRect(i,0,1,h)}shade(g,w,h)},1,1,19)
const metal=new T.MeshPhongMaterial({color:0xb79a78,specular:0xffefd0,shininess:29})
const foot=new T.CylinderGeometry(.5,.5,1,7),ring=new T.TorusGeometry(.5,.037,5,14,PI)
const shadow=painted(128,128,(g,w,h)=>{let q=g.createRadialGradient(64,64,13,64,64,64);q.addColorStop(0,'#211420cd');q.addColorStop(.68,'#26162073');q.addColorStop(1,'#20131800');g.fillStyle=q;g.fillRect(0,0,w,h)})
shadow.transparent=true;shadow.depthWrite=false
const cloth=new T.CylinderGeometry(.485,.507,1,48,4)
for(let i=0;i<cloth.attributes.position.count;i++){let a=cloth.attributes.position,x=a.getX(i),z=a.getZ(i),f=1+.012*sin(Math.atan2(x,z)*22);a.setXYZ(i,x*f,a.getY(i),z*f)}
cloth.computeVertexNormals()
const numbers=painted(256,256,(g,w,h)=>{g.fillStyle='#5b1026';g.fillRect(0,0,w,h);g.fillStyle='#ffeac2';g.font='bold 130px serif';g.textAlign='center';g.fillText('福',128,170)})
function banquet(x,z,n){
 add(x,.008,z,3.52,.004,3.52,shadow);add(x,.389,z,1.78,.736,1.78,satin,0,cloth);cyl(x,.766,z,1.79,.041,'#eddbca');cyl(x,.824,z,1.07,.041,'#95b5ac')
 cyl(x,.944,z,.11,.2,'#494b4a');add(x,1.073,z,.157,.157,.035,numbers)
 for(let j=0;j<10;j++){
 let a=j*TAU/10,dx=sin(a),dz=cos(a)
 function local(l,d,y,w,h,b,c,geo){add(x+d*dx+l*dz,y,z+d*dz-l*dx,w,h,b,c,a,geo)}
 local(0,1.055,.442,.404,.077,.39,'#d1bf9c')
 local(0,1.245,.866,.388,.248,.388,metal,ring)
 for(let s of [-1,1]){
 local(.194*s,1.245,.44,.023,.87,.023,metal)
 local(.18*s,.9,.212,.022,.421,.022,metal)
 local(.18*s,1.07,.205,.017,.017,.348,metal)
 local(.114*s,1.245,.709,.016,.49,.016,metal)
 local(.04*s,1.245,.709,.014,.54,.014,metal)}
 local(0,1.245,.485,.4,.033,.02,metal)
 if((j+n)%5!==0){local(0,1.271,.648,.326,.326,.022,'#a82035');local(0,1.274,.796,.33,.021,.025,'#d1454e')}
 local(0,.708,.802,.235,.025,.235,'#fffdfa',round)
 local(0,.708,.823,.158,.027,.158,'#ebe5d4',foot)
 local(.15,.702,.805,.015,.013,.248,'#443e37')
 local(-.129,.588,.853,.059,.12,.059,'#b6c8be',foot)
 }
}

add(0,-.09,38,60,.16,80,tiles);add(0,-.02,23.5,49.12,.04,47,carpet)
add(0,6.15,38,60,.3,80,dark);add(0,6.05,23.5,49.12,.1,47,cream)
wall(0,-.2,59,.4,wallMat);wall(0,77,59,.3,dark)
for(let s of [-1,1]){
 wall(29.45*s,38.5,.25,77,wood)
 for(let [a,b] of [[0,6],[10,23],[27,43],[46,47]])wall(hall*s,(a+b)/2,.24,b-a,wallMat)
 for(let z=2;z<48;z+=4){
 add(s*29.25,3,z,.18,6,.1,gold);if(z<47)add(s*29.1,2.45,z,.18,1,.16,warm)
 if(z<47)add(s*27,5.83,z,3.8,.09,.12,warm);add(s*27,5.94,z,4.5,.07,3.6,'#392f30')
 if(z<46&&!([6,10,26].includes(z))){add(s*24.38,3,z,.24,6,.24,gold);add(s*24.23,2.9,z,.09,5.8,.14,'#bc9280')}
 }
 for(let z of [8,25,44.5]){add(s*hall,4.95,z,.36,2.1,z===44.5?3:4,wood);for(let a of [-1,1])add(s*hall,2,z+a*(z===44.5?1.5:2),.38,4,.12,gold)}
 for(let z of [9.975,19.425,32.025,41.475]){wall(s*14.95,z,.81,.81,fluted);add(s*14.95,5.78,z,.94,.4,.94,gold);add(s*14.95,.12,z,.8,.24,.8,gold)}
}
for(let x=-20;x<=20;x+=8)for(let z=4;z<47;z+=8){
 add(x,5.96,z,7.8,.07,7.8,ceiling);crystals(x,z)
 for(let a of [-1,1]){add(x,5.86,z,10.94,.18,.23,cream,a*PI/4);add(x,5.75,z,10.92,.04,.085,warm,a*PI/4)}
 add(x,5.85,z-4,8,.25,.3,cream);add(x-4,5.85,z,.3,.25,8,cream)
 cyl(x,5.64,z,.22,.21,dark);cyl(x,5.53,z,.145,.018,warm)
}
for(let x=-22;x<=22;x+=2){add(x,5.55,4,.37,.52,.48,dark);cyl(x,5.26,4,.23,.08,'!#d5ccff')}
wall(0,1.93,17.15,3.66,dark,.9)
for(let j=0;j<5;j++){add(0,.09*(5-j),3.94+j*.34,5,(5-j)*.18,.36,'#4b4242');add(0,.18*(5-j),4.1+j*.34,5,.02,.04,warm)}
add(0,.009,14,1.82,.016,18,'#a52a39')
for(let s of [-1,1])for(let x of [9.5,10.15]){wall(s*x,2,.6,.84,dark,2.3);for(let y of [.55,1.55])add(s*x,y,2.43,.48,.83,.03,'#393642')}
furniture=true
for(let row=0;row<12;row++)for(let col=0;col<16;col++){
 let x=(col<8?-1:1)*[2.6,5.1,7.6,10.1,13.9,16.4,18.9,21.4][col<8?7-col:col-8],z=8.4+row*3.15
 if((row===0&&abs(x)<11)||(row===11&&col===0))continue
 if(abs(x)===13.9)x+=Math.sign(x)*(-.26)
 tables.push([x,z]);banquet(x,z,tables.length)
}
furniture=false

const glow=painted(128,128,(g,w,h)=>pool(g,64,64,64,'#ffdd8edd'))
glow.transparent=true;glow.depthWrite=false;glow.blending=T.AdditiveBlending
const vent=new T.CylinderGeometry(.5,.5,1,20);vent.rotateZ(PI/2)
const filigree=painted(256,256,(g,w,h)=>{g.fillStyle='#352f2d';g.fillRect(0,0,w,h);for(let x=0;x<256;x+=6)for(let y=0;y<256;y+=6){g.fillStyle=rand()>.65?'#e6cfa0':'#716457';g.fillRect(x,y,2,2)}},1,1,9)
const grey=painted(384,256,(g,w,h)=>{g.fillStyle='#6c655e';g.fillRect(0,0,w,h);g.fillStyle='#c0b6a5';g.fillRect(0,136,w,63);for(let j=0;j<w;j+=64){g.fillStyle='#ffffff63';g.fillRect(j,0,1,h);g.fillRect(0,j,w,1)}pool(g,192,72,132,'#fff2d636')},11,1,48)
add(0,.001,50.9,48.6,.012,7.5,grey)
for(let i=-23;i<=23;i+=2){
 add(i,5.86,50.97,1.92,.16,2.68,filigree)
 for(let s of [-1,1]){add(i,5.77,50.97+s*1.45,2,.22,.09,dark);cyl(i,5.875,50.97+s*2.24,.115,.24,warm)}
}
for(let i=-24;i<=24;i+=2)for(let z of [63.6,66,68.5,71,73.5,76])cyl(i,5.94,z,.116,.16,warm)
wall(0,58.8,36,8.05,wood)
wall(0,66.78,26.38,7.86,stone)
add(0,2.98,70.76,15.1,5.95,.15,wallMat)
wall(0,71.1,13.8,.77,'#43352d',1.03);add(0,1.06,71.1,14,.09,.89,metal)
const logo=painted(768,256,(g,w,h)=>{g.fillStyle='#807464';g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#fff8e2';g.font='italic 92px serif';g.fillText('Le Pilot',384,117);g.font='43px system-ui';g.fillText('領 航 國 際 飯 店',384,197)})
add(0,3.07,70.86,4,1.34,.054,logo)
for(let x=-28;x<=28;x+=2){add(x,3,76.77,1.94,5.94,.13,'#1a2228');add(x,3,76.61,.075,6,.24,'#100f10')
 for(let y of [1.2,4.3,5.9])add(x,y,76.6,2,.078,.2,'#100f10')
 for(let j=0;j<16;j++)add(x+rand()*1.7-.86,rand()*1.4+.2,76.665,.038,.022,.02,rand()<.66?'!#fbd29a':'!#89a6cd')}
for(let x=-18;x<=18;x+=6){wall(x,75.75,3,.86,'#504839',.4);add(x,.65,76.08,3,.49,.18,'#a9502d')}
for(let s of [-1,1]){
 wall(24.51*s,54.93,.26,7.55,stone);wall(24.51*s,61.75,.26,6.1,stone)
 wall(24.51*s,66.87,.26,4.2,wood)
 for(let y of [1,4.15])add(24.32*s,y,65.5,.052,.36,3.5,metal)
 for(let x of [19.2,22.7,26.3]){add(x*s,1.4,76.36,1.59,2.8,.24,'#8a7d72');add(x*s,3.03,76.29,1.8,.28,.28,dark)}
 for(let i of [0,1]){let x=s*(19.91+i*3.05);add(x,3,62.82,.14,6,.2,dark)}
 wall(s*18.82,62.85,1.64,.27,wood);wall(s*23.87,62.85,1.78,.27,wood)
 add(s*21.32,4.55,62.85,3.56,2.9,.28,wood);wall(s*21.25,62.85,.15,.27,dark,3.2)
 add(s*21.3,3.29,63.04,.54,.24,.08,'!#72ffcc')
 for(let x of [19.73,22.87])add(x*s,1.54,62.11,.095,3.07,1.45,wood)
 for(let z of [3,14,19,30,36,40])for(let y of [4.38,5.07]){
 add(s*24.37,y,z,.19,.396,.396,metal,0,vent);add(s*24.26,y,z,.038,.32,.32,dark,0,vent)
 for(let j=-2;j<=2;j++)add(s*24.23,y+j*.054,z,.022,.018,.253,'#cabda9')}
 for(let z of [8,25,44.5]){add(s*24.34,3.56,z,.065,.2,.55,'!#66d595')}
 for(let z of [56,59])add(17.96*s,2.28,z,.31,4.56,.31,dark)
 for(let x of [2,6,10,14]){add(x*s,3,54.65,3.53,5.96,.14,wallMat);add(x*s,.57,54.55,3.59,1.13,.155,wood);add(x*s+1.76,2.93,54.53,.062,5.85,.048,warm)}
}
const doors=[-20.6,-7.32,0,9.55,20.6]
let left=-24.55
for(let x of [...doors,25.66]){
 wall((left+x-1.11)/2,47,x-1.11-left,.34,wood);left=x+1.11
 if(x>24)break
 add(x,4.54,47,2.28,2.92,.44,dark)
 add(x,3.24,47.26,.47,.18,.06,'!#67dcbc');add(x,3.24,46.74,.47,.18,.06,'!#67dcbc')
 for(let s of [-1,1]){
 add(x+s*1.12,1.54,47,.105,3.08,.54,metal)
 add(x+s*1.13,1.5,47.75,.075,2.99,1.01,wood)
 add(x+s*1.03,1.2,48.07,.07,.61,.046,metal)
 add(x+s*1.51,1.88,47.235,.135,.43,.095,warm)
 add(x+s*1.51,1.88,47.308,1.36,1.54,.009,glow)
 }
}
add(0,4.86,47,49.12,2.1,.4,dark)
for(let x of [-14.5,14.5]){add(x,3,47.19,5.95,5.95,.03,stone);add(x,.54,47.22,5.95,1.08,.035,wood);for(let s of [-1,1])add(x+2.96*s,3,47.23,.064,5.9,.05,warm)}
const curtain=painted(760,740,(g,w,h)=>{let a=photos[1];g.drawImage(a,0,0,a.width,a.height,0,0,w,h)})
add(2.99,1.66,47.26,3.56,3.32,.09,curtain)
for(let x of [-8.42,8.42]){
 for(let y of [.55,1.15,1.75,2.35,2.95]){cyl(x,y,1.96,.32,.39,dark);add(x,y,2.14,.21,.21,.042,'!#bba2ff')}
}
for(let x of [-20.3,20.3])wall(x,1.26,5.85,2.11,dark,.87)
for(let x of [-5,5]){let l=new T.PointLight(0xb8a1ff,38,11,1.65);l.position.set(x,4.61,3.48);S.add(l)}
for(let x of [-15,0,15]){let l=new T.PointLight(0xffdfb4,17,10,1.7);l.position.set(x,4,50);S.add(l)}
function detail(x,z){$('jump').title='目前位置 '+x.toFixed(1)+' / '+z.toFixed(1)}

function panel(name,x,y,z,w,h,a,px=0,py=0,sub='天成醫療體系',distance=0){
 let normal=[sin(a),cos(a)],id=screens.length,ratio=px?px/py:w/h
 add(x-normal[0]*.075,y,z-normal[1]*.075,w+.16,h+.16,.12,dark,a)
 let mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial());mesh.position.set(x,y,z);mesh.rotation.y=a;mesh.userData.id=id;S.add(mesh)
 let base=canvas(1800,min(1800,Math.round(1800/ratio)));if(ratio<1){base.height=1600;base.width=1600*ratio}
 if(ratio>10){base.width=4096;base.height=Math.round(4096/ratio)}
 if(small){base.width=Math.round(base.width*.47);base.height=Math.round(base.height*.47)}let g=base.getContext('2d'),W=base.width,H=base.height,n=ratio>10?7:1
 for(let i=0;i<n;i++){
 let b=W/n;g.save();g.translate(i*b,0);g.beginPath();g.rect(0,0,b,H);g.clip()
 let grad=g.createLinearGradient(0,0,b,H);grad.addColorStop(0,'#38091f');grad.addColorStop(.55,'#b41d36');grad.addColorStop(1,'#470621');g.fillStyle=grad;g.fillRect(0,0,b,H)
 for(let j=0;j<18;j++){g.beginPath();g.moveTo(0,H*(.66+j*.02));g.bezierCurveTo(b*.33,H*1.23,b*.72,H*(.84+j*.02),b,H*(.22+j*.028));g.strokeStyle='#ffd78e88';g.lineWidth=H*.002;g.stroke()}
 for(let j=0;j<180;j++){g.fillStyle='#ffdc9077';g.fillRect(rand()*b,rand()*H,rand()*H*.007,rand()*H*.007)}
 g.fillStyle='#ffedbe';g.textAlign='center';g.textBaseline='middle'
 function word(str,size,t){g.font='bold '+min(size*H,b*.15)+'px serif';g.fillText(str,b/2,H*t,b*.87)}
 word(sub,.12,.22);word('2027',.21,.43);word('天成旺年會',.25,.67);g.restore()
 }
 screens.push({name,x,y,z,w,h,a,normal,px,py,base,mesh,distance:distance||max(3,w*.93),config:blank()})
 $('which').add(new Option(name,id));update(id)
}
function blank(){return {src:'',fit:'stretch',zoom:100,dx:0,dy:0,light:100}}
function update(id){
 let p=screens[id],s=p.config,img=p.img||p.base,ratio=p.px?p.px/p.py:p.w/p.h
 let W=min(R.capabilities.maxTextureSize,small?(ratio>10?4096:ratio>1?(p.img?2048:900):(p.img?768:480)):8192,ratio>10?8192:ratio>1?max(1800,min(4096,img.width)):1200),H=Math.round(W/ratio)
 let a=p.buf||(p.buf=canvas(W,H));a.width=W;a.height=H;let g=a.getContext('2d')
 g.fillStyle='#090911';g.fillRect(0,0,W,H)
 let scale=(s.fit==='cover'?max:min)(W/img.width,H/img.height),w=(s.fit==='stretch'?W:img.width*scale)*s.zoom/100,h=(s.fit==='stretch'?H:img.height*scale)*s.zoom/100
 g.drawImage(img,(W-w)/2+W*s.dx/100,(H-h)/2+H*s.dy/100,w,h)
 let m=p.mesh.material;if(m.map)m.map.dispose();m.map=texture(a);m.color.setScalar(s.light/100);m.needsUpdate=true
}
panel('主舞台 LED',0,3.1,.24,15.36,4.32,0,3840,1080)
for(let s of [-1,1])panel(s<0?'舞台左屏':'舞台右屏',s*20.3,2.65,.25,5.44,3.36,0,1920,1080,'天成醫療體系',6.1)
panel('後方長條 LED',0,4.86,46.72,48.64,1.92,PI,15792,624,'天成醫療體系',34)
panel('大廳西側主背板',-13.34,1.77,66.8,7.4,3.54,-PI/2,0,0,'歡迎蒞臨',6.6)
panel('電梯旁橫屏',-24.15,3.05,65.2,3.05,1.68,PI/2,0,0,'活動資訊',5.1)
panel('大廳東側背板',13.34,1.77,66.8,7.4,3.54,PI/2,0,0,'歡迎蒞臨',6.6)
panel('東端簽名背板',24.12,1.48,56.6,5.45,2.96,-PI/2,0,0,'貴賓簽到',5.15)
panel('西端互動背板',-24.12,1.48,56.6,5.45,2.96,PI/2,0,0,'互動拍照',5.15)
panel('東側大廳橫屏',24.15,3.05,65.2,3.05,1.68,-PI/2,0,0,'活動資訊',5.1)
for(let u of [-23,-18.4,-10.2,-2.6,5.25,11.5,18.4,23])panel('廳門直屏 '+(u<0?'西':'東')+abs(u).toFixed(1)+'m',u,1.8,47.33,.83,1.3,0,0,0,'宴會廳',2.75)
for(let u of [-15.2,-8.2,8.2,15.2])panel('包廂側直屏 '+(u<0?'西':'東')+abs(u).toFixed(1)+'m',u,1.84,54.55,.83,1.3,PI,0,0,'迎賓接待',2.8)
for(let {geo,m,furniture,arr} of batches.values()){
 let inst=new T.InstancedMesh(geo,m,arr.length);arr.forEach((a,i)=>inst.setMatrixAt(i,a));S.add(inst);if(furniture)furn.push(inst)
}
batches.clear()

let x=0,z=37,yaw=0,pitch=.025,chairs=true,auto=null,keys={},drag=null,last=0,dirty=true
const routes=[
[[-22.1,68],[-22.1,51.4],[-20.5,50.8],[-1.4,50.8],[0,49.6],[0,44],[0,25],[0,8.2]],
[[-20,66],[-15,66],[-13.8,72.8],[13.6,72.8],[16,68],[22.1,66],[22.1,51.6],[20,50],[-20,50],[-22.1,51.6],[-22.1,66],[-20,66]]]
let places=[['廳內入口',0,44,0],['中央紅毯',0,24,0],['主舞台前',0,8,0],['後方長屏',0,19,PI],['領航大廳',-12,73,PI/2],['西側入口',-22.1,67,0],['東側入口',22.1,67,0],['迎賓長廊',-20,50,PI/2],['紅幕入口',1,51,0],['西廊',-27,45,0],['東廊',27,12,PI]]
places.forEach(([name],i)=>$('jump').add(new Option('前往　'+name,i)))
$('jump').onchange=e=>{let [,a,b,t]=places[e.target.value];teleport(a,b,t);e.target.blur()}
function stop(){auto=null;$('stop').hidden=true;$('hint').hidden=true}
function teleport(a,b,t,p=0){stop();x=a;z=b;yaw=t;pitch=p;dirty=true}
function start(i){$("reference").hidden=true;$('editor').hidden=true;let path=routes[i];teleport(...path[0],i?1.57:0);auto={path,n:1,offset:0};$('stop').hidden=false;$('hint').hidden=false;$('hint').textContent=(i?'外圈':'內穿')+'導覽中 · 拖曳環視或按移動鍵接手'}
$('inner').onclick=()=>start(0);$('outer').onclick=()=>start(1);$('stop').onclick=stop
function free(a,b){
 if(abs(a)>29||b<.52||b>76.45)return false
 for(let [u,v,w,d] of walls)if(abs(a-u)<w+.24&&abs(b-v)<d+.24)return false
 return !chairs||!tables.some(([u,v])=>(a-u)**2+(b-v)**2<1.31**2)
}
function nearest(a,b){if(free(a,b))return [a,b];for(let r=.2;r<6;r+=.2)for(let t=0;t<TAU;t+=.19)if(free(a+r*cos(t),b+r*sin(t)))return [a+r*cos(t),b+r*sin(t)];return [0,73]}
function toggle(){chairs=!chairs;furn.forEach(i=>i.visible=chairs);$('desk').textContent=chairs?'隱藏桌椅':'顯示桌椅';[x,z]=nearest(x,z);dirty=true}
$('desk').onclick=toggle;$('seats').onclick=toggle
let map=$('map'),g=map.getContext('2d')
function mapDraw(){
 g.setTransform(6.6,0,0,6.6,200,12);g.fillStyle='#192d36';g.fillRect(-31,-2,62,82);g.fillStyle='#344957';g.fillRect(-29,0,58,77);g.fillStyle='#566372';g.fillRect(-hall,0,2*hall,47)
 g.fillStyle='#ddd8c9';for(let [a,b,w,d] of walls)g.fillRect(a-w,b-d,w*2,d*2)
 if(chairs){g.fillStyle='#98a3a6';for(let [a,b] of tables){g.beginPath();g.arc(a,b,.87,0,TAU);g.fill()}}
 for(let p of screens){g.save();g.translate(p.x,p.z);g.rotate(-p.a);g.fillStyle='#f7c66e';g.fillRect(-p.w/2,-.36,p.w,.72);g.restore()}
 if(auto){g.beginPath();for(let [a,b] of auto.path)g.lineTo(a,b);g.strokeStyle='#ffcf83';g.lineWidth=.42;g.stroke()}
 g.textAlign='center';g.font='bold 2.4px system-ui';g.fillStyle='#fff';g.fillText('舞 台',0,3);g.fillText('迎賓區',0,51);g.fillText('領 航 大 廳',0,74)
 g.save();g.translate(x,z);g.rotate(yaw);g.fillStyle='#60fff4';g.beginPath();g.moveTo(0,-2.4);g.lineTo(1.6,1.6);g.lineTo(0,.9);g.lineTo(-1.6,1.6);g.closePath();g.fill();g.restore()
 $('where').textContent=z>62?'領航大廳':abs(x)>hall?(x<0?'西廊':'東廊'):z>47?'迎賓區':z<7?'主舞台':'宴會廳'
}
map.onclick=e=>{let b=map.getBoundingClientRect();teleport(...nearest(((e.clientX-b.left)*400/b.width-200)/6.6,((e.clientY-b.top)*536/b.height-12)/6.6),yaw)}
function key(k,on){if(on)stop();keys[k]=on;dirty=true}
window.onkeydown=e=>{if($('project').open||e.target.matches('input')||e.ctrlKey||e.metaKey)return;let k=e.key.toLowerCase();if(['w','a','s','d','q','e','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){e.preventDefault();key(k,true)}if(k==='escape'){stop();$('editor').hidden=true}}
window.onkeyup=e=>key(e.key.toLowerCase(),false);window.onblur=()=>{keys={};drag=null}
for(let el of document.querySelectorAll('[data-key]')){el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);key(el.dataset.key,true)};el.onlostpointercapture=()=>key(el.dataset.key,false)}
let v=$('view'),ray=new T.Raycaster()
v.onpointerdown=e=>{v.setPointerCapture(e.pointerId);drag={i:e.pointerId,a:e.clientX,b:e.clientY,t:yaw,p:pitch,o:auto?.offset||0,m:false}}
v.onpointermove=e=>{if(drag?.i!==e.pointerId)return;let dx=e.clientX-drag.a,dy=e.clientY-drag.b;if(hypot(dx,dy)>4)drag.m=true;if(!drag.m)return
 let scale=1.8/innerHeight;pitch=clamp(drag.p+dy*scale,-1.36,1.36);if(auto)auto.offset=drag.o-dx*scale;else yaw=drag.t-dx*scale;dirty=true}
v.onpointercancel=()=>drag=null
v.onpointerup=e=>{if(drag?.i!==e.pointerId)return;let click=!drag.m;drag=null;if(!click)return
 ray.setFromCamera(new T.Vector2(e.clientX/v.clientWidth*2-1,1-e.clientY/v.clientHeight*2),C)
 let hit=ray.intersectObjects(S.children,false)[0];if(hit?.object.userData.id!==undefined)openPanel(hit.object.userData.id)}
function loop(now,testing=false){
 let dt=clamp((now-last)/1000,0,.08);last=now
 if(auto){
 let [a,b]=auto.path[auto.n],len=hypot(a-x,b-z),t=min(1,dt*1.85/max(len,.001)),heading=Math.atan2(a-x,z-b)+auto.offset
 yaw+=Math.atan2(sin(heading-yaw),cos(heading-yaw))*min(1,dt*4);x+=(a-x)*t;z+=(b-z)*t;if(t===1&&++auto.n===auto.path.length){if(auto.path===routes[0])yaw=0;stop()};dirty=true
 }else{
 let f=+(keys.w||keys.arrowup||0)-(keys.s||keys.arrowdown||0),l=+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),turn=+!!keys.e-!!keys.q
 if(f||l||turn){yaw+=turn*dt*1.65;let speed=(keys.shift?7:3.1)*dt/max(1,hypot(f,l)),a=x+speed*(f*sin(yaw)+l*cos(yaw)),b=z+speed*(-f*cos(yaw)+l*sin(yaw));if(free(a,z))x=a;if(free(x,b))z=b;dirty=true}
 }
 if(dirty&&!testing){C.position.set(x,1.63,z);C.rotation.set(pitch,-yaw,0,'YXZ');detail(x,z);R.render(S,C);mapDraw();dirty=false}
 if(!testing)requestAnimationFrame(loop)
}
window.addEventListener('resize',()=>dirty=true)

let current=0,db,controls=[['zoom','縮放',30,250],['dx','水平位移',-100,100],['dy','垂直位移',-100,100],['light','亮度',25,160]]
function face(){
 let p=screens[current],dist=p.distance,[a,b]=nearest(p.x+p.normal[0]*dist,p.z+p.normal[1]*dist)
 teleport(a,b,Math.atan2(p.x-a,b-p.z),Math.atan2(p.y-1.63,hypot(p.x-a,p.z-b)))
}
function refresh(){
 let p=screens[current],s=p.config;$('which').value=current;$('fit').value=s.fit
 $('preview').src=s.src||p.base.toDataURL('image/jpeg',.8);$('px').textContent=p.px?'飯店規格 '+p.px+' × '+p.py+' px':'估計 '+p.w+' × '+p.h+' m'
 $('dims').textContent=p.img?'圖檔 '+p.img.width+' × '+p.img.height+(p.px&&(p.img.width!==p.px||p.img.height!==p.py)?' · 規格不同':''):'目前為活動示意稿'
 for(let [k] of controls){$(k).value=s[k];$(k+'Val').textContent=s[k]+'%'}
}
function openPanel(id){$("reference").hidden=true;stop();current=id;$('editor').hidden=false;refresh()}
$('design').onclick=()=>{openPanel(current);face()};$('which').onchange=e=>{openPanel(+e.target.value);face()};$('face').onclick=face
$('closeEdit').onclick=()=>{$('editor').hidden=true;v.focus()}
function apply(){update(current);dirty=true;persist()}
$('fit').onchange=e=>{screens[current].config.fit=e.target.value;apply()}
for(let [k,title,low,high] of controls){
 $('sliders').insertAdjacentHTML('beforeend','<div>'+title+'　<small id="'+k+'Val"></small><input type=range id="'+k+'" min="'+low+'" max="'+high+'"></div>')
 $(k).oninput=e=>{screens[current].config[k]=+e.target.value;$(k+'Val').textContent=e.target.value+'%';update(current);dirty=true}
 $(k).onchange=persist
}
$('reset').onclick=()=>{let p=screens[current];p.config=blank();p.img=null;apply();refresh()}
$('sync').onclick=()=>{for(let j of [1,2]){screens[j].config={...screens[current].config};screens[j].img=screens[current].img;update(j)}dirty=true;persist()}
async function decode(src){if(!src)return null;if(!/^data:image\/(png|jpeg|webp);base64,/.test(src))throw Error();let a=new Image();a.src=src;await a.decode();return a}
$('upload').onchange=e=>{let id=current,f=e.target.files[0];if(!f)return;e.target.value='';let reader=new FileReader();reader.onload=async()=>{try{let img=await decode(reader.result);screens[id].img=img;screens[id].config={...blank(),src:reader.result};update(id);refresh();dirty=true;persist()}catch{alert('請使用 JPG、PNG 或 WebP 圖片')}};reader.readAsDataURL(f)}
function pack(){return {format:'pilot3d-2',art:screens.map(p=>p.config),camera:[x,z,yaw,pitch],chairs}}
async function restore(data,manual){
 if(data.format==='pilot3d-1'&&data.art.length===20){
 if(!confirm('舊版點位已更新。保留舞台、後屏、大廳及簽名牆的前 8 組圖稿，其他點位請重新指定。繼續載入？'))return
 data.art=screens.map((p,i)=>i<8?data.art[i]:blank());data.format='pilot3d-2'
 }
 if(data.format!=='pilot3d-2'||data.art.length!==screens.length||data.camera.length!==4||!data.camera.every(Number.isFinite))throw Error()
 let imgs=await Promise.all(data.art.map(s=>{if(!controls.every(([k,t,l,h])=>Number.isFinite(s[k])&&s[k]>=l&&s[k]<=h)||!['stretch','cover','contain'].includes(s.fit))throw Error();return decode(s.src)}))
 screens.forEach((p,i)=>{p.config=data.art[i];p.img=imgs[i];update(i)})
 if(manual){if(chairs!==data.chairs)toggle();let [a,b,t,p]=data.camera;teleport(...nearest(a,b),t,p);persist()}
 refresh();dirty=true
}
function persist(){if(qa)return;
 $('statusMsg').textContent='請匯出專案備份。'
 if(!db)return
 let tr=db.transaction('art','readwrite');tr.objectStore('art').put(pack(),1);tr.oncomplete=()=>$('statusMsg').textContent='圖稿已存入此瀏覽器。'
}
if(!qa)try{let req=indexedDB.open('PilotWalk2027v3',1);req.onupgradeneeded=()=>req.result.createObjectStore('art');req.onsuccess=()=>{db=req.result;let read=db.transaction('art').objectStore('art').get(1);read.onsuccess=()=>{if(read.result)restore(read.result,false).catch(()=>$('statusMsg').textContent='無法讀取上次圖稿')}}}catch{}
function download(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('more').onclick=()=>{stop();$('project').showModal()};$('ok').onclick=()=>$('project').close()
$('save').onclick=()=>download(new Blob([JSON.stringify(pack())],{type:'application/json'}),'天成旺年會3D.json')
$('load').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f||!confirm('以此專案取代目前設定？'))return;try{await restore(JSON.parse(await f.text()),true);$('project').close()}catch{alert('請選擇 3D 版匯出的專案')}}
$('shot').onclick=$('photo').onclick=()=>{R.render(S,C);v.toBlob(b=>download(b,'天成旺年會-'+$('where').textContent+'.png'))}
if(small)$('radar').open=false
new ResizeObserver(()=>{resize();dirty=true}).observe(v);loop(0);$('loading').hidden=true;setTimeout(()=>{if(!auto)$('hint').hidden=true},6000)

const refs=[
['西側入口','17:52:50 · 00:17',-22.1,61,0,0],
['迎賓長廊','17:52:50 · 00:27',-15,50.8,PI/2,0],
['紅幕旁廳門','17:52:50 · 00:36',-1.05,49.4,.95,0],
['東側簽名牆','17:49:10 · 01:18',20,60.7,.79,0]]
let refIndex=0
function compare(i){
 refIndex=(i+refs.length)%refs.length
 let [title,time,a,b,t,p]=refs[refIndex]
 $('editor').hidden=true;$('reference').hidden=false
 $('refTitle').textContent=title+'　'+time
 $('refPic').src=photos[refIndex+2].src
 teleport(...nearest(a,b),t,p)
}
$('refOpen').onclick=()=>compare(refIndex)
$('prevRef').onclick=()=>compare(refIndex-1)
$('nextRef').onclick=()=>compare(refIndex+1)
$('refClose').onclick=()=>$('reference').hidden=true

if(qa){
 const log=$('result');log.hidden=false;log.textContent='3D 功能測試 · '+innerWidth+' × '+innerHeight
 function check(b,s){log.textContent+='\n'+(b?'✓ ':'✗ ')+s;if(!b)throw Error(s)}
 for(let i=0;i<2;i++){
  $(i?'outer':'inner').click();let n=0,valid=true
  while(auto&&n++<4000){loop(last+35,true);if(!free(x,z))valid=false}
  check(valid&&!auto&&hypot(x-routes[i].at(-1)[0],z-routes[i].at(-1)[1])<.001,(i?'外圈':'內穿')+' · '+n+' 步')
 }
 for(let j of [4,0,1,3,10]){
  openPanel(j);face();C.position.set(x,1.63,z);C.rotation.set(pitch,-yaw,0,'YXZ');R.render(S,C)
  let c=canvas(320,180),g=c.getContext('2d');g.fillStyle='#00ff22';g.fillRect(0,0,320,180)
  let file=new File([await new Promise(r=>c.toBlob(r))],'test.png',{type:'image/png'}),dt=new DataTransfer();dt.items.add(file)
  $('upload').files=dt.files;$('upload').dispatchEvent(new Event('change'))
  for(let n=0;n<100&&!screens[j].img;n++)await new Promise(r=>setTimeout(r,25))
  R.render(S,C);let gl=R.getContext(),pixel=new Uint8Array(4);gl.readPixels(Math.floor(gl.drawingBufferWidth/2),Math.floor(gl.drawingBufferHeight/2),1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
  check(screens[j].img?.width===320&&pixel[1]>190&&pixel[0]<100,screens[j].name+' · PNG 換圖及畫面讀回')
  $('reset').click()
 }
 $('closeEdit').click();teleport(0,37,0);log.textContent+='\n測試完成 · 點此返回';log.onclick=()=>location.replace(location.pathname)
}

}catch(err){let el=document.getElementById('loading');el.hidden=false;el.textContent='請用支援 WebGL 2 的瀏覽器開啟。'+err.message;console.error(err)}
