export function paint(canvas, emblem) {
  if (emblem.animated && emblem.id === "unclassified") { animateAnomaly(canvas); return; }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(canvas.width/200,canvas.height/200);
  const [primary, accent=primary, highlight=accent] = emblem.colors;
  const circle = (r, color, width) => {
    ctx.beginPath(); ctx.arc(100,100,r,0,Math.PI*2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };
  if (emblem.id === "nothing") {
    for(let i=0;i<12;i++){
      ctx.save();ctx.globalAlpha=.12+.65*(1-i/12);
      const a=i*Math.PI/6;
      ctx.beginPath();ctx.arc(100,100,92,a-.21,a+.21);
      ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(100+Math.cos(a)*78,100+Math.sin(a)*78);
      ctx.lineTo(100+Math.cos(a)*84,100+Math.sin(a)*84);
      ctx.strokeStyle=highlight;ctx.stroke();ctx.restore();
    }
    ctx.setLineDash([15,8,3,12]);circle(72,primary+"50",1);ctx.setLineDash([]);
    for(const m of emblem.motif){ctx.strokeStyle=emblem.colors[m.s]+"80";ctx.lineWidth=m.w;ctx.stroke(new Path2D(m.p));}
    return;
  }
  const gradient = ctx.createRadialGradient(100,100,7,100,100,95);
  gradient.addColorStop(0,primary+"32"); gradient.addColorStop(.75,primary+"12"); gradient.addColorStop(1,primary+"00");
  ctx.fillStyle=gradient; ctx.fillRect(0,0,200,200);
  circle(91,primary+"91",1.1); circle(84,accent+"95",1.2); circle(74,primary+"3a",.8);
  for (let i=0;i<36;i++) {
    const major=i%3===0, a=i*Math.PI/18;
    ctx.beginPath(); ctx.moveTo(100+Math.cos(a)*(major?79:81),100+Math.sin(a)*(major?79:81));
    ctx.lineTo(100+Math.cos(a)*87,100+Math.sin(a)*87);
    ctx.lineWidth=major?1.5:.65; ctx.strokeStyle=major?accent+"ac":primary+"68"; ctx.stroke();
  }
  for (let i=0;i<4;i++) {
    ctx.save();ctx.translate(100,100);ctx.rotate(i*Math.PI/2);
    ctx.beginPath();ctx.moveTo(0,-95);ctx.lineTo(4,-90);ctx.lineTo(0,-85);ctx.lineTo(-4,-90);ctx.closePath();
    ctx.fillStyle=highlight;ctx.fill();ctx.restore();
  }
  if (["Epic","Mythic","Transcendent"].includes(emblem.rarity)) {
    const ornate = emblem.rarity !== "Epic";
    for (let i=0;i<4;i++) {
      ctx.save(); ctx.translate(100,100); ctx.rotate(Math.PI/4+i*Math.PI/2);
      ctx.beginPath(); ctx.moveTo(0,-96); ctx.lineTo(3,-92); ctx.lineTo(0,-88); ctx.lineTo(-3,-92); ctx.closePath();
      ctx.strokeStyle=highlight+"bd"; ctx.lineWidth=1; ctx.stroke();
      if (ornate) { ctx.fillStyle=highlight+"80"; ctx.fill(); }
      ctx.restore();
    }
    if (ornate) {
      ctx.save(); ctx.shadowColor=accent; ctx.shadowBlur=5;
      circle(97,accent+"65",.9); ctx.restore();
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        ctx.beginPath();ctx.arc(100,100,95,a-.12,a+.12);
        ctx.strokeStyle=highlight+"a0";ctx.lineWidth=1.2;ctx.stroke();
      }
    }
    if(emblem.rarity==="Transcendent") {
      circle(99,highlight+"a0",1);
      if(emblem.id==="everything"){
        for(let i=0;i<12;i++){
          ctx.save();ctx.translate(100,100);ctx.rotate(i*Math.PI/6);
          ctx.beginPath();ctx.moveTo(0,-98);ctx.lineTo(3,-94);ctx.lineTo(0,-90);ctx.lineTo(-3,-94);ctx.closePath();
          ctx.fillStyle=emblem.colors[i%3];ctx.fill();ctx.restore();
        }
      }
    }
  }
  ctx.lineCap="round"; ctx.lineJoin="round";
  for (const m of emblem.motif) {
    ctx.save();
    if (m.alpha != null) ctx.globalAlpha *= m.alpha;
    if (m.r) { ctx.translate(100,100);ctx.rotate(m.r*Math.PI/180);ctx.translate(-100,-100); }
    const path = new Path2D(m.p);
    if (m.f != null) {ctx.fillStyle=emblem.colors[m.f];ctx.fill(path);}
    if (m.s != null) {ctx.strokeStyle=emblem.colors[m.s];ctx.lineWidth=m.w||2;ctx.stroke(path);}
    ctx.restore();
  }
}

