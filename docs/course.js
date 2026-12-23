'use strict';
const {cases,features,commands}=window.COURSE;
const lab=window.LAB, base=lab?'docs/':'', files='../Feature-Manual/', man=files+'Manual/';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const main=$('main'),finder=$('#finder');
const esc=s=>String(s??'').replace(/[<>"'&]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const get=id=>cases.find(z=>z.id===id);
const fmt=x=>x==null?'—':Number(x.toPrecision(6)).toString().replace('e-','e−');
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[-–—_]/g,' ');
const ico={
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 terminal:'<rect x="2" y="4" width="20" height="16" rx="2.4"/><path d="m6 9 3 3-3 3m6 0h5"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1"/>',
 pin:'<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14m-14 0L19 5"/>',
 levels:'<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v12h1"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 file:'<path d="M6 2h8l5 5v15H5V2zm8 0v6h5M8 12h7m-7 4h6"/>',
 expand:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
 plot:'<path d="M3 3v18h18M6 15l4-5 4 2 6-7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>'
};
function icon(k){return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ico[k]}</svg>`}
const courseDate='<time datetime="2027-01-12">12 January 2027</time>';
const venue='IFGT, TUBAF Freiberg';
const institute='Institute of Geotechnical Engineering (IFGT)<br>TU Bergakademie Freiberg (TUBAF), Germany';
const brand=`<a class="wordmark" href="#course" aria-label="Geotechnics with OpenGeoSys · Course home">
 <img src="${base}logos/opengeosys.png" width="1156" height="202" alt="OpenGeoSys">
 <span>Open-source multi-physics</span></a>`;
const institutions=`<div class="institutions" role="group" aria-label="Course institutions and support">
 <div class="wrap logos">
  <img class="chair" alt="Lehrstuhl für Bodenmechanik und Grundbau" lang="de" src="${base}logos/chair.svg" width="416" height="164">
  <img class="tubaf" alt="TU Bergakademie Freiberg" src="${base}logos/tubaf.png" width="2430" height="856">
  <img class="ufz" alt="UFZ Helmholtz Centre for Environmental Research" src="${base}logos/ufz.png" width="3423" height="993">
  <img class="humboldt" alt="Supported by the Alexander von Humboldt Foundation" src="${base}logos/humboldt.png" width="1800" height="848">
 </div></div>`;
const routes={course:'Course',installation:'Installation',features:'Features',materials:'Materials',benchmarks:'Benchmarks',verification:'Verification',manuals:'Manuals'};
const tabs=Object.entries(routes).map(([k,t])=>`<a data-nav="${k}" href="#${k}">${t}</a>`).join('');
const nav=$('#top');
nav.innerHTML=`<div class="wrap bar">${brand}<nav aria-label="Course" id="nav">${tabs}</nav><div class="actions"><button id="find" aria-label="Search course">${icon('search')}<span>Search</span><kbd>/</kbd></button><button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button></div></div>`;
$('footer').innerHTML=`<div class="wrap foot"><div><a class="brand" href="#course">OGS Geotechnics</a><p>${institute}</p></div><div><b>Course</b><a href="#installation">Installation</a><a href="#manuals">Manuals and notebooks</a><a href="#verification">Verification record</a></div><div><b>Reference</b><a href="#features">Feature index</a><a href="#materials">Material library</a><a href="#benchmarks">All benchmarks</a></div></div><div class="wrap legal"><div>${courseDate} · ${venue}</div> <span>${lab?'Participant edition':'Course overview'} · OGS Geotechnics 0.10</span></div>`;
const ids=s=>s.split(' ').filter(Boolean);
const jump=(id,label=id)=>`<a class="studyid" href="#study/${id}" title="${esc(get(id)?.title)}">${esc(label)}</a>`;
const tags=a=>`<div class="tags">${a.map(v=>jump(v)).join('')}</div>`;
const notes=s=>`<aside class="note">${icon('info')}<div>${s}</div></aside>`;
const date=`<div class="meta"><span>${icon('cal')}${courseDate}</span><span>${icon('pin')}${venue}</span></div>`;
const byline='Dr. Pavan Kumar Bhukya and Prof. Dr. Thomas Nagel';
const btn=(to,label,ic='book',style='secondary')=>`<a class="btn ${style}" href="${to}">${icon(ic)}${label}</a>`;
const code=s=>`<div class="codebox"><pre><code>${esc(s)}</code></pre><button data-copy title="Copy to clipboard" aria-label="Copy to clipboard">${icon('copy')}</button></div>`;
const table=(cols,rows,caption='')=>`<div class="tablewrap"><table>${caption?`<caption>${caption}</caption>`:''}<thead><tr>${cols.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const art=(img,desc)=>`<img src="${base}fig/${img}.svg" alt="${esc(desc)}">`;
const section=(title,desc='',over='Short course')=>`<div class="wrap heading"><p class="eyebrow">${over}</p><h1>${title}</h1>${desc?`<p class="intro">${desc}</p>`:''}</div>`;
const block=(title,body)=>`<section class="block"><h2>${title}</h2>${body}</section>`;
const chip=z=>`<span class="status s${z.id==='B051'?'Open':z.state.split(' ')[0]}">${z.id==='B051'?'Open difference':z.state}</span>`;
function tunnel(){
 return `<figure class="tunnel"><div class="object">${art('displacement','Cropped plane-strain field in a supported rock tunnel')}<div class="legend"><span>31</span><i></i><span>0</span></div></div><figcaption><a href="#study/B065"><b>B065</b> Supported tunnel</a><label class="picker" aria-label="Tunnel field"><select aria-label="Tunnel field"><option value="displacement">Displacement (mm)</option><option value="stress">Vertical stress (MPa)</option></select></label></figcaption></figure>`
}
const cover=id=>{
 const [name,img,field,desc]=applications[id];
 return `<a class="appcard" href="#study/${id}"><div class="illustration pic${id}">${art(img,'')}</div><div class="appbody"><span class="codeid">${id}</span><h3>${name}</h3><p>${desc}</p></div></a>`
};
function home(){
 return `<div class="hero"><div class="wrap hero-inner"><div class="hero-text"><p class="eyebrow">One-day short course</p><h1>Geotechnics with<br><em>OpenGeoSys</em></h1>
 <p class="intro">Model soil behaviour, excavation and ground support in OGS. Compare your results with analytical solutions and PLAXIS.</p>
 ${date}
 <div class="buttons">${btn('#installation','Get started','terminal','primary')}${btn(lab?man+'Course-Manual.pdf':'#manuals','Course manual')}</div></div>
 ${tunnel()}</div></div>
 ${institutions}
 <div class="tint band"><section class="wrap"><div class="sectionhead"><h2>Engineering benchmarks</h2>${btn('#benchmarks','All 154 benchmarks','grid','quiet')}</div>
 <div class="gallery">${Object.keys(applications).map(cover).join('')}</div></section></div>
 <section class="wrap band flow"><div><p class="eyebrow">${courseDate} · ${venue}</p><h2>Course programme</h2><p>Begin with an initial stress field and follow the ground through excavation, reinforcement and strength reduction.</p><p><strong>${byline}</strong><br>${institute}</p>${btn('#manuals','Learning materials')}</div><div>${sessions.map(([t,d,refs],k)=>`<details ${k===0?'open':''}><summary>${t}</summary><p>${d}</p>${tags(ids(refs))}</details>`).join('')}</div></section>`
}
const materialLinks=z=>z.materials.map(k=>`<a href="#materials/${k}">${esc(library[k][0])}</a>`).join(' · ');
function readingList(arr){
 return `<div class="readlist">${arr.map(z=>`<a class="record" href="#study/${z.id}"><span class="codeid">${z.id}</span><span><b>${esc(z.title)}</b><small>${esc(z.topic)}</small></span>${chip(z)}</a>`).join('')}</div>`
}
const input=(id,hint,label)=>`<label class="query">${icon('search')}<input type="search" id="${id}" autocomplete="off" placeholder="${hint}" aria-label="${label}"></label>`;
const sel=(id,defaultLabel,list)=>`<label class="picker"><select id="${id}" aria-label="${defaultLabel}"><option value="">${defaultLabel}</option>${list.map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('')}</select></label>`;
function matchCase(z,q){
 return norm([z.id,z.topic,z.title,z.focus,z.key,z.materials.map(k=>library[k][0]+' '+k).join(' '),applications[z.id]?.[0],lab?.studies[z.id]?.input].join(' ')).includes(norm(q))
}
function catalogue(){
 const topics=[...new Set(cases.map(z=>z.topic))].sort();
 return section('Benchmark library','Find a project by topic, material, project field or benchmark number. Each study pairs an engineering question with its calculation record.','154 notebook studies')+
 `<div class="wrap page"><div class="filter">${input('query','Search benchmarks…','Search benchmarks')}${sel('topic','All topics',topics)}${sel('status','All outcomes',['Completed','Time limit','Withheld','Needs MKL','Open difference'])}</div>
 <div class="count"><span id="count" aria-live="polite"></span><button class="textbtn" data-clear>Clear filters</button></div><div id="rows"></div></div>`
}
function filterCases(){
 const q=$('#query').value,t=$('#topic').value,s=$('#status').value;
 const arr=cases.filter(z=>(!t||t===z.topic)&&(!s||(s==='Open difference'?z.id==='B051':z.state===s))&&matchCase(z,q));
 $('#rows').innerHTML=arr.length?readingList(arr):'<p class="empty">No studies match this combination. Try another name or clear the filters.</p>';
 $('#count').textContent=arr.length+' of '+cases.length+' studies';
 const pars=new URLSearchParams();if(q)pars.set('q',q);if(t)pars.set('topic',t);if(s)pars.set('status',s);
 history.replaceState(null,'','#benchmarks'+(pars.size?'?'+pars:''));
}
function feature(z){return `<details id="${z.id}"><summary><span class="codeid">${z.id}</span>${esc(z.title)}</summary>
 <p>${esc(z.description)}</p><p><b>In the project.</b> ${esc(z.task)}</p><p>${esc(z.limits)}</p>
 ${tags(z.cases)}${lab?`<a href="${man}Features.html">Open the feature and test register</a>`:''}</details>`}
function featurePage(){
 return section('Feature guide','Trace a modelling decision to the relevant project, input declarations and checks. Expand a feature to find the associated studies.','35 feature areas')+`<div class="wrap page twocol"><aside class="side">${input('feature-query','Find a feature…','Search features')}<p>F numbers identify features. B numbers open benchmark studies.</p>${btn('#materials','Material library','levels')}</aside><section id="feature-list">${features.map(feature).join('')}</section></div>`
}
function materialCard(k,id){
 const card=lab?.cards[k];
 if(!card)return '';
 return block('Input from '+id,`<p>Read the properties in the project’s own unit system. Parentheses identify parameter names resolved from constant declarations.</p>${table(['Property','Project value'],card.items.map(row=>row.map(esc)))}<details><summary>Material declaration</summary>${code(card.xml)}</details>`)
}
function materials(k){
 const model=library[k];
 const body=model?`<article class="article"><p class="topic">${model[1]}</p><h2>${model[0]}</h2><h3>${model[2]}</h3><p>${model[3]}</p><div class="equation">${model[4]}</div><h3>Project parameters</h3><p>${model[5]}</p><h3>What to check</h3><p>${model[6]}</p>${btn('#study/'+model[7],'Open '+model[7],'file','primary')}${materialCard(k,model[7])}${block('Assigned projects',readingList(cases.filter(z=>z.materials.includes(k))))}</article>`:
 `<article class="article"><h2>From the material law to a benchmark</h2><p>Choose a model to see the physical assumption, the input names and the assigned projects that use it. A study may compare several models. The list follows the input used for the course calculation.</p>
 <div class="modelgrid">${Object.entries(library).map(([id,a])=>`<a href="#materials/${id}"><small>${a[1]}</small><h3>${a[0]}</h3><p>${a[2]}</p><b>${cases.filter(z=>z.materials.includes(id)).length} studies</b></a>`).join('')}</div></article>`;
 return section('Material library','Study elastic response, yielding, hardening, rock strength and interface behaviour in the supplied finite-element models.','Constitutive modelling')+`<div class="wrap page twocol"><div class="side menulist"><a class="${!k?'selected':''}" href="#materials">All models</a>${Object.entries(library).map(([id,a])=>`<a class="${k===id?'selected':''}" href="#materials/${id}">${a[0]}</a>`).join('')}</div>${body}</div>`
}
const stages={
 B145:[53,['2 · Wall and surcharge','3 · First cut','4 · Upper jacking','5 · Second cut','6 · Lower jacking','7 · Final cut and drawdown'],['4.436 mm','13.670 mm','13.387 mm','39.104 mm','38.823 mm','52.491 mm'],'Domain maximum','The excavation is cropped around the walls. The displacement scale stays fixed across the six saved stages.'],
 B113:[822,['4 · High-water hold','5 · Rapid drawdown'],['−602.52 mm','−820.67 mm'],'Vertical crest movement','The external water level changes from 25 to 5 m. Both views show the total displacement magnitude on the same scale.'],
 B138:[394,['1 · End of gravity','2 · Settlement 66.67 mm','3 · Settlement 133.33 mm','4 · Settlement 200 mm'],['0 kPa','222.08 kPa','235.22 kPa','236.65 kPa'],'Mean footing pressure','The original half-mesh is mirrored. The colour scale shows displacement magnitude. The prescribed movement acts only on the footprint.']
};
function stagePlot(id){
 const a=applications[id],d=stages[id];
 if(!d)return `${id==='B065'?tunnel():art(a[1],a[0])}<p class="fine">${a[10]}</p>`;
 return `<div class="phase" data-id="${id}"><label>Construction stage <span class="picker"><select id="phase" aria-label="Construction stage">${d[1].map((s,k)=>`<option value="${k}" ${k===d[1].length-1?'selected':''}>${s}</option>`).join('')}</select></span></label>
 ${art(a[1],a[0]+' · '+d[1].at(-1))}
 <div class="scale"><span>0</span><i></i><span>${d[0]} mm</span></div>
 <div class="readout"><b>${d[3]}</b><output for="phase" aria-live="polite">${d[2].at(-1)}</output></div><p class="fine">${d[4]}</p></div>`
}
function stageChange(){
 const box=$('.phase'),id=box.dataset.id,a=applications[id],d=stages[id],k=Number($('#phase').value);
 const img=$('img',box);
 img.alt=a[0]+' · '+d[1][k];
 img.src=base+'fig/'+a[1]+(k===d[1].length-1?'':'-'+d[1][k].split(' ')[0])+'.svg';
 $('output',box).textContent=d[2][k];
}
function installation(k){
 const native=k==='native',ubuntu=k==='ubuntu26';
 const opt=[['','Ubuntu 24.04'],['ubuntu26','Ubuntu 26.04'],['native','Build from source']];
 const pip=`<h2>${ubuntu?'Ubuntu 26.04':'Ubuntu 24.04'} · Python wheel</h2><p>Use Linux x86-64 with AVX, glibc 2.39 or newer and CPython 3.12. This wheel includes the OGS executable and the geotechnical MFront runtime.</p>
 ${notes('<b>Project membership required.</b> At the pip prompt, enter your GitLab username and a personal access token with <code>read_api</code> as the password. Keep credentials out of commands and notebooks.')}
 <h3>Create the environment</h3><p>Start in the supplied <code>OGS-Geotechnics-Course</code> folder containing <code>requirements.txt</code>. Use a fresh environment. The official <code>ogs</code> distribution shares the launcher and Python import names.</p>
 ${ubuntu?'<p>Ubuntu 26.04 has a newer default interpreter. These commands provision CPython 3.12 for the course.</p>':''}
 ${code(commands[ubuntu?2:1])}<h3>Install OGS and OGSTools</h3>${code(commands[3])}
 <p>Check that the banner contains <code>0.10.0.dev0+gf60e5fbdb3dd</code>. Stop on a failed install. Calling the launcher in the active environment directly avoids invoking an older executable.</p>
 <h3>Open the first notebook</h3>${code('cd Feature-Manual\npython -m jupyterlab Tests/Data/Mechanics/K0Initialisation/K0_INITIALISATION.ipynb')}
 <p>Select <strong>OGS Geotechnics (course)</strong> and choose <strong>Restart Kernel and Run All Cells</strong>. The calculation copies the input and meshes into a new run directory. Inspect the new log and <code>column.pvd</code>.</p>
 <details><summary>Run the column from a terminal</summary><p>From the course root with the environment active, choose a fresh name for the working copy.</p>${code('ogs --version\ncp -r Feature-Manual/Tests/Data/Mechanics/K0Initialisation/mfront_mc column-run\ncd column-run\nmkdir output\nogs case.prj -o output')}</details>`;
 const source=`<h2>Native Linux build</h2><p>This recorded route uses Ubuntu with the geotechnics preset. It pins the native build revision separately from the wheel. Use a fresh directory, a free sibling build path and a new installation prefix. GitLab project access is required.</p>
 ${code(commands[4])}<h3>Run the column</h3><p>In the same shell, from the cloned repository, run the installed binary with the example meshes beside the input.</p>
 ${code('solver="$HOME/.local/opt/ogs-course-native/bin/ogs"\ncd Tests/Data/Mechanics/K0Initialisation/mfront_mc\noutput=$(mktemp -d)\n"$solver" case.prj -o "$output"')}
 <p>The participant notebook kernel uses the course wheel. Keep the two installations separate.</p>`;
 return section('Installation','Choose a Linux installation. The classroom exercises use the Python wheel.','Start here')+
 `<div class="wrap page twocol"><aside class="side menulist">${opt.map(([path,label])=>`<a class="${(k||'')===path?'selected':''}" href="#installation${path?'/'+path:''}">${label}</a>`).join('')}<p><a href="https://gitlab.opengeosys.org/pavan0033/ogs-geotechnics-dev">GitLab project 850</a></p>${lab?'<a href="../requirements.txt">Course requirements</a>':''}</aside><article class="article">${native?source:pip}
 <h3>Common installation problems</h3>
 <details><summary>GitLab returns HTTP 401</summary><p>Confirm membership of project 850 and check the token scope and expiry. A 401 can produce a misleading “no matching distribution” message.</p></details>
 <details><summary>Python or the compiler cannot be found</summary><p>Choose the commands for the installed Ubuntu release. For the source preset check both compiler binaries before configuring.</p>${code('command -v gcc-14 g++-14\ngcc-14 --version\ng++-14 --version')}</details>
 <details><summary>External MFront behaviours and MTest</summary><p>B028 and B080 compile a local behaviour using matching <code>mfront</code>, <code>tfel-config</code> and a C++ compiler. B152–B154 have optional independent checks. Set <code>MTEST_PYTHON</code> to a separate interpreter with compatible MTest and TFEL bindings.</p></details>
 <div class="buttons">${btn('#study/B076','First calculation · B076','terminal','primary')}${btn('#manuals','Read the manual')}</div></article></div>`
}
function column(){
 return block('Check the settlement',`<p>For a 10 m dry column with constrained lateral displacement, E = 30 MPa and ν = ⅓ give a constrained modulus of 45 MPa. Under a reversible surcharge, settlement s = qH/M. At the base the initial vertical stress is −180 kPa and the horizontal stress is −90 kPa.</p>
 <div class="experiment"><label for="load">Surcharge <strong id="loadval">10 kPa</strong></label><input id="load" type="range" min="0" max="10" value="10" step=".5">
 <p>Predicted settlement <output for="load" id="settle">2.22222 mm</output></p><span id="observed">The saved 10 kPa calculation gives 2.22222 mm.</span></div>
 <p>The slider evaluates the elastic formula. The two saved MFront calculations used 5 and 10 kPa. The load plateau is at 2 and 3. The surface movement returns to approximately zero at 4 and 5.</p>
 <h3>Measure the same quantity with OGSTools</h3><p>After the B076 notebook run, read the two surface nodes from its output directory.</p>
 ${code('series = ot.MeshSeries(out / "column.pvd")\nsurface = np.isclose(series[0].points[:, 1], 10.0)\nassert surface.sum() == 2\nfor k, t in enumerate(series.timevalues):\n    uy = series[k]["displacement"][surface, 1]\n    print(t, -1000 * uy.mean())')}`)
}
function worked(id){
 const a=applications[id];
 if(!a)return id==='B076'?column():'';
 return block(a[4],`<p>${a[5]}</p>${table(a[7],a[8],a[6])}<p>${a[9]}</p>`)
}
function projectInfo(z){
 const p=lab?.studies[z.id];
 return block('Reading the project',`<p>${esc(z.focus)}</p><p><strong>Find in the project</strong> <code>&lt;${esc(z.key)}&gt;</code></p><p><strong>Material and interface models</strong><br>${materialLinks(z)}</p>
 ${p?`<a class="source" href="${files+p.input}">${esc(p.input)}</a>${code(p.xml)}${p.phases.length?`<details><summary>Construction sequence</summary>${table(['Phase','End coordinate'],p.phases.map(a=>a.map(esc)))}</details>`:''}`:
 notes('Open the matching study in your participant handbook for the project excerpt and the runnable OGSTools cells. The source files are restricted to the course group.') }`)
}
function evidence(z){
 const p=lab?.studies[z.id];
 if(z.state!=='Completed')return block('Execution record',notes('<b>'+z.state+'.</b> '+esc(z.note))+'<p>This assignment has no completed course result. Treat earlier figures and comparisons as historical evidence.</p>');
 return block('Course calculation',`${z.note?notes(esc(z.note)):''}
 ${table(['Observation','Value'],[['Solver time',fmt(z.seconds)+' s'],['Saved states',z.frames],['Last coordinate',fmt(z.time)],...(z.steps==null?[]:[['Accepted / rejected steps',z.steps+' / '+z.reject]]),['Largest saved displacement norm',fmt(z.peak)+' at t = '+fmt(z.at)],['Final maximum norm',fmt(z.last)],['Version 0.9 peak',z.prior==null?'No matched reference':fmt(z.prior)]])}
 <p class="fine">Norms are in project units. A norm measured across the whole mesh can differ from a displacement at the point of engineering interest.</p>
 ${z.id==='B051'?notes('<strong>Open difference.</strong> The current and earlier peaks occur at different terminal states. The local subdivision limit was exhausted. See the <a href="#verification">verification record</a>.'):z.match==='True'?'<p>The saved peak and the end coordinate agree with the matched Version 0.9 record within the reporting tolerances.</p>':''}
 ${p?.fields?.length?`<details><summary>Final field summaries (${p.fields.length})</summary>${table(['Mesh','Field','Minimum','Maximum','Nonfinite'],p.fields.map(row=>row.map((v,k)=>k===2||k===3?fmt(Number(v)):esc(v))))}</details>`:''}`)
}
function study(z){
 const id=z.id,p=lab?.studies[id],a=applications[id];
 return `<div class="wrap page"><div class="crumb"><a href="#benchmarks">Benchmarks</a><span>/</span>${id}</div><div class="studyhead"><span class="codeid">${id}</span>${chip(z)}</div><h1 class="study-title">${esc(z.title)}</h1><p class="intro">${esc(z.topic)}</p>
 <div class="twocol study"><aside class="side"><h3>Study materials</h3>${p?`<div class="column">${btn(man+'Chapters/'+id+'.html','Full illustrated chapter','book','primary')}${btn(files+p.notebook,'Notebook','terminal')}${btn(files+p.input,'Project file','file')}${z.state==='Completed'?btn(files+'Executed/'+id+'.ipynb','Executed notebook','check')+btn(man+'Records/'+id+'.txt','Run record','plot'):''}</div><p class="fine">Keep the folder together. Open the editable notebook in JupyterLab from the course directory.</p>`:`<p class="fine">Use study ${id} in the member course folder for the source notebook and local files.</p>${btn('#manuals','Course materials')}`}
 <a class="minor" href="#installation">Installation guide</a>
 ${p?.mrs?`<p class="fine">Merge requests<br>${p.mrs.split(' ').map(m=>`<a href="https://gitlab.opengeosys.org/pavan0033/ogs-geotechnics/-/merge_requests/${m.slice(1)}">${esc(m)}</a>`).join(' · ')}</p>`:''}</aside>
 <article class="article">
 ${a?`<div class="studyfigure">${stagePlot(id)}</div>`:''}
 ${id==='B076'?worked(id):''}${projectInfo(z)}${id!=='B076'?worked(id):''}${evidence(z)}
 ${block('Continue studying',readingList(a?ids(a[11]).map(get):cases.filter(x=>x.topic===z.topic&&x!==z).slice(0,4)))}</article></div></div>`
}
function verification(){
 const verified=cases.filter(x=>x.match==='True'),lost=cases.filter(x=>x.state!=='Completed');
 return section('Verification','Read the evidence behind each result, including incomplete calculations and differences from the earlier qualification.','22 December 2026 · execution record')+
 `<div class="wrap page"><div class="metrics">${[['154','Notebook studies'],['142','Completed runs'],['112','Matched historical runs'],[verified.length,'Agreed on both checks']].map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
 <div class="twocol"><aside class="side"><h3>Reference environment</h3><p>Linux x86-64<br>CPython 3.12.16<br>OGSTools 0.8.2<br>OGS Geotechnics 0.10</p>${lab?`<div class="column">${btn(man+'Verification.html','Full report','file')}${btn(man+'Results.html','Results and fields','plot')}${btn(man+'Runs.csv','Calculation ledger','file')}${btn(man+'History.html','Merge history','book')}</div>`:btn('#benchmarks','Calculation records','plot')}</aside>
 <article class="article"><h2>What was checked?</h2><p>The 142 completed assignments used 133 distinct project paths. The review checked solver identity, successful completion and newly produced VTK displacement fields. Ten restart exercises also compared final displacements. The assignment status covers its selected input only.</p>
 <p>112 assignments had matching project hashes and earlier Version 0.9 measurements. The comparison used the largest nodal displacement norm across saved frames and the last output coordinate. Thirty completions have no matched comparison.</p>
 ${table(['Measure','Relative tolerance','Absolute tolerance'],[['Peak norm','10⁻⁶','10⁻¹¹'],['End coordinate','10⁻⁸','10⁻¹⁰']])}
 ${notes('<b>Open difference · '+jump('B051')+'</b><br>The reinforced excavation reached 0.220506 at 5.616992 versus 0.286901 at 5.617187 previously. A local material update exhausted the subdivision limit. The calculation exited successfully, but the terminal response remains unresolved.')}
 ${block('Independent checks',table(['Study','Reference'],[['B076','2.22222 mm and 1.11111 mm column settlements'],['B077','Independent beam displacement from energy integration'],['B080','Runtime preload and analytical elastic cube'],['B152','40 signed Lode-angle material tests'],['B153','Two unloading checks'],['B154','160 scalar-reference states and 14 manufactured returns']].map(([k,t])=>[jump(k),t])))}
 ${block('Unfinished and specialist assignments',`<p>Eight solver cells reached a time limit. Three historical failures were withheld. One input requires a linear solver absent from the course wheel. Open each assignment for its scope.</p>${readingList(lost)}`)}
 ${block('Interpreting strength reduction',`<p>${jump('B134')} reports 1.42662659 as the equilibrated factor and 1.42668839 as the first nonconvergent factor. A narrow numerical interval alone cannot demonstrate a collapse mechanism. In ${jump('B154')} the calculation reached a ceiling of 1.10 without finding an upper failure bound.</p><p>PLAXIS comparisons are retained from the original studies. No new PLAXIS analyses were run for this site.</p>`)}
 </article></div></div>`
}
function manuals(){
 const books=[['Course-Manual.pdf','Course manual','51 pages','Installation, project files and twelve worked applications for the classroom.'],['Handbook.pdf','Complete handbook','646 pages','The teaching chapters plus the full 154 benchmark studies, equations and comparison figures.']];
 return section('Manuals and notebooks','Follow the teaching sequence or use the engineering studies as a reference while you work in JupyterLab.','Course materials')+
 `<div class="wrap page"><div class="manualgrid">${books.map(([pdf,t,size,desc],k)=>`<article><span class="eyebrow">${size}</span><h2>${t}</h2><p>${desc}</p>${lab?btn(man+pdf,'Open PDF','book','primary'):btn(k?'#benchmarks':'#installation',k?'Browse studies':'Begin online','book','primary')}</article>`).join('')}</div>
 ${lab?`<div class="buttons">${btn(man+'index.html','Illustrated chapters') }${btn('#projects','426 project paths','file')}${btn('../Docs/00_Introduction_OGS_OGSTools.pdf','Introduction to OGSTools') }${btn(man+'Guide.html','Workflow guide','terminal')}</div>`:notes('The full PDFs, executable notebooks and source projects belong to the authorised course group. Use your participant folder for these files. The online guides are readable without a solver installation.')}
 <section class="block"><h2>Study sequence</h2><p>Select a topic and open the associated calculations. Start with the MFront column in ${jump('B076')}.</p>
 ${sessions.map(([t,d,refs])=>`<details><summary>${t}</summary><p>${d}</p>${readingList(ids(refs).map(get))}</details>`).join('')}</section>
 <div class="block"><h2>Using the notebooks</h2><p>Work from the supplied course folder with the Python environment activated. Open the editable notebook under <code>Tests</code> and keep its project and meshes together. <code>Executed</code> contains the recorded calculation. Choose the OGS Geotechnics course kernel.</p>
 ${code(commands[0].replace('cd ~/OGS-Geotechnics-Course\n',''))}<p>Course authors · ${byline}<br>Chair of Soil Mechanics and Foundation Engineering, TU Bergakademie Freiberg</p></div></div>`
}
function projects(){
 return section('Project files','Open an input alongside its meshes and review the corresponding test or driver. Registration alone does not establish a successful solve.','426 paths')+`<div class="wrap page">${input('paths','Filter by filename, family or test…','Filter project paths')}<div id="results"></div></div>`
}
function projectRows(){
 const q=norm($('#paths').value);
 const a=lab.projects.filter(row=>norm(row.join(' ')).includes(q));
 $('#results').innerHTML=`<p>${a.length} project paths</p>`+table(['Input','Registration','Test or driver'],a.map(z=>[`<a href="${files}Tests/Data/Mechanics/${encodeURI(z[1])}">${esc(z[1])}</a>`,esc(z[3]),esc(z[4])]))
}
function closeMenu(){
 $('#menu').setAttribute('aria-expanded','false');$('#menu').innerHTML=icon('menu');nav.classList.remove('open')
}
function render(){
 closeMenu();finder.close();
 const [route,props]=(location.hash.slice(1)||'course').split('?'),[key,sub]=route.split('/'),pars=new URLSearchParams(props);
 const group=key==='study'?'benchmarks':key==='projects'?'manuals':key;
 const views={course:home,installation:()=>installation(sub),features:featurePage,materials:()=>materials(Object.hasOwn(library,sub)?sub:null),benchmarks:catalogue,study:()=>get(sub)?study(get(sub)):catalogue(),verification,manuals,projects:lab?projects:manuals};
 main.innerHTML=Object.hasOwn(views,key)?views[key]():home();
 if(!$('.institutions',main))main.insertAdjacentHTML('beforeend',institutions);
 $$('[data-nav]').forEach(n=>{if(n.dataset.nav===group)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')});
 document.title=key==='course'?'Geotechnics with OpenGeoSys · TU Bergakademie Freiberg':($('h1',main)?.textContent||'Course')+' · OGS Geotechnics';
 if($('#rows')){
  for(const [id,p] of [['query','q'],['topic','topic'],['status','status']]){
   const f=$('#'+id);f.value=pars.get(p)||'';if(!f.value)f.value='';f.oninput=filterCases;
  }
  $('[data-clear]').onclick=()=>{$$('#content input,#content select').forEach(n=>n.value='');filterCases()};
  filterCases()
 }
 if($('#paths')){projectRows();$('#paths').oninput=projectRows}
 if($('#feature-query')){
  $('#feature-query').oninput=e=>{
   const a=features.filter(z=>norm(Object.values(z).join(' ')).includes(norm(e.target.value)));
   $('#feature-list').innerHTML=a.map(feature).join('')||'<p>No features found. Try a different term.</p>'
  }
  if(features.some(z=>z.id===sub)){const el=document.getElementById(sub);el.open=true;requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))}
 }
 if($('#load'))$('#load').oninput=e=>{
  const v=+e.target.value;
  $('#loadval').textContent=v+' kPa';$('#settle').textContent=(v*10/45).toFixed(5)+' mm';
  $('#observed').textContent=[5,10].includes(v)?'Recorded MFront result at '+v+' kPa · '+(v===5?'1.11111':'2.22222')+' mm':'Analytical estimate only. Try 5 or 10 kPa for a recorded comparison.'
 };
 if($('#phase'))$('#phase').onchange=stageChange;
 const view=$('.tunnel select');
 if(view)view.onchange=()=>{
  const stress=view.value==='stress';
  $('.object img').src=base+'fig/'+view.value+'.svg';
  $('.object img').alt=stress?'Vertical stress in MPa around the supported opening':'Displacement magnitude in mm around the supported opening';
  $('.legend').innerHTML=stress?'<span>0</span><i></i><span>−7.2</span>':'<span>31</span><i></i><span>0</span>'
 };
 window.scrollTo(0,0);
}
function search(){
 finder.innerHTML=`<div class="searchbar">${input('search','Find a topic, material or benchmark…','Search course')}<button aria-label="Close search">${icon('close')}</button></div><div id="matches"></div>`;
 finder.showModal();const q=$('#search');q.focus();
 function update(){
  const s=norm(q.value.trim());
  const a=[...Object.entries(routes).map(([k,t])=>[k,t,'Course']),...Object.entries(library).map(([k,a])=>['materials/'+k,a[0],'Material',k+' '+a[5]]),...features.map(z=>['features/'+z.id,z.title,z.id,z.task]),...cases.map(z=>['study/'+z.id,z.title,z.id,z])];
  const found=s?a.filter(([k,t,id,x])=>norm(t+' '+id+' '+(typeof x==='string'?x:'')).includes(s)||(typeof x==='object'&&matchCase(x,s))).sort((a,b)=>Number(norm(b[2])===s)-Number(norm(a[2])===s)):[['study/B076','K₀ ground initialisation','B076'],['installation','Linux installation','Guide'],['materials/hs','Hardening Soil','Material'],['study/B145','Anchored excavation','B145'],['study/B138','Strip footing','B138']];
  $('#matches').innerHTML=`<small>${s?found.length+' matches':'Suggested reading'}</small>`+found.map(([k,t,id])=>`<a href="#${k}"><span>${esc(id)}</span>${esc(t)}</a>`).join('')
 }
 update();q.oninput=update;q.onkeydown=e=>{if(e.key==='Enter')$('#matches a')?.click()};
 $('.searchbar button').onclick=()=>finder.close();
}
$('#find').onclick=search;
$('#menu').onclick=()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');$('#menu').innerHTML=icon('close');$('#menu').setAttribute('aria-expanded','true')}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();if(!finder.open&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();search()}});
document.addEventListener('click',async e=>{
 const a=e.target.closest('a');
 if(a){closeMenu();finder.close();if(a.hash&&a.hash===location.hash)render()}
 if(e.target===finder)finder.close();
 const b=e.target.closest('[data-copy]');if(!b)return;
 const text=$('code',b.parentNode).textContent;
 try{await navigator.clipboard.writeText(text);b.innerHTML=icon('check')+' Copied'}
 catch{const s=window.getSelection();s.selectAllChildren($('code',b.parentNode));b.innerHTML='Press Ctrl+C'}
 setTimeout(()=>{b.innerHTML=icon('copy')},2400)
});
addEventListener('hashchange',render);
render();

