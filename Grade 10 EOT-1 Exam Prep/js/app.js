/* Study Hub app: renders lessons + quiz for one subject (subject.html?s=math) */
(function(){
  const META = SH.meta = {
    biology:{name:'Biology',date:'2026-12-27',book:'Inspire Biology — Module 7 and Module 8',blurb:'Cells, membranes, cellular transport, photosynthesis, respiration'},
    math:{name:'Mathematics',date:'2026-12-30',book:'Big Ideas Math: Geometry — Ch 3.5, Ch 4, Ch 5',blurb:'Lines, transformations, congruent triangles'},
    physics:{name:'Physics',date:'2026-12-31',book:'Inspire Physics — Modules 7, 8, 9',blurb:'Gravitation, rotational motion, momentum'},
    chemistry:{name:'Chemistry',date:'2027-01-03',book:'Inspire Chemistry — Modules 9 and 10',blurb:'The mole and stoichiometry'},
    english:{name:'English',date:'2026-12-28',book:'Vocabulary, grammar, comprehension, writing',blurb:'20 words, 4 grammar points, 2 writing types'}
  };
  const $=SH.el;
  const store={ get(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}},
                set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}} };
  SH.store=store; SH.key=s=>'sh-'+s+(s==='biology'?'-v2':'');   // bump the suffix when a subject's questions are replaced
  SH.daysTo=function(d){ const a=new Date(d+'T07:30:00+03:00'); return Math.ceil((a-Date.now())/864e5); };
  const sub=new URLSearchParams(location.search).get('s');
  if(!document.getElementById('app')) return;            // index page uses only helpers above
  const m=META[sub]; const app=document.getElementById('app');
  if(!m){ app.innerHTML='<p>Unknown subject. <a href="index.html">Back to the hub</a></p>'; return; }
  document.body.classList.add('s-'+sub); document.title=m.name+' — Grade 10 EOT-1 Study Hub';
  const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(src);document.head.appendChild(s);});
  Promise.all([load('js/anim-'+sub+'.js'),load('data/'+sub+'-lessons.js'),load('data/'+sub+'-q.js'),load('data/'+sub+'-w.js').catch(()=>{}),load('data/'+sub+'-x.js').catch(()=>{}),(sub==='english'?load('data/english-essays.js').catch(()=>{}):0),(sub==='math'?load('data/math-proofs.js').catch(()=>{}):0),(sub==='chemistry'?load('data/chemistry-fguide.js').catch(()=>{}):0),(sub==='physics'?load('data/physics-formulas.js').then(()=>load('data/physics-fguide.js')).catch(()=>{}):0)]).then(render)
    .catch(e=>{app.innerHTML='<p>Could not load '+e+'</p>';});

  function render(){
    const L=SH.lessons[sub]||[], Q=SH.questions[sub]||[];
    const d=SH.daysTo(m.date);
    app.innerHTML='';
    const top=$('header','top','<a class="home" href="index.html">← Hub</a><h1>'+m.name+'</h1>');
    app.appendChild(top);
    app.appendChild($('p','sub',m.book+' · Exam '+new Date(m.date+'T12:00:00').toDateString()+(d>0?' · <b>'+d+' day'+(d>1?'s':'')+' to go</b>':'')));
    const Wr=((SH.written&&SH.written[sub])||[]).slice();
    ((SH.extra&&SH.extra[sub])||[]).forEach(g=>g.items.forEach(x=>Wr.push({t:g.t,v:g.v,d:x[0],b:x[1],q:x[2],a:'<p>'+x[3]+'</p>',w:'<p>'+x[4]+'</p>',p:x[5]})));
    const tabs=$('div','tabs'); const bL=$('button','on','Learn ('+L.length+' lessons)'), bQ=$('button','','Quiz ('+Q.length+' questions)'), bW=$('button','','Written Q&A ('+Wr.length+')');
    tabs.append(bL,bQ); if(Wr.length) tabs.append(bW); app.appendChild(tabs);
    const pL=$('section'), pQ=$('section'), pW=$('section'); pQ.hidden=true; pW.hidden=true; app.append(pL,pQ,pW);
    const panes=[[bL,pL],[bQ,pQ],[bW,pW]];
    const show=k=>{ k=+k||0; panes.forEach((p,i)=>{p[1].hidden=i!==k;p[0].classList.toggle('on',i===k);}); window.scrollTo(0,0); };
    bL.onclick=()=>show(0); bQ.onclick=()=>show(1); bW.onclick=()=>show(2);
    if(location.hash==='#quiz') show(1); if(location.hash==='#written') show(2);
    SH.goLesson=id=>{ show(0); const e=document.getElementById(id); if(e) e.scrollIntoView(); };
    /* lessons */
    const toc=$('ul','toc'); pL.appendChild(toc);
    L.forEach(ls=>{
      toc.appendChild($('li','','<a href="#'+ls.id+'">'+ls.t+'</a>'));
      const c=$('article','card lesson'); c.id=ls.id;
      let h='<h2>'+ls.t+'</h2><p class="pg">'+(ls.pg||'')+'</p><p class="big">'+ls.big+'</p>';
      h+='<h3>Think of it like this</h3><div>'+ls.why+'</div><div class="an"></div>';
      h+='<h3>What you must know</h3><ul>'+ls.keys.map(k=>'<li>'+k+'</li>').join('')+'</ul>';
      if(ls.extra) h+=ls.extra;
      (ls.ex||[]).forEach((e,i)=>{ h+='<h3>Worked example'+(ls.ex.length>1?' '+(i+1):'')+'</h3><div class="ex"><b class="exq">'+e.q+'</b><ol>'+e.s.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>'; });
      if(ls.mis) h+='<h3>Mistakes to avoid</h3><ul>'+ls.mis.map(k=>'<li>'+k+'</li>').join('')+'</ul>';
      if(ls.hook) h+='<div class="hook">🧠 <b>Remember it:</b> '+ls.hook+'</div>';
      c.innerHTML=h; pL.appendChild(c);
      const host=c.querySelector('.an');
      (ls.anims||[]).forEach(a=>{ try{ SH._cur=a; SH.anims[a](host); }catch(err){ host.appendChild($('p','note','Animation "'+a+'" failed: '+err.message)); console.error(a,err); } });
    });
    pL.appendChild($('p','note','Finished reading? Open the <b>Quiz</b> tab, then the <b>Written Q&A</b> tab.'));
    quiz(pQ,Q); if(Wr.length) written(pW,Wr,L);
  }

  /* Written (non-MCQ) questions: model answer + intuition + step player + video clip */
  function written(host,Wr,L){
    const key=SH.key(sub)+'-w'; let st=store.get(key)||{};
    const lessonOf=v=>{ const l=L.find(x=>(x.anims||[]).includes(v)); return l?l.id:null; };
    host.appendChild($('div','card','<b>How to use this tab.</b> These are the kind of questions where you must write the answer yourself. The <b>core set</b> has 30 mixed questions; the <b>lesson practice</b> set adds 3 easy, 3 medium and 3 hard questions for every lesson, each tagged with the thinking skill it trains (Remember, Understand, Apply, Analyze, Evaluate, Create). Read the question, <b>write your answer on paper</b>, then press “Show model answer”. Compare, read the “Why” box until the idea feels obvious, and watch the short clip. Mark each one honestly.'));
    const bar=$('div','qbar'); host.appendChild(bar);
    const topics=[...new Set(Wr.map(w=>w.t))]; let ft='all', fl='all'; const LV={e:'Easy',m:'Medium',h:'Hard'};
    const core=Wr.filter(w=>!w.d).length, lv=$('select'); lv.innerHTML='<option value="all">All '+Wr.length+' questions</option><option value="core">Core set ('+core+')</option>'+['e','m','h'].map(k=>'<option value="'+k+'">Lesson practice: '+LV[k]+' ('+Wr.filter(w=>w.d===k).length+')</option>').join(''); lv.onchange=()=>{fl=lv.value;list();}; bar.appendChild(lv);
    const sel=$('select'); sel.innerHTML='<option value="all">All topics</option>'+topics.map(t=>'<option>'+t+'</option>').join(''); sel.onchange=()=>{ft=sel.value;list();}; bar.appendChild(sel);
    const sc=$('span','score'); bar.appendChild(sc); const box=$('div'); host.appendChild(box);
    const score=()=>{ let g=0,r=0; for(const k in st){ if(st[k]===1) g++; else if(st[k]===2) r++; } sc.textContent='Got it: '+g+' · Revise again: '+r+' · of '+Wr.length; };
    const plain=h=>{ const d=document.createElement('div'); d.innerHTML=h; return d.textContent; };
    function list(){ box.innerHTML=''; let lastP=null;
      Wr.forEach((w,i)=>{ if(ft!=='all'&&w.t!==ft) return; if(fl!=='all'&&(fl==='core'?!!w.d:w.d!==fl)) return;
        const c=$('div','card q wq'); c.appendChild($('div','meta',(w.d?'<span class="tag '+w.d+'">'+LV[w.d]+'</span><span class="tag w">'+w.b+'</span>':'<span class="tag w">Core</span>')+'<span class="topic">W'+(i+1)+' · '+w.t+'</span><span class="mk"></span>'));
        if(w.p&&SH.passages&&SH.passages[w.p]){ const d=$('details','pass','<summary style="cursor:pointer;font-weight:600">'+(lastP===w.p?'Show the passage again':'Read the passage first')+'</summary><div style="margin-top:8px">'+SH.passages[w.p]+'</div>'); d.open=lastP!==w.p; lastP=w.p; c.appendChild(d); } else lastP=null;
        c.appendChild($('p','stem',w.q));
        const btn=$('button','btn pri','Show model answer'); c.appendChild(btn); const ans=$('div','wa'); ans.hidden=true; c.appendChild(ans);
        const mk=c.querySelector('.mk'); const setMk=()=>{ mk.textContent=st[i]===1?'✓ got it':st[i]===2?'↻ revise again':''; mk.className='mk '+(st[i]===1?'g':st[i]===2?'r':''); }; setMk();
        btn.onclick=()=>{ if(!ans.hidden){ ans.hidden=true; btn.textContent='Show model answer'; return; } btn.textContent='Hide answer'; ans.hidden=false; if(ans.dataset.done) return; ans.dataset.done=1;
          ans.appendChild($('div','ma','<h4>Model answer</h4>'+w.a));
          if(w.s&&w.s.length){ const sb=$('div','steps','<h4>Step by step <button class="btn">▶ Play</button> <button class="btn">Show all</button></h4><ol>'+w.s.map(x=>'<li>'+x+'</li>').join('')+'</ol><div class="pbar"><i></i></div>'); ans.appendChild(sb);
            const li=[...sb.querySelectorAll('li')], bs=sb.querySelectorAll('button'), pb=sb.querySelector('.pbar i'); let tm=0;
            const upto=n=>{ li.forEach((e,k)=>{ e.className=k<n?(k===n-1?'on now':'on'):''; }); pb.style.width=(100*n/li.length)+'%'; };
            const play=()=>{ clearInterval(tm); let n=0; upto(0); const tick=()=>{ n++; upto(n); if(n>=li.length){ clearInterval(tm); li.forEach(e=>e.classList.remove('now')); } }; tick(); tm=setInterval(tick,2600); };
            bs[0].onclick=play; bs[1].onclick=()=>{ clearInterval(tm); upto(li.length); li.forEach(e=>e.classList.remove('now')); }; play(); }
          ans.appendChild($('div','why2','<h4>💡 Why this is the answer</h4>'+w.w));
          if(w.v){ const lid=lessonOf(w.v); const vb=$('div','vid','<h4>🎬 Watch it (short clip, no sound; on a phone, tap full screen)</h4><video controls loop muted playsinline preload="metadata" src="vid/'+w.v+'.mp4"></video>'+(lid?'<p class="note">Want to move the sliders yourself? <a href="#'+lid+'">Open the interactive version in the lesson</a>.</p>':'')); ans.appendChild(vb);
            const a=vb.querySelector('a'); if(a) a.onclick=e=>{ e.preventDefault(); SH.goLesson(lid); }; const v=vb.querySelector('video'); v.play&&v.play().catch(()=>{}); }
          const row=$('div','wrow'); const g=$('button','btn','✓ I got it'), r=$('button','btn','↻ Revise again'); row.append(g,r);
          if('speechSynthesis' in window){ const sp=$('button','btn','🔊 Read it to me'); sp.onclick=()=>{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(plain(w.a)+' . Why? '+plain(w.w)); u.lang='en-GB'; u.rate=.95; speechSynthesis.speak(u); }; const sx=$('button','btn','Stop'); sx.onclick=()=>speechSynthesis.cancel(); row.append(sp,sx); }
          g.onclick=()=>{st[i]=1;store.set(key,st);setMk();score();}; r.onclick=()=>{st[i]=2;store.set(key,st);setMk();score();}; ans.appendChild(row); };
        box.appendChild(c); });
      score(); }
    list();
  }

  function rng(seed){ return ()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; }; }
  function quiz(host,Q){
    const key=SH.key(sub); let ans=store.get(key)||{};
    const names={e:'Easy',m:'Medium',h:'Hard'};
    const topics=[...new Set(Q.map(q=>q[1]))];
    let fd='all', ft='all';
    const bar=$('div','qbar'); host.appendChild(bar);
    const chips={}; ['all','e','m','h'].forEach(k=>{ const n=k==='all'?Q.length:Q.filter(q=>q[0]===k).length;
      const b=$('button','chip'+(k==='all'?' on':''),(k==='all'?'All':names[k])+' · '+n); b.onclick=()=>{fd=k;Object.values(chips).forEach(x=>x.classList.remove('on'));b.classList.add('on');list();}; chips[k]=b; bar.appendChild(b); });
    const sel=$('select'); sel.innerHTML='<option value="all">All topics</option>'+topics.map(t=>'<option>'+t+'</option>').join('');
    sel.onchange=()=>{ft=sel.value;list();}; bar.appendChild(sel);
    const rs=$('button','chip','Reset my answers'); rs.onclick=()=>{ if(confirm('Clear all your answers for this subject?')){ans={};store.set(key,ans);list();} }; bar.appendChild(rs);
    const sc=$('span','score'); bar.appendChild(sc);
    const box=$('div'); host.appendChild(box);
    function score(){ let r=0,n=0; for(const k in ans){ n++; if(ans[k]===0) r++; } sc.textContent='Score '+r+' / '+n+' answered'; }
    function list(){
      box.innerHTML=''; let lastP=null;
      Q.forEach((q,i)=>{
        if((fd!=='all'&&q[0]!==fd)||(ft!=='all'&&q[1]!==ft)) return;
        const c=$('div','card q');
        c.appendChild($('div','meta','<span class="tag '+q[0]+'">'+names[q[0]]+'</span><span class="topic">Q'+(i+1)+' · '+q[1]+'</span>'));
        if(q[5]&&SH.passages&&SH.passages[q[5]]){ const d=$('details','pass','<summary style="cursor:pointer;font-weight:600">'+(lastP===q[5]?'Show the passage again':'Read the passage first')+'</summary><div style="margin-top:8px">'+SH.passages[q[5]]+'</div>'); d.open=lastP!==q[5]; lastP=q[5]; c.appendChild(d); } else lastP=null;
        c.appendChild($('p','stem',q[2]));
        const o=$('div','opts'); c.appendChild(o);
        const order=q[3].map((_,k)=>k), r=rng(i*7919+13); for(let k=order.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[order[k],order[j]]=[order[j],order[k]];}
        const why=$('div','why'); why.hidden=true; why.innerHTML='<b>Why:</b> '+q[4];
        const btns=order.map(k=>{ const b=$('button','',q[3][k]); b.onclick=()=>{ if(ans[i]==null){ans[i]=k;store.set(key,ans);} mark(); score(); }; o.appendChild(b); return [b,k]; });
        function mark(){ if(ans[i]==null) return; btns.forEach(([b,k])=>{ b.disabled=true; if(k===0) b.classList.add('ok'); else if(k===ans[i]) b.classList.add('no'); }); why.hidden=false; }
        c.appendChild(why); mark(); box.appendChild(c);
      });
      if(!box.children.length) box.appendChild($('p','note','No questions match this filter.'));
      score();
    }
    list();
  }
})();
