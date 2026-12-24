'use strict';
const D=window.SITE_DATA;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=url=>{try{const u=new URL(url,location.href);return ['https:','http:'].includes(u.protocol)||u.origin===location.origin?u.href:'#'}catch{return '#'}};
const svgArt=kind=>{const paths={dna:'<path d="M15 15C45 15 65 85 105 85M15 85C45 85 65 15 105 15"/><path d="M23 21v58M38 32v36M53 48v4M68 34v32M83 21v58M98 16v68" opacity=".45"/>',heatmap:Array.from({length:49},(_,i)=>`<rect x="${15+(i%7)*13}" y="${8+Math.floor(i/7)*13}" width="11" height="11" fill="currentColor" opacity="${(.12+((i*13+i*i)%11)/14).toFixed(2)}" stroke="none"/>`).join(''),protein:'<path d="M10 52C25 15 40 90 57 52S87 15 110 52"/><path d="M10 70C35 30 48 100 70 65S93 40 110 75" opacity=".55"/><circle cx="18" cy="50" r="4"/><circle cx="62" cy="48" r="4"/><circle cx="103" cy="52" r="4"/>',network:'<path d="M15 70L45 25L76 53L103 20M15 70L76 53L99 89L45 25M76 53L103 20"/><circle cx="15" cy="70" r="5"/><circle cx="45" cy="25" r="6"/><circle cx="76" cy="53" r="8"/><circle cx="103" cy="20" r="5"/><circle cx="99" cy="89" r="6"/>'};return `<svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${paths[kind]||paths.network}</svg>`};
$('#social-links').innerHTML=D.links.map(l=>`<a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer"><span class="social-icon">${esc(l.icon)}</span> ${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join('');
$('#research-tags').innerHTML=D.researchInterests.map(t=>`<span class="tag">${esc(t)}</span>`).join('');
$('#awards-list').innerHTML=D.awards.map(a=>`<article class="award"><div class="award-icon" aria-hidden="true">✧</div><div class="award-name">${esc(a.name)}</div><div class="award-meta">${esc(a.organization)}${a.date?' · '+esc(a.date):''}</div></article>`).join('');
const posterHasFile=p=>Boolean(p.preview||p.pdf);
$('#poster-hint').hidden=!D.posters.some(posterHasFile);
$('#poster-grid').innerHTML=D.posters.map((p,i)=>`<li class="talk"><span class="talk-type">${esc(p.type)}</span><div><h3 class="talk-title">${posterHasFile(p)?`<button data-poster="${i}">${esc(p.title)} ↗</button>`:esc(p.title)}</h3><p class="talk-event">${esc(p.event)}</p></div></li>`).join('');
$('#beyond-description').textContent=D.beyondDescription;
$('#interests').innerHTML=D.interests.map(i=>`<div class="interest"><div class="interest-icon" aria-hidden="true">${esc(i.icon)}</div><div class="interest-name">${esc(i.name)}</div><div class="interest-detail">${esc(i.detail)}</div></div>`).join('');
$('#year').textContent=new Date().getFullYear();
const portrait=new Image();portrait.onload=()=>{if(portrait.naturalWidth){$('#portrait').src='assets/portrait.jpg';$('#portrait').alt='Portrait of Niousha Sadjadi';$('#portrait-note').hidden=true}};portrait.src='assets/portrait.jpg';
const topics=[...new Set(D.publications.flatMap(p=>p.topics))].sort((a,b)=>a.localeCompare(b));let selected=new Set();
const filters=$('#topic-filters');
function renderFilters(){filters.innerHTML=topics.map(t=>`<button class="filter-chip" data-topic="${esc(t)}" aria-pressed="${selected.has(t)}">${esc(t)}</button>`).join('')}
function visiblePapers(){const q=$('#pub-search').value.trim().toLowerCase(),mode=$('#match-mode').value;return [...D.publications].sort((a,b)=>b.year-a.year).filter(p=>{const matches=selected.size===0||(mode==='any'?[...selected].some(t=>p.topics.includes(t)):[...selected].every(t=>p.topics.includes(t)));return matches&&[p.title,p.authors,p.venue,p.description,p.topics.join(' ')].join(' ').toLowerCase().includes(q)})}
function renderPapers(){const papers=visiblePapers();$('#result-count').textContent=`${papers.length} of ${D.publications.length}`;$('#empty-state').hidden=!!papers.length;$('#publication-list').innerHTML=papers.map(p=>`<article class="publication">${p.image?`<button class="pub-visual" data-figure="${esc(p.id)}" aria-label="Enlarge figure from ${esc(p.title)}" title="Click to enlarge"><img src="${esc(p.image)}" alt="" decoding="sync"></button>`:`<div class="pub-visual">${svgArt(p.art)}</div>`}<div><div class="pub-year">${esc(p.year)}</div><h3 class="pub-title">${esc(p.title)}</h3><p class="pub-authors">${esc(p.authors)}</p><p class="pub-venue">${esc(p.venue)}</p><p class="pub-description">${esc(p.description)}</p><div class="pub-tags">${p.topics.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div><div class="pub-links">${p.links.map(l=>`<a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}</div></div></article>`).join('')}
$('#publication-list').addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(!b)return;const p=D.publications.find(x=>x.id===b.dataset.figure);$('#dialog-content').innerHTML=`<h2 class="figure-title">${esc(p.title)}</h2><img class="dialog-preview figure-full" src="${esc(p.image)}" alt="Figure from ${esc(p.title)}">`;$('#poster-dialog').showModal()});
filters.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(!b)return;const t=b.dataset.topic;selected.has(t)?selected.delete(t):selected.add(t);renderFilters();renderPapers()});
$('#select-all').addEventListener('click',()=>{selected=new Set(topics);renderFilters();renderPapers()});$('#clear-filters').addEventListener('click',()=>{selected.clear();$('#pub-search').value='';renderFilters();renderPapers()});$('#pub-search').addEventListener('input',renderPapers);$('#match-mode').addEventListener('change',renderPapers);renderFilters();renderPapers();
$('#copy-bibtex').addEventListener('click',async()=>{const value=visiblePapers().map(p=>p.bibtex).filter(Boolean).join('\n\n');try{await navigator.clipboard.writeText(value);$('#copy-bibtex').textContent='Copied! ✓';setTimeout(()=>$('#copy-bibtex').textContent='Copy BibTeX for visible papers ↗',1800)}catch{window.prompt('Copy BibTeX:',value)}});
$('#poster-grid').addEventListener('click',e=>{const b=e.target.closest('[data-poster]');if(!b)return;const p=D.posters[Number(b.dataset.poster)];$('#dialog-content').innerHTML=`<h2>${esc(p.title)}</h2><p>${esc(p.event)}</p>${p.preview?`<img class="dialog-preview" src="${esc(p.preview)}" alt="${esc(p.title)} poster preview">`:`<div class="dialog-placeholder">Poster preview coming soon. Add an image file in data.js to display it here.</div>`}<div class="dialog-actions">${p.pdf?`<a href="${esc(safeUrl(p.pdf))}" target="_blank" rel="noopener noreferrer">Open full poster PDF ↗</a>`:'Poster PDF will be available here once added.'}</div>`;$('#poster-dialog').showModal()});$('#close-dialog').addEventListener('click',()=>$('#poster-dialog').close());$('#poster-dialog').addEventListener('click',e=>{if(e.target===$('#poster-dialog'))$('#poster-dialog').close()});
const stored=localStorage.getItem('niousha-theme');const initial=stored==='light'||stored==='dark'?stored:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');function setTheme(t){document.documentElement.dataset.theme=t;$('#theme-icon').textContent=t==='dark'?'☀':'☾';$('#theme-toggle').setAttribute('aria-label',`Switch to ${t==='dark'?'light':'dark'} theme`);localStorage.setItem('niousha-theme',t)}setTheme(initial);$('#theme-toggle').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$('#menu-toggle').addEventListener('click',()=>{const nav=$('nav');const open=nav.classList.toggle('open');$('#menu-toggle').setAttribute('aria-expanded',String(open))});document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('#menu-toggle').setAttribute('aria-expanded','false')}));
// Decorative DNA double helix at the top of the page. Colors are the four bases: A-T and C-G pairs.
(()=>{
  const canvas=$('#dna'),ctx=canvas&&canvas.getContext('2d');if(!ctx)return;
  const BASES={A:'#4fae8c',T:'#e0a55a',C:'#5a9bd8',G:'#a886d6'},PAIR={A:'T',T:'A',C:'G',G:'C'},SEQ='ATGCGTACCTGAAGCTTGCA';
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  let visible=true,frame=0,last=0,angle=.6;
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.lineCap='round';
    const css=getComputedStyle(document.documentElement),rgb=v=>css.getPropertyValue(v).trim().match(/[\da-f]{2}/gi).map(x=>parseInt(x,16));
    const accent=rgb('--accent'),bg=rgb('--bg');
    // Solid blends rather than transparency, so overlapping strand pieces leave no dots.
    const shade=k=>`rgb(${accent.map((c,i)=>Math.round(c*k+bg[i]*(1-k))).join(',')})`;
    const amp=w*.38,mid=w/2,turn=Math.PI*2/190; // one full twist every 190px
    // side is 0 or PI: the two strands sit on opposite sides of the helix. z runs from -1 (back) to 1 (front).
    // The minus sign keeps the twist right-handed, like real DNA.
    const at=(y,side)=>{const a=y*turn-angle+side;return {x:mid-Math.sin(a)*amp,y,z:Math.cos(a)}};
    const parts=[];
    for(const side of [0,Math.PI])for(let y=-4;y<h+4;y+=4){const p=at(y,side),q=at(y+4.5,side);parts.push({z:p.z,paint(){ctx.globalAlpha=1;ctx.strokeStyle=shade(.4+.3*(p.z+1));ctx.lineWidth=2.6+1.3*(p.z+1);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}})}
    const rungs=Math.round(h/17);
    for(let i=0;i<rungs;i++){const base=SEQ[i%SEQ.length],y=(i+.5)*h/rungs,p=at(y,0),q=at(y,Math.PI);
      for(const [end,b] of [[p,base],[q,PAIR[base]]])parts.push({z:end.z*.5,paint(){ctx.globalAlpha=.5+.22*(end.z+1);ctx.strokeStyle=BASES[b];ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(end.x,end.y);ctx.lineTo(mid+(end.x-mid)*.08,y);ctx.stroke()}});
    }
    parts.sort((a,b)=>a.z-b.z).forEach(p=>p.paint());ctx.globalAlpha=1;
  }
  function tick(now){frame=0;if(now-last>32){angle+=Math.min(now-last,100)*.00045;last=now;draw()}run()}
  function run(){if(!frame&&visible&&!still.matches)frame=requestAnimationFrame(tick)}
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(canvas);
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement,{attributeFilter:['data-theme']});
  draw();run();
})();
