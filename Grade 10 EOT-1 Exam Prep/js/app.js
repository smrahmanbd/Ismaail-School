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
  Promise.all([load('js/anim-'+sub+'.js'),load('data/'+sub+'-lessons.js'),load('data/'+sub+'-q.js')]).then(render)
    .catch(e=>{app.innerHTML='<p>Could not load '+e+'</p>';});

  function render(){
    const L=SH.lessons[sub]||[], Q=SH.questions[sub]||[];
    const d=SH.daysTo(m.date);
    app.innerHTML='';
    const top=$('header','top','<a class="home" href="index.html">← Hub</a><h1>'+m.name+'</h1>');
    app.appendChild(top);
    app.appendChild($('p','sub',m.book+' · Exam '+new Date(m.date+'T12:00:00').toDateString()+(d>0?' · <b>'+d+' day'+(d>1?'s':'')+' to go</b>':'')));
    const tabs=$('div','tabs'); const bL=$('button','on','Learn ('+L.length+' lessons)'), bQ=$('button','','Quiz ('+Q.length+' questions)');
    tabs.append(bL,bQ); app.appendChild(tabs);
    const pL=$('section'), pQ=$('section'); pQ.hidden=true; app.append(pL,pQ);
    const show=q=>{pQ.hidden=!q;pL.hidden=q;bQ.classList.toggle('on',q);bL.classList.toggle('on',!q);window.scrollTo(0,0);};
    bL.onclick=()=>show(false); bQ.onclick=()=>show(true);
    if(location.hash==='#quiz') show(true);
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
      (ls.anims||[]).forEach(a=>{ try{ SH.anims[a](host); }catch(err){ host.appendChild($('p','note','Animation "'+a+'" failed: '+err.message)); console.error(a,err); } });
    });
    pL.appendChild($('p','note','Finished reading? Open the <b>Quiz</b> tab at the top.'));
    quiz(pQ,Q);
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
