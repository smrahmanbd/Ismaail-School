/* Study Hub core: animation stage helpers shared by every subject */
window.SH = { anims:{}, lessons:{}, questions:{} };
(function(){
  const $ = (tag, cls, html) => { const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; };
  SH.el = $;
  let PAL=null;
  const css = n => getComputedStyle(document.body).getPropertyValue(n).trim();
  SH.pal = () => PAL || (PAL={ink:css('--ink'),mut:css('--mut'),line:css('--line'),bg:css('--card'),
    a:css('--c1'),b:css('--c2'),c:css('--c3'),d:css('--c4'),e:css('--c5')});
  if(window.matchMedia) matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{PAL=null;});

  /* Build a stage: title, optional canvas, controls row, caption. */
  SH.stage = function(host, title, o){
    o=o||{}; const W=o.w||640, H=o.h||340;
    const box=$('div','stage'); const ttl=$('div','ttl','<span>▶ '+title+'</span>'); box.appendChild(ttl);
    let cv=null, ctx=null, body=null;
    if(o.dom){ body=$('div','dom'); box.appendChild(body); }
    else{
      cv=$('canvas'); const dpr=Math.min(window.devicePixelRatio||1,2);
      cv.width=W*dpr; cv.height=H*dpr; ctx=cv.getContext('2d'); ctx.scale(dpr,dpr);
      cv.setAttribute('role','img'); cv.setAttribute('aria-label',title); box.appendChild(cv);
    }
    const ctl=$('div','ctl'); const cap=$('p','cap'); box.appendChild(ctl); box.appendChild(cap); host.appendChild(box);
    const S={W,H,ctx,cv,body,t:0,playing:true,dirty:true,id:SH._cur||'',title,sliders:[],selects:[],filming:false};
    (SH.stages=SH.stages||[]).push(S);
    let draw=null, vis=false, raf=0, last=0;
    function frame(now){
      raf=0; if(!vis||S.filming) return;
      const dt=Math.min(0.05,(now-last)/1000||0); last=now;
      if(S.playing) S.t+=dt;
      if(draw && (S.playing||S.dirty)){ S.dirty=false; ctx.clearRect(0,0,W,H); ctx.lineJoin='round'; ctx.lineCap='round'; draw(S.t,dt,SH.pal()); }
      raf=requestAnimationFrame(frame);
    }
    function kick(){ if(!raf && vis && draw){ last=performance.now(); raf=requestAnimationFrame(frame);} }
    if(cv && 'IntersectionObserver' in window){ new IntersectionObserver(es=>{vis=es[0].isIntersecting; kick();},{threshold:.05}).observe(box); }
    else vis=true;
    S.loop = fn => { draw=fn; kick(); };
    S.cap = html => { cap.innerHTML=html; };
    S.capText = () => cap.innerText;
    S.step = dt => { if(!draw) return; S.t+=dt; ctx.clearRect(0,0,W,H); ctx.lineJoin='round'; ctx.lineCap='round'; draw(S.t,dt,SH.pal()); };   // used to record the video clips
    S.redraw = () => { S.dirty=true; };
    S.slider = (label,min,max,val,step,fmt) => {
      const l=$('label'); const b=$('b'); const i=$('input'); i.type='range'; i.min=min; i.max=max; i.step=step||1; i.value=val;
      const f=fmt||(v=>v); const r={v:+val, on:null};
      const up=()=>{ r.v=+i.value; b.textContent=f(r.v); S.dirty=true; if(r.on) r.on(r.v); };
      i.addEventListener('input',up); l.append(label+' ',i,b); ctl.appendChild(l); b.textContent=f(r.v);
      r.set=v=>{i.value=v;up();}; r.min=+min; r.max=+max; S.sliders.push(r); return r;
    };
    S.select = (label,opts) => {
      const l=$('label'); const s=$('select'); opts.forEach((o,k)=>{const op=$('option'); op.value=k; op.textContent=o; s.appendChild(op);});
      const r={v:0,on:null}; s.addEventListener('change',()=>{ r.v=+s.value; S.dirty=true; S.t=0; if(r.on) r.on(r.v); });
      r.set=v=>{ s.value=v; r.v=+v; S.dirty=true; S.t=0; if(r.on) r.on(r.v); }; r.n=opts.length; S.selects.push(r);
      l.append(label+' ',s); ctl.appendChild(l); return r;
    };
    S.button = (label,fn,pri) => { const b=$('button',pri?'pri':''); b.textContent=label; b.addEventListener('click',()=>{fn(); S.dirty=true;}); ctl.appendChild(b); return b; };
    if(cv && !o.noplay){ const pb=$('button'); pb.textContent='Pause'; pb.addEventListener('click',()=>{S.playing=!S.playing; pb.textContent=S.playing?'Pause':'Play';}); ttl.appendChild(pb); }
    return S;
  };

  /* ---- drawing helpers ---- */
  const D = SH.draw = {};
  D.line=(c,x1,y1,x2,y2,col,w,dash)=>{c.save();c.strokeStyle=col;c.lineWidth=w||2;if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore();};
  D.arrow=(c,x1,y1,x2,y2,col,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1); if(L<2) return; const h=Math.min(11,L*.5);
    D.line(c,x1,y1,x2,y2,col,w||2.5); c.fillStyle=col; c.beginPath(); c.moveTo(x2,y2);
    c.lineTo(x2-h*Math.cos(a-.42),y2-h*Math.sin(a-.42)); c.lineTo(x2-h*Math.cos(a+.42),y2-h*Math.sin(a+.42)); c.closePath(); c.fill();};
  D.dot=(c,x,y,r,col,stroke)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}};
  D.text=(c,s,x,y,col,size,align,bold)=>{c.fillStyle=col;c.font=(bold?'700 ':'')+(size||14)+'px system-ui,Segoe UI,Arial';c.textAlign=align||'left';c.textBaseline='middle';c.fillText(s,x,y);};
  D.poly=(c,pts,fill,stroke,w)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();
    if(fill){c.fillStyle=fill;c.fill();} if(stroke){c.strokeStyle=stroke;c.lineWidth=w||2;c.stroke();}};
  D.rr=(c,x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}};
  D.alpha=(col,a)=>{ // hex or rgb -> rgba
    if(col[0]==='#'){const n=col.length===4?col.slice(1).split('').map(x=>parseInt(x+x,16)):[1,3,5].map(i=>parseInt(col.substr(i,2),16));return `rgba(${n[0]},${n[1]},${n[2]},${a})`;} return col;};
  /* coordinate plane: returns mapper P(x,y)->[px,py] */
  D.plane=(c,P,cx,cy,s,W,H,n)=>{ n=n||Math.ceil(Math.max(W,H)/s);
    for(let i=-n;i<=n;i++){ const x=cx+i*s, y=cy-i*s;
      if(x>=0&&x<=W) D.line(c,x,0,x,H,P.line,1); if(y>=0&&y<=H) D.line(c,0,y,W,y,P.line,1); }
    D.line(c,0,cy,W,cy,P.mut,1.5); D.line(c,cx,0,cx,H,P.mut,1.5);
    for(let i=-n;i<=n;i++){ if(!i||i%2) continue; const x=cx+i*s,y=cy-i*s;
      if(x>8&&x<W-8) D.text(c,i,x,cy+11,P.mut,10,'center'); if(y>8&&y<H-8) D.text(c,i,cx-9,y,P.mut,10,'right'); }
    D.text(c,'x',W-10,cy-10,P.mut,12,'center'); D.text(c,'y',cx+10,10,P.mut,12,'center');
    return (x,y)=>[cx+x*s,cy-y*s]; };
  D.wedge=(c,x,y,r,a0,a1,fill)=>{c.beginPath();c.moveTo(x,y);c.arc(x,y,r,a0,a1,a1<a0);c.closePath();c.fillStyle=fill;c.fill();};
  SH.ease = u => u<0?0:u>1?1:u*u*(3-2*u);
  SH.ping = (t,period,hold) => { // 0→1→hold→0 loop
    const u=(t%period)/period, h=hold||.25, m=(1-2*h)/2; return u<m?SH.ease(u/m):u<m+h?1:u<2*m+h?1-SH.ease((u-m-h)/m):0; };
  SH.fmt=(x,n)=>{ const s=(+x).toFixed(n==null?2:n); return s.indexOf('.')>=0?s.replace(/0+$/,'').replace(/\.$/,''):s; };
  SH.sci=(x,n)=>{ if(!x) return '0'; const e=Math.floor(Math.log10(Math.abs(x))); const m=(x/Math.pow(10,e)).toFixed(n==null?2:n);
    const sup=String(e).replace(/-/g,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); return m+' × 10'+sup; };
})();
