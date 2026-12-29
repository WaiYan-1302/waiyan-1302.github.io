// Lines are grouped to stay legible on the water.
const copy={
 guitar:["Hi, I'm Wai Yan Lin","from Kyushu University","Faculty of Interdisciplinary","Science and Innovation"],
 laptop:["Programming & Specialization","Python · Electronics · Web","Game Development · Data Analysis","Signal Processing"],
 vending:["Hobbies","Guitar · Music · Tinkering","Cycling · Reading · Exploring"],
 phone:["Contact","waiyanlynn3142@gmail.com"]
};
const el=document.querySelector('canvas'),ctx=el.getContext('2d'),live=document.querySelector('output');
const mobile=matchMedia('(max-aspect-ratio:1/1)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const images={},buttons=[...document.querySelectorAll('button')];
const border=4;
let W,H,pad,left,water,letters,selected='guitar',hover='',rings=[],last=0,start=-500;
function buffer(w,h){
 const c=document.createElement('canvas'); c.width=w;c.height=h;
 const g=c.getContext('2d');g.imageSmoothingEnabled=false;return g
}
function sprite(g,n,x,y,f=0){
 const [w,h,count=1]=atlas.items[n];
 g.drawImage(images[n],Math.floor(f%count)*w,0,w,h,x,y,w,h)
}
function layout(){
 const box=el.getBoundingClientRect();
 const [sw,sh]=mobile.matches?[540,900]:[960,540];
 const scale=Math.min(box.width/sw,box.height/sh);
 W=el.width=Math.round(box.width/scale);H=el.height=Math.round(box.height/scale);
 left=Math.floor((W-sw)/2);pad=Math.floor((H-sh)/2);
 ctx.imageSmoothingEnabled=false;
 water=buffer(W+border*2,H);letters=buffer(W,H);
 for(const b of buttons){
   let [,x,y]=atlas.scene.find(row=>row[0]===b.id),[w,h]=atlas.items[b.id];
   if(b.id==='guitar'){x+=12;w-=24}
   if(b.id==='laptop')w-=5;
   if(b.id==='phone'){
     const target=Math.max(44,Math.ceil(40/scale));
     x+=(w-target)/2;y+=(h-target)/2;w=h=target;
   }
   if(b.id==='guitar')w-=9;
   Object.assign(b.style,{left:100*(x+left)/W+'%',top:100*(y+pad)/H+'%',width:100*w/W+'%',height:100*h/H+'%'})
 }
 label();draw(performance.now())
}
function label(){
 let g=letters;g.clearRect(0,0,W,H);g.save();
 g.translate(left,pad);
 const long=selected==='laptop',contact=selected==='phone';
 const intro=selected==='guitar';
 if(intro){
   if(mobile.matches)g.transform(1,-.30,.48,.90,44,648);
   else g.transform(.98,-.47,.68,.84,506,268);
 }else if(long){
   if(mobile.matches)g.transform(1,-.27,.40,.96,39,662);
   else g.transform(.99,-.43,.49,.92,515,292);
 }else if(mobile.matches)g.transform(1,-.32,.58,.92,54,contact?697:653);
 else g.transform(.98,-.51,.77,.82,521,contact?322:294);
 const lines=copy[selected];
 let maxWidth=long?403:395;
 lines.forEach((line,i)=>{
   let size=intro?[40,28,23,23][i]:long?[30,23,23,23][i]:contact?[41,27][i]:[41,29,22][i];
   let y=intro?[0,42,79,108][i]:long?[0,49,85,121][i]:[0,49,90,125][i];
   g.font='700 '+size+'px Pixel, monospace';
   g.fillStyle='#004f7cce';g.fillText(line,0,y+3,maxWidth);
   g.fillStyle='#efffff';g.fillText(line,0,y,maxWidth)
 });
 if(intro) {
   g.globalAlpha=.34;g.fillStyle='#003852';g.fillRect(0,133,81,54);
   g.globalAlpha=.93;g.drawImage(images.flag,0,130,81,54)
 }
 g.restore();live.textContent=copy[selected].join(' ')
}
function choose(n){
 hover=n;if(selected!==n){selected=n;label();start=performance.now()}
 draw(performance.now())
}
for(const b of buttons){
 for(const type of ['pointerenter','click','focus'])b.addEventListener(type,()=>choose(b.id));
 for(const type of ['pointerleave','blur'])b.addEventListener(type,()=>{hover='';draw(performance.now())})
}
// Explicit activation only. First touch reveals the address, second opens mail.
let armed=false;
document.querySelector('#phone').addEventListener('click',e=>{
 if(e.pointerType==='touch' && !armed){armed=true;return}
 location.href='mailto:'+copy.phone[1]
});
document.addEventListener('pointerdown',e=>{if(e.target.id!=='phone')armed=false});
el.onpointerdown=e=>{
 const r=el.getBoundingClientRect();rings.push([(e.clientX-r.x)*W/r.width,(e.clientY-r.y)*H/r.height,performance.now()]);rings=rings.slice(-10)
};
function draw(ms){
 const t=reduced.matches?0:ms/1000,g=water;
 // One continuous ocean. The extra columns supply the moving water at both edges.
 const width=W+2*border;
 // Cover the viewport without rotating the reflections or repeating the sea.
 const scale=Math.max(width/images.ocean.width,H/images.ocean.height);
 const sw=width/scale,sh=H/scale;
 g.drawImage(images.ocean,(images.ocean.width-sw)*.66,(images.ocean.height-sh)*.5,sw,sh,0,0,width,H);
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=.083;
 for(const [name,dx,dy] of [['caustics-a',5,2],['caustics-b',-3,4]]){
   // Tilt the caustics only. The fill itself stays viewport-sized.
   const pattern=g.createPattern(images[name],'repeat');
   const angle=dx>0?-16:-11;
   pattern.setTransform(new DOMMatrix().rotate(angle).scale(1,.79)
     .translate(Math.round(t*dx)%256,Math.round(t*dy)%256));
   g.fillStyle=pattern;g.fillRect(0,0,width,H)
 }
 g.restore();
 for(let i=0;i<28;i++)sprite(g,'sparkle',(i*283+13)%width,(i*109+19)%H,t*9+i*3);
 for(const [x,y] of [[44,312],[428,349],[165,433],[314,454]])sprite(g,'ripple',x+left+border-32,y-16+pad,t*10+x);
 rings=rings.filter(r=>ms-r[2]<900);
 if(!reduced.matches)for(const [x,y,born] of rings)sprite(g,'ripple',Math.round(x)+border-32,Math.round(y)-16,(ms-born)/75);
 // Low-resolution horizontal strips move only water. Letters follow at half strength.
 const progress=reduced.matches?1:Math.min(1,Math.max(0,(ms-start)/340));
 for(let y=0;y<H;y+=3){
  const a=Math.sin(y*.137+t*1.7)+.76*Math.sin(y*.056-t*2);
  ctx.drawImage(g.canvas,border+Math.round(a),y,W,3,0,y,W,3);
  ctx.globalAlpha=Math.min(1,progress*2)*(.94+.05*Math.sin(y*3+t));
  ctx.drawImage(letters.canvas,0,y,W,3,Math.round(a*.65+(1-progress)*8*Math.sin(y)),y,W,3);
  ctx.globalAlpha=1
 }
 // Hold the concrete in world coordinates, outside the wave displacement pass.
 ctx.save();ctx.translate(left,pad);
 for(const [name,x,y,f] of atlas.scene){
   if(name!=='ruins')continue;
     ctx.save();ctx.shadowColor='rgba(0,47,79,.54)';ctx.shadowOffsetX=-3;ctx.shadowOffsetY=4;ctx.shadowBlur=4;
     sprite(ctx,name,x,y,f);ctx.restore();
     sprite(ctx,'waterline',x,y,f*16+Math.floor(t*8)%16)
 }
 for(const [n,x,y] of atlas.scene){
   if(n==='ocean'||n==='ruins')continue;
   const f=t*(atlas.items[n][3]||0);
   if(n===hover){
    ctx.save();ctx.shadowColor='white';ctx.shadowBlur=4;
    for(const [u,v] of [[-1,0],[1,0],[0,-1],[0,1]]){
      ctx.shadowOffsetX=u;ctx.shadowOffsetY=v;sprite(ctx,n,x,y,f)
    }ctx.restore()
   }
   sprite(ctx,n,x,y,f)
 }
 ctx.restore();
}
// Render at most 30 times per second.
function tick(now){
 if(now-last>=1000/30){draw(now);last=now}
 if(!reduced.matches)requestAnimationFrame(tick)
}
async function boot(){
 await Promise.all(Object.keys(atlas.items).map(async n=>{
   let img=images[n]=new Image();img.src='assets/'+n+'.png';await img.decode()
 }));
 // A replacement guitar.png may be any number of 160 x 192 cells in a row.
 const player=images.guitar;
 if(player.height!==192 || player.width%160)throw Error('Expected a single strip of 160 x 192 guitar frames');
 atlas.items.guitar=[160,192,player.width/160,8];
 await document.fonts.load('700 41px Pixel');layout();
 window.onresize=layout;reduced.onchange=()=>{layout();if(!reduced.matches)requestAnimationFrame(tick)};
 if(!reduced.matches)requestAnimationFrame(tick)
}
boot()
