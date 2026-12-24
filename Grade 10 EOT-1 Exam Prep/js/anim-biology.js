/* Biology animations: Cellular Structure and Function (M7 L1-3), Cellular Energy (M8) */
(function(){
  const A=SH.anims, D=SH.draw, f=SH.fmt, TAU=Math.PI*2;
  const ell=(c,x,y,rx,ry,fill,stroke,w,rot)=>{c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=w||2;c.stroke();}};
  const box=(c,P,x,y,w,h,col,t1,t2,on)=>{ D.rr(c,x,y,w,h,10,D.alpha(col,on?.34:.13),col); D.text(c,t1,x+w/2,y+(t2?h/2-9:h/2),P.ink,13,'center',true); if(t2) D.text(c,t2,x+w/2,y+h/2+10,P.mut,11,'center'); };
  const seg=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));

  A.b_scale=function(host){
    const S=SH.stage(host,'How small is a cell? Which microscope can see it?',{h:320});
    const p=S.slider('zoom in',0,10,5,0.1,v=>'');
    const IT=[[0.2,'a person','1.7 m'],[2.3,'an ant','5 mm'],[4,'width of a hair','0.1 mm'],[4.5,'plant cell','about 30 µm'],[5,'animal cell','about 10 µm'],[5.7,'bacterium (prokaryote)','about 2 µm'],[6.3,'mitochondrion','about 0.5 µm'],[7,'virus','about 100 nm'],[8.1,'plasma membrane thickness','about 8 nm'],[8.7,'DNA helix width','2 nm'],[10,'an atom','0.1 nm']];
    const TL=[['Unaided eye',0,4,'c'],['Compound light microscope',3,6.7,'a'],['Electron microscopes (TEM, SEM)',5,9.7,'e'],['STM (atoms)',8.5,10,'b']];
    S.loop((t,dt,P)=>{ const c=S.ctx, X=v=>40+v*56, y0=120;
      TL.forEach((b,i)=>{ const on=p.v>=b[1]&&p.v<=b[2]; D.rr(c,X(b[1]),18+i*22,X(b[2])-X(b[1]),17,5,D.alpha(P[b[3]],on?.6:.18),P[b[3]]); D.text(c,b[0],X(b[1])+6,27+i*22,P.ink,10.5,'left',on); });
      D.line(c,X(0),y0,X(10),y0,P.mut,2); ['1 m','','1 cm','1 mm','','','1 µm','','','1 nm',''].forEach((s,i)=>{ D.line(c,X(i),y0-4,X(i),y0+4,P.mut,1.5); if(s) D.text(c,s,X(i),y0+15,P.mut,10,'center'); });
      let best=0; IT.forEach((it,i)=>{ if(Math.abs(it[0]-p.v)<Math.abs(IT[best][0]-p.v)) best=i; D.dot(c,X(it[0]),y0,4,P.mut); });
      const it=IT[best], px=X(p.v); D.poly(c,[[px,y0-6],[px-7,y0-18],[px+7,y0-18]],P.b); D.dot(c,X(it[0]),y0,7,P.b,P.bg);
      const r=44+8*Math.sin(t*2); ell(c,150,230,r,r,D.alpha(P.b,.18),P.b,2.5); D.text(c,it[1],150,224,P.ink,12.5,'center',true); D.text(c,it[2],150,242,P.mut,12,'center');
      const can=TL.filter(b=>it[0]>=b[1]&&it[0]<=b[2]).map(b=>b[0].split(' (')[0].split(':')[0]);
      D.text(c,'You can see it with:',260,200,P.mut,12); can.forEach((s,i)=>D.text(c,'✓ '+s,260,222+i*20,P.ink,13,'left',true));
      S.cap('Each step to the right is <b>10 times smaller</b>. Most cells are far too small for the eye, which is why nobody knew about them until microscopes were built. A <b>light microscope</b> shows whole cells and big organelles. To see inside organelles, viruses or the membrane you need an <b>electron microscope</b>: a TEM passes electrons <i>through</i> a thin slice (flat, inside view); an SEM scans the <i>surface</i> (3-D view).'); });
  };

  A.b_prok=function(host){
    const S=SH.stage(host,'Two basic kinds of cell: prokaryotic and eukaryotic',{h:320});
    const s=S.select('Show',['Prokaryotic cell (a bacterium)','Eukaryotic cell (an animal cell)']);
    S.loop((t,dt,P)=>{ const c=S.ctx, L=(txt,x,y,tx,ty,col)=>{ D.line(c,x,y,tx,ty,P.mut,1); D.text(c,txt,tx+(tx>x?4:-4),ty,col||P.ink,12,tx>x?'left':'right',true); };
      if(s.v===0){ const cx=300, cy=160; c.strokeStyle=P.mut; c.lineWidth=2; c.beginPath(); c.moveTo(cx+118,cy); for(let i=0;i<70;i++) c.lineTo(cx+118+i*2.2,cy+12*Math.sin(i*.35-t*5)); c.stroke();
        D.rr(c,cx-120,cy-58,240,116,58,D.alpha(P.d,.25),P.d); D.rr(c,cx-110,cy-48,220,96,48,D.alpha(P.a,.12),P.a);
        c.strokeStyle=P.e; c.lineWidth=3; c.beginPath(); for(let i=0;i<=120;i++){ const a=i/120*TAU*3; const x=cx-10+(34+10*Math.sin(a*2.3))*Math.cos(a)*1.4, y=cy+(18+8*Math.cos(a*1.7))*Math.sin(a); i?c.lineTo(x,y):c.moveTo(x,y);} c.stroke();
        for(let i=0;i<26;i++) D.dot(c,cx-95+((i*53)%190),cy-34+((i*37)%68),2.6,P.b);
        L('DNA (no nucleus)',cx-10,cy-8,cx-150,cy-100,P.e); L('ribosomes',cx+62,cy+26,cx+170,cy+100,P.b); L('cell wall',cx-116,cy+30,cx-200,cy+90,P.d); L('plasma membrane',cx-104,cy-10,cx-160,cy-44,P.a); L('flagellum',cx+200,cy+8,cx+215,cy-60);
        S.cap('<b>Prokaryotic cell:</b> no nucleus and <b>no membrane-bound organelles</b>. Small and simple. Bacteria and archaea. It still has a plasma membrane, cytoplasm, DNA and ribosomes, like every cell.'); }
      else{ const cx=300, cy=160; ell(c,cx,cy,170,125,D.alpha(P.a,.1),P.a,2.5); ell(c,cx-30,cy-10,52,46,D.alpha(P.e,.25),P.e,2.5); ell(c,cx-36,cy-4,13,13,D.alpha(P.e,.6));
        c.strokeStyle=P.e; c.lineWidth=1.5; c.beginPath(); for(let i=0;i<=60;i++){const a=i/60*TAU*2; const x=cx-30+(26+8*Math.sin(a*3))*Math.cos(a), y=cy-10+(24+6*Math.cos(a*2))*Math.sin(a); i?c.lineTo(x,y):c.moveTo(x,y);} c.stroke();
        [[cx+85,cy-55,.5],[cx+95,cy+50,-.4],[cx-110,cy+62,.2]].forEach(m=>ell(c,m[0],m[1],24,11,D.alpha(P.b,.4),P.b,2,m[2]));
        for(let k=0;k<3;k++){ c.strokeStyle=P.c; c.lineWidth=5; c.beginPath(); c.arc(cx+30,cy+70,26+k*9,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
        for(let i=0;i<22;i++) D.dot(c,cx-130+((i*71)%260),cy-80+((i*43)%160),2.2,P.d);
        L('nucleus (holds the DNA)',cx-30,cy-50,cx-110,cy-138,P.e); L('mitochondrion',cx+100,cy-60,cx+190,cy-110,P.b); L('Golgi apparatus',cx+40,cy+48,cx+185,cy+120,P.c); L('plasma membrane',cx-160,cy+40,cx-215,cy+100,P.a); L('ribosomes',cx+62,cy+4,cx+200,cy+10,P.d);
        S.cap('<b>Eukaryotic cell:</b> has a <b>nucleus</b> and other <b>membrane-bound organelles</b>, each with its own job. Usually 10 to 100 times larger than a prokaryote. Plants, animals, fungi and protists.<br><b>Endosymbiont theory:</b> mitochondria and chloroplasts were once free-living prokaryotes that came to live inside a larger cell.'); } });
  };

  A.b_membrane=function(host){
    const S=SH.stage(host,'The plasma membrane: a fluid mosaic that chooses what gets through',{h:340});
    const s=S.select('Highlight',['Everything','Phospholipid bilayer','Transport proteins','Cholesterol','Carbohydrate chains']);
    const N=14, parts=[]; for(let i=0;i<N;i++) parts.push({x:40+Math.random()*560,y:Math.random()*330,v:28+Math.random()*26,ion:i%2});
    S.loop((t,dt,P)=>{ const c=S.ctx, yT=130, yB=215, chX=[210,430], al=k=>(s.v===0||s.v===k)?1:.22;
      D.text(c,'OUTSIDE the cell',14,16,P.mut,11,'left',true); D.text(c,'INSIDE the cell (cytoplasm)',14,326,P.mut,11,'left',true);
      c.globalAlpha=al(1); for(let i=0;i<30;i++){ const x=24+i*20.5+3*Math.sin(t*1.6+i*1.3); if(chX.some(q=>Math.abs(x-q)<26)) continue;
        [[yT,1],[yB,-1]].forEach(r=>{ D.line(c,x-3,r[0],x-4+2*Math.sin(t*3+i),r[0]+r[1]*34,P.d,2); D.line(c,x+3,r[0],x+4+2*Math.cos(t*3+i),r[0]+r[1]*34,P.d,2); D.dot(c,x,r[0],7,P.a); }); } c.globalAlpha=1;
      c.globalAlpha=al(2); chX.forEach((x,k)=>{ D.rr(c,x-24,yT-14,17,yB-yT+28,8,D.alpha(P.e,.7),P.e); D.rr(c,x+7,yT-14,17,yB-yT+28,8,D.alpha(P.e,.7),P.e); }); c.globalAlpha=1;
      c.globalAlpha=al(3); [95,300,340,540].forEach(x=>{ ell(c,x+2*Math.sin(t+x),yT+22,4,11,P.b); ell(c,x+9,yB-22,4,11,P.b); }); c.globalAlpha=1;
      c.globalAlpha=al(4); [chX[1]+15,140].forEach((x,k)=>{ for(let j=0;j<4;j++){ const hx=x+(j%2?7:-5)+3*Math.sin(t*1.5+j), hy=yT-22-j*13; D.poly(c,[0,1,2,3,4,5].map(i=>[hx+7*Math.cos(i*TAU/6),hy+7*Math.sin(i*TAU/6)]),D.alpha(P.c,.7),P.c,1.5); } }); c.globalAlpha=1;
      parts.forEach(q=>{ if(S.playing) q.y+=q.v*dt; if(q.ion&&q.v>0&&q.y>yT-12&&q.y<yT&&!chX.some(x=>Math.abs(q.x-x)<7)){ q.v=-Math.abs(q.v); }
        if(q.ion&&q.v<0&&q.y<20){ q.v=Math.abs(q.v); q.x=Math.random()<.6?chX[Math.floor(Math.random()*2)]+(Math.random()*8-4):40+Math.random()*560; }
        if(q.y>338){ q.y=0; q.x=q.ion&&Math.random()<.6?chX[Math.floor(Math.random()*2)]+(Math.random()*8-4):40+Math.random()*560; }
        if(q.ion){ D.dot(c,q.x,q.y,6,P.b,P.bg); D.text(c,'+',q.x,q.y+.5,P.bg,10,'center',true); } else D.dot(c,q.x,q.y,4,P.c,P.bg); });
      D.dot(c,470,300,4,P.c); D.text(c,'small molecules (O₂, CO₂): slip straight through',480,300,P.mut,10.5); D.dot(c,470,318,6,P.b); D.text(c,'+',470,318.5,P.bg,10,'center',true); D.text(c,'ions: only through a protein',480,318,P.mut,10.5);
      S.cap(['The membrane is a double layer of phospholipids with other molecules floating in it. Everything drifts sideways, like boats on a pond (<b>fluid</b>), and it is made of many different pieces (<b>mosaic</b>). It lets some things through and stops others: <b>selective permeability</b>, which keeps conditions inside the cell steady (homeostasis).',
        '<b>Phospholipid bilayer.</b> Each phospholipid has a <span style="color:'+P.a+'"><b>polar head</b></span> that loves water (hydrophilic) and two <span style="color:'+P.d+'"><b>nonpolar tails</b></span> that avoid water (hydrophobic). Heads face the watery outside and inside; tails hide in the middle. That oily middle is what stops ions and large polar molecules.',
        '<b>Transport proteins</b> go right through the membrane and act as doors and tunnels for substances that cannot cross the oily middle, such as ions and sugars. Watch the + ions: they bounce off the lipids and enter only through a protein.',
        '<b>Cholesterol</b> sits between the fatty-acid tails and stops them sticking together, which keeps the membrane fluid but not floppy.',
        '<b>Carbohydrate chains</b> stick out from proteins on the outer surface like name tags or antennae. They help cells recognise each other and pick up chemical signals.'][s.v]); });
  };

  const ORG=[['membrane','Plasma membrane','Gate and fence: controls what enters and leaves the cell.',1,1],['nucleus','Nucleus','Head office: holds the DNA, the instructions for making proteins. The nucleolus inside makes ribosomes.',1,1],
    ['ribosome','Ribosomes','Workers on the assembly line: build proteins. Not surrounded by a membrane. Free in the cytoplasm or attached to rough ER.',1,1],['rer','Rough endoplasmic reticulum','Factory floor studded with ribosomes: makes proteins for export or for membranes.',1,1],
    ['ser','Smooth endoplasmic reticulum','No ribosomes: makes lipids and some carbohydrates; breaks down harmful substances (lots in liver cells).',1,1],['golgi','Golgi apparatus','Post office: modifies, sorts and packages proteins into vesicles for delivery.',1,1],
    ['mito','Mitochondria','Power plants: convert the energy in food into ATP the cell can use. Folded inner membrane = more surface.',1,1],['lyso','Lysosomes','Recycling and waste crew: vesicles of digestive enzymes that break down worn-out organelles, food particles and invaders.',1,0],
    ['cent','Centrioles','Bundles of microtubules near the nucleus that help organise cell division.',1,0],['vac','Vacuole','Storage tank for water, food, enzymes and waste. Plant cells have one huge central vacuole; animal cells have small ones, if any.',1,1],
    ['chl','Chloroplasts','Solar panels: capture light energy and make food by photosynthesis. Contain chlorophyll in stacks of thylakoids.',0,1],['wall','Cell wall','Rigid outer layer of cellulose outside the membrane: supports and protects the plant cell.',0,1],
    ['cyto','Cytoskeleton','Scaffolding and railway tracks: microtubules and microfilaments give shape, hold organelles in place and move things around.',1,1]];
  A.b_cell=function(host){
    const S=SH.stage(host,'Tour of the cell: pick an organelle',{h:360});
    const ty=S.select('Cell',['Animal cell','Plant cell']), og=S.select('Organelle',ORG.map(o=>o[1]));
    S.loop((t,dt,P)=>{ const c=S.ctx, pl=ty.v===1, sel=ORG[og.v][0], cx=320, cy=180, pulse=.5+.5*Math.sin(t*5);
      const on=k=>{ c.globalAlpha=sel===k?1:.3; return sel===k; }, glow=(x,y,r)=>{ if(pulse>0){ c.save(); c.globalAlpha=.25+.3*pulse; ell(c,x,y,r+6+4*pulse,r+6+4*pulse,null,P.b,3); c.restore(); } };
      if(pl){ on('wall'); D.rr(c,cx-212,cy-152,424,304,26,D.alpha(P.c,.3),P.c); c.lineWidth=6; c.strokeStyle=P.c; c.stroke(); on('membrane'); D.rr(c,cx-200,cy-140,400,280,18,D.alpha(P.a,.08),P.a); }
      else { on('membrane'); ell(c,cx,cy,205,150,D.alpha(P.a,.08),P.a,sel==='membrane'?5:2.5); }
      if(on('cyto')||true){ c.globalAlpha=sel==='cyto'?1:.12; for(let i=0;i<9;i++){ const a=i*.7; D.line(c,cx+190*Math.cos(a),cy+130*Math.sin(a),cx+170*Math.cos(a+2.4),cy+120*Math.sin(a+2.4),P.mut,1.2); } }
      const nx=pl?cx-110:cx-30, ny=pl?cy-60:cy-10;
      if(pl||true){ on('vac'); if(pl) D.rr(c,cx-40,cy-60,200,150,40,D.alpha(P.a,.3),P.a); else ell(c,cx+120,cy+70,16,13,D.alpha(P.a,.3),P.a,2); if(sel==='vac') glow(pl?cx+60:cx+120,pl?cy+15:cy+70,pl?70:14); }
      on('nucleus'); ell(c,nx,ny,46,42,D.alpha(P.e,.3),P.e,3); ell(c,nx-8,ny+6,13,13,D.alpha(P.e,.75)); if(sel==='nucleus') glow(nx,ny,44);
      on('rer'); for(let k=0;k<3;k++){ c.strokeStyle=P.e; c.lineWidth=5; c.beginPath(); c.arc(nx,ny,58+k*11,-.9,.5); c.stroke(); if(sel==='rer'||true) for(let j=0;j<7;j++){ const a=-.9+j*.22; D.dot(c,nx+(63.5+k*11)*Math.cos(a),ny+(63.5+k*11)*Math.sin(a),2,P.d); } }
      on('ser'); for(let k=0;k<3;k++){ c.strokeStyle=P.b; c.lineWidth=5; c.beginPath(); c.arc(nx,ny,58+k*11,1.9,3.0); c.stroke(); }
      on('ribosome'); for(let i=0;i<24;i++) D.dot(c,cx-170+((i*89)%340),cy-110+((i*59)%220),sel==='ribosome'?3.6:2.4,P.d);
      const gx=pl?cx-120:cx+95, gy=pl?cy+85:cy-70; on('golgi'); for(let k=0;k<4;k++){ c.strokeStyle=P.c; c.lineWidth=5; c.beginPath(); c.arc(gx,gy+60,40+k*9,-2.1,-1.05); c.stroke(); } D.dot(c,gx+36,gy+6,5,P.c); D.dot(c,gx+44,gy-8,4,P.c); if(sel==='golgi') glow(gx,gy+5,34);
      on('mito'); (pl?[[cx+150,cy-105,.3],[cx-150,cy+20,1.2]]:[[cx+120,cy-10,.4],[cx-140,cy+50,-.5],[cx-20,cy+105,.1]]).forEach(m=>{ ell(c,m[0],m[1],26,12,D.alpha(P.b,.45),P.b,2,m[2]); c.save(); c.translate(m[0],m[1]); c.rotate(m[2]); c.strokeStyle=P.b; c.lineWidth=1.5; c.beginPath(); for(let i=-4;i<=4;i++) c.lineTo(i*5,(i%2?7:-7)); c.stroke(); c.restore(); if(sel==='mito') glow(m[0],m[1],22); });
      if(!pl){ on('lyso'); [[cx+40,cy+85],[cx-110,cy-85]].forEach(l=>{ ell(c,l[0],l[1],11,11,D.alpha(P.d,.7),P.d,2); if(sel==='lyso') glow(l[0],l[1],10); });
        on('cent'); D.rr(c,cx+38,cy+6,22,8,2,P.ink); D.rr(c,cx+45,cy+18,8,22,2,P.ink); if(sel==='cent') glow(cx+49,cy+20,18); }
      else { on('chl'); [[cx-150,cy-120,.2],[cx+20,cy-105,-.2],[cx+150,cy+110,.4],[cx-60,cy+115,0]].forEach(m=>{ ell(c,m[0],m[1],30,14,D.alpha(P.c,.6),P.c,2,m[2]); for(let i=-1;i<=1;i++) D.rr(c,m[0]+i*15-4,m[1]-6,8,12,2,P.c); if(sel==='chl') glow(m[0],m[1],26); }); }
      c.globalAlpha=1; const o=ORG[og.v], here=pl?o[4]:o[3];
      S.cap('<b>'+o[1]+'</b>'+(here?'':' — <span style="color:'+P.b+'"><b>not found in '+(pl?'plant':'animal')+' cells</b></span>. Switch to the '+(pl?'animal':'plant')+' cell to see it.')+'<br>'+o[2]+
        '<br><span style="color:'+P.mut+'">Plant cells only: cell wall, chloroplasts, one large central vacuole. Animal cells only: centrioles, and lysosomes are common.</span>'); });
  };

  A.b_protein=function(host){
    const S=SH.stage(host,'How a protein is made and shipped out of the cell',{h:260});
    const ST=[[16,'Nucleus','holds the DNA plans','The instructions for a protein are copied from DNA in the <b>nucleus</b> and leave through a nuclear pore.','e'],[140,'Ribosome + rough ER','build the protein','A <b>ribosome</b> attached to the <b>rough ER</b> reads the instructions and joins amino acids into a protein, which enters the ER.','d'],
      [264,'Vesicle','small membrane bag','A piece of ER membrane pinches off as a <b>vesicle</b> carrying the protein.','a'],[388,'Golgi apparatus','modifies, sorts, packs','The <b>Golgi apparatus</b> modifies the protein, sorts it and packs it into a new vesicle, like a post office.','c'],[512,'Plasma membrane','releases it','The vesicle joins the <b>plasma membrane</b> and the protein is released outside the cell (or becomes part of the membrane).','b']];
    S.loop((t,dt,P)=>{ const c=S.ctx, T=(t%12.5)/2.5, k=Math.min(4,Math.floor(T)), u=SH.ease(seg(T-k,.35,1));
      ST.forEach((s,i)=>{ box(c,P,s[0],90,112,70,P[s[4]],'',null,i===k); D.text(c,s[1],s[0]+56,116,P.ink,i===1?10:11,'center',true); D.text(c,s[2],s[0]+56,136,P.mut,10,'center'); D.text(c,String(i+1),s[0]+56,74,i===k?P.b:P.mut,14,'center',true);
        if(i<4) D.arrow(c,s[0]+113,125,ST[i+1][0]-1,125,i<k?P.b:P.line,2.5); });
      const x=ST[k][0]+56+(k<4?(124)*u:0), y=176+(k===4?40*u:0); D.dot(c,x,y,9,P.b,P.bg); D.text(c,k===0?'instructions':k===1?'new protein':'protein',x,y+20,P.b,11,'center',true);
      if(k===4&&u>.6) D.text(c,'OUTSIDE THE CELL',568,246,P.mut,10,'center',true);
      S.cap('<b>Step '+(k+1)+':</b> '+ST[k][3]+'<br><span style="color:'+P.mut+'">Order to remember: Nucleus → Ribosome → Rough ER → Golgi → Membrane.</span>'); });
  };

  A.b_atp=function(host){
    const S=SH.stage(host,'ATP: the cell’s rechargeable battery',{h:300});
    S.loop((t,dt,P)=>{ const c=S.ctx, T=t%8, br=SH.ease(seg(T,2,3)), back=SH.ease(seg(T,5.5,7)), off=(br-back), y=120;
      D.poly(c,[0,1,2,3,4,5].map(i=>[90+34*Math.cos(i*TAU/6),y+34*Math.sin(i*TAU/6)]),D.alpha(P.e,.35),P.e,2.5); D.text(c,'adenine',90,y,P.ink,11,'center',true);
      D.poly(c,[0,1,2,3,4].map(i=>[178+28*Math.cos(i*TAU/5-Math.PI/2),y+28*Math.sin(i*TAU/5-Math.PI/2)]),D.alpha(P.a,.35),P.a,2.5); D.text(c,'ribose',178,y+2,P.ink,11,'center',true);
      D.line(c,124,y,150,y,P.ink,3); D.line(c,206,y,232,y,P.ink,3);
      [0,1,2].forEach(i=>{ const x=254+i*62+(i===2?off*90:0), yy=y-(i===2?off*46:0); if(i<2||off<.02) { if(i>0) D.line(c,254+(i-1)*62+22,y,x-22,yy,i===2?P.b:P.ink,i===2?5:3); } D.dot(c,x,yy,22,D.alpha(P.d,.75),P.d); D.text(c,'P',x,yy+.5,P.ink,15,'center',true); });
      if(T>2&&T<3.6){ const g=seg(T,2,3.6); c.globalAlpha=1-g; for(let i=0;i<10;i++){ const a=i*TAU/10; D.line(c,348+20*g*Math.cos(a)*2,y+20*g*Math.sin(a)*2,348+(34+50*g)*Math.cos(a),y+(34+50*g)*Math.sin(a),P.b,3); } c.globalAlpha=1; }
      const charged=1-off; D.rr(c,500,60,70,130,8,null,P.ink); D.rr(c,522,50,26,10,3,P.ink); D.rr(c,506,66+118*(1-(.34+.66*charged)),58,118*(.34+.66*charged),5,D.alpha(charged>.5?P.c:P.d,.8));
      D.text(c,off<.5?'ATP':'ADP + P',535,208,P.ink,15,'center',true); D.text(c,off<.5?'3 phosphates: charged':'2 phosphates: used',535,228,P.mut,11,'center');
      D.text(c,T<2?'ATP: adenine + ribose + THREE phosphate groups':T<5.5?'The bond to the last phosphate breaks → energy released for cell work':'Energy from food (cellular respiration) puts the phosphate back',300,262,P.ink,13,'center',true);
      S.cap('<b>ATP (adenosine triphosphate)</b> stores energy in the bond between its 2nd and 3rd phosphate groups. Break that bond → <b>ADP + P + energy</b> the cell can use at once (moving, building molecules, transport). Cellular respiration recharges ADP back to ATP. The same molecules are used again and again.'); });
  };

  A.b_cycle=function(host){
    const S=SH.stage(host,'Photosynthesis and cellular respiration feed each other',{h:320});
    S.loop((t,dt,P)=>{ const c=S.ctx, u=(t%4)/4;
      for(let i=0;i<5;i++){ const a=.5+i*.16; D.line(c,30+i*8,10,30+i*8+Math.cos(a)*60*((t*1.5+i*.2)%1+.3),10+Math.sin(a)*60*((t*1.5+i*.2)%1+.3),P.d,2.5); } D.dot(c,26,10,16,P.d); D.text(c,'light energy',96,22,P.d,12,'left',true);
      ell(c,150,170,105,62,D.alpha(P.c,.25),P.c,3); D.text(c,'CHLOROPLAST',150,152,P.c,12,'center',true); D.text(c,'Photosynthesis',150,172,P.ink,15,'center',true); D.text(c,'builds sugar (anabolic)',150,192,P.mut,11,'center');
      ell(c,490,170,105,62,D.alpha(P.b,.25),P.b,3); D.text(c,'MITOCHONDRION',490,152,P.b,12,'center',true); D.text(c,'Cellular respiration',490,172,P.ink,15,'center',true); D.text(c,'breaks sugar down (catabolic)',490,192,P.mut,11,'center');
      const arc=(y,dir,lab,col)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(dir>0?225:415,y); c.quadraticCurveTo(320,y-dir*46,dir>0?415:225,y); c.stroke(); const ex=dir>0?415:225; D.arrow(c,ex-dir*14,y-dir*7,ex,y,col,3);
        const q=u, x=(1-q)*(1-q)*(dir>0?225:415)+2*(1-q)*q*320+q*q*(dir>0?415:225), yy=(1-q)*(1-q)*y+2*(1-q)*q*(y-dir*46)+q*q*y; D.dot(c,x,yy,8,col,P.bg); D.text(c,lab,320,y-dir*42+(dir>0?-4:6),col,13,'center',true); };
      arc(112,1,'glucose (C₆H₁₂O₆) + oxygen (O₂)',P.c); arc(228,-1,'carbon dioxide (CO₂) + water (H₂O)',P.b);
      D.arrow(c,560,222,600,270,P.d,3.5); D.text(c,'ATP for cell work',628,284,P.d,13,'right',true);
      D.text(c,'6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂',150,308,P.c,12,'center',true); D.text(c,'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP',470,308,P.b,12,'center',true);
      S.cap('The products of one are the reactants of the other. <b>Autotrophs</b> (plants, algae) make their own food and do <b>both</b>; <b>heterotrophs</b> (animals, fungi) must eat food, and only respire.<br>Energy does not cycle: it enters as light, is stored in glucose, is moved into ATP, and finally leaves as heat (2nd law of thermodynamics).'); });
  };

  A.b_light=function(host){
    const S=SH.stage(host,'Photosynthesis phase 1: the light reactions in the thylakoid membrane',{h:360});
    S.loop((t,dt,P)=>{ const c=S.ctx, yT=150, yB=205, T=t%8;
      D.text(c,'STROMA (outside the thylakoid)',14,18,P.mut,11,'left',true); D.text(c,'THYLAKOID SPACE (inside)',14,342,P.mut,11,'left',true);
      D.rr(c,10,yT,620,yB-yT,6,D.alpha(P.d,.22),P.d);
      const X={ps2:90,etc:215,ps1:340,nadp:440,syn:555};
      [['ps2','Photosystem|II',P.c],['etc','electron|transport|chain',P.e],['ps1','Photosystem|I',P.c],['nadp','makes|NADPH',P.a]].forEach(o=>{ D.rr(c,X[o[0]]-38,yT-12,76,yB-yT+24,12,D.alpha(o[2],.55),o[2]); const w=o[1].split('|'); w.forEach((q,i)=>D.text(c,q,X[o[0]],yT+28-(w.length-1)*7+i*14,P.ink,10.5,'center',true)); });
      D.rr(c,X.syn-22,yT-12,44,yB-yT+24,10,D.alpha(P.b,.55),P.b); ell(c,X.syn,yT-28,30,20,D.alpha(P.b,.55),P.b,2); D.text(c,'ATP',X.syn,yT+14,P.ink,10.5,'center',true); D.text(c,'synthase',X.syn,yT+30,P.ink,9.5,'center',true);
      [X.ps2,X.ps1].forEach((x,i)=>{ for(let k=0;k<3;k++){ const q=((t*.9+k*.33+i*.2)%1); c.strokeStyle=P.d; c.lineWidth=2.5; c.beginPath(); for(let j=0;j<12;j++){ const yy=20+q*(yT-40)+j*2.4; c.lineTo(x-40+q*30+j*1.2+3*Math.sin(j*1.6),yy);} c.stroke(); } D.text(c,'light',x-52,52,P.d,11,'right',true); });
      const path=[[X.ps2,yT+26],[X.ps2+40,yT-22],[X.etc,yT+26],[X.ps1,yT+26],[X.ps1+40,yT-22],[X.nadp,yT+10]];
      for(let k=0;k<4;k++){ const q=((t*.25+k*.25)%1)*(path.length-1), i=Math.min(path.length-2,Math.floor(q)), u=q-i, a=path[i], b=path[i+1]; D.dot(c,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,5,P.ink,P.bg); D.text(c,'e⁻',a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-12,P.ink,10,'center',true); }
      D.text(c,'2H₂O',X.ps2-40,yB+38,P.a,13,'center',true); D.arrow(c,X.ps2-18,yB+38,X.ps2+8,yB+38,P.a,2); D.text(c,'O₂ + 4H⁺',X.ps2+46,yB+38,P.a,13,'center',true); D.text(c,'water is split: oxygen is released',X.ps2+8,yB+58,P.mut,10.5,'center');
      for(let k=0;k<3;k++){ const q=(t*.6+k*.33)%1; D.dot(c,X.etc-10+k*10,yT-16+q*(yB-yT+40),4,P.b); } D.text(c,'H⁺ pumped in',X.etc+10,yB+26,P.b,10.5,'left',true);
      for(let i=0;i<14;i++) D.dot(c,290+((i*47)%230)+4*Math.sin(t*2+i),yB+78+((i*29)%44),4,P.b); D.text(c,'H⁺ builds up here',400,yB+138,P.b,11,'center',true);
      for(let k=0;k<3;k++){ const q=(t*.7+k*.33)%1; D.dot(c,X.syn,yB+30-q*(yB-yT+70),4,P.b); }
      D.text(c,'ADP + P → ATP',X.syn+10,yT-62,P.b,13,'center',true); D.text(c,'NADP⁺ + H⁺ → NADPH',X.nadp-8,yT-26,P.a,12,'center',true);
      D.text(c,'ATP and NADPH go on to the Calvin cycle →',480,20,P.ink,12,'center',true);
      S.cap('<b>Light-dependent reactions</b> (in the thylakoid membranes). ① Light excites electrons in <b>Photosystem II</b>; <b>water is split</b> to replace them, releasing O₂. ② The electrons pass down the <b>electron transport chain</b>, which pumps H⁺ into the thylakoid. ③ <b>Photosystem I</b> re-energises the electrons, and they are loaded onto NADP⁺ to make <b>NADPH</b>. ④ H⁺ flows back out through <b>ATP synthase</b>, which makes <b>ATP</b> (chemiosmosis).<br><b>Products: ATP, NADPH and O₂.</b>'); });
  };

  A.b_calvin=function(host){
    const S=SH.stage(host,'Photosynthesis phase 2: the Calvin cycle in the stroma',{h:340});
    const ST=[['1 Carbon fixation','6 CO₂ join 6 RuBP (5-carbon)','→ twelve 3-carbon molecules (3-PGA)','CO₂ from the air is attached to a 5-carbon molecule (RuBP). “Fixing” carbon means turning a gas into part of an organic molecule.'],
      ['2 Energy is added','12 ATP and 12 NADPH are used','→ twelve G3P (high-energy 3-carbon)','The ATP and NADPH made by the light reactions supply the energy and hydrogen. This is where the two phases connect.'],
      ['3 Sugar leaves','2 G3P leave the cycle','→ used to make glucose','Two G3P (2 × 3 carbons = 6 carbons) exit and are built into glucose and other organic compounds.'],
      ['4 RuBP is rebuilt','the other 10 G3P + 6 ATP','→ six RuBP, ready to go again','The enzyme <b>rubisco</b> keeps the cycle running. The remaining ten G3P are rearranged into six RuBP so the cycle can continue.']];
    S.loop((t,dt,P)=>{ const c=S.ctx, cx=190, cy=170, R=105, T=(t%14)/3.5, k=Math.min(3,Math.floor(T)), ang=-Math.PI/2+(T/4)*TAU;
      c.strokeStyle=P.line; c.lineWidth=16; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.stroke(); c.strokeStyle=P.c; c.lineWidth=16; c.beginPath(); c.arc(cx,cy,R,-Math.PI/2,ang); c.stroke();
      ST.forEach((s,i)=>{ const a=-Math.PI/2+i*TAU/4; D.dot(c,cx+R*Math.cos(a),cy+R*Math.sin(a),14,i===k?P.b:P.mut,P.bg); D.text(c,String(i+1),cx+R*Math.cos(a),cy+R*Math.sin(a)+.5,P.bg,13,'center',true); });
      D.dot(c,cx+R*Math.cos(ang),cy+R*Math.sin(ang),7,P.d,P.bg); D.text(c,'CALVIN',cx,cy-8,P.c,15,'center',true); D.text(c,'CYCLE',cx,cy+12,P.c,15,'center',true);
      D.arrow(c,cx,8,cx,cy-R-18,k===0?P.b:P.mut,3); D.text(c,'6 CO₂ in',cx+10,22,k===0?P.b:P.mut,12,'left',true);
      D.arrow(c,cx+R+70,cy-30,cx+R+18,cy-6,k===1?P.b:P.mut,3); D.text(c,'ATP + NADPH',cx+R+74,cy-44,k===1?P.b:P.mut,11.5,'right',true);
      D.arrow(c,cx,cy+R+18,cx,cy+R+52,k===2?P.b:P.mut,3); D.text(c,'2 G3P out → glucose',cx+10,cy+R+44,k===2?P.b:P.mut,12,'left',true);
      ST.forEach((s,i)=>{ const y=40+i*74; D.rr(c,372,y,256,64,10,D.alpha(i===k?P.b:P.mut,i===k?.2:.07),i===k?P.b:P.line); D.text(c,s[0],384,y+14,i===k?P.b:P.ink,13,'left',true); D.text(c,s[1],384,y+33,P.ink,11.5); D.text(c,s[2],384,y+50,P.mut,11.5); });
      S.cap('<b>'+ST[k][0]+':</b> '+ST[k][3]+'<br>The Calvin cycle needs no light itself (<b>light-independent</b>), but it stops without the ATP and NADPH from the light reactions. Overall: CO₂ in, sugar out.'); });
  };

  A.b_resp=function(host){
    const S=SH.stage(host,'Cellular respiration: three stages, and where the ATP comes from',{h:350});
    const ST=[['Glycolysis','in the CYTOPLASM · no oxygen needed','Glucose (6 carbons) is split into <b>2 pyruvate</b> (3 carbons each). 2 ATP are spent and 4 are made: <b>net gain 2 ATP</b>, plus 2 NADH.',2],
      ['Krebs cycle','in the mitochondrial MATRIX','Pyruvate becomes acetyl CoA and is broken down completely. The carbon leaves as <b>CO₂</b>. Makes <b>2 ATP</b> and loads many electron carriers (NADH, FADH₂).',2],
      ['Electron transport','on the INNER mitochondrial MEMBRANE','NADH and FADH₂ hand over electrons; H⁺ is pumped across and flows back through ATP synthase. <b>Oxygen</b> is the final electron acceptor and forms <b>water</b>. This stage makes <b>most of the ATP</b>.',32]];
    S.loop((t,dt,P)=>{ const c=S.ctx, T=(t%13.5)/4.5, k=Math.min(2,Math.floor(T)), u=seg(T-k,.1,.9);
      D.rr(c,8,34,624,170,22,D.alpha(P.a,.06),P.a); D.text(c,'cell',22,48,P.a,10.5,'left',true); ell(c,430,120,190,72,D.alpha(P.b,.1),P.b,2.5); D.text(c,'mitochondrion',430,58,P.b,10.5,'center',true);
      const bx=[40,280,440]; ST.forEach((s,i)=>{ box(c,P,bx[i],85,150,70,[P.a,P.b,P.e][i],s[0],null,i===k); });
      D.text(c,'glucose',115,22,P.ink,12,'center',true); D.arrow(c,115,32,115,82,P.ink,2.5); D.arrow(c,192,120,278,120,k>=1?P.b:P.line,3); D.text(c,'2 pyruvate',235,108,P.mut,10.5,'center'); D.arrow(c,432,120,438,120,k>=2?P.b:P.line,3);
      c.strokeStyle=D.alpha(P.d,.9); c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(115,157); c.quadraticCurveTo(300,215,500,158); c.stroke(); c.setLineDash([]); D.text(c,'NADH and FADH₂ carry electrons to the last stage',310,192,P.d,10.5,'center',true);
      if(k>=1){ D.arrow(c,355,84,355,50,P.mut,2); D.text(c,'CO₂ out',362,44,P.mut,11,'left',true); }
      if(k>=2){ D.arrow(c,590,50,560,84,P.c,2.5); D.text(c,'O₂ in',596,44,P.c,11,'right',true); D.arrow(c,560,157,592,186,P.a,2); D.text(c,'H₂O out',598,196,P.a,11,'right',true); }
      const tx=bx[k]+20+110*u; D.dot(c,tx,146,6,P.d,P.bg);
      let tot=0; ST.forEach((s,i)=>{ const got=i<k?s[3]:i===k?Math.round(s[3]*SH.ease(u)):0; tot+=got; const x=60+i*190, h=Math.max(2,got*2.6); D.rr(c,x,318-h,60,h,4,D.alpha([P.a,P.b,P.e][i],.7)); D.text(c,(i===2&&got?'about ':'')+got+' ATP',x+30,330,P.ink,12,'center',true); D.text(c,s[0],x+30,344,P.mut,10,'center'); });
      D.text(c,'Running total: about '+tot+' ATP per glucose',320,220,P.ink,13,'center',true);
      S.cap('<b>Stage '+(k+1)+': '+ST[k][0]+'</b> ('+ST[k][1]+'). '+ST[k][2]+'<br><span style="color:'+P.mut+'">Many textbooks give a total of about 36 ATP per glucose in eukaryotes; newer books say about 30–32. Use the number in your own book and notes. Either way: glycolysis 2, Krebs 2, and nearly all the rest from electron transport.</span>'); });
  };

  A.b_ferment=function(host){
    const S=SH.stage(host,'With oxygen or without? Aerobic respiration and fermentation',{h:320});
    const s=S.select('Conditions',['Oxygen available: aerobic respiration','No oxygen: lactic acid fermentation','No oxygen: alcohol fermentation']);
    S.loop((t,dt,P)=>{ const c=S.ctx, u=(t%3)/3, v=s.v;
      box(c,P,30,40,120,56,P.a,'Glucose','6 carbons'); D.arrow(c,152,68,238,68,P.ink,3); D.text(c,'GLYCOLYSIS',195,50,P.ink,11,'center',true); D.text(c,'net 2 ATP',195,86,P.d,12,'center',true);
      box(c,P,240,40,130,56,P.e,'2 Pyruvate','3 carbons each'); D.text(c,'cytoplasm',195,104,P.mut,10,'center');
      D.dot(c,152+86*u,68,6,P.d,P.bg);
      if(v===0){ D.arrow(c,372,68,428,68,P.b,3); ell(c,520,90,95,58,D.alpha(P.b,.2),P.b,2.5); D.text(c,'Mitochondrion',520,64,P.b,12,'center',true); D.text(c,'Krebs cycle +',520,86,P.ink,13,'center',true); D.text(c,'electron transport',520,104,P.ink,13,'center',true);
        D.text(c,'O₂ in',520,18,P.c,12,'center',true); D.arrow(c,520,26,520,32+4*Math.sin(t*4),P.c,2.5); D.text(c,'→ 6 CO₂ + 6 H₂O',520,176,P.mut,13,'center',true); D.text(c,'+ about 34 more ATP',520,204,P.d,17,'center',true);
        D.text(c,'Lots of ATP: glucose is broken down completely.',210,230,P.ink,13,'center',true); }
      else{ const la=v===1; D.arrow(c,305,98,305,168,P.b,3); box(c,P,225,170,160,60,P.b,la?'2 Lactic acid':'2 Ethyl alcohol + 2 CO₂',la?'3 carbons each':'CO₂ makes bread rise');
        D.dot(c,305,98+70*u,6,P.b,P.bg);
        c.strokeStyle=P.c; c.lineWidth=3; c.beginPath(); c.moveTo(225,200); c.quadraticCurveTo(120,200,150,104); c.stroke(); D.arrow(c,146,118,151,102,P.c,3);
        const q=u, x=(1-q)*(1-q)*225+2*(1-q)*q*120+q*q*150, y=(1-q)*(1-q)*200+2*(1-q)*q*200+q*q*104; D.dot(c,x,y,7,P.c,P.bg);
        D.text(c,'NAD⁺ recycled',96,166,P.c,12,'center',true); D.text(c,'so glycolysis can keep going',96,184,P.mut,10.5,'center'); D.text(c,'NADH →',300,134,P.mut,10.5,'right');
        D.text(c,'Total: only 2 ATP per glucose',500,90,P.d,15,'center',true); D.text(c,'No extra ATP is made in fermentation.',500,114,P.mut,11.5,'center');
        D.text(c,la?'Where: your muscle cells in hard exercise;':'Where: yeast and some bacteria.',500,170,P.ink,12,'center',true); D.text(c,la?'bacteria that make yogurt and cheese.':'Used to make bread rise.',500,190,P.ink,12,'center',true); }
      S.cap(v===0?'<b>Aerobic respiration</b> needs oxygen. After glycolysis, pyruvate enters the mitochondria, where the Krebs cycle and electron transport release the rest of the energy.'
        :'<b>Fermentation</b> happens in the cytoplasm when there is no oxygen. Its real job is not to make ATP but to <b>turn NADH back into NAD⁺</b>. Without NAD⁺, glycolysis would stop and the cell would get no ATP at all.'+(v===1?' Lactic acid fermentation: pyruvate → <b>lactic acid</b>.':' Alcohol fermentation: pyruvate → <b>ethyl alcohol + CO₂</b>.')); });
  };
})();
