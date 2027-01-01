/* Physics animations: Gravitation, Rotational Motion, Momentum */
(function(){
  const A=SH.anims, D=SH.draw, f=SH.fmt, TAU=Math.PI*2;
  const kep=(M,e)=>{ let E=M; for(let i=0;i<8;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E)); return E; };

  A.p_kepler=function(host){
    const S=SH.stage(host,'Kepler’s 1st and 2nd laws: ellipse, and equal areas in equal times',{h:380});
    const ec=S.slider('how stretched (eccentricity)',0,0.7,0.5,0.05,v=>f(v));
    S.loop((t,dt,P)=>{ const c=S.ctx, a=165, e=ec.v, b=a*Math.sqrt(1-e*e), cx=320, cy=178, sx=cx+a*e, T=9;
      const pos=M=>{const E=kep(M,e);return [cx+a*Math.cos(E),cy-b*Math.sin(E)];};
      c.strokeStyle=P.mut; c.lineWidth=1.5; c.beginPath(); c.ellipse(cx,cy,a,b,0,0,TAU); c.stroke();
      const sect=(M0,M1,col)=>{ c.beginPath(); c.moveTo(sx,cy); for(let i=0;i<=24;i++){const p=pos(M0+(M1-M0)*i/24); c.lineTo(p[0],p[1]);} c.closePath(); c.fillStyle=D.alpha(col,.4); c.fill(); };
      sect(-TAU/16,TAU/16,P.b); sect(Math.PI-TAU/16,Math.PI+TAU/16,P.a);
      D.dot(c,sx,cy,13,P.d); D.text(c,'Sun (at one focus)',sx,cy+26,P.mut,11,'center'); D.dot(c,cx-a*e,cy,3,P.mut); D.text(c,'empty focus',cx-a*e,cy+14,P.mut,10,'center');
      const M=(t/T*TAU)%TAU, p=pos(M), r=Math.hypot(p[0]-sx,p[1]-cy), v=Math.sqrt(2/r-1/a), vmax=Math.sqrt(2/(a*(1-e))-1/a);
      D.line(c,sx,cy,p[0],p[1],P.mut,1,[3,4]); D.dot(c,p[0],p[1],8,P.c,P.bg);
      D.rr(c,14,360,200,12,6,P.line); D.rr(c,14,360,200*v/vmax,12,6,P.c); D.text(c,'planet speed',14,348,P.mut,11);
      D.text(c,'fast here (close)',cx+a+8,cy-30,P.b,11,'left',true); D.text(c,'slow here (far)',cx-a-8,cy-30,P.a,11,'right',true);
      S.cap('<b>1st law:</b> the orbit is an ellipse with the Sun at one focus (set the slider to 0 for a circle).<br><b>2nd law:</b> the <span style="color:'+P.b+'">orange</span> and <span style="color:'+P.a+'">blue</span> slices take the <b>same time</b> and have the <b>same area</b>. Near the Sun the slice is short and fat, so the planet must move faster there.'); });
  };

  A.p_kepler3=function(host){
    const S=SH.stage(host,'Kepler’s 3rd law: farther planets take much longer',{h:340});
    const rr=S.slider('orbit radius of planet B',0.4,5.2,2.5,0.1,v=>f(v,1)+' AU');
    S.loop((t,dt,P)=>{ const c=S.ctx, cx=230, cy=170, k=31, r=rr.v, T=Math.pow(r,1.5), yr=t/3;
      D.dot(c,cx,cy,9,P.d);
      [[1,1,P.a,'A (Earth): r = 1 AU, T = 1 yr'],[r,T,P.b,'B']].forEach((o,i)=>{ c.strokeStyle=D.alpha(o[2],.6); c.lineWidth=1.5; c.beginPath(); c.arc(cx,cy,o[0]*k,0,TAU); c.stroke();
        const a=-yr/o[1]*TAU; D.dot(c,cx+o[0]*k*Math.cos(a),cy+o[0]*k*Math.sin(a),6,o[2],P.bg); });
      const x=420; D.text(c,'Time passed: '+f(yr%100,1)+' years',x,40,P.ink,14,'left',true);
      D.text(c,'A: r = 1 AU   T = 1 yr',x,80,P.a,13,'left',true); D.text(c,'B: r = '+f(r,1)+' AU   T = '+f(T,2)+' yr',x,104,P.b,13,'left',true);
      D.text(c,'r³ = '+f(r*r*r,2),x,150,P.mut,13); D.text(c,'T² = '+f(T*T,2),x,172,P.mut,13); D.text(c,'T² ÷ r³ = 1 for both',x,200,P.ink,13,'left',true);
      D.text(c,'Laps: A '+Math.floor(yr)+'   B '+Math.floor(yr/T),x,240,P.mut,13);
      S.cap('<b>3rd law:</b> (T<sub>A</sub> / T<sub>B</sub>)² = (r<sub>A</sub> / r<sub>B</sub>)³. Cube the distance, square the time.<br>Planet B at '+f(r,1)+' AU: T = √('+f(r,1)+'³) = <b>'+f(T,2)+' years</b>. '+(r>1?'Farther than Earth → longer year, and it also moves more slowly.':r<1?'Closer than Earth → shorter year.':'Same as Earth.')); });
  };

  A.p_grav=function(host){
    const S=SH.stage(host,'Universal gravitation: F = G m₁m₂ / r²',{h:280});
    const m1=S.slider('m₁',1,10,4,1), m2=S.slider('m₂',1,10,2,1), r=S.slider('distance r',1,5,2,.5,v=>f(v,1));
    S.loop((t,dt,P)=>{ const c=S.ctx, cy=120, x1=320-r.v*50, x2=320+r.v*50, F=m1.v*m2.v/(r.v*r.v), L=Math.min(r.v*50-8,22+F*3.5)*(1+.05*Math.sin(t*4));
      D.line(c,x1,cy+70,x2,cy+70,P.mut,1.5); D.line(c,x1,cy+64,x1,cy+76,P.mut,1.5); D.line(c,x2,cy+64,x2,cy+76,P.mut,1.5); D.text(c,'r = '+f(r.v,1)+' (centre to centre)',320,cy+86,P.mut,12,'center');
      D.dot(c,x1,cy,10+m1.v*2.6,D.alpha(P.a,.85)); D.dot(c,x2,cy,10+m2.v*2.6,D.alpha(P.b,.85));
      D.text(c,'m₁ = '+m1.v,x1,cy-50,P.a,13,'center',true); D.text(c,'m₂ = '+m2.v,x2,cy-50,P.b,13,'center',true);
      D.arrow(c,x1,cy,x1+L,cy,P.ink,4); D.arrow(c,x2,cy,x2-L,cy,P.ink,4);
      D.text(c,'Force on each = '+f(F,2)+' units (G left out)',320,22,P.ink,14,'center',true);
      S.cap('The two arrows are <b>always equal</b>: each object pulls the other with the same size of force (Newton’s 3rd law), even if one is much heavier.<br>Double a mass → force doubles. Double the distance → force becomes <b>¼</b>. Triple the distance → <b>1/9</b>. That is the “inverse square” rule.'); });
  };

  A.p_cannon=function(host){
    const S=SH.stage(host,'Newton’s cannon: an orbit is falling without ever landing',{h:380});
    const sp=S.slider('launch speed',0.5,1.5,0.8,0.05,v=>f(v,2)+' × orbit speed');
    const cx=320, cy=215, R=95, r0=R+22, GM=r0*120*120; let x,y,vx,vy,trail,dead,age;
    const reset=()=>{ x=cx; y=cy-r0; vx=120*sp.v; vy=0; trail=[]; dead=0; age=0; }; sp.on=reset; reset();
    S.loop((t,dt,P)=>{ const c=S.ctx;
      for(let i=0;i<8&&!dead;i++){ const h=dt/8*1.3, dx=x-cx, dy=y-cy, d=Math.hypot(dx,dy), g=-GM/(d*d*d); vx+=g*dx*h; vy+=g*dy*h; x+=vx*h; y+=vy*h; age+=h;
        if(Math.hypot(x-cx,y-cy)<R) dead=1; if(x<-400||x>1040||y<-400||y>780) dead=2; }
      if(!dead&&trail.length<1500) trail.push([x,y]); if(dead){ dead+=dt; if(dead>3) reset(); } if(age>16) reset();
      D.dot(c,cx,cy,R,D.alpha(P.a,.3),P.a); D.text(c,'Earth',cx,cy,P.a,14,'center',true);
      D.line(c,cx,cy-R,cx,cy-r0,P.mut,3); D.text(c,'tall mountain',cx-8,cy-r0-12,P.mut,11,'right');
      c.strokeStyle=P.b; c.lineWidth=2; c.beginPath(); trail.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke();
      D.dot(c,x,y,5,P.b,P.bg); const d=Math.hypot(x-cx,y-cy); if(dead<1) D.arrow(c,x,y,x+(cx-x)/d*30,y+(cy-y)/d*30,P.c,2);
      const v=sp.v; S.cap((v<0.99?'<b>Too slow:</b> the ball curves down and hits the ground. Faster throw → lands farther round the Earth.'
        :v<1.01?'<b>Just right:</b> the ground curves away exactly as fast as the ball falls. It keeps falling but never gets closer: a <b>circular orbit</b>, v = √(G m<sub>E</sub> / r).'
        :v<1.41?'<b>Faster than circular speed:</b> the orbit becomes an ellipse (Kepler’s 1st law).':'<b>1.41 × orbit speed or more:</b> the ball escapes and does not come back.')+
        '<br>The <span style="color:'+P.c+'">green arrow</span> is gravity. It is the only force, so astronauts in orbit are in free fall. They feel “weightless” because nothing pushes up on them, not because gravity is zero.'); });
  };

  A.p_ang=function(host){
    const S=SH.stage(host,'Rotation: same angle for everyone, more speed farther out',{h:330});
    const om=S.slider('angular velocity ω',0.5,4,1.5,0.5,v=>f(v,1)+' rad/s'), ri=S.slider('inner bug at r',0.2,0.9,0.4,0.1,v=>f(v,1)+' m');
    let th=0;
    S.loop((t,dt,P)=>{ const c=S.ctx, cx=190, cy=165, R=130; if(S.playing) th+=om.v*dt; const a=th%TAU;
      D.dot(c,cx,cy,R,D.alpha(P.mut,.12),P.mut); D.wedge(c,cx,cy,44,0,-a,D.alpha(P.d,.5));
      D.line(c,cx,cy,cx+R,cy,P.mut,1,[4,4]); D.line(c,cx,cy,cx+R*Math.cos(a),cy-R*Math.sin(a),P.ink,2);
      [[ri.v,P.b],[1,P.a]].forEach(o=>{ const r=o[0]*R; c.strokeStyle=D.alpha(o[1],.8); c.lineWidth=3; c.beginPath(); c.arc(cx,cy,r,0,-a,true); c.stroke();
        const x=cx+r*Math.cos(a), y=cy-r*Math.sin(a); D.dot(c,x,y,7,o[1],P.bg); D.arrow(c,x,y,x-Math.sin(a)*o[0]*om.v*22,y-Math.cos(a)*o[0]*om.v*22,o[1],2.5); });
      D.dot(c,cx,cy,4,P.ink);
      const x=360; D.text(c,'θ = '+f(a,2)+' rad = '+Math.round(a*180/Math.PI)+'°',x,40,P.d,15,'left',true); D.text(c,'(one full turn = 2π rad ≈ 6.28 rad)',x,62,P.mut,12);
      D.text(c,'Both bugs: ω = '+f(om.v,1)+' rad/s',x,100,P.ink,14,'left',true);
      D.text(c,'Inner bug  r = '+f(ri.v,1)+' m',x,140,P.b,13,'left',true); D.text(c,'v = rω = '+f(ri.v*om.v,2)+' m/s    d = rθ = '+f(ri.v*a,2)+' m',x,160,P.b,13);
      D.text(c,'Outer bug  r = 1.0 m',x,196,P.a,13,'left',true); D.text(c,'v = rω = '+f(om.v,2)+' m/s    d = rθ = '+f(a,2)+' m',x,216,P.a,13);
      D.text(c,'Time for one turn = 2π/ω = '+f(TAU/om.v,2)+' s',x,256,P.mut,13);
      S.cap('Every point on a turning wheel sweeps the <b>same angle</b> each second (same ω). But a point farther from the centre has a bigger circle to cover in the same time, so its <b>linear speed v = rω</b> is larger. Distance along the arc: <b>d = rθ</b> (θ in radians).'); });
  };

  A.p_torque=function(host){
    const S=SH.stage(host,'Torque: τ = F r sin θ (force × lever arm)',{h:320});
    const F=S.slider('force F',10,100,50,5,v=>v+' N'), r=S.slider('distance r',0.1,0.5,0.4,0.05,v=>f(v,2)+' m'), an=S.slider('angle θ',0,180,90,5,v=>v+'°');
    let spin=0;
    S.loop((t,dt,P)=>{ const c=S.ctx, px=110, py=200, L=r.v*800, th=an.v*Math.PI/180, tau=F.v*r.v*Math.sin(th); if(S.playing) spin+=tau*dt*.12;
      D.rr(c,px,py-9,L,18,9,D.alpha(P.mut,.35),P.mut);
      c.save(); c.translate(px,py); c.rotate(-spin); D.poly(c,[0,1,2,3,4,5].map(i=>[22*Math.cos(i*TAU/6),22*Math.sin(i*TAU/6)]),P.d,P.ink,2); D.line(c,0,0,18,0,P.ink,2); c.restore();
      const ex=px+L, fl=F.v*1.1, fx=ex+fl*Math.cos(th), fy=py-fl*Math.sin(th);
      D.line(c,ex,py,ex+70,py,P.mut,1,[4,4]); D.wedge(c,ex,py,24,0,-th,D.alpha(P.c,.5)); D.arrow(c,ex,py,fx,fy,P.b,4); D.text(c,'F',fx+8,fy-8,P.b,14,'left',true);
      const la=L*Math.sin(th); // lever arm drawn from pivot perpendicular to the force line
      D.line(c,px,py,ex-L*Math.cos(th)*Math.cos(th),py+L*Math.cos(th)*Math.sin(th),P.a,2.5,[6,4]); D.text(c,'lever arm = r sin θ = '+f(r.v*Math.sin(th),2)+' m',px+10,py+46,P.a,12,'left',true);
      D.line(c,ex-400*Math.cos(th),py+400*Math.sin(th),ex+400*Math.cos(th),py-400*Math.sin(th),D.alpha(P.b,.3),1,[2,5]);
      D.text(c,'τ = '+F.v+' × '+f(r.v,2)+' × sin '+an.v+'° = '+f(tau,1)+' N·m',320,28,P.ink,15,'center',true);
      S.cap('Torque is the <b>turning effect</b> of a force. Push hard, push far from the pivot, and push at <b>90°</b> to the wrench: that gives the most torque. At 0° or 180° you only push or pull along the wrench, so the bolt does not turn at all (τ = 0).<br>The <span style="color:'+P.a+'">lever arm</span> is the perpendicular distance from the pivot to the line of the force.'); });
  };

  A.p_inertia=function(host){
    const S=SH.stage(host,'Moment of inertia: same torque, different spin-up',{h:300});
    const rb=S.slider('masses on bar B at r',0.2,1,1,0.1,v=>f(v,1)+' m');
    let w=[0,0], a=[0,0], T0=0; rb.on=()=>{w=[0,0];a=[0,0];T0=S.t;};
    S.loop((t,dt,P)=>{ const c=S.ctx, tau=2, m=1, rs=[0.2,rb.v], I=rs.map(r=>2*m*r*r); if(t-T0>6){w=[0,0];a=[0,0];T0=t;}
      [0,1].forEach(i=>{ const al=tau/I[i]; if(S.playing){ w[i]+=al*dt; a[i]+=w[i]*dt; } const cx=170+i*300, cy=130, L=110, col=i?P.b:P.a;
        D.line(c,cx-L*Math.cos(a[i]),cy-L*Math.sin(a[i]),cx+L*Math.cos(a[i]),cy+L*Math.sin(a[i]),P.mut,5); D.dot(c,cx,cy,5,P.ink);
        [-1,1].forEach(s=>D.dot(c,cx+s*rs[i]*L*Math.cos(a[i]),cy+s*rs[i]*L*Math.sin(a[i]),13,col,P.bg));
        D.text(c,'Bar '+'AB'[i]+': masses at r = '+f(rs[i],1)+' m',cx,262,col,13,'center',true);
        D.text(c,'I = 2mr² = '+f(I[i],2)+' kg·m²    α = τ/I = '+f(al,1)+' rad/s²',cx,282,P.mut,11.5,'center'); });
      D.text(c,'Same torque on both: τ = 2 N·m    (restarts every 6 s)',320,16,P.ink,13,'center',true);
      S.cap('<b>Moment of inertia I</b> is “rotational laziness”. It depends on how much mass there is <b>and how far it is from the axis</b> (I = mr² for a small mass). Mass far out → large I → hard to start (or stop) spinning.<br>Newton’s 2nd law for rotation: <b>α = τ<sub>net</sub> / I</b>. Double r → I is 4× bigger → α is 4× smaller.'); });
  };

  A.p_seesaw=function(host){
    const S=SH.stage(host,'Equilibrium: clockwise torque = counterclockwise torque',{h:300});
    const m1=S.slider('left mass',10,60,40,5,v=>v+' kg'), d1=S.slider('at',0.5,2.5,1.5,0.25,v=>f(v,2)+' m'), m2=S.slider('right mass',10,60,30,5,v=>v+' kg'), d2=S.slider('at',0.5,2.5,2,0.25,v=>f(v,2)+' m');
    let tilt=0;
    S.loop((t,dt,P)=>{ const c=S.ctx, cx=320, cy=170, k=100, g=9.8, tl=m1.v*g*d1.v, tr=m2.v*g*d2.v, net=tr-tl, target=Math.abs(net)<1?0:(net>0?1:-1)*0.2; tilt+=(target-tilt)*Math.min(1,dt*3);
      D.poly(c,[[cx,cy+6],[cx-26,cy+62],[cx+26,cy+62]],D.alpha(P.mut,.4),P.mut,2);
      c.save(); c.translate(cx,cy); c.rotate(tilt); D.rr(c,-270,-6,540,12,6,P.d);
      [[-d1.v,m1.v,P.a],[d2.v,m2.v,P.b]].forEach(o=>{ const s=16+o[1]*.5; D.rr(c,o[0]*k-s/2,-6-s,s,s,5,o[2]); D.text(c,o[1]+' kg',o[0]*k,-16-s,o[2],12,'center',true); D.arrow(c,o[0]*k,8,o[0]*k,8+o[1]*.9,P.ink,2.5); });
      for(let i=-2;i<=2;i++) if(i) D.text(c,Math.abs(i)+' m',i*k,-0.5,P.bg,9,'center',true);
      c.restore();
      D.text(c,'Left: '+m1.v+' × 9.8 × '+f(d1.v,2)+' = '+f(tl,0)+' N·m (counterclockwise)',20,262,P.a,12.5,'left',true); D.text(c,'Right: '+m2.v+' × 9.8 × '+f(d2.v,2)+' = '+f(tr,0)+' N·m (clockwise)',20,284,P.b,12.5,'left',true);
      S.cap((Math.abs(net)<1?'<b>Balanced!</b> Net torque = 0, so the seesaw is in rotational equilibrium.':'Net torque = '+f(Math.abs(net),0)+' N·m '+(net>0?'clockwise':'counterclockwise')+', so the seesaw rotates. Try to balance it.')+
        '<br>Balance rule: <b>m₁ d₁ = m₂ d₂</b>. A light person can balance a heavy one by sitting farther out. Full equilibrium needs <b>both</b> ΣF = 0 and Στ = 0.'); });
  };

  A.p_topple=function(host){
    const S=SH.stage(host,'Centre of mass and stability: when does it tip over?',{h:320});
    const hh=S.slider('height of box',60,220,160,10,v=>(v/100).toFixed(1)+' m'), tl=S.slider('tilt',0,60,15,1,v=>v+'°');
    S.loop((t,dt,P)=>{ const c=S.ctx, w=90, h=hh.v, a=tl.v*Math.PI/180, px=380, py=270, crit=Math.atan(w/h)*180/Math.PI, tip=tl.v>crit;
      D.line(c,40,py,600,py,P.mut,3);
      const R=(x,y)=>[px+x*Math.cos(a)+y*Math.sin(a), py-(-x*Math.sin(a)+y*Math.cos(a))]; // tip clockwise about the right-bottom corner; box extends to the left (x<0)
      const pts=[R(0,0),R(-w,0),R(-w,h),R(0,h)], cm=R(-w/2,h/2);
      D.poly(c,pts,D.alpha(tip?P.b:P.c,.3),tip?P.b:P.c,2.5);
      D.line(c,cm[0],cm[1],cm[0],py+14,P.ink,2,[5,4]); D.dot(c,cm[0],cm[1],6,P.ink,P.bg); D.text(c,'centre of mass',cm[0]-10,cm[1]-12,P.ink,12,'right',true);
      D.arrow(c,cm[0],cm[1],cm[0],cm[1]+46,P.ink,3);
      D.line(c,px-w,py+8,px,py+8,P.a,5); D.text(c,'base side',px-w/2,py+22,P.a,11,'center',true); D.dot(c,px,py,5,P.b); D.text(c,'pivot corner',px+8,py+22,P.b,11,'left',true);
      D.text(c,tip?'TIPS OVER':'falls back (stable)',150,60,tip?P.b:P.c,20,'center',true); D.text(c,'tips when tilt > '+f(crit,0)+'°',150,86,P.mut,13,'center');
      S.cap('Drop a vertical line from the centre of mass. If it lands on the <b>base side</b> of the pivot corner (inside the support base), gravity’s torque turns the box back upright. If it lands <b>past the corner</b>, the torque tips it over.<br>A low centre of mass and a wide base make an object more stable (racing cars are low and wide). This '+(h/100).toFixed(1)+' m box tips beyond <b>'+f(crit,0)+'°</b>.'); });
  };

  A.p_impulse=function(host){
    const S=SH.stage(host,'Impulse: same change in momentum, longer time → smaller force',{h:320});
    const ts=S.slider('stopping time Δt',0.02,0.5,0.05,0.01,v=>f(v,2)+' s');
    S.loop((t,dt,P)=>{ const c=S.ctx, m=60, v=10, dp=m*v, F=dp/ts.v, T=t%4, wall=250, cush=ts.v*180+6;
      D.rr(c,wall,60,14,150,3,P.mut); D.rr(c,wall-cush,80,cush,110,8,D.alpha(P.c,.35),P.c); D.text(c,ts.v<0.06?'hard surface':'soft cushion / airbag',wall-cush/2-2,224,P.c,11,'center',true);
      let x; const x0=30, hit=wall-cush-18; if(T<1.5) x=x0+(hit-x0)*T/1.5; else { const u=Math.min(1,(T-1.5)/(.25+ts.v*3)); x=hit+(cush*.75)*(1-(1-u)*(1-u)); }
      D.dot(c,x,135,18,P.b,P.bg); D.text(c,'60 kg',x,135,P.bg,10,'center',true); if(T<1.5) D.arrow(c,x+20,135,x+60,135,P.b,3);
      D.text(c,'p = mv = 60 × 10 = 600 kg·m/s → 0',20,30,P.ink,13,'left',true);
      // F-t graph
      const gx=330, gy=250, gw=280, gh=200; D.line(c,gx,gy,gx+gw,gy,P.mut,1.5); D.line(c,gx,gy,gx,gy-gh,P.mut,1.5); D.text(c,'time',gx+gw-4,gy+12,P.mut,11,'right'); D.text(c,'force',gx+6,gy-gh+2,P.mut,11);
      const bw=ts.v/0.5*gw, bh=Math.min(gh-14,F/30000*(gh-14)); D.rr(c,gx,gy-bh,bw,bh,2,D.alpha(P.a,.45),P.a);
      D.text(c,'area = FΔt = 600 N·s (always)',gx+gw/2+10,gy-gh+22,P.a,12,'center',true);
      D.text(c,'F = Δp/Δt = 600 ÷ '+f(ts.v,2)+' = '+Math.round(F).toLocaleString()+' N',gx+gw/2+10,gy+30,P.ink,13,'center',true);
      S.cap('<b>Impulse–momentum theorem:</b> FΔt = Δp = mv<sub>f</sub> − mv<sub>i</sub>. The person must lose the same 600 kg·m/s either way. An airbag, bent knees or a crumple zone <b>stretch the time</b>, so the force drops. Here: '+Math.round(F).toLocaleString()+' N. Make Δt ten times longer and the force is ten times smaller.'); });
  };

  A.p_collide=function(host){
    const S=SH.stage(host,'Conservation of momentum: total p before = total p after',{h:330});
    const ty=S.select('Type',['Bounce apart (elastic)','Stick together (inelastic)','Push apart from rest (recoil / explosion)']);
    const m1=S.slider('m₁',1,6,2,1,v=>v+' kg'), v1=S.slider('v₁',0,5,3,0.5,v=>f(v,1)+' m/s'), m2=S.slider('m₂',1,6,4,1,v=>v+' kg'), v2=S.slider('v₂',-4,2,-1,0.5,v=>f(v,1)+' m/s');
    let x1,x2,u1,u2,hit,age; const k=45;
    const reset=()=>{ age=0; hit=false; if(ty.v===2){x1=300;x2=300+wd(m1.v)/2+wd(m2.v)/2;u1=0;u2=0;} else {x1=110;x2=520;u1=v1.v;u2=v2.v;} };
    const wd=m=>38+m*7; [ty,m1,v1,m2,v2].forEach(s=>s.on=reset); reset();
    S.loop((t,dt,P)=>{ const c=S.ctx, a=m1.v, b=m2.v; if(S.playing){ age+=dt; x1+=u1*k*dt; x2+=u2*k*dt; }
      const gap=(x2-wd(b)/2)-(x1+wd(a)/2); let pi1,pi2;
      if(ty.v===2){ pi1=0; pi2=0; if(!hit&&age>1){ hit=true; const J=6; u1=-J/a; u2=J/b; } }
      else { pi1=a*v1.v; pi2=b*v2.v; if(!hit&&gap<=0&&u1>u2){ hit=true; const p=a*u1+b*u2; if(ty.v===1){u1=u2=p/(a+b);} else { const n1=((a-b)*u1+2*b*u2)/(a+b), n2=((b-a)*u2+2*a*u1)/(a+b); u1=n1;u2=n2; } } }
      if(age>7||x1<-80||x2>720) reset();
      D.line(c,0,150,640,150,P.mut,2);
      [[x1,a,P.a,u1],[x2,b,P.b,u2]].forEach(o=>{ const w=wd(o[1]); D.rr(c,o[0]-w/2,150-34,w,30,6,o[2]); D.dot(c,o[0]-w/4,150-2,5,P.ink); D.dot(c,o[0]+w/4,150-2,5,P.ink); D.text(c,o[1]+' kg',o[0],150-19,P.bg,11,'center',true);
        if(Math.abs(o[3])>.01) D.arrow(c,o[0],96,o[0]+o[3]*14,96,o[2],3); D.text(c,f(o[3],2)+' m/s',o[0],78,o[2],12,'center',true); });
      const bar=(y,lab,p,col)=>{ D.text(c,lab,20,y,P.mut,12); D.line(c,330,y-9,330,y+9,P.mut,1); D.rr(c,p>=0?330:330+p*9,y-7,Math.abs(p)*9,14,3,col); D.text(c,f(p,2),p>=0?336+p*9:324+p*9,y,P.ink,12,p>=0?'left':'right',true); };
      const pa=a*u1, pb=b*u2; D.text(c,hit?'AFTER':'BEFORE',320,180,P.ink,13,'center',true);
      bar(206,'p₁ = m₁v₁ (kg·m/s)',pa,P.a); bar(232,'p₂ = m₂v₂',pb,P.b); bar(262,'TOTAL p',pa+pb,P.c);
      D.text(c,'total before = '+f(pi1+pi2,2)+'   total now = '+f(pa+pb,2),320,296,P.c,13,'center',true);
      S.cap((ty.v===2?'Both start at rest, so total momentum is <b>0</b> and stays 0: the two carts get equal and opposite momentum (m₁v₁ = −m₂v₂). The lighter cart moves faster. This is <b>recoil</b>, and it is how a rocket works.'
        :ty.v===1?'The carts stick: one shared velocity v = (m₁v₁ + m₂v₂) / (m₁ + m₂). Momentum is conserved even though some kinetic energy is lost.'
        :'The carts bounce. Each cart’s momentum changes, but by equal and opposite amounts, so the <span style="color:'+P.c+'">green total bar</span> never changes.')+
        (ty.v!==2&&v1.v<=v2.v?'<br><i>With these speeds cart 1 never catches cart 2. Make v₁ bigger or v₂ negative.</i>':'<br>This works when the system is <b>closed</b> (no mass in or out) and <b>isolated</b> (no net external force).')); });
  };
  /* ---------- Formula lab: live calculator + a small scene for each formula ---------- */
  const SUPS='⁻⁰¹²³⁴⁵⁶⁷⁸⁹', supn=n=>String(n).replace(/[-0-9]/g,c=>SUPS['-0123456789'.indexOf(c)]);
  const fm=x=>{ if(!isFinite(x)) return '–'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return String(+x.toPrecision(3)).replace('-','−'); const e=Math.floor(Math.log10(a)); return String(+(x/Math.pow(10,e)).toPrecision(3)).replace('-','−')+' × 10'+supn(e); };
  SH.fm=fm;
  const plain=h=>h.replace(/<sub>(.*?)<\/sub>/g,(m,x)=>x.length<3?x.replace(/[0-9A-Za-z]/g,c=>({'1':'₁','2':'₂','i':'ᵢ','f':'f','A':'A','B':'B','g':'g'})[c]||c):x).replace(/<[^>]+>/g,'');
  const SC={};
  SC.kepler=(c,q)=>{ const P=q.P,D=q.D,cx=320,cy=96,R=r=>14+74*Math.sqrt(r/10),rb=R(1),ra=R(q.v.rA),TA=q.o;
    D.dot(c,cx,cy,9,P.d); c.strokeStyle=P.line; c.lineWidth=1.5; [rb,ra].forEach(r=>{ c.beginPath(); c.arc(cx,cy,r,0,7); c.stroke(); });
    const ab=q.t*2*Math.PI/2.5, aa=ab/TA; D.dot(c,cx+rb*Math.cos(ab),cy-rb*Math.sin(ab),5,P.a); D.dot(c,cx+ra*Math.cos(aa),cy-ra*Math.sin(aa),7,P.b);
    D.text(c,'B = Earth: 1 AU, 1 year',452,56,P.a,13,'left',true); D.text(c,'A: '+fm(q.v.rA)+' AU, '+fm(TA)+' years',452,80,P.b,13,'left',true);
    D.text(c,'While A goes round once,',452,116,P.mut,12); D.text(c,'Earth goes round '+fm(TA)+' times.',452,134,P.mut,12); D.text(c,'Sun',cx,cy+22,P.mut,11,'center'); };
  SC.force=(c,q)=>{ const P=q.P,D=q.D,d=140+300*q.u.r,y=92,x1=320-d/2,x2=320+d/2,r1=10+22*Math.sqrt(q.u.m1),r2=8+18*Math.sqrt(q.u.m2),L=18+70*q.ff+3*Math.sin(q.t*4);
    D.line(c,x1,y+50,x2,y+50,P.mut,1.2,[5,4]); D.text(c,'r = '+fm(q.v.r)+' m',320,y+64,P.mut,12,'center');
    D.dot(c,x1,y,r1,D.alpha(P.a,.85)); D.dot(c,x2,y,r2,D.alpha(P.b,.85)); D.arrow(c,x1+r1+2,y,x1+r1+2+L,y,P.e,3.5); D.arrow(c,x2-r2-2,y,x2-r2-2-L,y,P.e,3.5);
    D.text(c,'m₁',x1,y-r1-10,P.a,13,'center',true); D.text(c,'m₂',x2,y-r2-10,P.b,13,'center',true); D.text(c,'same force on both',320,22,P.mut,12,'center'); };
  SC.orbit=(c,q)=>{ const P=q.P,D=q.D,cx=250,cy=96,Ro=40+50*q.u.r,w=1.9*Math.pow(40/Ro,1.5),a=q.t*w,x=cx+Ro*Math.cos(a),y=cy-Ro*Math.sin(a);
    c.strokeStyle=P.line; c.lineWidth=1.5; c.beginPath(); c.arc(cx,cy,Ro,0,7); c.stroke(); D.dot(c,cx,cy,28,D.alpha(P.a,.8)); D.text(c,'Earth',cx,cy,'#fff',11,'center',true);
    const L=10+26*Math.sqrt(40/Ro); D.arrow(c,x,y,x-L*Math.sin(a),y-L*Math.cos(a),P.c,3); D.arrow(c,x,y,x-(8+14*40/Ro)*Math.cos(a),y+(8+14*40/Ro)*Math.sin(a),P.e,2); D.dot(c,x,y,5,P.ink);
    D.line(c,cx,cy,x,y,P.mut,1,[4,4]); D.text(c,'r = '+fm(q.v.r)+' m',430,48,P.ink,13,'left',true); D.text(c,'green: velocity (sideways)',430,78,P.c,12); D.text(c,'purple: gravity (towards Earth)',430,98,P.e,12);
    D.text(c,'Low orbit: fast, short lap.',430,128,P.mut,12); D.text(c,'High orbit: slow, long lap.',430,146,P.mut,12); };
  SC.field=(c,q)=>{ const P=q.P,D=q.D,R=18+28*Math.sqrt(q.u.m),cx=90,cy=96,x=cx+R+26+q.u.r*420,L=8+95*Math.min(1,q.ff);
    c.strokeStyle=P.line; c.lineWidth=1; [1,2,3,4].forEach(k=>{ c.beginPath(); c.arc(cx,cy,R+k*95,-0.5,0.5); c.stroke(); });
    D.dot(c,cx,cy,R,D.alpha(P.a,.8)); D.text(c,'m',cx,cy,'#fff',13,'center',true); D.line(c,cx,cy+R+26,x,cy+R+26,P.mut,1.2,[5,4]); D.text(c,'r = '+fm(q.v.r)+' m (from the centre)',(cx+x)/2,cy+R+40,P.mut,12,'center');
    D.rr(c,x-7,cy-7,14,14,3,P.ink); D.arrow(c,x-9,cy,x-9-L,cy,P.e,3.5); D.text(c,'1 kg',x,cy-18,P.ink,11,'center'); D.text(c,'pull on each kilogram = g',420,20,P.mut,12,'center'); };
  SC.weight=(c,q)=>{ const P=q.P,D=q.D,s=26+44*Math.sqrt(q.u.m),x=250,y=150,L=14+96*q.ff;
    D.line(c,60,y,580,y,P.ink,2); D.rr(c,x-s/2,y-s,s,s,5,D.alpha(P.a,.8)); D.text(c,fm(q.v.m)+' kg',x,y-s/2,'#fff',12,'center',true); D.arrow(c,x+s/2+18,y-s/2-L/2+10,x+s/2+18,y-s/2+L/2+10,P.e,4);
    D.text(c,'weight',x+s/2+30,y-s/2+4,P.e,13,'left',true); D.text(c,'g here = '+fm(q.v.g)+' N/kg',430,40,P.ink,13,'left',true); D.text(c,'Earth 9.8 · Moon 1.62 · Mars 3.7',430,62,P.mut,12); D.text(c,'The mass does not change.',430,84,P.mut,12); };
  SC.wheel=(c,q)=>{ const P=q.P,D=q.D,m=q.f.calc.mode,cx=170,cy=96,R=q.u.r!=null&&m!=='inertia'?32+52*q.u.r:(m==='inertia'?18+66*q.u.r:66),t=q.t; let a=0, wv=0;
    if(m==='arc'){ a=q.v.th*Math.min(1,(t%4.5)/2.4); }
    else if(m==='omega'||m==='v'){ wv=0.5+5.5*(q.u.w!=null?q.u.w:q.ff); a=wv*t; }
    else if(m==='inertia'){ wv=3.6/(0.45+3.2*q.ff); a=wv*t; }
    else { const tt=t%4, w0=q.v.wi!=null?0.3+5*q.u.wi:0, w1=q.v.wi!=null?0.3+5*q.u.wf:0.6+7*q.ff; a=w0*tt+0.5*(w1-w0)/4*tt*tt; wv=w0+(w1-w0)*tt/4; }
    const px=cx+R*Math.cos(a), py=cy-R*Math.sin(a);
    if(m!=='inertia'){ c.strokeStyle=P.ink; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); [1,2,3].forEach(k=>D.line(c,cx,cy,cx+R*Math.cos(a+k*Math.PI/2),cy-R*Math.sin(a+k*Math.PI/2),P.line,1.5)); }
    if(m==='arc'){ D.line(c,cx,cy,cx+R,cy,P.mut,1.5,[4,4]); c.strokeStyle=P.b; c.lineWidth=6; c.beginPath(); c.arc(cx,cy,R,0,-a,true); c.stroke(); c.strokeStyle=P.c; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,16,0,-Math.min(a,6.28),true); c.stroke(); D.text(c,'θ',cx+24,cy-12,P.c,13,'left',true); }
    D.line(c,cx,cy,px,py,P.a,3); 
    if(m==='inertia'){ const mr=6+11*Math.sqrt(q.u.m); D.line(c,cx,cy,2*cx-px,2*cy-py,P.a,3); D.dot(c,px,py,mr,P.b); D.dot(c,2*cx-px,2*cy-py,mr,P.b); c.strokeStyle=P.line; c.lineWidth=1; c.setLineDash([4,4]); c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]); }
    else D.dot(c,px,py,6,P.b);
    D.dot(c,cx,cy,4,P.ink);
    if(m==='v'||m==='a'){ const L=12+48*q.ff; D.arrow(c,px,py,px-L*Math.sin(a),py-L*Math.cos(a),P.c,3); const hx=cx+R/2*Math.cos(a),hy=cy-R/2*Math.sin(a); D.dot(c,hx,hy,4,P.mut); D.arrow(c,hx,hy,hx-L/2*Math.sin(a),hy-L/2*Math.cos(a),P.mut,2); }
    const X=330; let y=26; q.f.calc.ins.forEach(i=>{ D.text(c,plain(i.l)+' = '+fm(q.v[i.k])+' '+i.u.split(' ').pop(),X,y,P.ink,13,'left'); y+=20; });
    D.text(c,({arc:'orange arc = distance along the rim',omega:'all points turn the same angle per second',v:'rim point (orange) outruns the inner point',alpha:'watch the spin speed change',a:'green arrow: acceleration at the rim',inertia:'same torque: far-out mass spins up slowly'})[m]||'',X,y+8,P.mut,12);
    if(m==='alpha'||m==='a') D.text(c,'spin now: '+wv.toFixed(1)+' (screen units)',X,y+28,P.mut,12); };
  SC.wrench=(c,q)=>{ const P=q.P,D=q.D,px=120,py=132,L=70+230*q.u.r,ex=px+L,th=q.v.th*Math.PI/180,FL=24+60*q.u.F,fx=Math.cos(th),fy=-Math.sin(th);
    D.rr(c,px-8,py-7,L+14,14,7,D.alpha(P.a,.75)); D.poly(c,[0,1,2,3,4,5].map(k=>[px+11*Math.cos(k*Math.PI/3+q.t*0),py+11*Math.sin(k*Math.PI/3)]),P.ink);
    D.line(c,ex,py,ex+fx*0,py-FL*Math.sin(th),P.c,2,[4,4]); D.arrow(c,ex,py,ex+FL*fx,py+FL*fy,P.e,4); D.text(c,'F',ex+FL*fx+10,py+FL*fy-4,P.e,14,'left',true);
    c.strokeStyle=P.c; c.lineWidth=2; c.beginPath(); c.arc(ex,py,18,0,-th,true); c.stroke(); D.text(c,'θ',ex+24,py-12,P.c,13,'left',true);
    const sw=5.6*Math.min(1,q.ff)+0.02; c.strokeStyle=P.b; c.lineWidth=4; c.beginPath(); c.arc(px,py,30,0.3,0.3-sw,true); c.stroke(); const ae=0.3-sw; D.arrow(c,px+30*Math.cos(ae+0.1),py+30*Math.sin(ae+0.1),px+30*Math.cos(ae)+6*Math.sin(ae),py+30*Math.sin(ae)-6*Math.cos(ae),P.b,3);
    D.line(c,px,py+26,ex,py+26,P.mut,1.2,[5,4]); D.text(c,'r = '+fm(q.v.r)+' m',(px+ex)/2,py+40,P.mut,12,'center');
    D.text(c,'orange ring = size of the torque',340,22,P.b,12,'left'); D.text(c,'dashed green = the part of F that turns the bolt',340,42,P.c,12,'left'); };
  SC.seesaw=(c,q)=>{ const P=q.P,D=q.D,cx=320,cy=142,s=80,tl=0.13*Math.exp(-1.1*q.t)*Math.cos(5*q.t),co=Math.cos(tl),si=Math.sin(tl);
    D.poly(c,[[cx,cy],[cx-16,cy+30],[cx+16,cy+30]],P.ink); const pt=d=>[cx+d*s*co,cy+d*s*si]; const a=pt(-3.1),b=pt(3.1); D.line(c,a[0],a[1],b[0],b[1],P.ink,6);
    [[-q.v.r1,q.v.F1,P.a,'F₁'],[q.v.r2,q.o,P.b,'F₂']].forEach(k=>{ const p=pt(k[0]), z=14+34*Math.sqrt(Math.min(k[1],2000)/2000); D.rr(c,p[0]-z/2,p[1]-z-3,z,z,4,D.alpha(k[2],.85)); D.text(c,k[3]+' = '+fm(k[1])+' N',p[0],p[1]-z-16,k[2],13,'center',true); D.text(c,fm(Math.abs(k[0]))+' m',(p[0]+cx)/2,cy+44,P.mut,12,'center'); });
    D.text(c,'turning left: '+fm(q.v.F1*q.v.r1)+' N·m',150,20,P.a,13,'center',true); D.text(c,'turning right: '+fm(q.o*q.v.r2)+' N·m',490,20,P.b,13,'center',true); D.text(c,'=',320,20,P.ink,16,'center',true); };
  SC.cart=(c,q)=>{ const P=q.P,D=q.D,y=150,w=36+52*q.u.m,m=q.f.calc.mode; let x, pushing=false;
    D.line(c,20,y+8,620,y+8,P.ink,2);
    if(m==='p'){ x=40+((q.t*(30+260*q.u.v))%600); }
    else{ const T=5.5,tt=q.t%T,du=0.4+1.4*q.u.t,vf=30+300*Math.min(1,q.ff),x0=70,t1=tt-0.6; x=t1<0?x0:t1<du?x0+0.5*vf/du*t1*t1:x0+0.5*vf*du+vf*(t1-du); pushing=t1>=0&&t1<du; if(x>640) x=640;
      if(pushing){ const L=20+60*q.u.F; D.arrow(c,x-w/2-L-4,y-14,x-w/2-4,y-14,P.e,4); D.text(c,'F for Δt',x-w/2-L/2-4,y-34,P.e,12,'center',true); }
      D.text(c,pushing?'pushing: momentum is growing':t1<0?'at rest':'coasting with the new momentum',320,22,P.mut,13,'center'); }
    D.rr(c,x-w/2,y-28,w,28,5,D.alpha(P.a,.85)); D.dot(c,x-w/3,y+2,6,P.ink); D.dot(c,x+w/3,y+2,6,P.ink);
    if(m==='p'){ const L=10+110*q.ff; D.arrow(c,x-w/2,y-46,x-w/2+L,y-46,P.c,4); D.text(c,'p = '+fm(q.o)+' kg·m/s',x-w/2,y-62,P.c,13,'left',true); D.text(c,'bigger cart = more mass · faster = more speed · arrow = momentum',320,22,P.mut,12,'center'); } };
  SC.collide=(c,q)=>{ const P=q.P,D=q.D,y=140,xc=320,rec=q.f.calc.mode==='recoil',T=5.2,tt=q.t%T,tc=rec?1:2,k=rec?16:20,wA=34+50*q.u.mA,wB=34+50*q.u.mB;
    const vA0=rec?0:q.v.vA,vB0=rec?0:q.v.vB,vA1=rec?q.o:q.o,vB1=rec?q.v.vB:q.o, never=!rec&&q.v.vA<=q.v.vB; let eA,eB,va,vb;
    if(never){ eA=200; eB=440; va=vA0; vb=vB0; D.text(c,'A is not faster than B, so A never catches B. Raise v_A or make v_B negative.',320,22,P.e,12,'center'); }
    else if(tt<tc){ eA=xc+vA0*k*(tt-tc); eB=xc+vB0*k*(tt-tc); va=vA0; vb=vB0; D.text(c,rec?'before: both at rest, total momentum = 0':'before the collision',320,22,P.mut,13,'center'); }
    else{ eA=xc+vA1*k*(tt-tc); eB=xc+vB1*k*(tt-tc); va=vA1; vb=vB1; D.text(c,rec?'after the push: opposite directions, total still 0':'after: stuck together, same total momentum',320,22,P.mut,13,'center'); }
    D.line(c,10,y+8,630,y+8,P.ink,2); D.rr(c,eA-wA,y-26,wA,26,5,D.alpha(P.a,.85)); D.rr(c,eB,y-26,wB,26,5,D.alpha(P.b,.85)); D.text(c,'A',eA-wA/2,y-13,'#fff',13,'center',true); D.text(c,'B',eB+wB/2,y-13,'#fff',13,'center',true);
    [[eA-wA/2,va,P.a],[eB+wB/2,vb,P.b]].forEach(z=>{ if(Math.abs(z[1])>0.02){ D.arrow(c,z[0],y-42,z[0]+z[1]*9,y-42,z[2],3); D.text(c,fm(z[1])+' m/s',z[0]+z[1]*4.5,y-56,z[2],12,'center',true); } }); };
  SC.skater=(c,q)=>{ const P=q.P,D=q.D; [[170,q.v.Ii,q.v.wi,'before',P.a],[470,q.v.If,q.o,'after',P.b]].forEach(z=>{ const cx=z[0],cy=100,R=14+58*Math.sqrt(z[1]/8),a=q.t*Math.min(9,0.55*z[2]), dx=R*Math.cos(a), dy=R*Math.sin(a);
      c.strokeStyle=P.line; c.lineWidth=1; c.setLineDash([4,4]); c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]);
      D.line(c,cx-dx,cy+dy,cx+dx,cy-dy,z[4],4); D.dot(c,cx+dx,cy-dy,9,z[4]); D.dot(c,cx-dx,cy+dy,9,z[4]); D.dot(c,cx,cy,6,P.ink);
      D.text(c,z[3]+': I = '+fm(z[1])+', ω = '+fm(z[2])+' rad/s',cx,20,z[4],13,'center',true); });
    D.text(c,'I × ω is the same',320,100,P.mut,12,'center'); D.text(c,'on both sides',320,116,P.mut,12,'center'); };
  SH.fscene=function(c,f,raw,t){ const P=SH.pal(),D=SH.draw,cal=f.calc,v={},u={}; cal.ins.forEach(i=>{ const r=raw[i.k]!=null?raw[i.k]:i.val; v[i.k]=r*(i.mul||1); u[i.k]=(r-i.min)/(i.max-i.min); });
    const o=cal.fn(v), lo=cal.rng[0], hi=cal.rng[1], ff=Math.max(0,Math.min(1,cal.olog?(Math.log10(Math.max(o,1e-30))-lo)/(hi-lo):lo<0?Math.abs(o)/hi:(o-lo)/(hi-lo)));
    c.clearRect(0,0,640,230); c.lineJoin='round'; c.lineCap='round'; (SC[cal.sc]||SC.cart)(c,{P,D,f,v,u,o,ff,t});
    D.rr(c,10,196,620,26,6,D.alpha(P.line,.5)); D.text(c,plain(cal.ol)+' = '+fm(o)+' '+cal.ou,22,209,P.ink,14,'left',true);
    const bx=300,bw=310; D.rr(c,bx,203,bw,12,6,D.alpha(P.mut,.25)); if(lo<0&&!cal.olog){ const h=bw/2*Math.min(1,Math.abs(o)/hi); D.rr(c,o<0?bx+bw/2-h:bx+bw/2,203,Math.max(h,2),12,6,o<0?P.e:P.c); D.line(c,bx+bw/2,199,bx+bw/2,219,P.ink,1.5); } else D.rr(c,bx,203,Math.max(4,bw*ff),12,6,P.c);
    return o; };

  A.p_formula=function(host){
    const S=SH.stage(host,'Formula lab: choose a formula, move the sliders, watch what changes',{dom:true}); const F=SH.formulas||[];
    const sel=S.select('Formula',F.map((f,i)=>(i+1)+'. '+f.mod+' · '+f.n)); let all=false, raw={}, t0=performance.now(), cv=null, ctx=null, vis=true;
    const go=d=>{ sel.v=(sel.v+d+F.length)%F.length; const e=S.body.parentNode.querySelector('.ctl select'); if(e) e.value=sel.v; all=false; show(); };
    S.button('◀ Back',()=>go(-1)); S.button('Next formula ▶',()=>go(1),true); const bA=S.button('Show all 21 as a table',()=>{ all=!all; show(); });
    sel.on=()=>{ all=false; show(); };
    { const bx=S.body.parentNode, ct=bx.querySelector('.ctl'), cp=bx.querySelector('.cap'); bx.insertBefore(ct,S.body); bx.insertBefore(cp,S.body); ct.style.borderTop='0'; cp.style.borderBottom='1px solid var(--line)'; }
    S.fset=(i,r)=>{ sel.v=i; all=false; show(); if(r) Object.assign(raw,r); result(); };   // used by the study-guide builder
    S.fshot=t=>{ SH.fscene(ctx,F[sel.v],raw,t); return cv.toDataURL('image/png'); };
    function result(){ const f=F[sel.v], cal=f.calc, v={}; cal.ins.forEach(i=>{ v[i.k]=raw[i.k]*(i.mul||1); }); const o=cal.fn(v), ex=cal.more?cal.more(v):{};
      let h=cal.tpl.replace(/\{(\w+)\}/g,(m,k)=>k==='out'?fm(o):v[k]!=null?fm(v[k]):ex[k]!=null?fm(ex[k]):m); if(cal.post) h+=cal.post(o);
      const r=S.body.querySelector('.fres'); if(r) r.innerHTML=h; S.body.querySelectorAll('.fsl output').forEach(e=>{ const i=cal.ins.find(x=>x.k===e.getAttribute('data-k')); e.textContent=fm(raw[i.k]*(i.mul||1))+' '+i.u.split(' ').pop(); }); }
    S.body.addEventListener('input',e=>{ const k=e.target.getAttribute&&e.target.getAttribute('data-k'); if(!k) return; raw[k]=+e.target.value; t0=performance.now(); result(); });
    function show(){ if(!F.length){ S.body.textContent='Formulas not loaded.'; return; } bA.className=all?'pri':''; bA.textContent=all?'Back to one formula':'Show all 21 as a table'; S.body.className='dom';
      if(all){ cv=null; S.body.innerHTML='<table class="t fall"><tr><th>#</th><th>Formula</th><th>Use it when</th><th>Words in the question</th></tr>'+F.map((f,i)=>'<tr><td>'+(i+1)+'</td><td><b>'+f.n+'</b><br><span class="f fm">'+f.f+'</span><br><span class="kd">'+f.mod+'</span></td><td>'+f.when+'</td><td>'+f.cue+'</td></tr>').join('')+'</table>';
        S.cap('All 21 formulas. Cover the second column and try to write each formula from its name.'); return; }
      const f=F[sel.v], cal=f.calc; raw={}; cal.ins.forEach(i=>{ raw[i.k]=i.val; }); t0=performance.now();
      S.body.innerHTML='<div class="fbig"><span class="kd">'+f.mod+' · formula '+(sel.v+1)+' of '+F.length+'</span><b>'+f.n+'</b><span class="f fm">'+f.f+'</span></div><p class="fv">'+f.vars+'</p>'+
        '<canvas width="1280" height="460" role="img" aria-label="'+f.n+' simulation"></canvas><div class="fl"><div class="flL"><div class="fsl">'+cal.ins.map(i=>'<label><span>'+i.l+'</span><input type="range" data-k="'+i.k+'" min="'+i.min+'" max="'+i.max+'" step="'+i.step+'" value="'+i.val+'"><output data-k="'+i.k+'"></output></label>').join('')+'</div>'+
        '<div class="fres"></div><ul class="fprop">'+cal.prop.map(p=>'<li>'+p+'</li>').join('')+'</ul><p class="fsee">Full animation for this idea: <a href="#'+f.les+'">go to the lesson</a></p></div>'+
        '<div class="flR"><p><b>Use it when:</b> '+f.when+'</p><p><b>Words that point to it:</b> '+f.cue+'</p><p><b>In plain words:</b> '+f.plain+'</p><p><b>How to use it</b></p><ol>'+f.how.map(h=>'<li>'+h+'</li>').join('')+'</ol>'+
        '<div class="ftrap"><b>Watch out</b><ul>'+f.trap.map(h=>'<li>'+h+'</li>').join('')+'</ul></div><p class="hk"><b>Remember:</b> '+f.hook+'</p>'+
        '<p><b>Three worked examples</b> (try each one first, then open it)</p>'+f.ex.map((e,j)=>'<details class="fex"><summary><b>'+(j+1)+'.</b> '+e.q+'</summary><ol>'+e.s.map(x=>'<li>'+x+'</li>').join('')+'</ol><p class="fans">'+e.a+'</p></details>').join('')+'</div></div>';
      cv=S.body.querySelector('canvas'); ctx=cv.getContext('2d'); ctx.setTransform(2,0,0,2,0,0); result();
      S.cap('Move a slider: the numbers go into the formula underneath and the picture reacts. The green bar shows how big the answer is.'); }
    if('IntersectionObserver' in window) new IntersectionObserver(es=>{ vis=es[0].isIntersecting; },{threshold:.02}).observe(S.body);
    (function tick(now){ if(!S.body.isConnected) return; if(cv&&!all&&vis&&!document.hidden&&!S.filming) SH.fscene(ctx,F[sel.v],raw,((now||performance.now())-t0)/1000); requestAnimationFrame(tick); })();
    show();
  };
  /* ---------- Formula guide: purpose, when, what you get, one medium question each ---------- */
  A.p_fguide=function(host){
    const S=SH.stage(host,'Formula guide: what each formula is for, and one medium question with a full explanation',{dom:true}); const F=SH.formulas||[], Gd=SH.fguide||{};
    const sel=S.select('Show',['All 21 formulas','Module 7 · Gravitation (6)','Module 8 · Rotational motion (9)','Module 9 · Momentum (6)']); let open=false;
    const bO=S.button('Show all solutions',()=>{ open=!open; S.body.querySelectorAll('details.fgs').forEach(d=>{ d.open=open; }); bO.textContent=open?'Hide all solutions':'Show all solutions'; bO.className=open?'pri':''; },true);
    { const bx=S.body.parentNode, ct=bx.querySelector('.ctl'), cp=bx.querySelector('.cap'); bx.insertBefore(ct,S.body); bx.insertBefore(cp,S.body); ct.style.borderTop='0'; cp.style.borderBottom='1px solid var(--line)'; }
    function show(){ if(!F.length){ S.body.textContent='Formulas not loaded.'; return; } const m=['','M7','M8','M9'][sel.v]; open=false; bO.textContent='Show all solutions'; bO.className='pri'; S.body.className='dom';
      S.body.innerHTML=F.map((f,i)=>{ const g=Gd[f.id]; if(!g||(m&&f.mod.indexOf(m)!==0)) return ''; return '<article class="fg"><header><span class="fgn">'+(i+1)+'</span><div><b>'+f.n+'</b><span class="kd">'+f.mod+'</span></div><span class="f fm">'+f.f+'</span></header>'+
        '<div class="fg3"><div class="fgp"><h4>What is it for?</h4><p>'+g.purpose+'</p></div><div class="fgw"><h4>When do we use it?</h4><p>'+f.when+'</p></div><div class="fgg"><h4>What do we get?</h4><p>'+g.get+'</p></div></div>'+
        '<p class="fv">'+f.vars+'</p><div class="fgq"><span class="lvm">Medium question</span> '+g.q+'</div>'+
        '<details class="fgs"><summary>Show the solution, step by step</summary><table class="t"><tr><th>Step</th><th>What we do</th><th>Why we do it</th></tr>'+g.steps.map((st,j)=>'<tr><td>'+(j+1)+'</td><td>'+st[0]+'</td><td>'+st[1]+'</td></tr>').join('')+'</table>'+
        '<p class="fans">Answer: '+g.a+'</p><p class="fgc"><b>Does it make sense?</b> '+g.chk+'</p></details></article>'; }).join('');
      S.cap('For each formula: read the three boxes, try the question on paper, then open the solution. The right-hand column of every solution explains why each step is done.'); }
    sel.on=show; show();
  };
})();
