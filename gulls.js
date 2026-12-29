// A flock enters together, then leaves the scene quiet until the next pass.
const flight = (() => {
  const between = (lo,hi) => lo + (hi-lo)*Math.random();
  const settings = {first:[1.4,3.4], pause:[9,22], count:6};
  let flock=null, next=null;
  function spawn(time,width,height){
    const count=1+Math.floor(Math.random()*settings.count);
    const direction=Math.random()<.5 ? 1 : -1;
    const low=Math.random()<.5;
    const span=Math.min(height*.42,width*.46);
    const centre=height*between(.39,.61);
    const y0=centre+(low?1:-1)*span/2, y1=2*centre-y0;
    const length=width+160;
    const speed=Math.min(220,Math.max(126,width/between(5.3,7.1)));
    const curve=between(-.085,.085)*Math.min(height,width);
    const scale=between(.79,1.02);
    const birds=[];
    const side=Math.random()<.5?1:-1;
    const spread=Math.min(66,height*.113);
    for(let i=0;i<count;i++){
      const rank=Math.ceil(i/2);
      const lane=rank*side*(i%2?1:-1);
      const wingTime=between(.49,.66);
      const strokes=2+Math.floor(Math.random()*3);
      const cycle=strokes*wingTime+between(1.15,2.65);
      birds.push({
        lag:i?(rank*between(66,88)+(i%2?0:between(18,35)))/speed:0,
        offset:lane*spread+between(-5,5),
        size:scale*between(.91,1.09),
        beat:between(0,cycle),sway:between(0,Math.PI*2),
        wingTime,strokes,cycle
      });
    }
    return {time,direction,length,speed,y0,y1,curve,birds,
      end:time+length/speed+Math.max(...birds.map(b=>b.lag))};
  }
  function render(ctx,texture,time,w,h){
    if(next===null)next=time+between(...settings.first);
    if(flock && time>=flock.end){flock=null;next=time+between(...settings.pause)}
    if(!flock && time>=next)flock=spawn(time,w,h);
    if(!flock)return;
    const {speed,direction,length,y0,y1,curve}=flock;
    const poses=[];
    for(const b of flock.birds){
      const age=time-flock.time-b.lag;
      const u=age*speed/length;
      if(u<0 || u>1)continue;
      const a=Math.PI*u;
      const sway=age*1.35+b.sway;
      const x=direction===1?u*length-80:w+80-u*length;
      const y=y0+u*(y1-y0)+curve*Math.sin(a)+b.offset+6*Math.sin(sway);
      const slope=(y1-y0+curve*Math.PI*Math.cos(a))/length+8.1*Math.cos(sway)/speed;
      const phase=(age+b.beat)%b.cycle;
      const beating=phase<b.strokes*b.wingTime;
      const frame=beating?Math.floor(phase/b.wingTime*16)%16:0;
      const lift=3*Math.sin(sway-.6);
      poses.push({x,y:y-lift,angle:Math.atan(slope),size:b.size,frame});
    }
    // Project the moving silhouettes down and away from the sunlight.
    for(const shadow of [true,false])for(const bird of poses){
      ctx.save();
      ctx.translate(Math.round(bird.x-(shadow?22:0)),Math.round(bird.y+(shadow?43:0)));
      ctx.scale(direction,1);
      ctx.rotate(bird.angle);
      const scale=bird.size*(shadow?.88:1);
      ctx.scale(scale,scale);
      if(shadow)ctx.globalAlpha=.145;
      ctx.drawImage(shadow?shade:texture,bird.frame*64,0,64,64,-32,-32,64,64);
      ctx.restore();
    }
  }
  let shade;
  function prepare(texture){
    shade=document.createElement('canvas');
    shade.width=texture.width;shade.height=texture.height;
    const g=shade.getContext('2d');
    g.drawImage(texture,0,0);
    g.globalCompositeOperation='source-in';
    g.fillStyle='#082c4d';g.fillRect(0,0,shade.width,shade.height);
  }
  function reset(){flock=null;next=null}
  return {render,prepare,reset};
})();
