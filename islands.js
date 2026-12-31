// Island artwork uses the same 480 x 480 local grid as Breeze.pxo.
const destinations={
 workshop:{name:'Projects',sub:'Electronics & programming',entries:[
 ['OYM Hub','A workspace for camp staff to track tasks, share announcements and find the tools they use together.'],
 ['Lingoloop','A vocabulary app that helps me review new words.'],
 ['BCI Virtual Lab','Experiments with synthetic EEG signals to explore how patterns in brain activity can be classified.']]},
 campus:{name:'Education',sub:'From Myanmar to Japan',entries:[
 ['2024 · MEXT Scholarship','I moved from Myanmar to Japan as a MEXT undergraduate scholar.'],
 ['Kyushu University','School of Interdisciplinary Science and Innovation, Ito Campus, Fukuoka.'],
 ['Research interests','Electronics, biosignal processing and brain–computer interfaces.']]},
 camp:{name:'Social Work',sub:'Community & volunteering',entries:[
 ['FOSA','As vice president, I help coordinate cultural events and performances for international students.'],
 ['OYM Summer Camp','I worked as a camp counselor and later joined the IT team.'],
 ['ISICON','I help students get to know one another through welcome activities and game days.']]}
};
const boat=document.getElementById('skiff'),detail=document.querySelector('dialog');
const ports=atlas.map.locations;
let captions;
let away=false,activePort='',mapScale,locations,boatXY,waiting=false;
const mapZoom=.8;
function boxButton(node,x,y,w,h){
 Object.assign(node.style,{left:(left+x)*100/W+'%',top:(pad+y)*100/H+'%',width:w*100/W+'%',height:h*100/H+'%'})
}
function captionTarget(button,dx,dy,w,h,width,height,angle){
 const area=button.firstElementChild||button.appendChild(document.createElement('span'));
 Object.assign(area.style,{position:'absolute',left:100*dx/w+'%',top:100*dy/h+'%',width:100*width/w+'%',height:100*height/h+'%',transformOrigin:'0 50%',transform:'rotate('+angle+'deg)'});
}
function positionMap(){
 const narrow=mobile.matches;
 captions=narrow?[[321,293],[34,495],[287,770]]:[[172,492],[402,413],[707,505]];
 mapScale=(narrow?2/3:8/11)*mapZoom;
 const offsetX=(narrow?270:480)*(1-mapZoom),offsetY=(narrow?450:270)*(1-mapZoom);
 locations=atlas.map[narrow?'portrait':'landscape'].map(([x,y])=>[x+offsetX/mapScale,y+offsetY/mapScale]);
 boatXY=away?(narrow?[413,770]:[448,424]):(narrow?[407,83]:atlas.scene.find(([n])=>n==='skiff').slice(1));
 boxButton(boat,boatXY[0],boatXY[1],88,60);
 if(away)captionTarget(boat,0,52,88,60,88,35,0);
 else boat.replaceChildren();
 boat.setAttribute('aria-label',away?'Paper boat · Return home':'Paper boat · More about me');
 ports.forEach((id,i)=>{
  const node=document.getElementById(id),[x,y]=locations[i];
  node.hidden=!away;
  boxButton(node,(x+43)*mapScale,(y+18)*mapScale,394*mapScale,403*mapScale);
  const [cx,cy]=captions[i];
  captionTarget(node,cx/mapScale-x-51,(cy-31)/mapScale-y-18,394,403,[165,182,201][i]/mapScale,44/mapScale,-26.6)
 });
}
function goMap(value){
 hideHint();cancelExpiry();away=value;waiting=false;activePort='';hover='';armed=false;selected='';
 buttons.forEach(b=>b.hidden=away);
 el.setAttribute('aria-label',away?'Three islands. Choose Projects, Education or Social Work.':'Guitarist on a tiny island in the sea. Choose an object to read its story.');
 positionMap();scheduleHint();start=performance.now();label();draw(start);
 if(!reduced.matches)el.animate([{opacity:.62},{opacity:1}],{duration:340});
}
function mapText(g){
 g.save();g.translate(left,pad);
 const narrow=mobile.matches;

 ports.forEach((id,i)=>{
  const [x,y]=captions[i];
  g.save();g.translate(x,y);
  g.transform(.97,-.49,.66,.84,0,0);
  g.font='700 '+(narrow?31:30)+'px Pixel,monospace';
  g.strokeStyle="#003659b8";g.lineWidth=2.8;g.strokeText(destinations[id].name,0,1,194);
  g.fillStyle="#06375c";g.fillText(destinations[id].name,0,3,194);
  g.fillStyle=activePort===id?'#ffe59b':'#f8ffff';g.fillText(destinations[id].name,0,0,194);
  g.restore()
 });
 g.font='700 21px Pixel,monospace';g.textAlign='center';
 const [x,y]=boatXY;g.fillStyle='#054974';g.fillText('Home',x+44,y+69);
 g.fillStyle='#fff';g.fillText('Home',x+44,y+67);
 g.restore()
}
function mapArt(t){
 ctx.save();ctx.scale(mapScale,mapScale);
 locations.forEach(([x,y],i)=>{
   const id=ports[i];ctx.save();ctx.translate(x,y);
   ctx.save();
   ctx.shadowColor='rgba(0,36,75,.63)';ctx.shadowBlur=9;ctx.shadowOffsetX=-5;ctx.shadowOffsetY=7;
   sprite(ctx,id+'-land',0,0);ctx.restore();
   sprite(ctx,id+'-foam',0,0,t*8+4*i);
   sprite(ctx,id+'-shade',0,0);
   if(activePort===id){ctx.shadowColor='#fffbcf';ctx.shadowBlur=9}
   sprite(ctx,id,0,0);
   ctx.shadowBlur=0;ctx.shadowColor='transparent';
   if(id==='campus'){
     for(const [key,u,v] of atlas.map.campusCanopies) sprite(ctx,key,u,v,t*atlas.items[key][3]);
   }
   if(id==='workshop')sprite(ctx,'scope',199,224,t*8);
   if(id==='camp'){sprite(ctx,'bench',0,0);sprite(ctx,'embers',0,0)}
   ctx.restore()
 });
 ctx.restore()
}
function drawBoat(t){
 const [x,y]=boatXY;
 ctx.save();
 sprite(ctx,'skiff-shade',x+Math.round(1.6*Math.sin(t*1.3)),y+Math.round(1.3*Math.sin(t*2.6)));
 sprite(ctx,'wake',x,y,t*8);
 if(hover==='skiff'){ctx.shadowColor='#fff';ctx.shadowBlur=3}
 sprite(ctx,'skiff',x+Math.round(1.6*Math.sin(t*1.3)),y+Math.round(1.3*Math.sin(t*2.6)));
 ctx.restore()
}
boat.onpointerenter=e=>{if(away&&e.pointerType!=='touch'){hover='skiff';draw(performance.now())}};
boat.onpointerleave=()=>{if(away){hover='';draw(performance.now())}};
boat.addEventListener('click',e=>{
 if(!away&&(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents))choose('skiff','touch')
 if(!away && interaction==='touch'&&!waiting){waiting=true;return}
 goMap(!away)
});
document.addEventListener('pointerdown',e=>{if(e.target!==boat)waiting=false});
for(const id of ports){
 const b=document.getElementById(id);
 b.onpointerenter=b.onfocus=()=>{activePort=id;label();draw(performance.now())};
 b.onpointerleave=b.onblur=()=>{activePort='';label();draw(performance.now())};
 b.onclick=()=>showPanel(id)
}