/* A continuous field, not a rotating object. Render only visible, revealed cards. */
function animateAnomaly(canvas) {
  canvas.classList.add("anomalous");
  const ctx=canvas.getContext("2d");
  if(!ctx) return;
  const size=128, field=document.createElement("canvas");
  field.width=field.height=size;
  const fx=field.getContext("2d");
  if(!fx) return;
  const pixels=fx.createImageData(size,size), data=pixels.data;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false, frame=0, time=0, last=0;
  const tau=Math.PI*2, sin=Math.sin, cos=Math.cos;
  const clamp=(x)=>Math.max(0,Math.min(1,x));
  function render(t) {
    for(let y=0;y<size;y++) for(let x=0;x<size;x++){
      const u=(x+.5-size/2)/(size/2),v=(y+.5-size/2)/(size/2);
      const r=Math.hypot(u,v);
      const a=sin(3.7*u+4.1*v+t*.29)+cos(5.3*v-2.9*u-t*.17);
      const b=cos(6.2*u-3.4*v+t*.23)+sin(4.8*v+2.1*u+t*.13);
      const p=u+.23*sin(5*v+a+t*.19),q=v+.21*cos(4*u+b-t*.11);
      const f=sin(13*p+8*q+2.8*a)+cos(11*q-7*p+2.5*b);
      const g=sin(17*p*q+3*a-2*b+t*.07);
      const seam=Math.pow(1-Math.abs(sin(f*1.5+g)),9);
      const plane=clamp(.5+.28*f+.16*g);
      const fade=clamp((.82-r)/.15);
      const edge=fade*fade*(3-2*fade);
      const outside=clamp((r-.57)/.22);
      const intensity=(.17+.65*plane+.28*seam)*(1-.65*outside);
      const k=(y*size+x)*4;
      data[k]=Math.round(42+intensity*(150+35*sin(a+g)));
      data[k+1]=Math.round(47+intensity*(151+32*cos(b-g)));
      data[k+2]=Math.round(60+intensity*(150+25*sin(b+a)));
      data[k+3]=Math.round(255*edge*(.24+.76*clamp(plane+seam*.5))*(1-.48*outside));
    }
    fx.putImageData(pixels,0,0);
    ctx.setTransform(canvas.width/200,0,0,canvas.height/200,0,0);
    ctx.clearRect(0,0,200,200);
    ctx.drawImage(field,0,0,200,200);
    // Preserve a readable circular frame, with locally displaced fragments.
    for(let j=0;j<3;j++){
      ctx.beginPath();
      for(let i=0;i<=180;i++){
        const a=i/180*tau;
        const local=Math.pow(.5+.5*sin(3*a+t*.19+j*.6),6);
        const r=67+j*3.4+local*(3.5*sin(9*a-t*.31)+2*cos(15*a+t*.17));
        const x=100+r*cos(a),y=100+r*sin(a);
        if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.closePath();ctx.strokeStyle=["#d8c9d899","#a9c7c9bb","#e5d8bf66"][j];ctx.lineWidth=j===1?1.1:.6;ctx.stroke();
    }
    for(let i=0;i<28;i++){
      const a=i/28*tau;
      const r=73+2*sin(5*a+t*.21);
      ctx.beginPath();ctx.moveTo(100+r*cos(a),100+r*sin(a));
      ctx.lineTo(100+(r+2.5)*cos(a),100+(r+2.5)*sin(a));
      ctx.strokeStyle="#d8d1dc66";ctx.lineWidth=.65;ctx.stroke();
    }
  }
  function active(){return canvas.isConnected && visible && !document.hidden && !reduced.matches && (!canvas.closest(".emblem") || canvas.closest(".emblem").classList.contains("is-flipped"));}
  function tick(now){
    frame=0;
    if(!canvas.isConnected){observer.disconnect();changes.disconnect();document.removeEventListener("visibilitychange",wake);reduced.removeEventListener("change",wake);return;}
    if(!active()) {last=0;return;}
    if(!last || now-last>=48){time+=last?Math.min(.1,(now-last)/1000):0;last=now;render(time);}
    frame=requestAnimationFrame(tick);
  }
  function wake(){if(!frame && (active()||!canvas.isConnected))frame=requestAnimationFrame(tick);}
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;wake();});
  const changes=new MutationObserver(wake);
  observer.observe(canvas);
  // Watch reveal state and removal; no animation work on ordinary cards.
  const card=canvas.closest(".emblem");
  if(card)changes.observe(card,{attributes:true,attributeFilter:["class"]});
  const grid=document.querySelector("#draw, #collection-grid");
  if(grid)changes.observe(grid,{childList:true});
  document.addEventListener("visibilitychange",wake);
  reduced.addEventListener("change",wake);
  render(0);
}
