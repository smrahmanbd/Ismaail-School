/* Chemistry animations: The Mole, Stoichiometry */
(function(){
  const A=SH.anims, D=SH.draw, f=SH.fmt, sci=SH.sci, NA=6.02e23;
  const AM={H:1.01,C:12.01,N:14.01,O:16.00,Na:22.99,Mg:24.31,Al:26.98,S:32.07,Cl:35.45,K:39.10,Ca:40.08,Fe:55.85,Cu:63.55,Ba:137.33,Co:58.93};
  SH.AM=AM;
  const sub=s=>s.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
  const mm=c=>c.reduce((s,e)=>s+AM[e[0]]*e[1],0);
  const ECOL=(P,i)=>[P.a,P.b,P.c,P.d,P.e][i%5];
  const pill=(c,x,y,txt,col,P,al)=>{ c.save(); if(al!=null) c.globalAlpha=Math.max(0,Math.min(1,al)); c.font='700 13px system-ui'; const w=c.measureText(txt).width+18;
    D.rr(c,x-w/2,y-13,w,26,13,D.alpha(col,.22),col); D.text(c,txt,x,y+.5,P.ink,13,'center',true); c.restore(); };

  A.c_mole=function(host){
    const S=SH.stage(host,'The mole is a counting word, like “dozen”',{h:300});
    const n=S.slider('amount',0.5,5,2,0.5,v=>f(v,1)+' mol');
    S.loop((t,dt,P)=>{ const c=S.ctx; const W=[['pair','2'],['dozen','12'],['ream','500'],['mole','6.02 × 10²³']];
      W.forEach((w,i)=>{ const x=30+i*152, hi=i===3; D.rr(c,x,18,138,62,10,D.alpha(hi?P.c:P.mut,hi?.22:.1),hi?P.c:P.line);
        D.text(c,'1 '+w[0],x+69,38,hi?P.c:P.ink,14,'center',true); D.text(c,'= '+w[1]+(i===3?'':' things'),x+69,60,P.ink,i===3?14:13,'center',i===3); });
      const k=Math.ceil(n.v), bw=92; for(let i=0;i<k;i++){ const frac=Math.min(1,n.v-i), x=40+i*(bw+22), y=120, h=120, u=Math.min(1,((t+i*.3)%5)/1.2);
        D.rr(c,x,y,bw,h,8,null,P.c); D.rr(c,x+2,y+h-(h-4)*frac*u-2,bw-4,(h-4)*frac*u,6,D.alpha(P.c,.3));
        for(let j=0;j<Math.round(40*frac*u);j++){ const hs=q=>{const z=Math.sin(q*127.1+i*31.7)*43758.5453;return z-Math.floor(z);}, rx=x+9+hs(j)*(bw-18), ry=y+h-9-hs(j+99.5)*Math.max(1,(h-18)*frac); D.dot(c,rx,ry,2.2,P.c); }
        D.text(c,frac<1?'½ mol':'1 mol',x+bw/2,y+h+14,P.mut,12,'center'); }
      D.text(c,f(n.v,1)+' mol × 6.02 × 10²³ = '+sci(n.v*NA)+' particles',320,284,P.ink,15,'center',true);
      S.cap('You never count atoms one by one; you count them in <b>moles</b>. 1 mol of anything = <b>6.02 × 10²³ representative particles</b> (Avogadro’s number): atoms for an element, molecules for a molecular compound, formula units for an ionic compound.<br>moles → particles: <b>multiply</b> by 6.02 × 10²³. particles → moles: <b>divide</b> by 6.02 × 10²³.'); });
  };

  A.c_road=function(host){
    const S=SH.stage(host,'The mole road map: mass ⇄ moles ⇄ particles',{h:300});
    const L=[['Carbon, C',12.01,'atoms'],['Iron, Fe',55.85,'atoms'],['Copper, Cu',63.55,'atoms'],['Water, H₂O',18.02,'molecules'],['Carbon dioxide, CO₂',44.01,'molecules'],['Table salt, NaCl',58.44,'formula units']];
    const s=S.select('Substance',L.map(l=>l[0])), g=S.slider('mass',1,200,36,1,v=>v+' g');
    S.loop((t,dt,P)=>{ const c=S.ctx, l=L[s.v], mol=g.v/l[1], bx=[30,260,490], y=110, w=120, h=84, ph=(t%6)/6;
      const vals=[f(g.v,0)+' g',f(mol,3)+' mol',sci(mol*NA)], labs=['MASS','MOLES',l[2].toUpperCase()], cols=[P.b,P.c,P.a];
      bx.forEach((x,i)=>{ const on=Math.abs(ph*2-i)<.35; D.rr(c,x,y,w,h,12,D.alpha(cols[i],on?.35:.14),cols[i]); D.text(c,labs[i],x+w/2,y+22,cols[i],12,'center',true); D.text(c,vals[i],x+w/2,y+52,P.ink,16,'center',true); });
      [[0,'÷ molar mass','× molar mass'],[1,'× 6.02 × 10²³','÷ 6.02 × 10²³']].forEach(a=>{ const x1=bx[a[0]]+w+6, x2=bx[a[0]+1]-6;
        D.arrow(c,x1,y+28,x2,y+28,P.ink,2); D.arrow(c,x2,y+58,x1,y+58,P.mut,2); D.text(c,a[1],(x1+x2)/2,y+12,P.ink,11.5,'center',true); D.text(c,a[2],(x1+x2)/2,y+74,P.mut,11.5,'center'); });
      const px=bx[0]+w/2+(bx[2]-bx[0])*SH.ease(Math.min(1,ph*1.4)); D.dot(c,px,y-18,7,P.d,P.bg);
      D.text(c,'molar mass of '+l[0]+' = '+f(l[1],2)+' g/mol',320,40,P.ink,14,'center',true);
      D.text(c,f(g.v,0)+' g ÷ '+f(l[1],2)+' g/mol = '+f(mol,3)+' mol',320,232,P.c,13.5,'center',true); D.text(c,f(mol,3)+' mol × 6.02 × 10²³ = '+sci(mol*NA)+' '+l[2],320,256,P.a,13.5,'center',true);
      S.cap('<b>Moles are the bridge.</b> You cannot go straight from grams to particles: always go through moles. <b>Molar mass</b> (g/mol) is the atomic mass from the periodic table with the unit changed to grams; for a compound, add up all its atoms.<br>Going <i>toward</i> moles you divide; going <i>away from</i> moles you multiply.'); });
  };

  const CP=[['H₂O',[['H',2],['O',1]]],['CO₂',[['C',1],['O',2]]],['Al₂O₃',[['Al',2],['O',3]]],['Ca(OH)₂',[['Ca',1],['O',2],['H',2]]],['C₆H₁₂O₆',[['C',6],['H',12],['O',6]]],['Na₂SO₄',[['Na',2],['S',1],['O',4]]]];
  A.c_formula=function(host){
    const S=SH.stage(host,'Inside a formula: moles of atoms, molar mass, percent composition',{h:330});
    const s=S.select('Compound',CP.map(c=>c[0]));
    S.loop((t,dt,P)=>{ const c=S.ctx, cp=CP[s.v], els=cp[1], M=mm(els), tot=els.reduce((a,e)=>a+e[1],0), shown=Math.min(tot,Math.floor(t*4));
      D.text(c,'1 formula unit of '+cp[0],20,24,P.ink,14,'left',true);
      let k=0; els.forEach((e,i)=>{ for(let j=0;j<e[1];j++,k++){ if(k>=shown) continue; const x=36+(k%12)*34, y=58+Math.floor(k/12)*36; D.dot(c,x,y,14,D.alpha(ECOL(P,i),.85)); D.text(c,e[0],x,y+.5,P.bg,11,'center',true); } });
      let y=142; D.text(c,'Molar mass, built up element by element',20,y-14,P.ink,13,'left',true); let x=20; const bw=600;
      els.forEach((e,i)=>{ const part=AM[e[0]]*e[1], w=bw*part/M*SH.ease(Math.min(1,Math.max(0,t*1.2-i*.6))); D.rr(c,x,y,w,28,4,D.alpha(ECOL(P,i),.75)); if(w>46) D.text(c,e[0]+' '+f(100*part/M,1)+'%',x+w/2,y+14,P.bg,12,'center',true); x+=w; });
      y=196; els.forEach((e,i)=>{ const part=AM[e[0]]*e[1]; D.text(c,e[0]+':  '+e[1]+' × '+f(AM[e[0]],2)+' = '+f(part,2)+' g      % '+e[0]+' = '+f(part,2)+' ÷ '+f(M,2)+' × 100 = '+f(100*part/M,2)+'%',20,y+i*22,ECOL(P,i),13,'left',true); });
      D.text(c,'Molar mass of '+cp[0]+' = '+f(M,2)+' g/mol',20,y+els.length*22+8,P.ink,14,'left',true);
      S.cap('The subscripts are a <b>mole ratio</b>: 1 mol of '+cp[0]+' contains '+els.map(e=>'<b>'+e[1]+' mol '+e[0]+'</b>').join(' and ')+'. Subscripts outside brackets multiply everything inside.<br><b>Percent composition</b> = (mass of the element in 1 mol ÷ molar mass) × 100. The percentages must add up to 100%.'); });
  };

  A.c_empirical=function(host){
    const S=SH.stage(host,'From percent composition to empirical and molecular formula',{dom:true});
    const EX=[['40.05% S, 59.95% O',[['S',40.05],['O',59.95]],null],['40.00% C, 6.71% H, 53.29% O; molar mass 180.16 g/mol',[['C',40.00],['H',6.71],['O',53.29]],180.16],['48.64% C, 8.16% H, 43.20% O; molar mass 74.08 g/mol',[['C',48.64],['H',8.16],['O',43.20]],74.08]];
    const s=S.select('Example',EX.map(e=>e[0])); let step=0; const max=6;
    S.button('Next step',()=>{step=Math.min(max,step+1);show();},true); S.button('Restart',()=>{step=0;show();}); s.on=()=>{step=0;show();};
    function show(){ const ex=EX[s.v], els=ex[1], mol=els.map(e=>e[1]/AM[e[0]]), mn=Math.min(...mol), rat=mol.map(m=>m/mn);
      let mult=1; for(let k=1;k<=6;k++){ if(rat.every(r=>Math.abs(r*k-Math.round(r*k))<0.08)){mult=k;break;} }
      const sb=rat.map(r=>Math.round(r*mult)), ef=els.map((e,i)=>e[0]+(sb[i]>1?sb[i]:'')).join(''), efm=els.reduce((a,e,i)=>a+AM[e[0]]*sb[i],0);
      const cols=['var(--c1)','var(--c2)','var(--c3)']; const row=(lab,fn)=>'<tr><th>'+lab+'</th>'+els.map((e,i)=>'<td style="color:'+cols[i]+';font-weight:700">'+fn(e,i)+'</td>').join('')+'</tr>';
      let h='<table class="t"><tr><th>Step</th>'+els.map(e=>'<th>'+e[0]+'</th>').join('')+'</tr>'+row('Given',e=>f(e[1],2)+'%');
      if(step>=1) h+=row('1. Pretend 100 g → grams',e=>f(e[1],2)+' g');
      if(step>=2) h+=row('2. ÷ molar mass → moles',(e,i)=>f(e[1],2)+' ÷ '+f(AM[e[0]],2)+' = '+f(mol[i],3));
      if(step>=3) h+=row('3. ÷ smallest ('+f(mn,3)+')',(e,i)=>f(rat[i],2));
      if(step>=4) h+=row('4. Whole numbers'+(mult>1?' (× '+mult+')':''),(e,i)=>sb[i]);
      h+='</table>';
      if(step>=4) h+='<p style="animation:pop .4s both"><b>Empirical formula: '+sub(ef)+'</b>'+(mult>1?' — 1.5 is not “close enough” to a whole number, so everything was multiplied by '+mult+'.':'')+'</p>';
      if(step>=5) h+='<p style="animation:pop .4s both">'+(ex[2]?'5. Empirical formula mass = '+f(efm,2)+' g/mol. n = molar mass ÷ empirical mass = '+f(ex[2],2)+' ÷ '+f(efm,2)+' = <b>'+Math.round(ex[2]/efm)+'</b>':'5. No molar mass is given, so the empirical formula is as far as we can go.')+'</p>';
      if(step>=6&&ex[2]){ const n=Math.round(ex[2]/efm); h+='<p style="animation:pop .4s both">6. Multiply every subscript by '+n+': <b>molecular formula = '+sub(els.map((e,i)=>e[0]+(sb[i]*n>1?sb[i]*n:'')).join(''))+'</b></p>'; }
      S.body.innerHTML=h;
      S.cap('<b>Percent → mass → moles → divide by the smallest → whole numbers.</b> The empirical formula is the simplest whole-number ratio; the molecular formula is a whole-number multiple of it. Press <b>Next step</b> ('+step+' of '+max+').'); }
    show();
  };

  A.c_hydrate=function(host){
    const g2=x=>x.toFixed(2); const S=SH.stage(host,'Heating a hydrate: the water leaves, the salt stays',{h:320});
    const HY=[['CuSO₄·5H₂O',159.62,5,'#2f7be0','#d9d9d2'],['MgSO₄·7H₂O',120.38,7,'#b9c7d6','#f2f2ee'],['BaCl₂·2H₂O',208.23,2,'#c9ced6','#f2f2ee'],['CoCl₂·6H₂O',129.83,6,'#c2377a','#4f86d9']];
    const s=S.select('Hydrate',HY.map(h=>h[0]));
    S.loop((t,dt,P)=>{ const c=S.ctx, hy=HY[s.v], T=t%10, u=Math.max(0,Math.min(1,(T-1.5)/5)), m0=5.00, mh=hy[1]+hy[2]*18.02, ma=m0*hy[1]/mh, mw=m0-ma;
      // crucible
      D.poly(c,[[60,150],[250,150],[225,250],[85,250]],D.alpha(P.mut,.18),P.mut,2.5);
      for(let i=0;i<5;i++) for(let j=0;j<3;j++){ const x=95+i*26, y=176+j*22; c.fillStyle=u<.02?hy[3]:u>.98?hy[4]:mix(hy[3],hy[4],u); c.fillRect(x,y,22,18); c.strokeStyle=P.ink; c.lineWidth=.7; c.strokeRect(x,y,22,18); }
      for(let k=0;k<hy[2]*4;k++){ const st=k/(hy[2]*4), uu=Math.max(0,(u-st*.8)*5), x=100+((k*47)%125)+Math.sin(t*2+k)*5*Math.min(1,uu), y=168-uu*36-((k*13)%10); if(uu<3.6){ c.globalAlpha=Math.max(0,1-uu/3.6); D.dot(c,x,y,4.5,P.a); c.globalAlpha=1; } }
      if(T>1.5&&T<7){ for(let i=0;i<5;i++){ const fx=105+i*25, fh=16+6*Math.sin(t*9+i); D.poly(c,[[fx-7,282],[fx,282-fh],[fx+7,282]],P.b); } } D.text(c,'heat',155,298,P.b,12,'center',true);
      D.text(c,u<.02?'hydrate':u>.98?'anhydrous salt':'water leaving as steam…',155,132,P.ink,13,'center',true);
      const x=300, now=m0-mw*u; D.rr(c,x,20,310,44,8,D.alpha(P.mut,.12),P.line); D.text(c,'Balance: '+g2(now)+' g',x+155,42,P.ink,18,'center',true);
      const lines=[['Mass of hydrate (before)',g2(m0)+' g',0],['Mass of anhydrous salt (after)',g2(ma)+' g',.98],['Mass of water lost',g2(m0)+' − '+g2(ma)+' = '+g2(mw)+' g',.98],
        ['Moles of salt',g2(ma)+' ÷ '+f(hy[1],2)+' = '+f(ma/hy[1],4)+' mol',.98],['Moles of water',g2(mw)+' ÷ 18.02 = '+f(mw/18.02,4)+' mol',.98]];
      lines.forEach((l,i)=>{ if(u>=l[2]&&(i<2||T>7+(i-2)*.5)){ D.text(c,l[0],x,92+i*26,P.mut,12.5); D.text(c,l[1],x+310,92+i*26,P.ink,12.5,'right',true); } });
      if(T>8.6){ D.text(c,'x = mol water ÷ mol salt = '+f((mw/18.02)/(ma/hy[1]),2)+' ≈ '+hy[2],x+155,236,P.c,15,'center',true); D.text(c,'Formula: '+hy[0],x+155,262,P.c,16,'center',true); }
      S.cap('A <b>hydrate</b> is an ionic compound with water molecules trapped in its crystal. The dot in the formula means “with”: '+hy[0]+' has '+hy[2]+' mol of water for every 1 mol of salt. Heating drives the water off and leaves the <b>anhydrous</b> salt.<br>To find x: mass lost = water → moles of water ÷ moles of anhydrous salt.'); });
    function mix(a,b,u){ const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)), x=p(a), y=p(b); return 'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*u)).join(',')+')'; }
  };

  const RX=[{eq:'2H₂ + O₂ → 2H₂O',r:[['H₂',2,2.02],['O₂',1,32.00]],p:[['H₂O',2,18.02]]},{eq:'N₂ + 3H₂ → 2NH₃',r:[['N₂',1,28.02],['H₂',3,2.02]],p:[['NH₃',2,17.04]]},
    {eq:'CH₄ + 2O₂ → CO₂ + 2H₂O',r:[['CH₄',1,16.05],['O₂',2,32.00]],p:[['CO₂',1,44.01],['H₂O',2,18.02]]},{eq:'2Na + Cl₂ → 2NaCl',r:[['Na',2,22.99],['Cl₂',1,70.90]],p:[['NaCl',2,58.44]]}];
  A.c_ratio=function(host){
    const S=SH.stage(host,'A balanced equation is a recipe in moles',{h:330});
    const s=S.select('Reaction',RX.map(r=>r.eq));
    S.loop((t,dt,P)=>{ const c=S.ctx, rx=RX[s.v], T=t%7, u=SH.ease(Math.min(1,T/2.2)), v=SH.ease(Math.max(0,Math.min(1,(T-2.4)/1.6)));
      D.text(c,rx.eq,320,26,P.ink,19,'center',true);
      let k=0; rx.r.forEach((sp,i)=>{ for(let j=0;j<sp[1];j++,k++){ const x0=60+i*90, y0=80+j*34; pill(c,x0+(300-x0)*u*.9,y0+(125-y0)*u*.9,sp[0],ECOL(P,i),P,1-v); } });
      rx.p.forEach((sp,i)=>{ for(let j=0;j<sp[1];j++){ const x1=470+i*95, y1=80+j*34; pill(c,320+(x1-320)*v,125+(y1-125)*v,sp[0],ECOL(P,i+2),P,v); } });
      D.arrow(c,265,125,375,125,D.alpha(P.mut,.5),2);
      const all=rx.r.concat(rx.p), cw=600/all.length; let mr=0, mp=0;
      all.forEach((sp,i)=>{ const x=20+cw*i+cw/2, isP=i>=rx.r.length, m=sp[1]*sp[2]; if(isP) mp+=m; else mr+=m; const col=ECOL(P,isP?i-rx.r.length+2:i);
        D.text(c,sp[0],x,208,col,14,'center',true); D.text(c,sp[1]+' mol',x,230,P.ink,13,'center'); D.text(c,sp[1]+' × '+f(sp[2],2)+' = '+f(m,2)+' g',x,252,P.mut,12,'center'); });
      D.text(c,'Mass of reactants = '+f(mr,2)+' g     Mass of products = '+f(mp,2)+' g     (mass is conserved)',320,286,P.c,13,'center',true);
      const n=all.length; D.text(c,'Coefficients give mole ratios. With '+n+' substances there are '+n+' × '+(n-1)+' = '+n*(n-1)+' possible mole ratios.',320,312,P.mut,12,'center');
      S.cap('Read the coefficients as <b>moles</b>: “'+rx.r.map(x=>x[1]+' mol '+x[0]).join(' react with ')+' to make '+rx.p.map(x=>x[1]+' mol '+x[0]).join(' and ')+'”.<br>A <b>mole ratio</b> is a fraction made from two coefficients, e.g. <b>'+rx.p[0][1]+' mol '+rx.p[0][0]+' / '+rx.r[0][1]+' mol '+rx.r[0][0]+'</b>. Moles of molecules need not be conserved, but <b>mass and atoms always are</b>.'); });
  };

  A.c_stoich=function(host){
    const S=SH.stage(host,'The stoichiometry path: grams → moles → moles → grams',{h:300});
    const PA=[[0,0,0,'H₂ → H₂O'],[1,1,0,'H₂ → NH₃'],[2,0,0,'CH₄ → CO₂'],[3,0,0,'Na → NaCl'],[2,0,1,'CH₄ → H₂O']];
    const s=S.select('Convert',PA.map(p=>RX[p[0]].eq+'   ('+p[3]+')')), g=S.slider('mass of the given substance',1,100,10,1,v=>v+' g');
    S.loop((t,dt,P)=>{ const c=S.ctx, pa=PA[s.v], rx=RX[pa[0]], a=rx.r[pa[1]], b=rx.p[pa[2]], molA=g.v/a[2], molB=molA*b[1]/a[1], gB=molB*b[2], ph=(t%7)/7*4.6;
      D.text(c,rx.eq,320,24,P.ink,17,'center',true);
      const bx=[14,172,330,488], w=138, y=92, h=78, vals=[f(g.v,0)+' g '+a[0],f(molA,3)+' mol '+a[0],f(molB,3)+' mol '+b[0],f(gB,2)+' g '+b[0]], cols=[P.b,P.c,P.c,P.a], lab=['GIVEN mass','moles of given','moles of wanted','WANTED mass'];
      bx.forEach((x,i)=>{ const on=ph>=i; D.rr(c,x,y,w,h,10,D.alpha(cols[i],on?.3:.08),on?cols[i]:P.line); D.text(c,lab[i],x+w/2,y+20,on?cols[i]:P.mut,11,'center',true); if(on) D.text(c,vals[i],x+w/2,y+50,P.ink,14,'center',true); });
      const ops=['÷ '+f(a[2],2)+' g/mol','× '+b[1]+'/'+a[1]+' (mole ratio)','× '+f(b[2],2)+' g/mol'];
      ops.forEach((o,i)=>{ const x1=bx[i]+w+2, x2=bx[i+1]-2; D.arrow(c,x1,y+h/2,x2,y+h/2,ph>=i+.5?P.ink:P.line,2.5); D.text(c,o,(x1+x2)/2,y+h+16+(i%2)*16,ph>=i+.5?P.ink:P.mut,11.5,'center',true); });
      D.text(c,'① '+f(g.v,0)+' g ÷ '+f(a[2],2)+' = '+f(molA,3)+' mol '+a[0],320,222,P.mut,13,'center'); D.text(c,'② '+f(molA,3)+' × ('+b[1]+' mol '+b[0]+' / '+a[1]+' mol '+a[0]+') = '+f(molB,3)+' mol '+b[0],320,244,P.mut,13,'center');
      D.text(c,'③ '+f(molB,3)+' mol × '+f(b[2],2)+' g/mol = '+f(gB,2)+' g '+b[0],320,266,P.ink,13.5,'center',true);
      S.cap('You can only compare two different substances <b>in moles</b>, using the coefficients. So every mass-to-mass problem is three steps: <b>grams → moles</b> (÷ molar mass), <b>moles → moles</b> (× mole ratio: wanted on top, given on the bottom), <b>moles → grams</b> (× molar mass). Mole-to-mole problems need only the middle step.'); });
  };

  A.c_limit=function(host){
    const S=SH.stage(host,'Limiting reactant: the one that runs out first',{h:330});
    const h2=S.slider('H₂ molecules',1,10,6,1), o2=S.slider('O₂ molecules',1,6,2,1); let T0=0; h2.on=o2.on=()=>{T0=S.t;};
    S.loop((t,dt,P)=>{ const c=S.ctx, mx=Math.min(Math.floor(h2.v/2),o2.v), T=t-T0, done=Math.min(mx,Math.floor(T/0.9)), fin=T>mx*0.9+.3; if(T>mx*0.9+6) T0=t;
      D.text(c,'2H₂ + O₂ → 2H₂O',320,22,P.ink,18,'center',true);
      D.text(c,'H₂',40,56,P.a,13,'left',true); for(let i=0;i<h2.v;i++) pill(c,90+i*48,56,'H₂',P.a,P,i<done*2?.15:1);
      D.text(c,'O₂',40,96,P.b,13,'left',true); for(let i=0;i<o2.v;i++) pill(c,90+i*48,96,'O₂',P.b,P,i<done?.15:1);
      D.text(c,'H₂O made',40,150,P.c,13,'left',true); for(let i=0;i<done*2;i++) pill(c,150+(i%10)*46,150+Math.floor(i/10)*32,'H₂O',P.c,P,1);
      const lh=h2.v-2*mx, lo=o2.v-mx, lim=h2.v/2<o2.v?'H₂':h2.v/2>o2.v?'O₂':null;
      D.text(c,'H₂ could make '+h2.v+' × (2 H₂O / 2 H₂) = '+h2.v+' H₂O',40,226,P.a,13,'left',true); D.text(c,'O₂ could make '+o2.v+' × (2 H₂O / 1 O₂) = '+o2.v*2+' H₂O',40,248,P.b,13,'left',true);
      if(fin){ D.text(c,lim?('Limiting reactant: '+lim+'   →   only '+mx*2+' H₂O can form'):'Exactly the right amounts: nothing is left over',40,280,P.ink,14.5,'left',true);
        if(lim) D.text(c,'Excess left over: '+(lim==='H₂'?lo+' O₂':lh+' H₂')+' (unreacted)',40,304,P.d,13.5,'left',true); }
      S.cap('The reaction stops when one reactant is used up. That one is the <b>limiting reactant</b>, and it decides how much product you get. The other is in <b>excess</b>.<br><b>Method:</b> work out how much product <i>each</i> reactant could make. The <b>smaller</b> answer is the real (theoretical) yield, and the reactant that gave it is limiting. It is not always the one with the smaller mass or fewer moles.'); });
  };

  A.c_yield=function(host){
    const S=SH.stage(host,'Percent yield: how much of the possible product you really got',{h:300});
    const th=S.slider('theoretical yield',10,100,50,5,v=>v+' g'), ac=S.slider('actual yield',0,100,40,1,v=>v+' g');
    S.loop((t,dt,P)=>{ const c=S.ctx, a=Math.min(ac.v,th.v), pc=100*a/th.v, u=SH.ease(Math.min(1,(t%6)/1.6)), k=2.1, base=250;
      [['Theoretical',th.v,P.mut,90,'calculated from the limiting reactant'],['Actual',a*u,P.c,260,'measured in the lab']].forEach(b=>{ D.rr(c,b[3],base-b[1]*k,110,b[1]*k,6,D.alpha(b[2],.55),b[2]);
        D.text(c,f(b[1],0)+' g',b[3]+55,base-b[1]*k-14,P.ink,15,'center',true); D.text(c,b[0]+' yield',b[3]+55,base+16,P.ink,13,'center',true); D.text(c,b[4],b[3]+55,base+34,P.mut,11,'center'); });
      D.line(c,60,base,400,base,P.mut,2);
      D.text(c,'% yield = '+f(a,0)+' ÷ '+f(th.v,0)+' × 100',430,90,P.ink,13,'left'); D.text(c,'= '+f(pc*u,1)+'%',430,118,P.c,24,'left',true);
      S.cap('<b>Percent yield = (actual yield ÷ theoretical yield) × 100.</b> The theoretical yield is the maximum from the stoichiometry; the actual yield is what you really collect.'+(ac.v>th.v?' <i>(An actual yield above the theoretical is impossible for a pure, dry product, so the bar stops at 100%.)</i>':'')+
        '<br>It is usually under 100% because the reaction does not finish, side reactions use up reactants, or product is lost on glassware and filter paper.'); });
  };
  /* ---------- Formula guide: purpose, when, what you get, one medium question each ---------- */
  A.c_fguide=function(host){
    const S=SH.stage(host,'Formula guide: what each formula is for, and one medium question with a full explanation',{dom:true}); const F=SH.cguide||[];
    const n9=F.filter(g=>g.mod.indexOf('M9')===0).length, sel=S.select('Show',['All '+F.length+' formulas and methods','Module 9 · The Mole ('+n9+')','Module 10 · Stoichiometry ('+(F.length-n9)+')']); let open=false;
    const bO=S.button('Show all solutions',()=>{ open=!open; S.body.querySelectorAll('details.fgs').forEach(d=>{ d.open=open; }); bO.textContent=open?'Hide all solutions':'Show all solutions'; },true);
    { const bx=S.body.parentNode, ct=bx.querySelector('.ctl'), cp=bx.querySelector('.cap'); bx.insertBefore(ct,S.body); bx.insertBefore(cp,S.body); ct.style.borderTop='0'; cp.style.borderBottom='1px solid var(--line)'; }
    function show(){ if(!F.length){ S.body.textContent='Formula guide not loaded.'; return; } const m=['','M9','M10'][sel.v]; open=false; bO.textContent='Show all solutions'; S.body.className='dom';
      S.body.innerHTML='<p class="fv" style="margin:0 0 10px"><b>Data for every question:</b> '+SH.cmasses+'</p>'+F.map((g,i)=>{ if(m&&g.mod.indexOf(m+' ')!==0) return ''; return '<article class="fg"><header><span class="fgn">'+(i+1)+'</span><div><b>'+g.n+'</b><span class="kd">'+g.mod+'</span></div><span class="f fm">'+g.f+'</span></header>'+
        '<div class="fg3"><div class="fgp"><h4>What is it for?</h4><p>'+g.purpose+'</p></div><div class="fgw"><h4>When do we use it?</h4><p>'+g.when+'</p></div><div class="fgg"><h4>What do we get?</h4><p>'+g.get+'</p></div></div>'+
        '<p class="fv">'+g.vars+'</p><div class="fgq"><span class="lvm">Medium question</span> '+g.q+'</div>'+
        '<details class="fgs"><summary>Show the solution, step by step</summary><table class="t"><tr><th>Step</th><th>What we do</th><th>Why we do it</th></tr>'+g.steps.map((st,j)=>'<tr><td>'+(j+1)+'</td><td>'+st[0]+'</td><td>'+st[1]+'</td></tr>').join('')+'</table>'+
        '<p class="fans">Answer: '+g.a+'</p><p class="fgc"><b>Does it make sense?</b> '+g.chk+'</p></details></article>'; }).join('');
      S.cap('For each formula: read the three boxes, try the question on paper, then open the solution. The right-hand column of every solution explains why each step is done.'); }
    sel.on=show; show();
  };
})();
