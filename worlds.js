// Positions in this file are fractions of the uncropped painting. The same
// coordinates therefore follow the artwork on phones and wide displays.
function startWorld(stage, world) {
  const canvas = stage.querySelector('canvas');
  const painting = stage.querySelector('img');
  const ctx = canvas.getContext('2d');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = true, frame = 0, previous = null, time = 0;
  let w = 0, h = 0;
  const seed = i => ((Math.sin(i*73.128+8.15)*4375.123)%1+1)%1;
  const boat = new Image();
  const lantern = new Image();
  const balloon = new Image();
  const wheel = new Image();
  const cabin = new Image();
  const wash = new Image();
  if (world === 'fair') {
    wheel.src = 'art/wheel.webp';
    cabin.src = 'art/cabin.webp';
  }
  if (world === 'beach') wash.src = 'art/shorewash.webp';
  if (world === 'sky') balloon.src = 'art/balloon.webp';
  const ready = image => image.complete && image.naturalWidth > 0;
  if (world === 'harbor') boat.src = 'art/sailboat.webp';
  if (world === 'lanterns') lantern.src = 'art/lantern.webp';
  function glow(x,y,rx,ry,color,opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x*w,y*h);
    ctx.scale(rx*w,ry*h);
    const gradient = ctx.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,color); gradient.addColorStop(1,'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  // A feathered patch of nearby sky or foliage removes the original painted
  // glow. Crossfading the patch lets the exact original light go fully dark.
  const patches = new Map();
  function coverLight(x,y,r,offset,opacity) {
    const key = x+','+y;
    let patch = patches.get(key);
    if (!patch) {
      patch = document.createElement('canvas');
      const size = Math.ceil(2*r*painting.naturalWidth);
      patch.width=patch.height=size;
      const brush=patch.getContext('2d');
      brush.drawImage(painting,(x+offset)*painting.naturalWidth-size/2,y*painting.naturalHeight-size/2,size,size,0,0,size,size);
      const mask=brush.createRadialGradient(size/2,size/2,size*.26,size/2,size/2,size*.5);
      mask.addColorStop(0,'#fff');mask.addColorStop(1,'transparent');
      brush.globalCompositeOperation='destination-in';
      brush.fillStyle=mask;brush.fillRect(0,0,size,size);
      patches.set(key,patch);
    }
    const d=2*r*w;
    ctx.save();ctx.globalAlpha=opacity;
    ctx.drawImage(patch,x*w-d/2,y*h-d/2,d,d);ctx.restore();
  }
  function woodland() {
    const fireflies=[[.062,.631],[.149,.709],[.070,.879],[.245,.897],[.851,.774],[.910,.858]];
    fireflies.forEach(([x,y],i)=>{
      const pulse=Math.pow(.5+.5*Math.sin(time*(1.35+i*.07)+i*2),1.65);
      coverLight(x,y,.018,.031,1-pulse);
      glow(x,y,.015,.030,'#ffd444',pulse*.70);
      glow(x,y,.003,.006,'#fffbc6',pulse*.96);
    });
    // The shafts stay anchored at the opening in the canopy.
    ctx.save();ctx.translate(.81*w,.16*h);ctx.rotate(.47);
    const beam=ctx.createLinearGradient(-w*.024,0,w*.024,0);
    beam.addColorStop(0,'transparent');beam.addColorStop(.5,'#ffefad');beam.addColorStop(1,'transparent');
    ctx.fillStyle=beam;ctx.globalAlpha=.03+.13*(.5+.5*Math.sin(time*.76));
    ctx.fillRect(-w*.024,0,w*.048,h*.48);ctx.restore();
    glow(.60,.635,.13,.070,'#fff0ae',.06+.11*(.5+.5*Math.sin(time*.76)));
  }
  function rain() {
    const pool=[[.28,.705],[.62,.672],[1,.687],[1,.845],[.9,.845],[.825,.878],[.797,.954],[.75,.957],[.749,.928],[.71,.919],[.693,.947],[.68,1],[.56,1],[.52,.967],[.47,.966],[.45,1],[.44,.961],[.426,.923],[.36,.902],[.37,.855],[.34,.839],[.385,.821],[.372,.802],[.32,.784]];
    water(.66,pool,.95);
    ctx.save();ctx.beginPath();
    pool.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));
    ctx.closePath();ctx.clip();
    for(let i=0;i<32;i++){
      const cycle=seed(i+1)+time*(.39+.20*seed(i));
      const hit=i+Math.floor(cycle)*37;
      const progress=cycle%1;
      const x=(.29+.71*seed(hit+16))*w,y=(.68+.29*seed(hit+63))*h;
      const radius=(.001+progress*.012)*w;
      ctx.strokeStyle='rgba(214,231,230,'+(.48*(1-progress))+')';
      ctx.lineWidth=Math.max(.65,w*.0007);
      ctx.beginPath();ctx.ellipse(x,y,radius,radius*.21,0,0,Math.PI*2);ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth=Math.max(.75,w*.00074);ctx.strokeStyle='rgba(202,223,230,.38)';
    for(let i=0;i<118;i++){
      const phase=(seed(i+11)+time*(.24+.13*seed(i+29)))%1;
      const x=(seed(i+61)-phase*.035)*w,y=phase*(.64+.05*seed(i+9))*h;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-w*.0017,y+h*.016);ctx.stroke();
    }
  }
  // Resample only the painted water, inside its shoreline. Retains its original pigment and reflections.
  function water(top, outline, strength) {
    ctx.save();ctx.beginPath();
    outline.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));
    ctx.closePath();ctx.clip();
    const rows=64, dh=(1-top)*h/rows, sw=painting.naturalWidth, sh=painting.naturalHeight;
    for(let row=0;row<rows;row++){
      const depth=row/rows,y=top*h+row*dh;
      const dx=(Math.sin(row*.36+time*.8)+.5*Math.sin(row*.59-time*.49))*strength*w*.0015*depth;
      const dy=Math.sin(row*.22-time*.7)*h*.00095*depth;
      ctx.drawImage(painting,0,y/h*sh,sw,dh/h*sh,-1+dx,y+dy,w+2,dh+1);
    }
    ctx.restore();
  }
  function harbour() {
    water(.51,[[0,.59],[.22,.54],[.64,.51],[1,.51],[1,1],[0,1]],.85);
    if(!ready(boat))return;
    const size=w*.105;
    const x=(((time*.002+.31)%1)*1.24-.12)*w;
    const y=(.715+Math.sin(time*.8)*.0008)*h;
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(time*.58)*.008);
    ctx.globalAlpha=.92;ctx.drawImage(boat,-size/2,-size*boat.naturalHeight/boat.naturalWidth,size,size*boat.naturalHeight/boat.naturalWidth);
    ctx.restore();
  }
  function lake() {
    water(.655,[[0,.68],[.46,.655],[1,.655],[1,1],[.40,1],[.26,.96],[.14,.87],[.09,.74],[0,.71]],1);
    if(!ready(lantern))return;
    for (const [x,y] of [[.91866,.04516],[.76047,.11424],[.85018,.12540],[.65161,.17694],[.70634,.21679]]) {
      coverLight(x,y,.020,-.038,1);
    }
    // All lanterns share the cutout taken from the original oil-painted sky.
    for(let i=0;i<9;i++){
      const progress=(seed(i+6)+time*(.012+i*.0006))%1;
      const x=(.51+.44*(i+.65*seed(i+3))/9+.012*Math.sin(time*.16+i))*w;
      const y=(.59-progress*.58)*h;
      const size=w*(.011+.008*seed(i+15));
      ctx.globalAlpha=Math.min(1,progress*9,(1-progress)*10)*.9;
      ctx.drawImage(lantern,x-size/2,y-size*.6,size,size*lantern.naturalHeight/lantern.naturalWidth);
    }
    ctx.globalAlpha=1;
  }
  function festival() {
    if (!ready(wheel) || !ready(cabin)) return;
    const cx=w*.53, ground=h*.855, radius=Math.min(h*.302,w*.205);
    const cy=ground-radius*1.32;
    // Legs, hub and axle belong to the fixed structure, not to the rotor.
    ctx.save();
    glow(.53,ground/h,.086,.013,'#754841',.42);
    function strut(x1,y1,x2,y2,thickness,ink) {
      ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);
      ctx.lineWidth=thickness;ctx.lineCap='round';ctx.strokeStyle=ink;ctx.stroke();
    }
    for (const side of [-1,1]) {
      const foot=cx+side*radius*.52;
      strut(foot,ground,cx,cy,radius*.044,'#775850');
      strut(foot,ground-radius*.008,cx,cy,radius*.022,'#e7c79e');
      strut(foot-radius*.045,ground,foot+radius*.045,ground,radius*.024,'#78665b');
    }
    strut(cx-radius*.35,ground-radius*.4,cx+radius*.35,ground-radius*.4,radius*.018,'#aa8d76');
    const angle=time*.065;
    ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);
    ctx.drawImage(wheel,-radius,-radius,2*radius,2*radius);ctx.restore();
    const gondolaWidth=radius*.185;
    const gondolaHeight=gondolaWidth*cabin.naturalHeight/cabin.naturalWidth;
    for(let i=0;i<16;i++) {
      const phase=angle+i*Math.PI*2/16;
      const x=cx+radius*.966*Math.cos(phase),y=cy+radius*.966*Math.sin(phase);
      ctx.save();ctx.translate(x,y);ctx.rotate(.016*Math.sin(phase+.7));
      ctx.drawImage(cabin,-gondolaWidth/2,-gondolaHeight*.035,gondolaWidth,gondolaHeight);
      ctx.restore();
    }
    ctx.restore();
  }
  function shore(){
    if (!ready(wash)) return;
    // The cutout follows the foam in this painting. The back of the layer is
    // feathered into the sea, while its front edge can cover the wet sand.
    const top=.45*h, restHeight=.295*h;
    const strips=56, sw=wash.naturalWidth/strips;
    for(let i=0;i<strips;i++){
      const across=(i+.5)/strips;
      const phase=time*.72+.38*Math.sin(across*6.1)+.18*Math.sin(across*15.4);
      const tide=(1-Math.cos(phase))*.5;
      const reach=h*(.030+.004*Math.sin(across*8))*tide;
      ctx.drawImage(wash,i*sw,0,sw,wash.naturalHeight,i*w/strips,top,w/strips+.25,restHeight+reach);
    }
  }
  function sky(){
    if(!ready(balloon))return;
    const size=.185*w;
    const height=size*balloon.naturalHeight/balloon.naturalWidth;
    const x=(.758+.008*Math.sin(time*.27))*w;
    const y=(.385+.019*Math.sin(time*.69))*h;
    ctx.save();ctx.translate(x,y);ctx.rotate(.013*Math.sin(time*.55));
    ctx.drawImage(balloon,-size/2,-height/2,size,height);ctx.restore();
  }
  const render={forest:woodland,rain,lanterns:lake,harbor:harbour,fair:festival,beach:shore,sky}[world];
  function draw() {
    if(!w||!h||!ready(painting))return;
    ctx.clearRect(0,0,w,h);render();
  }
  function resize() {
    w=stage.clientWidth;h=stage.clientHeight;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);draw();
  }
  function loaded() {
    const ratio=painting.naturalWidth/painting.naturalHeight;
    stage.style.setProperty('--cover-width', (ratio * 100) + 'dvh');
    stage.style.setProperty('--native',painting.naturalWidth+'px');
    stage.style.setProperty('--view-limit',(ratio*77)+'svh');
    resize();
  }
  function tick(now) {
    if(previous===null||now-previous>=32){
      if(previous!==null)time+=Math.min((now-previous)/1000,.12);
      previous=now;draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function update(){
    cancelAnimationFrame(frame);previous=null;
    if(!paused && !preference.matches && !document.hidden)frame=requestAnimationFrame(tick);
  }
  preference.addEventListener('change',update);
  painting.addEventListener('load',loaded);
  for(const sprite of [boat,lantern,balloon,wheel,cabin,wash]) sprite.onload=draw;
  new ResizeObserver(resize).observe(stage);
  if(ready(painting))loaded();
  update();
  return function setPlaying(playing) {
    paused = !playing;
    update();
  };
}
