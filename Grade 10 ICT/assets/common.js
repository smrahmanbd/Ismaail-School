// Shared helpers for the Grade 10 ICT "Internet in Global Challenge" pages.
const COLORS={navy:'#0b3954',teal:'#04505a',green:'#2f5a1c',rust:'#8f3520',amber:'#7a4412',violet:'#3f3266',plum:'#5a2f38',grey:'#4a4a5a'};
const $=(q,el=document)=>el.querySelector(q);
const $$=(q,el=document)=>[...el.querySelectorAll(q)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function tween(ms,fn){return new Promise(res=>{if(reduceMotion){fn(1);res();return;}const t0=performance.now();function f(t){let p=Math.min(1,(t-t0)/ms);const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;fn(e);if(p<1)requestAnimationFrame(f);else res();}requestAnimationFrame(f);});}
function svgEl(tag,attrs={},parent){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function svgText(parent,x,y,str,attrs={}){const t=svgEl('text',Object.assign({x,y,'font-size':15,fill:'#1d1d26','font-family':'system-ui,sans-serif'},attrs),parent);t.textContent=str;return t;}

// Animated horizontal bar chart. rows: [{label, value, color, note}]
function barChart(svg,rows,{max=100,unit='%',title=''}={}){
  svg.innerHTML='';const W=640,rowH=46,top=title?34:8,H=top+rows.length*rowH+8;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('role','img');
  if(title)svgText(svg,0,20,title,{'font-weight':700,'font-size':16});
  const bars=[];
  rows.forEach((r,i)=>{const y=top+i*rowH;
    svgText(svg,0,y+26,r.label,{'font-size':15});
    svgEl('rect',{x:200,y:y+6,width:360,height:28,rx:6,fill:'#eeece5'},svg);
    const b=svgEl('rect',{x:200,y:y+6,width:0,height:28,rx:6,fill:r.color||COLORS.navy},svg);
    const t=svgText(svg,206,y+26,'',{'font-weight':700});
    bars.push({b,t,r});});
  const run=()=>tween(1100,e=>bars.forEach(({b,t,r})=>{const w=360*r.value/max*e;b.setAttribute('width',w);t.setAttribute('x',200+w+8);t.textContent=(r.value*e).toFixed(r.dp||0)+unit;}));
  run();return run;
}

// Multiple-choice quiz. items: [{q, opts:[...], a:index, why}]
function renderQuiz(box,items,scoreEl){
  let score=0,answered=0;
  const show=()=>{if(scoreEl)scoreEl.textContent=`Score: ${score} / ${items.length}`+(answered===items.length?(score>=items.length*0.8?' — ready!':' — reread the pages you missed, then try again.'):'');};
  box.innerHTML='';
  items.forEach((it,i)=>{const d=document.createElement('div');d.className='q';
    d.innerHTML=`<p>${i+1}. ${it.q}</p><div class="opts"></div><div class="why"></div>`;
    it.opts.forEach((o,j)=>{const b=document.createElement('button');b.type='button';b.innerHTML=o;
      b.onclick=()=>{if(d.classList.contains('done'))return;d.classList.add('done');answered++;
        if(j===it.a){b.classList.add('right');score++;}else{b.classList.add('wrong');$$('button',d)[it.a].classList.add('right');}
        $('.why',d).innerHTML=(j===it.a?'<span class="ok">Correct.</span> ':'<span class="bad">Not quite.</span> ')+it.why;show();};
      $('.opts',d).appendChild(b);});
    box.appendChild(d);});
  show();
}

// The memory route used on every page (place + picture, no acronyms).
const ROUTE=[
 ['Cable Harbour','A lighthouse flashes tiny glowing envelopes into a rope lying on the sea floor.','The Internet = packets travelling through cables between networks.'],
 ['The Broken Bridge','A bridge with one quarter of its planks missing; 26 of every 100 walkers are stuck on the far bank.','Digital divide = about a quarter of humanity is still offline.'],
 ['The Castle Gate','A guard in a cardboard uniform fishes for your key with a rod.','Cybersecurity = phishing tricks people into handing over the key.'],
 ['The Parrot Market','A purple parrot shouts a rumour and six parrots repeat it before the owl finishes checking.','Misinformation = false stories spread faster than the truth.'],
 ['Three Doors','A cinema door, a door with two podiums, a door with a blueprint.','Outputs = documentary, debate, action plan.'],
 ['The Workshop','Five workers at one bench: magnifying glass, ruler, pen, camera, microphone.','Roles = researcher, data analyst, writer, media creator, presenter.'],
 ['The Judge\'s Scale','A scale with seven weights, each stamped 1 to 4.','Rubric = 7 criteria, 4 marks each, 28 in total.']
];
function recapUpTo(n){ // accumulating recap box for page n (1-based)
  return '<div class="recap"><b>Recap so far</b> — walk the route in your head:<ol>'+ROUTE.slice(0,n).map(r=>`<li><b>${r[0]}:</b> ${r[2]}</li>`).join('')+'</ol></div>';
}
function storyFor(n){const r=ROUTE[n-1];return `<div class="story"><b>Picture this — stop ${n} of 7: ${r[0]}.</b> ${r[1]} <i>${r[2]}</i></div>`;}
document.addEventListener('DOMContentLoaded',()=>{$$('[data-recap]').forEach(e=>e.innerHTML=recapUpTo(+e.dataset.recap));$$('[data-story]').forEach(e=>e.innerHTML=storyFor(+e.dataset.story));});
