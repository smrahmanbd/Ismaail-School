/* Biology animations: Cellular Structure and Function (M7 L1-3), Cellular Energy (M8) */
(function(){
  const A=SH.anims, D=SH.draw, f=SH.fmt, TAU=Math.PI*2;
  const ell=(c,x,y,rx,ry,fill,stroke,w,rot)=>{c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=w||2;c.stroke();}};
  const box=(c,P,x,y,w,h,col,t1,t2,on)=>{ D.rr(c,x,y,w,h,10,D.alpha(col,on?.34:.13),col); D.text(c,t1,x+w/2,y+(t2?h/2-9:h/2),P.ink,13,'center',true); if(t2) D.text(c,t2,x+w/2,y+h/2+10,P.mut,11,'center'); };
  const hs=q=>{const z=Math.sin(q*127.1+11.3)*43758.5453;return z-Math.floor(z);};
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

  A.b_diff=function(host){
    const S=SH.stage(host,'Diffusion: particles spread from crowded to less crowded',{h:320});
    const sp=S.slider('temperature',0.5,2.5,1,0.25,v=>v<1?'cool':v>1.5?'hot':'warm'); let ps=[];
    const reset=()=>{ ps=[]; for(let i=0;i<70;i++){ const a=Math.random()*TAU; ps.push({x:40+Math.random()*250,y:50+Math.random()*190,vx:Math.cos(a),vy:Math.sin(a)}); } };
    S.button('Start again',reset,true); reset();
    S.loop((t,dt,P)=>{ const c=S.ctx, x0=30,x1=610,y0=40,y1=250,xm=320; let L=0;
      D.rr(c,x0,y0,x1-x0,y1-y0,8,D.alpha(P.a,.07),P.mut); for(let y=y0;y<y1;y+=42){ D.line(c,xm,y,xm,Math.min(y1,y+16),P.d,5); }
      D.text(c,'membrane with openings',xm,y0-12,P.d,11,'center',true);
      ps.forEach(q=>{ if(S.playing){ const v=170*sp.v*dt, nx=q.x+q.vx*v, ny=q.y+q.vy*v; if(Math.random()<.04){ const a=Math.random()*TAU; q.vx=Math.cos(a); q.vy=Math.sin(a); }
          if((q.x-xm)*(nx-xm)<0 && ((ny-y0)%42)<16) q.vx=-q.vx; else q.x=nx; q.y=ny;
          if(q.x<x0+6){q.x=x0+6;q.vx=Math.abs(q.vx);} if(q.x>x1-6){q.x=x1-6;q.vx=-Math.abs(q.vx);} if(q.y<y0+6){q.y=y0+6;q.vy=Math.abs(q.vy);} if(q.y>y1-6){q.y=y1-6;q.vy=-Math.abs(q.vy);} }
        if(q.x<xm) L++; D.dot(c,q.x,q.y,5,P.b,P.bg); });
      const R=ps.length-L; D.text(c,'left side: '+L,170,274,P.ink,14,'center',true); D.text(c,'right side: '+R,470,274,P.ink,14,'center',true);
      D.rr(c,30,290,580,14,7,P.line); D.rr(c,30,290,580*L/ps.length,14,7,D.alpha(P.b,.8));
      const eq=Math.abs(L-R)<=10;
      S.cap((eq?'<b>Dynamic equilibrium:</b> the two sides are about equal. Particles still cross both ways all the time, but there is no overall change.':'<b>Net movement is to the right</b>, from high concentration to low concentration. No particle “knows” where to go: each moves at random, and more of them happen to leave the crowded side.')+
        '<br><b>Diffusion</b> needs no energy from the cell (passive transport). It is faster when it is hotter, when the difference in concentration is bigger, and when pressure is higher.'); });
  };

  A.b_osm=function(host){
    const S=SH.stage(host,'Osmosis: which way does the water go?',{h:340});
    const so=S.select('Solution around the cell',['Isotonic (same concentration)','Hypotonic (less solute outside)','Hypertonic (more solute outside)']), ct=S.select('Cell',['Animal cell (red blood cell)','Plant cell']);
    let sz=1;
    S.loop((t,dt,P)=>{ const c=S.ctx, cx=210, cy=165, v=so.v, tg=[1,1.28,.7][v]; sz+=(tg-sz)*Math.min(1,dt*1.2); const pl=ct.v===1;
      D.rr(c,20,20,380,290,12,D.alpha(P.a,.1),P.a); const nOut=[26,8,60][v];
      for(let i=0;i<nOut;i++){ const x=30+((i*97+13)%360), y=30+((i*61+7)%270); if(Math.hypot(x-cx,y-cy)>(pl?150:118)) D.dot(c,x+2*Math.sin(t+i),y+2*Math.cos(t*1.2+i),3.5,P.b); }
      if(pl){ D.rr(c,cx-105,cy-85,210,170,14,D.alpha(P.c,.25),P.c); c.lineWidth=5; c.strokeStyle=P.c; c.stroke(); const w=188*Math.min(1,sz), h=150*Math.min(1,sz); D.rr(c,cx-w/2,cy-h/2,w,h,12,D.alpha(P.a,.3),P.a);
        const vw=w*.6*(sz>1?1.1:sz), vh=h*.6*(sz>1?1.1:sz); D.rr(c,cx-vw/2,cy-vh/2,vw,vh,14,D.alpha(P.a,.45)); D.text(c,'vacuole',cx,cy,P.ink,11,'center'); for(let i=0;i<10;i++) D.dot(c,cx-w/2+10+((i*53)%Math.max(1,w-20)),cy-h/2+8+((i*31)%Math.max(1,h-16)),3,P.b); }
      else { const r=82*sz; ell(c,cx,cy,r,r*.92,D.alpha(P.b,.22),P.b,3); for(let i=0;i<12;i++){ const a=i*2.4, rr=r*.75*((i*37%10)/10); D.dot(c,cx+rr*Math.cos(a),cy+rr*Math.sin(a),3.5,P.b); } }
      if(v>0) for(let i=0;i<6;i++){ const a=i*TAU/6+.4, r1=pl?150:130, r2=pl?112:96, u=(t*.8+i*.17)%1, ra=v===1?r1+(r2-r1)*u:r2+(r1-r2)*u, rb=ra+(v===1?-16:16); D.arrow(c,cx+ra*Math.cos(a),cy+ra*.8*Math.sin(a),cx+rb*Math.cos(a),cy+rb*.8*Math.sin(a),P.a,3); }
      D.dot(c,420,40,4,P.b); D.text(c,'solute particle (cannot cross)',432,40,P.mut,11); D.arrow(c,412,62,428,62,P.a,3); D.text(c,'water movement',436,62,P.mut,11);
      const res=[['No net movement of water','The cell keeps its normal shape.'],pl?['Water moves INTO the cell','The vacuole fills and pushes','on the wall: turgor pressure.','The plant is firm.']:['Water moves INTO the cell','The cell swells and may burst.'],
        pl?['Water moves OUT of the cell','The membrane pulls away','from the cell wall.','The plant wilts.']:['Water moves OUT of the cell','The cell shrivels.']][v];
      res.forEach((r,i)=>D.text(c,r,412,120+i*24,i?P.ink:P.a,i?12:14,'left',!i));
      S.cap('<b>Osmosis</b> is the diffusion of <b>water</b> across a selectively permeable membrane. Water moves toward the side with <b>more solute</b> (less water). '+
        ['<b>Isotonic:</b> same concentration inside and outside, so water enters and leaves at the same rate.','<b>Hypotonic solution:</b> lower solute concentration outside than inside the cell. hyp<b>O</b> → the cell swells like an <b>O</b>.','<b>Hypertonic solution:</b> higher solute concentration outside than inside. Water leaves and the cell shrinks.'][v]); });
  };

  A.b_active=function(host){
    const S=SH.stage(host,'Getting through the membrane: with and without energy',{h:330});
    const md=S.select('Show',['Facilitated diffusion (no energy)','Active transport: the Na⁺/K⁺ pump (uses ATP)','Endocytosis (taking in large particles)','Exocytosis (releasing large particles)']);
    S.loop((t,dt,P)=>{ const c=S.ctx, yT=130, yB=190, v=md.v, mem=(gapX,gapW)=>{ D.rr(c,10,yT,gapX-gapW/2-10,yB-yT,6,D.alpha(P.d,.3),P.d); D.rr(c,gapX+gapW/2,yT,630-gapX-gapW/2,yB-yT,6,D.alpha(P.d,.3),P.d); };
      D.text(c,'OUTSIDE the cell',14,16,P.mut,11,'left',true); D.text(c,'INSIDE the cell',14,316,P.mut,11,'left',true);
      if(v===0){ mem(320,60); D.rr(c,290,yT-10,22,yB-yT+20,8,D.alpha(P.e,.7),P.e); D.rr(c,328,yT-10,22,yB-yT+20,8,D.alpha(P.e,.7),P.e); D.text(c,'channel protein',352,yB+24,P.e,12,'left',true);
        for(let i=0;i<34;i++) D.dot(c,26+hs(i)*590+3*Math.sin(t*2+i),30+hs(i+50.5)*78+3*Math.cos(t*2.3+i),5,P.b,P.bg);
        for(let i=0;i<6;i++) D.dot(c,40+hs(i+7.7)*400,215+hs(i+90.1)*80,5,P.b,P.bg);
        for(let k=0;k<3;k++){ const u=(t*.45+k/3)%1; D.dot(c,320,yT-26+u*(yB-yT+60),5,P.b,P.bg); }
        D.text(c,'HIGH concentration',560,60,P.b,12,'center',true); D.text(c,'LOW concentration',560,260,P.b,12,'center',true); D.arrow(c,470,100,470,225,P.b,3);
        S.cap('<b>Facilitated diffusion:</b> ions and small molecules such as sugars cannot cross the lipid layer, so they diffuse through <b>transport proteins</b> (channel proteins or carrier proteins). They still move <b>down</b> the concentration gradient, from high to low, so the cell spends <b>no energy</b>. It is passive transport.'); }
      else if(v===1){ mem(320,90); const T=t%8, flip=SH.ease(seg(T,2,3))-SH.ease(seg(T,6,7)), tw=12+34*flip, bw=46-34*flip;
        D.poly(c,[[320-tw-18,yT-12],[320-tw,yT-12],[320-bw,yB+12],[320-bw-18,yB+12]],D.alpha(P.e,.7),P.e,2); D.poly(c,[[320+tw+18,yT-12],[320+tw,yT-12],[320+bw,yB+12],[320+bw+18,yB+12]],D.alpha(P.e,.7),P.e,2);
        const ion=(x,y,lab,col)=>{ D.dot(c,x,y,10,col,P.bg); D.text(c,lab,x,y+.5,P.bg,8.5,'center',true); };
        for(let i=0;i<9;i++) ion(60+((i*67)%200),40+((i*41)%60),'Na⁺',P.b); for(let i=0;i<2;i++) ion(470+i*70,60+i*24,'K⁺',P.c);
        for(let i=0;i<7;i++) ion(400+((i*59)%200),230+((i*37)%70),'K⁺',P.c); ion(90,260,'Na⁺',P.b); ion(170,290,'Na⁺',P.b);
        const na=SH.ease(seg(T,0,1.6)), naOut=SH.ease(seg(T,3,4)), kIn=SH.ease(seg(T,4,5.6)), kOut=SH.ease(seg(T,7,8));
        const mv=(a,b,o,u1,u2)=>a+(b-a)*u1+(o-b)*u2;
        if(T<4) [-1,0,1].forEach(i=>ion(mv(200+i*16,320+i*19,320+i*34,na,naOut),mv(yB+80,160,yT-70,na,naOut),'Na⁺',P.b));
        if(T>=4) [-1,1].forEach(i=>ion(mv(440+i*14,320+i*12,320+i*34,kIn,kOut),mv(70,160,yB+80,kIn,kOut),'K⁺',P.c));
        if(T>1.4&&T<3.2){ D.text(c,'ATP → ADP + P',430,yB+34,P.d,13,'left',true); D.arrow(c,428,yB+34,372,yB+10,P.d,2.5); }
        D.text(c,['① Three Na⁺ from inside bind to the pump','② ATP is used: the pump changes shape','③ The three Na⁺ are released OUTSIDE','④ Two K⁺ from outside bind','⑤ The pump flips back','⑥ The two K⁺ are released INSIDE'][T<1.6?0:T<3?1:T<4?2:T<5.6?3:T<7?4:5],320,304,P.ink,14,'center',true);
        S.cap('<b>Active transport</b> moves substances <b>against</b> the concentration gradient, from low to high, so it needs <b>energy</b> (ATP) and a carrier protein called a <b>pump</b>. The sodium–potassium pump moves <b>3 Na⁺ out</b> and <b>2 K⁺ in</b> for each ATP. Notice Na⁺ is already crowded outside and K⁺ inside: the pump pushes each one “uphill”.'); }
      else{ const endo=v===2, T=(t%7)/7, u0=endo?T:1-T, dip=SH.ease(seg(u0,.1,.5)), off=SH.ease(seg(u0,.55,.95)), r=30, yM=150;
        if(off<=0){ D.line(c,10,yM,320-r,yM,P.d,6); D.line(c,320+r,yM,630,yM,P.d,6); if(dip>0){ c.strokeStyle=P.d; c.lineWidth=6; c.beginPath(); c.moveTo(320-r,yM); c.lineTo(320-r,yM+dip*34); c.arc(320,yM+dip*34,r,Math.PI,0,true); c.lineTo(320+r,yM); c.stroke(); } else D.line(c,320-r,yM,320+r,yM,P.d,6);
          D.dot(c,320,yM-26+dip*58,11,P.b,P.bg); }
        else { D.line(c,10,yM,630,yM,P.d,6); const vy=yM+34+off*70; ell(c,320,vy,r,r,D.alpha(P.d,.15),P.d,6); D.dot(c,320,vy,11,P.b,P.bg); D.text(c,'vesicle',362,vy,P.d,12,'left',true); }
        D.text(c,'plasma membrane',70,yM-14,P.d,11,'left',true); D.arrow(c,470,endo?70:250,470,endo?250:70,P.b,3); D.text(c,endo?'IN':'OUT',484,160,P.b,15,'left',true);
        S.cap(endo?'<b>Endocytosis:</b> the plasma membrane folds in around a large particle (or a droplet), then pinches off inside the cell as a <b>vesicle</b>. The substance never crosses the membrane itself; the membrane wraps it up. Needs energy.'
          :'<b>Exocytosis:</b> a vesicle inside the cell moves to the plasma membrane, joins it and opens, releasing its contents <b>outside</b>. Cells use it to get rid of wastes and to secrete substances such as hormones. Needs energy.'); } });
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
