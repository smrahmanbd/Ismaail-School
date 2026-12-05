// Slide deck: → / Space / click = next step, ← = back, N = presenter notes, F = full screen.
(function(){
  const stage=document.getElementById('stage'),slides=[...document.querySelectorAll('.slide')];
  let i=0,step=0;
  const bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
  const notes=document.createElement('div');notes.id='notes';document.body.appendChild(notes);
  const ui=document.createElement('div');ui.id='ui';
  ui.innerHTML='<a href="index.html" aria-label="Back to contents">Contents</a><button id="bn" aria-label="Presenter notes">Notes</button><button id="bf" aria-label="Full screen">Full screen</button><button id="bp" aria-label="Previous">←</button><button id="bx" aria-label="Next">→</button>';
  document.body.appendChild(ui);
  function fit(){const s=Math.min(innerWidth/1280,innerHeight/720);stage.style.transform=`translate(-50%,-50%) scale(${s})`;}
  function builds(){return [...slides[i].querySelectorAll('.b')];}
  function draw(){slides.forEach((s,k)=>s.classList.toggle('on',k===i));builds().forEach((b,k)=>b.classList.toggle('show',k<step));
    bar.style.width=((i+1)/slides.length*100)+'%';notes.textContent=`${i+1}/${slides.length} · `+(slides[i].dataset.notes||'');location.hash=i+1;}
  function next(){if(step<builds().length){step++;}else if(i<slides.length-1){i++;step=0;}draw();}
  function prev(){if(step>0){step--;}else if(i>0){i--;step=builds().length;}draw();}
  addEventListener('keydown',e=>{if(['ArrowRight',' ','PageDown','Enter'].includes(e.key)){e.preventDefault();next();}
    else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();prev();}
    else if(e.key==='n'||e.key==='N')notes.classList.toggle('on');
    else if(e.key==='f'||e.key==='F')document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();});
  stage.addEventListener('click',next);
  ui.querySelector('#bx').onclick=e=>{e.stopPropagation();next();};ui.querySelector('#bp').onclick=e=>{e.stopPropagation();prev();};
  ui.querySelector('#bn').onclick=()=>notes.classList.toggle('on');
  ui.querySelector('#bf').onclick=()=>document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();
  addEventListener('resize',fit);fit();
  const h=parseInt(location.hash.slice(1));if(h>=1&&h<=slides.length)i=h-1;draw();
})();
