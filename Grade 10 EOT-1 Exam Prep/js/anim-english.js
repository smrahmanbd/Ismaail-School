/* English animations: vocabulary cards, grammar builders, reading and writing diagrams */
(function(){
  const A=SH.anims, D=SH.draw, $=SH.el;
  const tile=(txt,lab,col,delay)=>'<span class="tk" style="--k:'+col+';animation-delay:'+(delay||0)+'s">'+(lab?'<small>'+lab+'</small>':'')+txt+'</span>';
  const K={s:'var(--c1)',v:'var(--c2)',o:'var(--c3)',i:'var(--c5)',r:'var(--mut)',a:'var(--c4)'};

  A.e_cards=function(host){
    const S=SH.stage(host,'Flashcards: all 20 exam words (tap the card to flip)',{dom:true}); const V=SH.vocab; let i=0, order=V.map((_,k)=>k);
    const grp=S.select('Set',['All 20 words','pg. 79','pg. 88','pg. 98','Unit 3 pg. 113']);
    const build=()=>{ order=V.map((_,k)=>k).filter(k=>grp.v===0||V[k].g===grp.v); i=0; show(); }; grp.on=build;
    S.button('← Back',()=>{i=(i-1+order.length)%order.length;show();}); S.button('Next →',()=>{i=(i+1)%order.length;show();},true);
    S.button('Shuffle',()=>{ for(let k=order.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[order[k],order[j]]=[order[j],order[k]];} i=0; show(); });
    function show(){ const w=V[order[i]];
      S.body.innerHTML='<div class="flash"><div class="in"><div class="side"><div class="w">'+w.w+'</div><div class="pos">'+w.p+'</div><div class="note" style="margin-top:10px">Say the meaning out loud, then tap</div></div>'+
        '<div class="side back"><div><b>'+w.d+'</b></div><div style="margin-top:8px;font-style:italic">“'+w.e+'”</div><div class="note" style="margin-top:8px">'+w.s+'</div></div></div></div>';
      const fc=S.body.querySelector('.flash'); fc.onclick=()=>fc.classList.toggle('flip');
      S.cap('Card '+(i+1)+' of '+order.length+' · from '+['','Textbook pg. 79','Textbook pg. 88','Textbook pg. 98','Unit 3 pg. 113'][w.g]+'. 🧠 '+w.h); }
    show();
  };

  A.e_voi=function(host){
    const S=SH.stage(host,'Sentence builder: verb + object + infinitive',{dom:true});
    const VB=[['wants','to','My teacher','me','study','harder'],['asked','to','She','her brother','help','with the bags'],['told','to','The guard','the visitors','wait','outside'],['advised','to','The doctor','him','rest','for a week'],
      ['encouraged','to','The coach','the team','keep','trying'],['allowed','to','My parents','us','stay','up late'],['reminded','to','Mum','me','lock','the door'],['warned','to','The sign','drivers','slow','down'],
      ['made','bare','The film','everyone','laugh',''],['let','bare','My father','me','drive','his car'],['helped','both','A neighbour','us','carry','the boxes']];
    const s=S.select('Main verb',VB.map(v=>v[0])); let neg=false; const nb=S.button('Make it negative: OFF',()=>{neg=!neg;nb.textContent='Make it negative: '+(neg?'ON':'OFF');show();}); s.on=()=>show();
    function show(){ const v=VB[s.v], bare=v[1]==='bare', inf=(bare?'':v[1]==='both'?'(to) ':'to ')+v[4];
      let h='<div class="tiles">'+tile(v[2],'subject',K.s,0)+tile(v[0],'verb',K.v,.15)+tile(v[3],'object',K.o,.3)+(neg?tile('not','negative',K.a,.45):'')+tile(inf,bare?'bare infinitive':'infinitive',K.i,neg?.6:.45)+(v[5]?tile(v[5],'',K.r,.7):'')+'</div>';
      h+='<p style="margin:14px 0 4px"><b>Pattern:</b> subject + '+v[0]+' + <span style="color:var(--c3)">object</span> + '+(neg?'<b>not</b> + ':'')+'<span style="color:var(--c5)">'+(bare?'verb (no “to”)':v[1]==='both'?'(to) + verb':'to + verb')+'</span></p>';
      h+='<p class="note">✗ Not: “'+v[2]+' '+v[0]+' that '+(v[3]==='me'?'I':v[3]==='us'?'we':v[3]==='him'?'he':v[3])+' '+v[4]+'…”'+(bare?' &nbsp; ✗ Not: “'+v[0]+' '+v[3]+' <u>to</u> '+v[4]+'”':' &nbsp; ✗ Not: “'+v[0]+' '+v[3]+' '+v[4]+'” (without to)')+'</p>';
      S.body.innerHTML=h;
      S.cap(bare?'<b>make</b> and <b>let</b> are special: object + verb <b>without “to”</b>. (She made me <u>wait</u>. He let us <u>go</u>.)':v[1]==='both'?'<b>help</b> works both ways: “helped us carry” or “helped us to carry”.'
        :'The object is the person who will do the action of the infinitive. Use an <b>object pronoun</b> (me, him, her, us, them), never “I/he/she/we/they”. For a negative, put <b>not</b> before “to”: “told me <u>not to</u> wait”.'); }
    show();
  };

  A.e_adv=function(host){
    const S=SH.stage(host,'Where does the adverb go?',{dom:true});
    const T=[['Manner (how?)',[['She','s'],['answered','v'],['the question','o'],['carefully','a']],'Usually <b>after the verb or after the object</b>. Never between the verb and its object: ✗ “answered carefully the question”.','carefully, quickly, well, hard, fast, quietly'],
      ['Frequency (how often?)',[['He','s'],['always','a'],['arrives','v'],['early','r']],'<b>Before the main verb</b>, but <b>after the verb “be”</b>: “He <u>always</u> arrives early” / “He is <u>always</u> early”.','always, usually, often, sometimes, rarely, never'],
      ['Degree (how much?)',[['The test','s'],['was','v'],['extremely','a'],['difficult','r']],'<b>Before the adjective or adverb</b> it makes stronger or weaker.','very, extremely, quite, rather, too, almost, hardly'],
      ['Time (when?)',[['We','s'],['finished','v'],['the project','o'],['yesterday','a']],'Usually at the <b>end</b> of the sentence (or at the very beginning for emphasis).','yesterday, today, soon, already, later, recently'],
      ['Place (where?)',[['The children','s'],['are playing','v'],['outside','a']],'<b>After the verb or object.</b> If you have several: manner → place → time (“She sang beautifully at school yesterday”).','here, there, outside, upstairs, nearby, everywhere'],
      ['Comment (whole sentence)',[['Unfortunately,','a'],['the shop','s'],['was','v'],['closed','r']],'At the <b>start</b>, followed by a comma. It gives the writer’s opinion of the whole sentence.','unfortunately, luckily, surprisingly, clearly, honestly']];
    const s=S.select('Type of adverb',T.map(t=>t[0])); s.on=()=>show();
    function show(){ const t=T[s.v]; S.body.innerHTML='<div class="tiles">'+t[1].map((w,i)=>tile(w[0],w[1]==='a'?'adverb':w[1]==='s'?'subject':w[1]==='v'?'verb':w[1]==='o'?'object':'',K[w[1]],w[1]==='a'?.7:i*.12)).join('')+'</div><p style="margin:14px 0 0"><b>More like this:</b> '+t[3]+'</p>';
      S.cap(t[2]); }
    show();
  };

  A.e_cond=function(host){
    const S=SH.stage(host,'Conditionals: how real is the “if”?',{dom:true});
    const C=[['Zero: always true',['If you heat ice,','present simple'],['it melts.','present simple'],100,'Facts, science, habits. “If” means “whenever”.'],
      ['First: real future possibility',['If it rains tomorrow,','present simple'],['we will stay at home.','will + verb'],70,'A real chance in the future. <b>No “will” in the if-clause.</b> Also: unless = if … not.'],
      ['Second: unreal or unlikely now',['If I had more time,','past simple'],['I would read more.','would + verb'],25,'Imaginary present or unlikely future. The past form does <b>not</b> mean past time. Use “were” for all persons in formal style: “If I were you…”.'],
      ['Third: unreal past (too late)',['If they had left earlier,','past perfect'],['they would have caught the train.','would have + past participle'],0,'Imagining a different past. It did not happen, so it is impossible now: regret or criticism.']];
    const s=S.select('Conditional',C.map(c=>c[0])); let sw=false; S.button('Swap the clauses',()=>{sw=!sw;show();}); s.on=()=>show();
    function show(){ const c=C[s.v]; let a=tile(c[1][0],'if-clause: '+c[1][1],K.s,0), b=tile(c[2][0],'result: '+c[2][1],K.v,.3);
      if(sw){ a=tile(c[2][0].replace(/\.$/,'').replace(/^./,m=>m.toUpperCase()),'result: '+c[2][1],K.v,0); b=tile(c[1][0].replace(/,$/,'.').replace(/^I(?=f)/,'i'),'if-clause: '+c[1][1],K.s,.3); }
      S.body.innerHTML='<div class="tiles">'+a+b+'</div><p style="margin:16px 0 2px"><b>How likely is the condition?</b></p><div class="meter"><i style="width:2%"></i></div><p class="note" style="display:flex;justify-content:space-between;margin:0"><span>impossible / imaginary</span><span>always true</span></p>';
      setTimeout(()=>{ const m=S.body.querySelector('.meter i'); if(m) m.style.width=Math.max(2,c[3])+'%'; },60);
      S.cap(c[4]+(sw?'<br><b>Result first → no comma.</b>':'<br><b>If-clause first → comma after it.</b>')); }
    show();
  };

  A.e_rel=function(host){
    const S=SH.stage(host,'Relative clauses: join two sentences into one',{dom:true});
    const R=[['who (people)','The girl is my cousin.','<s>She</s> won the prize.',['The girl','who','won the prize','is my cousin.'],'Defining clause: it tells us <i>which</i> girl. No commas. “that” is also possible.'],
      ['which / that (things)','I lost the book.','You gave me <s>the book</s>.',['I lost the book','that / which','you gave me','.'],'The pronoun is the <b>object</b> of “gave”, so you may leave it out: “I lost the book you gave me.”'],
      ['whose (possession)','I met a boy.','<s>His</s> father is a pilot.',['I met a boy','whose','father is a pilot','.'],'<b>whose</b> replaces his / her / its / their. It is always followed by a noun.'],
      ['where (places)','This is the town.','I was born <s>there</s>.',['This is the town','where','I was born','.'],'<b>where</b> = in which. Do not add another preposition: ✗ “where I was born in”.'],
      ['Non-defining (extra information)','My brother is a doctor.','<s>He</s> lives in Jeddah.',['My brother<b>,</b>','who','lives in Jeddah<b>,</b>','is a doctor.'],'The clause only adds extra information, so it sits <b>between commas</b>. You cannot use “that” here and you cannot leave the pronoun out.']];
    const s=S.select('Example',R.map(r=>r[0])); let joined=false; const b=S.button('Combine',()=>{joined=!joined;show();},true); s.on=()=>{joined=false;show();};
    function show(){ const r=R[s.v]; b.textContent=joined?'Split again':'Combine';
      S.body.innerHTML=joined?'<div class="tiles">'+tile(r[3][0],'main clause',K.s,0)+tile(r[3][1],'relative pronoun',K.v,.25)+tile(r[3][2],'relative clause',K.i,.4)+(r[3][3].length>1?tile(r[3][3],'main clause continues',K.s,.55):'')+'</div>'
        :'<div class="tiles">'+tile(r[1],'sentence 1',K.s,0)+'</div><div class="tiles" style="margin-top:8px">'+tile(r[2],'sentence 2',K.i,.2)+'</div><p class="note">The crossed-out word repeats something from sentence 1. A relative pronoun will replace it.</p>';
      S.cap(joined?r[4]:'Press <b>Combine</b> to see the two sentences become one.'); }
    show();
  };

  A.e_read=function(host){
    const S=SH.stage(host,'Reading skills on a short text: click a skill',{dom:true});
    const sp=['Many people think that multitasking saves time.','In fact, the brain cannot focus on two demanding tasks at once; it <mark data-k="2">toggles, or switches rapidly,</mark> between them.','Each switch costs a few tenths of a second, and the lost moments add up.','<mark data-k="3">Students who answer messages while doing homework take longer to finish and remember less of what they read.</mark>','<mark data-k="1">Doing one thing at a time is usually the faster way.</mark>'];
    const SK=[['Main idea','1','var(--c2)','<b>Main idea</b> = the one point the whole text is making. Here it is stated in the last sentence. Test: do all the other sentences support it? Yes.'],
      ['Context clue','2','var(--c3)','<b>Context clue.</b> You may not know “toggles”, but the writer explains it straight away: “or switches rapidly”. Look for <i>or, that is, such as, in other words</i>, commas and dashes around a hard word.'],
      ['Supporting detail','3','var(--c1)','<b>Supporting detail</b> = evidence or an example for the main idea. This sentence gives a specific result that backs it up.'],
      ['Inference','3','var(--c5)','<b>Inference</b> = text clue + what you already know. The text never says “put your phone away while studying”, but from this sentence you can infer the writer would advise it.'],
      ['Author’s purpose','1','var(--c4)','<b>Author’s purpose:</b> to <b>inform</b> and gently <b>persuade</b>. Clues: facts about the brain, then a recommendation. (PIE: Persuade, Inform, Entertain.)']];
    let k=0; SK.forEach((x,i)=>S.button(x[0],()=>{k=i;show();},i===0));
    S.body.innerHTML='<p style="font-size:1.04rem;line-height:1.75;margin:0">'+sp.join(' ')+'</p>';
    function show(){ const x=SK[k]; S.body.querySelectorAll('mark').forEach(m=>{ const on=m.dataset.k===x[1]; m.className=on?'hl':''; m.style.background=on?'':'transparent'; m.style.setProperty('--hc',x[2]); }); S.cap(x[3]); }
    show();
  };

  A.e_essay=function(host){
    const S=SH.stage(host,'Model essays: choose an essay, then light up each feature',{dom:true}); const E=SH.essays||[];
    const K=[['all','Show everything',''],['th','Thesis','The <b>thesis statement</b> is the last sentence of the introduction. It names both subjects and the points of comparison, in order. In the hard essay it also makes a claim.'],
      ['ts','Topic sentences','A <b>topic sentence</b> opens a body paragraph and says what that paragraph is about.'],
      ['tr','Transition sentences','A <b>transition sentence</b> is a topic sentence that also links back. It moves the reader from the last paragraph to the new one: “That was X; now Y.” The best ones look back <i>and</i> forward.'],
      ['con','Contrast words','<b>Contrast signals</b> announce a difference: however, on the other hand, in contrast, by contrast, whereas, while, unlike, yet, nevertheless, but.'],
      ['cmp','Comparison words','<b>Comparison signals</b> announce a similarity: both, similarly, in the same way, just as, no less.'],
      ['cl','Conclusion','The <b>concluding sentence</b> restates the main idea in new words. The sentences after it answer “So what?”.']];
    const s=S.select('Essay',E.map(e=>e.lvl+': '+e.title)); let k='all'; const bts=K.map(x=>S.button(x[1],()=>{k=x[0];show();},x[0]==='all')); s.on=()=>show();
    const bx=S.body.parentNode, ct=bx.querySelector('.ctl'), cp=bx.querySelector('.cap'); bx.insertBefore(ct,S.body); bx.insertBefore(cp,S.body); ct.style.borderTop='0'; cp.style.borderBottom='1px solid var(--line)';   // controls above the long essay
    function show(){ const e=E[s.v]; if(!e){ S.body.textContent='Essays not loaded.'; return; }
      bts.forEach((b,i)=>b.className=K[i][0]===k?'pri':'');
      S.body.className='dom es show-'+k;
      S.body.innerHTML='<p class="note" style="margin:0 0 4px"><b>Task:</b> '+e.prompt+' · <b>'+e.lvl+'</b> · about '+e.words+' words · '+e.structure+'</p><h3 style="margin:8px 0 10px;font-size:1.15rem;text-transform:none;letter-spacing:0;color:var(--ink)">'+e.title+'</h3>'+
        e.paras.map(p=>'<div class="ep"><div class="eh">'+p.h+'</div><p>'+p.t+'</p><div class="en">▸ '+p.n+'</div></div>').join('')+
        '<h3 style="margin:14px 0 4px">Why this essay works</h3><ul style="margin:0;padding-left:20px">'+e.why.map(w=>'<li>'+w+'</li>').join('')+'</ul>';
      S.cap(k==='all'?'<span class="lg th">thesis</span> <span class="lg ts">topic sentence</span> <span class="lg tr">transition sentence</span> <span class="lg con">contrast word</span> <span class="lg cmp">comparison word</span> <span class="lg cl">conclusion</span> &nbsp; Press a button to see one feature at a time.':K.find(x=>x[0]===k)[2]); }
    show();
  };

  A.e_arc=function(host){
    const S=SH.stage(host,'The story mountain: plan a narrative in five steps',{h:300});
    const ST=[['1 Exposition','Who? Where? When? Start close to the action.','“The announcement crackled overhead, too fast for Sami to follow.”'],['2 Rising action','A problem appears and gets worse. Build tension.','“Three minutes left. Was this even the right platform?”'],
      ['3 Climax','The turning point: the most intense moment.','“‘Platform two,’ the old man said. ‘They changed it.’”'],['4 Falling action','What happens straight after. Tension drops.','“He ran, the suitcase banging against his knees.”'],['5 Resolution','How it ends, and what the character has learned or feels.','“From the window he waved. Next time, he would simply ask.”']];
    const pts=[[40,230],[170,215],[330,60],[470,170],[600,200]];
    S.loop((t,dt,P)=>{ const c=S.ctx, T=(t%15)/3, k=Math.min(4,Math.floor(T)), u=SH.ease(Math.min(1,(T-k)*1.6));
      c.strokeStyle=P.mut; c.lineWidth=3; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke();
      c.strokeStyle=P.b; c.lineWidth=5; c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<=k;i++) c.lineTo(pts[i][0],pts[i][1]); c.stroke();
      pts.forEach((p,i)=>{ D.dot(c,p[0],p[1],i===k?11:7,i<=k?P.b:P.mut,P.bg); D.text(c,ST[i][0],p[0]+(i===4?-6:i===0?-6:0),p[1]+(i===2?-24:26),i===k?P.b:P.ink,13,i===0?'left':i===4?'right':'center',i===k); });
      const a=pts[Math.max(0,k-1)], b=pts[k]; if(k>0) D.dot(c,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,6,P.d);
      D.text(c,'tension',18,40,P.mut,11); D.arrow(c,14,120,14,52,P.mut,1.5);
      S.cap('<b>'+ST[k][0]+':</b> '+ST[k][1]+'<br><i>'+ST[k][2]+'</i>'); });
  };

  A.e_venn=function(host){
    const S=SH.stage(host,'Compare and contrast: sort the ideas, then choose a structure',{h:330});
    const md=S.select('Show',['Venn diagram (planning)','Block structure','Point-by-point structure']);
    const L=['fast','complete notes','easy to search','often copied without thinking'], R=['slow','short notes','in your own words','helps you process ideas'], M=['record the lesson','used for revision','need attention'];
    S.loop((t,dt,P)=>{ const c=S.ctx, u=SH.ease(Math.min(1,(t%12)/2));
      if(md.v===0){ const sep=150-60*u; [[320-sep,P.a,'Typing notes'],[320+sep,P.b,'Handwriting notes']].forEach((o,i)=>{ c.beginPath(); c.arc(o[0],160,115,0,7); c.fillStyle=D.alpha(o[1],.16); c.fill(); c.strokeStyle=o[1]; c.lineWidth=2.5; c.stroke(); D.text(c,o[2],o[0]+(i?60:-60),28,o[1],14,'center',true); });
          const show=(arr,x,col,d)=>arr.forEach((s,i)=>{ const a=Math.max(0,Math.min(1,(t%12)-2-d-i*.4)); c.globalAlpha=a; D.text(c,s,x,120+i*30,col,12.5,'center',true); c.globalAlpha=1; });
          show(L,170,P.a,0); show(R,470,P.b,1.6); show(M,320,P.ink,3.2); D.text(c,'DIFFERENT',170,300,P.mut,11,'center'); D.text(c,'SAME',320,300,P.mut,11,'center'); D.text(c,'DIFFERENT',470,300,P.mut,11,'center');
          S.cap('<b>Compare</b> = how things are alike (the middle). <b>Contrast</b> = how they differ (the two sides). Fill a Venn diagram before you write so that every point about A has a matching point about B.'); }
      else{ const blk=md.v===1, rows=blk?[['Introduction + thesis',P.mut],['ALL about typing: speed · completeness · thinking',P.a],['ALL about handwriting: speed · completeness · thinking',P.b],['Conclusion: which is better for what?',P.mut]]
          :[['Introduction + thesis',P.mut],['Point 1 SPEED: typing ⇄ handwriting',P.c],['Point 2 COMPLETENESS: typing ⇄ handwriting',P.c],['Point 3 THINKING: typing ⇄ handwriting',P.c],['Conclusion: which is better for what?',P.mut]];
          const h=Math.min(54,280/rows.length); rows.forEach((r,i)=>{ const a=Math.max(0,Math.min(1,(t%12)*1.4-i*.7)); c.globalAlpha=a; D.rr(c,90,22+i*(h+8)+(1-a)*14,460,h,10,D.alpha(r[1],.2),r[1]); D.text(c,r[0],320,22+i*(h+8)+h/2+(1-a)*14,P.ink,13.5,'center',true); c.globalAlpha=1; });
          S.cap(blk?'<b>Block (subject-by-subject):</b> everything about A, then everything about B, in the <b>same order of points</b>. Easy to write; best for short essays. Link the second block back with words like <i>in contrast</i> and <i>unlike typing</i>.'
            :'<b>Point-by-point:</b> each paragraph takes one point and discusses A and B together. The comparison is clearer, so it usually scores better. Use <i>similarly, both, likewise</i> to compare and <i>however, whereas, on the other hand</i> to contrast.'); } });
  };
})();
