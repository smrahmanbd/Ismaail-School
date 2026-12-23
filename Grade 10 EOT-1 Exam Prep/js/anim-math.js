/* Maths animations: Big Ideas Geometry 3.5, 4.1-4.3, 4.5, 5.1-5.4 */
(function(){
  const A=SH.anims, D=SH.draw, f=SH.fmt;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const fr=(n,d)=>{ if(d<0){n=-n;d=-d;} const g=gcd(n,d)||1; n/=g; d/=g; return d===1?String(n):n+'/'+d; };
  const eq=(mn,md,bn,bd)=>{ // y = (mn/md)x + bn/bd as text
    const m=fr(mn,md), b=bn/bd; let s='y = ';
    if(mn===0) return s+fr(bn,bd);
    s+=(m==='1'?'':m==='-1'?'−':m.replace('-','−').replace(/^(−?\d+\/\d+)$/,'($1)'))+'x';
    if(b!==0) s+=(b>0?' + ':' − ')+fr(Math.abs(bn),Math.abs(bd)).replace('-','');
    return s; };
  const TRI=[[1,1],[4,1],[2,3]], NM=['A','B','C'];
  function shape(c,M,pts,fill,stroke,w,labels,col,dash){
    const px=pts.map(p=>M(p[0],p[1])); c.save(); if(dash) c.setLineDash(dash); D.poly(c,px,fill,stroke,w); c.restore();
    if(labels){ const cx=px.reduce((s,p)=>s+p[0],0)/px.length, cy=px.reduce((s,p)=>s+p[1],0)/px.length;
      px.forEach((p,i)=>{ const dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1; D.dot(c,p[0],p[1],3.5,col);
        D.text(c,labels[i],p[0]+dx/L*14,p[1]+dy/L*14,col,13,'center',true); }); }
  }
  const pts=a=>a.map((p,i)=>NM[i]+'('+f(p[0])+', '+f(p[1])+')').join(' ');
  const ptsP=a=>a.map((p,i)=>NM[i]+'′('+f(p[0])+', '+f(p[1])+')').join(' ');

  A.m_lines=function(host){
    const S=SH.stage(host,'Same slope = parallel. Flip-and-negate slope = perpendicular',{h:380});
    const rise=S.slider('rise',-4,4,2,1), run=S.slider('run',1,4,1,1), b=S.slider('y-intercept',-4,4,-1,1), px=S.slider('P: x',-5,5,3,1), py=S.slider('y',-4,4,1,1);
    S.loop((t,dt,P)=>{ const c=S.ctx, M=D.plane(c,P,S.W/2,S.H/2,28,S.W,S.H), m=rise.v/run.v;
      const ln=(m,b,col,w)=>{const a=M(-13,-13*m+b),z=M(13,13*m+b);D.line(c,a[0],a[1],z[0],z[1],col,w);};
      ln(m,b.v,P.ink,2.5); ln(m,py.v-m*px.v,P.a,2.5);
      if(rise.v===0){ const a=M(px.v,-9),z=M(px.v,9); D.line(c,a[0],a[1],z[0],z[1],P.b,2.5); }
      else ln(-run.v/rise.v, py.v+run.v/rise.v*px.v, P.b,2.5);
      const u=SH.ease(Math.min(1,(t%4)/1.5)), o=M(0,b.v), r1=M(run.v*u,b.v), r2=M(run.v,b.v+rise.v*Math.max(0,Math.min(1,(t%4)/1.5-1)));
      D.line(c,o[0],o[1],r1[0],r1[1],P.d,3); if((t%4)>1.5) D.line(c,r1[0],r1[1],r2[0],r2[1],P.c,3);
      D.text(c,'run '+run.v,(o[0]+r1[0])/2,o[1]+12,P.d,11,'center',true); if((t%4)>1.5) D.text(c,'rise '+rise.v,r1[0]+6,(r1[1]+r2[1])/2,P.c,11,'left',true);
      const p=M(px.v,py.v); D.dot(c,p[0],p[1],6,P.b,P.bg); D.text(c,'P('+px.v+', '+py.v+')',p[0]+10,p[1]-12,P.ink,12,'left',true);
      const n=rise.v,d=run.v;
      let cap='<b>Given line</b> (black): '+eq(n,d,b.v,1)+' &nbsp;slope m = '+fr(n,d)+'<br><b style="color:'+P.a+'">Parallel through P</b>: same slope → '+eq(n,d,py.v*d-n*px.v,d);
      cap+='<br><b style="color:'+P.b+'">Perpendicular through P</b>: '+(n===0?'the given line is horizontal, so the perpendicular is vertical → x = '+px.v
        :'slope = −'+d+'/'+n+' = '+fr(-d,n)+' → '+eq(-d,n,py.v*n+d*px.v,n)+' &nbsp;(check: '+fr(n,d)+' × '+fr(-d,n)+' = −1)');
      S.cap(cap); });
  };

  function transAnim(host,title,build){
    const S=SH.stage(host,title,{h:380}); const cfg=build(S);
    S.loop((t,dt,P)=>{ const c=S.ctx, M=D.plane(c,P,S.W/2,S.H/2,26,S.W,S.H), u=SH.ping(t,5,.28), g=cfg.get();
      if(g.under) g.under(c,M,P,u);
      const end=TRI.map(p=>g.f(p,1)), mid=TRI.map(p=>g.f(p,u));
      shape(c,M,TRI,D.alpha(P.a,.18),P.a,2,NM,P.a);
      shape(c,M,end,null,P.b,1.5,NM.map(x=>x+'′'),P.b,[5,4]);
      shape(c,M,mid,D.alpha(P.b,.3),P.b,2.5);
      S.cap(g.cap(end,P)); });
    return S;
  }
  A.m_trans=function(host){
    transAnim(host,'Translation: every point slides the same distance in the same direction',S=>{
      const a=S.slider('a (left/right)',-6,5,-5,1), b=S.slider('b (up/down)',-5,3,-3,1);
      return {get:()=>({ f:(p,u)=>[p[0]+a.v*u,p[1]+b.v*u],
        under:(c,M,P,u)=>{ TRI.forEach(p=>{const s=M(p[0],p[1]),e=M(p[0]+a.v,p[1]+b.v); D.arrow(c,s[0],s[1],e[0],e[1],D.alpha(P.mut,.7),1.5);}); },
        cap:(e,P)=>'<b>Rule:</b> (x, y) → (x '+(a.v<0?'− '+(-a.v):'+ '+a.v)+', y '+(b.v<0?'− '+(-b.v):'+ '+b.v)+') &nbsp; vector ⟨'+a.v+', '+b.v+'⟩<br>'+pts(TRI)+'<br><span style="color:'+P.b+'">'+ptsP(e)+'</span><br>Same size, same shape, same way up. Only the position changes.' })}; });
  };
  A.m_refl=function(host){
    const L=[['x-axis',p=>[p[0],-p[1]],'(x, y) → (x, −y)',[[-12,0],[12,0]]],['y-axis',p=>[-p[0],p[1]],'(x, y) → (−x, y)',[[0,-9],[0,9]]],
      ['y = x',p=>[p[1],p[0]],'(x, y) → (y, x)',[[-9,-9],[9,9]]],['y = −x',p=>[-p[1],-p[0]],'(x, y) → (−y, −x)',[[-9,9],[9,-9]]],
      ['x = −1',p=>[-2-p[0],p[1]],'(x, y) → (−2 − x, y): each point ends the same distance on the other side of x = −1',[[-1,-9],[-1,9]]],
      ['y = −1',p=>[p[0],-2-p[1]],'(x, y) → (x, −2 − y): each point ends the same distance on the other side of y = −1',[[-12,-1],[12,-1]]]];
    transAnim(host,'Reflection: the line is a mirror',S=>{ const s=S.select('Mirror line',L.map(l=>l[0]));
      return {get:()=>{ const l=L[s.v]; return { f:(p,u)=>{const q=l[1](p);return [p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u];},
        under:(c,M,P)=>{ const a=M(l[3][0][0],l[3][0][1]),z=M(l[3][1][0],l[3][1][1]); D.line(c,a[0],a[1],z[0],z[1],P.c,3.5);
          TRI.forEach(p=>{const q=l[1](p),s1=M(p[0],p[1]),e=M(q[0],q[1]); D.line(c,s1[0],s1[1],e[0],e[1],P.mut,1,[3,4]);}); },
        cap:(e,P)=>'<b>Mirror:</b> <span style="color:'+P.c+'">'+l[0]+'</span> &nbsp; <b>Rule:</b> '+l[2]+'<br>'+pts(TRI)+'<br><span style="color:'+P.b+'">'+ptsP(e)+'</span><br>The mirror line cuts each dotted segment in half at a right angle. The image is flipped (A→B→C goes the other way round).' };}}; });
  };
  A.m_rot=function(host){
    const R=[[90,'(x, y) → (−y, x)'],[180,'(x, y) → (−x, −y)'],[270,'(x, y) → (y, −x)']];
    transAnim(host,'Rotation about the origin (counterclockwise)',S=>{ const s=S.select('Angle',['90° counterclockwise','180°','270° counterclockwise (= 90° clockwise)']);
      return {get:()=>{ const r=R[s.v], th=r[0]*Math.PI/180; return { f:(p,u)=>{const a=th*u;return [p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];},
        under:(c,M,P,u)=>{ const o=M(0,0); D.dot(c,o[0],o[1],5,P.c); TRI.forEach(p=>{ const rad=Math.hypot(p[0],p[1])*26, a0=-Math.atan2(p[1],p[0]);
          c.strokeStyle=D.alpha(P.mut,.6); c.lineWidth=1; c.setLineDash([3,4]); c.beginPath(); c.arc(o[0],o[1],rad,a0,a0-th*u,true); c.stroke(); c.setLineDash([]); });
          const q=TRI[2], a=th*u, e=M(q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a)), s0=M(q[0],q[1]);
          D.line(c,o[0],o[1],s0[0],s0[1],P.a,1.2); D.line(c,o[0],o[1],e[0],e[1],P.b,1.2); },
        cap:(e,P)=>'<b>Rule for '+r[0]+'°:</b> '+r[1]+'<br>'+pts(TRI)+'<br><span style="color:'+P.b+'">'+ptsP(e.map(p=>[Math.round(p[0]),Math.round(p[1])]))+'</span><br>Each point stays the same distance from the centre <span style="color:'+P.c+'">O</span>. It just swings round a circle.' };}}; });
  };
  A.m_dil=function(host){
    transAnim(host,'Dilation from the origin: scale factor k',S=>{ const k=S.slider('k',-2,3,2,.5,v=>f(v));
      return {get:()=>({ f:(p,u)=>{const s=1+(k.v-1)*u;return [p[0]*s,p[1]*s];},
        under:(c,M,P)=>{ const o=M(0,0); D.dot(c,o[0],o[1],5,P.c); TRI.forEach(p=>{const e=M(p[0]*6,p[1]*6),e2=M(-p[0]*6,-p[1]*6); D.line(c,e2[0],e2[1],e[0],e[1],D.alpha(P.mut,.55),1,[3,4]);}); },
        cap:(e,P)=>{ const a=Math.abs(k.v); return '<b>Rule:</b> (x, y) → ('+f(k.v)+'x, '+f(k.v)+'y) &nbsp; '+
          (k.v===0?'k = 0 squashes everything to one point, so k = 0 is not allowed.':a>1?'<b>Enlargement</b> (|k| &gt; 1)':a<1?'<b>Reduction</b> (0 &lt; |k| &lt; 1)':k.v===1?'k = 1: nothing changes':'k = −1: same size, turned 180°')+
          (k.v<0?' · negative k also turns the figure 180° through the centre':'')+'<br>'+pts(TRI)+'<br><span style="color:'+P.b+'">'+ptsP(e)+'</span><br>Sides are '+f(a)+'× as long. Angles do not change, so the image is <b>similar</b>, not congruent (unless |k| = 1).'; } })}; });
  };

  function ang(c,V,p1,p2,r,fill){ const a1=Math.atan2(p1[1]-V[1],p1[0]-V[0]); let d=Math.atan2(p2[1]-V[1],p2[0]-V[0])-a1;
    while(d>Math.PI) d-=2*Math.PI; while(d<=-Math.PI) d+=2*Math.PI; D.wedge(c,V[0],V[1],r,a1,a1+d,fill); return Math.abs(d)*180/Math.PI; }
  A.m_tri=function(host){
    const S=SH.stage(host,'Triangle Sum (180°) and the Exterior Angle Theorem',{h:360});
    const cx=S.slider('move C sideways',40,330,230,1,v=>''), ch=S.slider('height of C',60,200,170,1,v=>'');
    S.loop((t,dt,P)=>{ const c=S.ctx, a=[40,250], b=[300,250], C=[cx.v,250-ch.v], ext=[380,250];
      D.line(c,b[0],b[1],ext[0],ext[1],P.mut,2,[5,4]);
      const aA=ang(c,a,b,C,34,D.alpha(P.a,.55)), aB=ang(c,b,a,C,34,D.alpha(P.b,.55)), aC=ang(c,C,a,b,34,D.alpha(P.c,.55));
      const aE=ang(c,b,C,ext,22,D.alpha(P.d,.6));
      D.poly(c,[a,b,C],null,P.ink,2.5);
      D.text(c,'A',a[0]-14,a[1]+10,P.a,15,'center',true); D.text(c,'B',b[0]+2,b[1]+16,P.b,15,'center',true); D.text(c,'C',C[0],C[1]-14,P.c,15,'center',true);
      D.text(c,'exterior',b[0]+44,b[1]-34,P.d,11,'left',true);
      // right panel: three angles assemble on a straight line
      const o=[510,250], R=88, u=SH.ease(Math.min(1,(t%6)/3)); D.line(c,o[0]-R-14,o[1],o[0]+R+14,o[1],P.ink,2.5);
      const rad=x=>x*Math.PI/180, w=(s,e,col,k)=>{ const uu=Math.max(0,Math.min(1,u*3-k)); if(uu<=0) return; c.save(); c.globalAlpha=uu; c.translate(0,-(1-uu)*60);
        D.wedge(c,o[0],o[1],R,-rad(s),-rad(e),D.alpha(col,.6)); c.restore(); };
      w(0,aA,P.a,0); w(aA,aA+aB,P.b,1); w(aA+aB,180,P.c,2);
      D.text(c,'A + B + C makes a straight line',o[0],o[1]+22,P.mut,12,'center');
      D.text(c,'= 180°',o[0],o[1]+40,P.ink,15,'center',true);
      const r=x=>Math.round(x);
      S.cap('∠A = <b style="color:'+P.a+'">'+r(aA)+'°</b>, ∠B = <b style="color:'+P.b+'">'+r(aB)+'°</b>, ∠C = <b style="color:'+P.c+'">'+r(aC)+'°</b> → sum = <b>180°</b> (always).<br>Exterior angle at B = <b style="color:'+P.d+'">'+r(aE)+'°</b> = ∠A + ∠C = '+r(aA)+'° + '+r(aC)+'° (the two <i>remote</i> interior angles).<br>'+
        (Math.max(aA,aB,aC)>90.5?'One angle is over 90° → <b>obtuse</b> triangle.':Math.abs(Math.max(aA,aB,aC)-90)<=.5?'One angle is 90° → <b>right</b> triangle.':'All angles under 90° → <b>acute</b> triangle.')); });
  };

  A.m_cong=function(host){
    const S=SH.stage(host,'Congruent polygons: slide and turn one onto the other',{h:330});
    const Q=[[60,250],[190,270],[230,150],[100,110]], th=-1.15, dx=300, dy=-10, n1=['A','B','C','D'], n2=['E','F','G','H'], cols=['a','b','c','d'];
    const cen=Q.reduce((s,p)=>[s[0]+p[0]/4,s[1]+p[1]/4],[0,0]);
    const mv=(p,u)=>{ const a=th*u, x=p[0]-cen[0], y=p[1]-cen[1]; return [cen[0]+x*Math.cos(a)-y*Math.sin(a)+dx*u, cen[1]+x*Math.sin(a)+y*Math.cos(a)+dy*u]; };
    const lab=(c,pts,names,col)=>{ const cx=pts.reduce((s,p)=>s+p[0],0)/4, cy=pts.reduce((s,p)=>s+p[1],0)/4;
      pts.forEach((p,i)=>{const x=p[0]-cx,y=p[1]-cy,L=Math.hypot(x,y); D.text(c,names[i],p[0]+x/L*15,p[1]+y/L*15,col,14,'center',true);}); };
    S.loop((t,dt,P)=>{ const c=S.ctx, T=t%10, u=SH.ease(Math.min(1,T/3)), k=Math.floor((T-3.5)/1.5), E=Q.map(p=>mv(p,1));
      D.poly(c,Q,D.alpha(P.a,.15),P.a,2); D.poly(c,E,D.alpha(P.b,.12),P.b,2); lab(c,Q,n1,P.a); lab(c,E,n2,P.b);
      if(T<3.5) D.poly(c,Q.map(p=>mv(p,u)),D.alpha(P.a,.3),P.a,2.5);
      let msg='A copy of ABCD slides and turns… and lands exactly on EFGH. Nothing was stretched, so the two are <b>congruent</b>.';
      if(k>=0&&k<4){ const j=(k+1)%4, col=P[cols[k]]; D.line(c,Q[k][0],Q[k][1],Q[j][0],Q[j][1],col,6); D.line(c,E[k][0],E[k][1],E[j][0],E[j][1],col,6);
        D.dot(c,Q[k][0],Q[k][1],9,col); D.dot(c,E[k][0],E[k][1],9,col);
        msg='Matching parts: side <b>'+n1[k]+n1[j]+' ≅ '+n2[k]+n2[j]+'</b> and angle <b>∠'+n1[k]+' ≅ ∠'+n2[k]+'</b>.'; }
      S.cap(msg+'<br>Write it in matching order: <b>ABCD ≅ EFGH</b> means A↔E, B↔F, C↔G, D↔H. The order of the letters <i>is</i> the information.'); });
  };

  A.m_sas=function(host){
    const S=SH.stage(host,'SAS: two sides and the angle between them lock the triangle',{h:340});
    const md=S.select('Show',['SAS: the angle is between the two sides','SSA: the angle is NOT between them']);
    const s1=S.slider('side 1',4,9,7,.5), s2=S.slider('side 2',3,8,5,.5), an=S.slider('included angle',20,150,50,1,v=>v+'°');
    S.loop((t,dt,P)=>{ const c=S.ctx, k=30, a=[70,270];
      if(md.v===0){ const th=an.v*Math.PI/180, T=t%7, u1=SH.ease(Math.min(1,T/1.2)), u2=SH.ease(Math.max(0,Math.min(1,(T-1.2)/1.5))), u3=SH.ease(Math.max(0,Math.min(1,(T-2.7)/1.2))), u4=SH.ease(Math.max(0,Math.min(1,(T-3.9)/1)));
        const b=[a[0]+s1.v*k*u1,a[1]], th2=th*u2, C=[a[0]+s2.v*k*Math.cos(th2)*u3,a[1]-s2.v*k*Math.sin(th2)*u3], Cf=[a[0]+s2.v*k*Math.cos(th),a[1]-s2.v*k*Math.sin(th)];
        if(u1>=1) D.wedge(c,a[0],a[1],30,0,-th2,D.alpha(P.c,.55));
        D.line(c,a[0],a[1],b[0],b[1],P.a,4); if(u2>0) D.line(c,a[0],a[1],a[0]+60*Math.cos(th2),a[1]-60*Math.sin(th2),P.mut,1,[4,4]);
        if(u3>0) D.line(c,a[0],a[1],C[0],C[1],P.b,4);
        if(u4>0) D.line(c,b[0],b[1],b[0]+(Cf[0]-b[0])*u4,b[1]+(Cf[1]-b[1])*u4,P.ink,3,u4<1?[6,5]:null);
        const third=Math.sqrt(s1.v*s1.v+s2.v*s2.v-2*s1.v*s2.v*Math.cos(th));
        D.text(c,'side 1 = '+f(s1.v),a[0]+s1.v*k/2,a[1]+16,P.a,12,'center',true); if(u3>=1) D.text(c,'side 2 = '+f(s2.v),(a[0]+Cf[0])/2-12,(a[1]+Cf[1])/2-12,P.b,12,'right',true);
        if(u4>=1) D.text(c,'forced: '+f(third,1),(b[0]+Cf[0])/2+10,(b[1]+Cf[1])/2-8,P.ink,12,'left',true);
        S.cap('Draw side 1, open the angle, draw side 2. The third side has <b>no choice</b>: it must be '+f(third,1)+'. So any two triangles built from the same S-A-S are the same triangle → <b>congruent by SAS</b>.<br>The angle must be the one <b>between</b> the two sides (the “included” angle).'); }
      else{ const th=35*Math.PI/180, b=200, r=140, C=[a[0]+b*Math.cos(th),a[1]-b*Math.sin(th)], h=b*Math.sin(th), q=Math.sqrt(r*r-h*h), fx=a[0]+b*Math.cos(th);
        const B1=[fx-q,a[1]], B2=[fx+q,a[1]], sw=Math.sin(t*1.2)*.5+.5;
        D.line(c,a[0],a[1],600,a[1],P.mut,1.5,[5,4]); D.wedge(c,a[0],a[1],34,0,-th,D.alpha(P.c,.55)); D.line(c,a[0],a[1],C[0],C[1],P.b,4);
        c.strokeStyle=D.alpha(P.mut,.7); c.lineWidth=1; c.setLineDash([3,4]); c.beginPath(); c.arc(C[0],C[1],r,.15*Math.PI,.85*Math.PI); c.stroke(); c.setLineDash([]);
        D.line(c,C[0],C[1],B1[0],B1[1],P.a,3.5); D.line(c,C[0],C[1],B2[0],B2[1],P.d,3.5);
        const a1=Math.atan2(h,-q), a2=Math.atan2(h,q), ph=a1+(a2-a1)*sw; D.line(c,C[0],C[1],C[0]+r*Math.cos(ph),C[1]+r*Math.sin(ph),D.alpha(P.ink,.5),2);
        D.dot(c,B1[0],B1[1],6,P.a); D.dot(c,B2[0],B2[1],6,P.d); D.text(c,'B₁',B1[0],B1[1]+16,P.a,13,'center',true); D.text(c,'B₂',B2[0],B2[1]+16,P.d,13,'center',true);
        D.text(c,'A',a[0]-12,a[1]+4,P.ink,14,'center',true); D.text(c,'C',C[0],C[1]-13,P.ink,14,'center',true);
        S.cap('Same angle A, same side AC, same swinging side from C… but it can land at <b style="color:'+P.a+'">B₁</b> or <b style="color:'+P.d+'">B₂</b>. Two different triangles fit, so <b>SSA proves nothing</b>.<br>That is why the letters must be in the order S-<b>A</b>-S: angle in the middle.'); } });
  };

  A.m_iso=function(host){
    const S=SH.stage(host,'Isosceles triangle: equal sides ↔ equal base angles',{h:340});
    const ap=S.slider('vertex angle',20,140,40,2,v=>v+'°');
    S.loop((t,dt,P)=>{ const c=S.ctx, L=210, h=ap.v*Math.PI/360, top=[320,50], bl=[320-L*Math.sin(h),50+L*Math.cos(h)], br=[320+L*Math.sin(h),bl[1]], mid=[320,bl[1]];
      const base=(180-ap.v)/2, u=SH.ping(t,6,.2);
      ang(c,top,bl,br,36,D.alpha(P.c,.55)); ang(c,bl,top,br,34,D.alpha(P.a,.55)); ang(c,br,top,bl,34,D.alpha(P.a,.55));
      D.poly(c,[top,bl,br],null,P.ink,2.5);
      const fx=320+(bl[0]-320)*Math.cos(Math.PI*u); D.poly(c,[top,[fx,bl[1]],mid],D.alpha(P.b,.28),P.b,1.5);
      D.line(c,320,30,320,bl[1]+18,P.mut,1.5,[6,5]);
      const tick=(p,q)=>{ const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,a=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2; D.line(c,mx-7*Math.cos(a),my-7*Math.sin(a),mx+7*Math.cos(a),my+7*Math.sin(a),P.b,2.5); };
      tick(top,bl); tick(top,br);
      D.text(c,ap.v+'°',320,50+56,P.c,13,'center',true); D.text(c,f(base)+'°',bl[0]+50*Math.cos(h/2+.2)+6,bl[1]-14,P.a,13,'center',true); D.text(c,f(base)+'°',br[0]-50*Math.cos(h/2+.2)-6,br[1]-14,P.a,13,'center',true);
      D.text(c,'legs',top[0]-L*Math.sin(h)/2-26,(top[1]+bl[1])/2,P.b,12,'center',true); D.text(c,'base',320+40,bl[1]+14,P.mut,12,'center');
      S.cap('Fold along the dashed line and the two halves match, so the <b>base angles are equal</b>.<br>Base angle = (180° − '+ap.v+'°) ÷ 2 = <b style="color:'+P.a+'">'+f(base)+'°</b> each.'+
        (ap.v===60?'<br><b>Vertex angle 60° → all three angles are 60° → the triangle is equilateral</b> (equilateral ↔ equiangular).':'<br>Works both ways: equal sides → equal opposite angles (Base Angles Theorem), and equal angles → equal opposite sides (its converse).')); });
  };
})();
