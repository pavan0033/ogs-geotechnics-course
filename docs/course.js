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
const routes={course:'Course',installation:'Installation',features:'Features',materials:'Materials',benchmarks:'Benchmarks',plaxis:'PLAXIS',verification:'Verification',manuals:'Manuals'};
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
const openQuestions=['B040','B051','B062','B113'];
const chip=z=>`<span class="status s${openQuestions.includes(z.id)?'Open':z.state.split(' ')[0]}">${openQuestions.includes(z.id)?'Open difference':z.state}</span>`;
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
 <div class="tint band"><section class="wrap"><div class="sectionhead"><h2>Engineering benchmarks</h2>${btn('#benchmarks','All '+visible.length+' studies','grid','quiet')}</div>
 <div class="gallery">${Object.keys(applications).map(cover).join('')}</div></section></div>
 <section class="wrap band teaching"><div class="sectionhead"><div><p class="eyebrow">From the lecture</p><h2>Construction in motion</h2></div>${btn('#plaxis','PLAXIS comparisons','plot')}</div><div class="filmrow">${['lifts','anchor','drawdown'].map(k=>`<div>${film(k)}${jump(videos[k][3].split(' ')[0],'Open the study')}</div>`).join('')}</div></section>
 <section class="wrap band flow"><div><p class="eyebrow">${courseDate} · ${venue}</p><h2>Course programme</h2><p>Begin with an initial stress field and follow the ground through excavation, reinforcement and strength reduction.</p><p><strong>${byline}</strong><br>${institute}</p>${btn('#manuals','Learning materials')}</div><div>${sessions.map(([t,d,refs],k)=>`<details ${k===0?'open':''}><summary>${t}</summary><p>${d}</p>${tags(ids(refs))}</details>`).join('')}</div></section>`
}
const book=window.MODELS, sourceURL='https://gitlab.opengeosys.org/pavan0033/ogs-geotechnics-dev/-/';
const pathURL=p=>sourceURL+'blob/'+book.pin+'/'+p.split('/').map(encodeURIComponent).join('/');
const leaf=p=>p.split('/').pop();
const link=(p,t)=>`<a class="source" href="${pathURL(p)}" title="${esc(p)}">${esc(t||leaf(p))}</a>`;
const modelLink=k=>link('MaterialLib/SolidModels/MFront/'+k+'.mfront');
const plan=id=>book.studies[id];
const alt={B035:'B113',B048:'B140',B082:'B081',B104:'B105',B106:'B151',B107:'B149',B110:'B116',B118:'B114',B129:'B128',B130:'B099',B143:'B145',B146:'B145',B147:'B145',B153:'B076'};
const canonical=id=>alt[id]||id;
const visible=cases.filter(z=>!alt[z.id]);
const choices=a=>Array.from(new Set(a.map(canonical)));
const activeStudy=id=>get(canonical(id));
const videos={
  lifts:['Staging an embankment','TU Dresden','Follow the advancing ground surface. Check which lift carries self-weight at each step.','B043 B058 B131 B132'],
  nails:['Soil nails and facing','TU Dresden','Watch the cut advance before each row of passive nails develops resistance.','B128 B127 B124 B133'],
  drawdown:['Reservoir drawdown','TU Dresden','Distinguish a falling external water level from the pressure retained in the core.','B113 B111 B112 B114 B115 B116 B117'],
  anchor:['Grouted anchor','TU Dresden','Locate the free tendon and bonded length. Observe when force can transfer to the soil.','B125 B123 B145 B144'],
  newton:['Newton iterations','TU Darmstadt','Distinguish one equilibrium iteration from an accepted load increment.','B103 B091 B037 B155'],
  embedded:['Embedded members','TU Darmstadt','Trace the beam axis, host element and relative movement used for transfer.','B049 B056 B065 B101 B120'],
  softening:['Response after peak load','TU Darmstadt','Read the accepted states in sequence. A load maximum need not be the last equilibrium state.','B135 B136 B051 B134 B045'],
};
function film(k){
 const [title,city,desc]=videos[k];
 return `<figure class="lecture"><video controls playsinline preload="metadata" aria-label="${esc(title)}" src="${base}media/${k}.mp4"></video><figcaption><b>${title} · ${city}</b> ${desc}</figcaption></figure>`
}
const videoFor=id=>Object.keys(videos).find(k=>videos[k][3].split(' ').includes(id));
const actions=(id,small=false)=>{
 const m=plan(id);
 return `<div class="resource"><div class="buttons">${btn(pathURL(m.nb),'Notebook','terminal','primary')}${btn(pathURL(m.prj),leaf(m.prj),'file')}</div>
 <details><summary>Mesh and input files (${m.meshes.length+m.extras.length})</summary>
 <div class="filelist">${[...m.meshes,...m.extras].map((p,i)=>link(p,(i===0?'Domain · ':'')+leaf(p))).join('')}</div></details>
 <details><summary>Mechanics implementation</summary><div class="filelist">${m.implementation.map(p=>link(p)).join('')}</div></details>
 ${small?'':'<p class="fine">GitLab project 850 · members only. Clone the repository to keep relative paths intact. Run the notebook in the course kernel.</p>'}</div>`
};
const unitsHint=k=>/angle/i.test(k)?'°':/poisson|ratio|exponent|shape|failure|ocr|index|frictionparameter|dilatancyparameter|initialised/i.test(k)?'1':/density/i.test(k)?'kg/m³':/modulus|stiffnessreference|modulusreference|cohesion|strength|pressure|tensioncutoff/i.test(k)?'Pa':'project units';
const kv=items=>table(['Input','Assigned value'],items.map(row=>row.map(esc)));
const group=(title,rows,open=false)=>rows?.length?`<details class="values"${open?' open':''}><summary>${esc(title)} · ${rows.length}</summary>${kv(rows)}</details>`:'';
function mats(m){
 return m.materials.map(([id,k,drain,props])=>`<div class="material-id"><h4>Material ${esc(id)} · ${laws[k]?`<a href="#materials/${k}">${esc(laws[k].title)}</a>`:esc(k)}${drain?' · '+esc(drain):''}</h4>
 ${laws[k]?modelLink(k):''}${props.length?table(['Property or state','Input','SI guide'],props.map(([n,v])=>[esc(n),esc(v),unitsHint(n)])):''}</div>`).join('')
}
function pxNote(id){
 const detail=plan(id).px;
 if(!detail)return '';
 const [kind,what,desc]=detail;
 const fresh=book.measured[id];
 return `<div class="comparison"><p class="eyebrow">PLAXIS · ${esc(kind)}</p><h3>${esc(what)}</h3><p>${esc(desc)}</p>
 ${fresh?`<p><b>Wheel check</b> · ${esc(fresh)}</p>`:''}
 ${kind==='Stations'?'<p>Use the notebook to sample the OGS field at the archived soil nodes. Subtract the specified reference state before converting to mm. Inspect each station and its signed difference.</p>':''}
 <a href="#plaxis">See all comparisons</a></div>`
}
function explain(id,short=false){
 const m=plan(id),z=get(id),[type,order,force,dim,degree]=m.core;
 const first=m.steps[0],last=m.steps.at(-1),v=videoFor(id);
 const title=(i,t)=>`<h3><span class="codeid">0${i}</span> ${t}</h3>`;
 const modelIDs=[...new Set(m.materials.map(x=>x[0]))].join(', ');
 const steps=m.steps.length?table(['Phase','From','To','Action and target'],m.steps.map(([name,t0,t1,a])=>[esc(name),esc(t0),esc(t1),esc(a||'Retain the previous state')])):'';
 const dims=dim==='2'?'x and y':dim==='3'?'x, y and z':dim;
 return `<div class="walk">${short?actions(id,true):''}
 <p>${m.steps.length?'Follow '+m.steps.length+' named phases in '+esc(leaf(m.prj))+'.':'Start from the load curves and the time-stepping controls.'} The first mesh is the reference for locating the results. ${m.px?'Record the measurement point, displacement datum and phase before opening the comparison.':''}</p>
 ${title(1,'Set up the domain')}
 <p>Open ${link(m.prj)}. Load ${link(m.meshes[0])} first. Inspect the material IDs and the boundary groups in the mesh viewer. Check that the selected faces and member axes coincide with the intended parts of the soil domain.</p>
 ${kv([['Process',type],['Displacement components',dims],['Shape function order',degree],['Integration order',order],['Specific body force',force]])}
 ${title(2,'Assign the soil and structural properties')}
 <p>Match the material regions to ${modelIDs==='default'?'the default constitutive relation':'the assigned IDs '+esc(modelIDs)}. Read the actual inputs below. Use a consistent unit system for geometry, pressure and self-weight. SI labels assume metres, newtons and seconds. A parameter name can also identify a mesh field or a time-dependent law.</p>
 ${mats(m)}${group('Media and density',m.media)}${group('All project parameters',m.params)}
 ${title(3,'Establish equilibrium and boundary conditions')}
 <p>Check the sign of the body force ${esc(force)}. Resolve each support by mesh and component. Component 0 is x and component 1 is y. Check restraints against rigid translation before adding load. ${m.initial.some(x=>x[0].includes('groundwater'))?'Separate the water state inside the soil from the pressure applied on an exposed boundary.':''}</p>
 ${group('Initial state, water and process controls',m.initial)}${group('Regions, loads and structures',m.objects)}${group('Boundary conditions and sources',m.boundary)}
 ${title(4,'Apply the loading history')}
 ${first?`<p>Start with <b>${esc(first[0])}</b> over ${esc(first[1])}–${esc(first[2])}. Check equilibrium before advancing. Read down to <b>${esc(last[0])}</b> at ${esc(last[2])}. Project time can be a loading coordinate. Switches, ramp targets and checkpoint files belong to the stated phase.</p>`:'<p>This project uses the ordinary time loop. Read the increment and repetition count together and check the load curves at their breakpoints.</p>'}
 ${group('Time stepping',m.clock)}${steps}${inputGuide(m)}
 ${title(5,'Solve and check convergence')}
 <p>Open ${link(m.nb,'the OGSTools notebook')} in your checkout. Run its calculation cells in sequence. Confirm the solver version and the output directory. Review the nonlinear residual after load changes. Discard rejected trials when comparing stage endpoints.</p>
 ${group('Solvers, tolerances and curves',m.solve)}${group('Recorded fields and output',m.out)}
 ${title(6,'Interpret the result')}
 <p>${esc(z.focus)} ${m.steps.some(x=>/checkpoint/.test(x[3]))?'Keep each working copy separate. The checkpoint is written beside the project. Compare the first resumed step with the uninterrupted run.':''}</p>
 ${id==='B155'?arcLesson():id==='B156'?crestPlot():''}${pxNote(id)}
 ${short?'':(v?film(v):'')}
 </div>`
}
function arcLesson(){
 return block('Follow the limiting load',`<p>Initialise at zero traction. Increase confinement to 100 kPa and shear to 70 kPa. Save the working checkpoint. During Safety, let the strength factor F become an additional unknown alongside displacement. The displacement constraint controls the step size as increments of F approach zero.</p>
 <div class="equation">Δuᵀ W Δu + wF (ΔF)² = Δs²</div>
 <p>The displacement option uses zero weight on ΔF. For the spherical option the factor contributes to the length. The 2D reference uses c = 50 kPa, φ = 30° and ψ = 10°. At tangency of the Mohr circle with the reduced envelope,</p>
 <div class="equation">F = √{[(100 tan 30° + 50)/70]² − tan² 30°} = 1.42667751</div>
 <p>41 accepted steps, zero rejected. The wheel returned 1.42667750828. The ordinary search bracket contains this value. This comparison checks the uniform plane-strain problem. Next, open ${jump('B156','the slope on a shared mesh')} and inspect the deformation mechanism. Verify mesh sensitivity before using any limiting load.</p>
 <p>Read the <a href="${sourceURL}merge_requests/22">merged implementation</a> and ${link('Tests/Python/test_arclength_safety.py','continuation and restart tests')}. Use serial Eigen with Mohr–Coulomb or its Rankine variant for this exercise.</p>`);
}
function plaxis(){
 const grouped=['Stations','Indicators','Reported values','Field study'];
 return section('PLAXIS comparisons','Choose the quantity first. Match the loading stage, stress convention, drainage assumptions and displacement datum before comparing numbers.','Independent calculations')+`<div class="wrap page twocol"><aside class="side"><h3>Comparison basis</h3>${grouped.map((k,i)=>`<a class="minor" href="#plaxis/${i}">${k} · ${visible.filter(z=>plan(z.id).px?.[0]===k).length}</a>`).join('')}<p class="fine">Project members can run OGS using the wheel and OGSTools. The PLAXIS results were recorded separately. Running PLAXIS itself requires a licensed installation.</p>${btn('#installation','Installation','terminal')}</aside>
 <article class="article"><h2>Read the evidence</h2><p>Station notebooks calculate fresh OGS displacement differences against archived PLAXIS results. Reported values and Safety indicators retain the original comparison basis. Field studies use matched transects, bolt profiles or reported results. Where only published curves are available, the notebook checks the recorded errors against the original reading bounds.</p>
 ${notes('A rejected step, the last accepted OGS factor and a saved PLAXIS peak are different observations. Compare deformation patterns and strength histories before reporting a factor of safety.')}
 <h2>Read the slope response</h2>${crestPlot()}<p>${jump('B156','Open the slope calculation')} · ${jump('B155','Check the analytical limit')}</p>
 ${grouped.map((kind,i)=>`<section class="block" id="px${i}"><h2>${kind}</h2>${visible.filter(z=>plan(z.id).px?.[0]===kind).map(z=>`<details><summary><span class="codeid">${z.id}</span> ${esc(z.title)}</summary><h3>${esc(plan(z.id).px[1])}</h3><p>${esc(plan(z.id).px[2])}</p>${book.measured[z.id]?`<p>${esc(book.measured[z.id])}</p>`:''}${jump(z.id,'Open step-by-step study')}${actions(z.id,true)}</details>`).join('')}</section>`).join('')}
 </article></div>`
}
function materials(k){
 const model=laws[k], ids=Object.keys(laws);
 const assigned=id=>visible.filter(z=>plan(z.id).materials.some(m=>m[1]===id));
 const symbol=`<p class="fine">OGS stresses are positive in tension. Here s is deviatoric stress, I₁ = tr σ, J₂ = s:s/2 and q = √(3J₂) unless a branch defines its own measure. Soil pressures and compressive principal magnitudes are positive in compression. Use effective stress for drained skeleton laws.</p>`;
 const detail=model?`<article class="article"><p class="topic">${esc(model.family)}</p><h2>${esc(model.title)}</h2><p class="intro">${esc(model.question)}</p>
 ${btn(pathURL('MaterialLib/SolidModels/MFront/'+k+'.mfront'),'Open '+k+'.mfront','file','primary')}
 ${symbol}
 ${[['Yield condition or elastic domain',model.yieldLaw],['Plastic potential or driving stress',model.potential],['Flow rule or stress update',model.flow],['Hardening and history',model.evolution],['Engineering check',model.lab]].map(([h,v],i)=>`<h3>${h}</h3><p class="${i===0?'lawbox':''}">${esc(v)}</p>`).join('')}
 ${book.parameters[k]?.length?block('Material input names',`<p>${book.parameters[k].map(p=>`<code>${esc(p)}</code>`).join(' · ')}</p><p class="fine">Consult the implementation for defaults, external state variables and modelling hypotheses.</p>`):''}
 ${assigned(k).length?block('Worked inputs',`<details><summary>Inspect ${assigned(k)[0].id} material values</summary>${mats(plan(assigned(k)[0].id))}</details>`+readingList(assigned(k))):notes('Source reference. No dedicated solver exercise is assigned to this variant. Check the process and material interface before using it.')}
 </article>`:`<article class="article"><h2>Choose a constitutive behaviour</h2><p>Each entry follows one MFront implementation. Start with the deformation mechanism, then check which parameters govern stiffness, strength and memory. The source catalogue includes behaviours for other OGS processes. The course wheel targets small deformation.</p>
 ${symbol}<div class="modelgrid">${ids.map(id=>`<a href="#materials/${id}"><small>${esc(laws[id].family)}</small><h3>${esc(laws[id].title)}</h3><p>${esc(laws[id].question)}</p><b>${assigned(id).length?assigned(id).length+' worked studies':'Implementation guide'}</b></a>`).join('')}</div></article>`;
 return section('Material library','Yield conditions, flow rules and state evolution in the development source.','28 MFront behaviours')+`<div class="wrap page twocol"><div class="side menulist lawmenu"><a class="${!model?'selected':''}" href="#materials">All models</a>${ids.map(id=>`<a class="${k===id?'selected':''}" href="#materials/${id}">${esc(laws[id].title)}</a>`).join('')}</div>${detail}</div>`
}
function feature(z){
 const related=choices(z.cases),focus=related[0];
 return `<details id="${z.id}"><summary><span class="codeid">${z.id}</span>${esc(z.title)}</summary>
 <p>${esc(z.description)}</p><p><b>In the project.</b> ${esc(z.task)}</p><p>${esc(z.limits)}</p>
 ${tags(related)}
 <p class="feature-impl"><b>Implementation</b><br>${book.drivers[z.id].filter(p=>!p.startsWith('Tests/')).map(p=>link(p)).join(' · ')}</p>
 ${book.drivers[z.id].some(p=>p.startsWith('Tests/'))?`<p><b>Related tests</b><br>${book.drivers[z.id].filter(p=>p.startsWith('Tests/')).map(p=>link(p)).join(' · ')}</p>`:''}
 ${focus?`<h3>Worked project · ${jump(focus, get(focus).title)}</h3>${actions(focus,true)}<details class="featurewalk"><summary>Inputs and six steps for ${focus}</summary>${explain(focus)}</details>`:''}
 ${related.slice(1).map(id=>`<details><summary>${id} · ${esc(get(id).title)}</summary>${actions(id,true)}${jump(id,'Read the project walkthrough')}</details>`).join('')}</details>`
}
function featurePage(){
 return section('Feature guide','Expand a feature to inspect an input, work through the engineering steps and open the relevant code.','35 feature areas')+`<div class="wrap page twocol"><aside class="side">${input('feature-query','Find a feature…','Search features')}<p>F numbers identify features. B numbers open benchmark studies.</p>${btn('#materials','Material library','levels')}</aside><section id="feature-list">${features.map(feature).join('')}</section></div>`
}
function projects(){
 return section('Project files','Use this index for alternate load paths, companion controls and restart inputs. Some test drivers create meshes at runtime. Start with the benchmark library for a complete exercise.','427 mechanics paths')+`<div class="wrap page">${input('paths','Filter by filename, family or test…','Filter project paths')}<div id="results"></div></div>`
}
function projectRows(){
 const q=norm($('#paths').value);
 const a=Object.keys(book.paths).filter(p=>norm(p+' '+book.tests[p]).includes(q));
 $('#results').innerHTML=`<p>${a.length} project paths</p>`+a.map(p=>`<details><summary>${esc(p)}</summary>${link('Tests/Data/Mechanics/'+p)}<p>${esc(book.tests[p])}</p><div class="filelist">${book.paths[p].map(t=>link(t)).join('')}</div></details>`).join('')
}
function summaryPage(){
 return block('Strength reduction with arc length',`<p>Use ${jump('B155','the uniform-stress test')} to compare an analytical limit with the displacement-controlled path. The continuation coordinate advances even when the strength factor stops increasing.</p>${actions('B155',true)}${arcLesson()}`)+block('Independent checks',`<p>Select a study to see the inputs, comparison basis and calculation. Comparisons with the commercial solver have a separate <a href="#plaxis">PLAXIS page</a>.</p>`+['B076','B077','B080','B152','B153','B154'].map((id,i)=>`<details><summary>${id} · ${['Analytical column settlements','Beam displacement by energy integration','Runtime preload and elastic cube','Signed Lode-angle material points','Two unloading checks','Scalar and manufactured Soft Soil checks'][i]}</summary>${jump(id,'Full study')}${explain(id,true)}</details>`).join(''))
}

function inputGuide(m){
 const phase=m.steps.find(r=>r[3] && !/initialise/.test(r[3]))||m.steps[0];
 const [type,order,force]=m.core;
 const snippet=phase?`<phase name="${phase[0]}">
    <start_time>${phase[1]}</start_time>
    <end_time>${phase[2]}</end_time>
    <!-- Phase actions are listed in the table above. -->
</phase>`:
 [`<type>${type}</type>`,order!=='default'?`<integration_order>${order}</integration_order>`:'',force!=='unspecified'?`<specific_body_force>${force}</specific_body_force>`:''].filter(Boolean).join('\n');
 return `<details class="values"><summary>Read the project syntax</summary><p>${phase?'Locate <code>processes/process/construction/phases</code>. Each phase has a name and explicit bounds. The following extract shows the timing only. Read the corresponding action and target in the table, then check its reference against the loaded object.':'Find the process under <code>processes/process</code>. These selected fields control the formulation, quadrature or body acceleration. Check the density separately before calculating the self-weight.'}</p>${code(snippet)}<p>Open ${link(m.prj)} for the complete input.</p></details>`;
}
function crestPlot(){
 const x=u=>64+492*u/1.4,y=f=>226-(f-1)*161;
 const path=book.crest.map(([u,f])=>[x(u).toFixed(2),y(f).toFixed(2)].join(',')).join(' ');
 const point=book.crest.reduce((a,b)=>Math.abs(a[0]-.30)<Math.abs(b[0]-.30)?a:b);
 const px=x(.32076),py=y(2.115892);
 return `<figure style="margin:1rem 0"><svg viewBox="0 0 585 283" style="width:100%;display:block" role="img" aria-label="Strength factor against additional crest movement. OGS rises to a plateau near 2.13. PLAXIS step 39 at 0.321 metres gives 2.116.">
 <g fill="#20364b" font-size="13"><text x="10" y="16" font-weight="600">Strength reduction factor</text>
 ${[1,1.3,1.6,1.9,2.2].map(f=>`<path d="M64 ${y(f)}h492" stroke="#d7e3ea"/><text x="50" y="${y(f)+5}" text-anchor="end">${f.toFixed(1)}</text>`).join('')}
 ${[0,.2,.4,.6,.8,1,1.2,1.4].map(u=>`<text x="${x(u)}" y="247" text-anchor="middle">${u.toFixed(1)}</text>`).join('')}
 <path d="M64 32V226H556" fill="none" stroke="#6b8190"/>
 <polyline stroke="#00699a" stroke-width="2.8" fill="none" points="${path}"/>
 <circle r="5" cx="${x(point[0])}" cy="${y(point[1])}" stroke="#fff" fill="#00699a"/>
 <path d="M${px-5} ${py-5}l10 10m0 -10l-10 10" stroke="#b04620" stroke-width="3"/>
 <path d="M${px+3} ${py+8}l23 32h12" stroke="#b04620" fill="none"/>
 <text x="219" y="96" fill="#983a19">PLAXIS step 39</text>
 <text x="391" y="72" fill="#00699a">OGS accepted path</text>
 <text x="303" y="273" text-anchor="middle">Crest movement since hold (m)</text></g></svg>
 <figcaption>Both calculations use 223 quadratic triangles. Measure the displacement vector at the crest (2.5, 30) m relative to the hold phase. The OGS curve follows 212 accepted Safety increments. The cross shows one archived PLAXIS state.</figcaption></figure>
 ${table(['Calculation','Crest movement','Factor'],[['OGS wheel',point[0].toFixed(5)+' m',point[1].toFixed(5)],['PLAXIS step 39','0.32076 m','2.11589']])}
 <p>These are nearby samples on a plateau. Compare the slip mechanism and constitutive assumptions as well as the factors. Large displacements here describe a small-strain continuation path.</p>`;
}


function readingList(arr){
 return `<div class="readlist">${arr.map(z=>`<a class="record" href="#study/${z.id}"><span class="codeid">${z.id}</span><span><b>${esc(z.title)}</b><small>${esc(z.topic)}</small></span>${chip(z)}</a>`).join('')}</div>`
}
const input=(id,hint,label)=>`<label class="query">${icon('search')}<input type="search" id="${id}" autocomplete="off" placeholder="${hint}" aria-label="${label}"></label>`;
const sel=(id,defaultLabel,list)=>`<label class="picker"><select id="${id}" aria-label="${defaultLabel}"><option value="">${defaultLabel}</option>${list.map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('')}</select></label>`;
function matchCase(z,q){
 return norm([z.id,z.topic,z.title,z.focus,z.key,z.materials.map(k=>(laws[k]?.title||k)+' '+k).join(' '),applications[z.id]?.[0],plan(z.id).prj].join(' ')).includes(norm(q))
}
function catalogue(){
 const topics=[...new Set(visible.map(z=>z.topic))].sort();
 return section('Benchmark library','Find a project by topic, material, project field or benchmark number. Each study pairs an engineering question with its calculation record.',visible.length+' selected studies')+
 `<div class="wrap page"><div class="filter">${input('query','Search benchmarks…','Search benchmarks')}${sel('topic','All topics',topics)}${sel('status','All outcomes',['Completed','Full model','Time limit','Withheld','Needs MKL','Open difference'])}</div>
 <div class="count"><span id="count" aria-live="polite"></span><button class="textbtn" data-clear>Clear filters</button></div><div id="rows"></div></div>`
}
function filterCases(){
 const q=$('#query').value,t=$('#topic').value,s=$('#status').value;
 const arr=visible.filter(z=>(!t||t===z.topic)&&(!s||(s==='Open difference'?openQuestions.includes(z.id):z.state===s))&&matchCase(z,q));
 $('#rows').innerHTML=arr.length?readingList(arr):'<p class="empty">No studies match this combination. Try another name or clear the filters.</p>';
 $('#count').textContent=arr.length+' of '+visible.length+' studies';
 const pars=new URLSearchParams();if(q)pars.set('q',q);if(t)pars.set('topic',t);if(s)pars.set('status',s);
 history.replaceState(null,'','#benchmarks'+(pars.size?'?'+pars:''));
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
 <h3>Create the environment</h3><p>Start in an empty working directory. Install Git, clone the development project and switch to the revision used for the notebook links. Use a fresh environment. The official <code>ogs</code> distribution shares the same launcher and Python import names.</p>
 ${ubuntu?'<p>Ubuntu 26.04 has a newer default interpreter. These commands provision CPython 3.12 for the course.</p>':''}
 ${code(commands[ubuntu?2:1])}
 <h3>Get the course projects</h3><p>The clone supplies the notebooks and meshes. Use the pinned revision from <a href="${sourceURL}merge_requests/23">the input migration</a> so that the projects match the member wheel. The solver itself comes from the member registry.</p>
 ${code('git clone https://gitlab.opengeosys.org/pavan0033/ogs-geotechnics-dev.git\ncd ogs-geotechnics-dev\ngit switch --detach '+book.pin)}
 <h3>Install OGS and OGSTools</h3>${code(commands[3].replace('source .venv/bin/activate','source ../.venv/bin/activate'))}
 <p>Check that the banner contains <code>${book.version}</code>. Stop on a failed install. Calling the launcher in the active environment directly avoids invoking an older executable.</p>
 <h3>Open the first notebook</h3>${code('python -m jupyterlab '+plan('B076').nb)}
 <p>Select <strong>OGS Geotechnics (course)</strong> and choose <strong>Restart Kernel and Run All Cells</strong>. The calculation copies the input and meshes into a new run directory. Inspect the new log and <code>column.pvd</code>.</p>
 <details><summary>Run the column from a terminal</summary><p>From the repository root with the environment active, choose a fresh name for the working copy.</p>${code('ogs --version\ncp -r Tests/Data/Mechanics/K0Initialisation/mfront_mc column-run\ncd column-run\nmkdir output\nogs case.prj -o output')}</details>`;
 const source=`<h2>Native Linux build</h2><p>This route uses Ubuntu with the geotechnics preset and the same project revision as the notebooks. The preset requires GCC and G++ 14. Use a fresh directory, a free sibling build path and a new installation prefix. GitLab project access is required.</p>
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
 const id=z.id,m=plan(id);
 const related=Object.entries(alt).filter(([a,b])=>b===id).map(([a])=>a);
 return block('Project walkthrough',`<p class="fine">${esc(m.prj)}</p>${explain(id)}${related.length?`<details><summary>Related checks from the same study</summary>${related.map(n=>`<p>${jump(n,get(n).title)} · ${link(plan(n).nb,'Notebook')}</p>`).join('')}</details>`:''}`)
}
function evidence(z){
 const p=lab?.studies[z.id];
 if(z.id==='B120')return block('Execution record',notes(esc(z.note)));
 if(z.state!=='Completed')return block('Execution record',notes('<b>'+z.state+'.</b> '+esc(z.note))+'<p>This assignment has no completed course result. Treat earlier figures and comparisons as historical evidence.</p>');
 if(z.id==='B156')return block('Verified wheel result',notes('The full calculation saved 314 states with 313 accepted increments and 7 rejected trials. The 212 accepted Safety increments ended at F = 2.132394. Compare points at similar crest movement before interpreting the difference.'));
 if(z.id==='B155')return block('Verified wheel result',notes('The analytical limit and computed factor differ by less than 10⁻¹². No rejected step entered the saved path.'));
 return block('December course calculation',`${z.note?notes(esc(z.note)):''}
 ${table(['Observation','Value'],[['Solver time',fmt(z.seconds)+' s'],['Saved states',z.frames],['Last coordinate',fmt(z.time)],...(z.steps==null?[]:[['Accepted / rejected steps',z.steps+' / '+z.reject]]),['Largest saved displacement norm',fmt(z.peak)+' at t = '+fmt(z.at)],['Final maximum norm',fmt(z.last)],['Version 0.9 peak',z.prior==null?'No matched reference':fmt(z.prior)]])}
 <p class="fine">Norms are in project units. A norm measured across the whole mesh can differ from a displacement at the point of engineering interest.</p>
 ${z.id==='B051'?notes('<strong>Open difference.</strong> The current and earlier peaks occur at different terminal states. The local subdivision limit was exhausted. See the <a href="#verification">verification record</a>.'):z.match==='True'?'<p>The saved peak and the end coordinate agree with the matched Version 0.9 record within the reporting tolerances.</p>':''}
 ${p?.fields?.length?`<details><summary>Final field summaries (${p.fields.length})</summary>${table(['Mesh','Field','Minimum','Maximum','Nonfinite'],p.fields.map(row=>row.map((v,k)=>k===2||k===3?fmt(Number(v)):esc(v))))}</details>`:''}`)
}
function study(z){
 const id=z.id,p=lab?.studies[id],a=applications[id];
 return `<div class="wrap page"><div class="crumb"><a href="#benchmarks">Benchmarks</a><span>/</span>${id}</div><div class="studyhead"><span class="codeid">${id}</span>${chip(z)}</div><h1 class="study-title">${esc(z.title)}</h1><p class="intro">${esc(z.topic)}</p>
 <div class="twocol study"><aside class="side"><h3>Study materials</h3>${actions(id)}<p class="fine">${book.solved.includes(id)?'Solved with the current member wheel.':book.optin.includes(id)?'The full solve is opt-in. Read the limitations before setting run_full to True.':'The recorded study predates the new wheel. This notebook passed link and syntax checks.'}</p>${p?`<p>${btn(man+'Chapters/'+id+'.html','Archived chapter','book')}</p>`:''}${alt[id]?`<p>Selected study · ${jump(alt[id],get(alt[id]).title)}</p>`:''}
 <a class="minor" href="#installation">Installation guide</a>
 ${p?.mrs?`<p class="fine">Merge requests<br>${p.mrs.split(' ').map(m=>`<a href="https://gitlab.opengeosys.org/pavan0033/ogs-geotechnics/-/merge_requests/${m.slice(1)}">${esc(m)}</a>`).join(' · ')}</p>`:''}</aside>
 <article class="article">
 ${a?`<div class="studyfigure">${stagePlot(id)}</div>`:''}
 ${id==='B076'?worked(id):''}${projectInfo(z)}${id!=='B076'?worked(id):''}${evidence(z)}
 ${block('Continue studying',readingList(a?choices(ids(a[11])).map(get):visible.filter(x=>x.topic===z.topic&&x!==z).slice(0,4)))}</article></div></div>`
}
function verification(){
 const verified=cases.slice(0,154).filter(x=>x.match==='True'),lost=visible.filter(x=>!['Full model','Completed'].includes(x.state));
 return section('Verification','Read the evidence behind each result, including incomplete calculations and differences from the earlier qualification.','Course wheel and historical record')+
 `<div class="wrap page"><div class="metrics">${[[book.solved.length,'Fresh wheel solves'],[book.checked.length,'Notebooks exercised'],[cases.length,'Notebooks checked for links and syntax'],['42','PLAXIS studies']].map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
 <div class="twocol"><aside class="side"><h3>December reference environment</h3><p>Linux x86-64<br>CPython 3.12.16<br>OGSTools 0.8.2<br>OGS Geotechnics 0.10</p>${lab?`<div class="column">${btn(man+'Verification.html','Full report','file')}${btn(man+'Results.html','Results and fields','plot')}${btn(man+'Runs.csv','Calculation ledger','file')}${btn(man+'History.html','Merge history','book')}</div>`:btn('#benchmarks','Calculation records','plot')}</aside>
 <article class="article"><h2>Member wheel checks</h2><p>The member build <code>${book.version}</code> reproduced the analytical Safety result and completed the calculations below. Each solve used a fresh folder. The figures from historical studies retain their original scope.</p>
 <details><summary>Inputs solved with this wheel · ${book.solved.length}</summary>${readingList(book.solved.map(get))}</details>
 <details><summary>Setup or archived checks only · ${book.checked.length-book.solved.length}</summary>${readingList(book.checked.filter(id=>!book.solved.includes(id)).map(get))}</details>
 <p>The numerical review includes open differences for ${jump('B040','the block facing')}, ${jump('B062','Hostun sand')}, ${jump('B051','the reinforced excavation')} and ${jump('B113','rapid drawdown')}. Read the measurement definition before interpreting the error.</p>
 <h2>Earlier qualification · 22 December 2026</h2><p>The historical review predates the new wheel and arc-length study. The 142 completed assignments used 133 distinct project paths. The review checked solver identity, successful completion and newly produced VTK displacement fields. Ten restart exercises also compared final displacements. The assignment status covers its selected input only.</p>
 <p>112 assignments had matching project hashes and earlier Version 0.9 measurements. The comparison used the largest nodal displacement norm across saved frames and the last output coordinate. Thirty completions have no matched comparison.</p>
 ${table(['Measure','Relative tolerance','Absolute tolerance'],[['Peak norm','10⁻⁶','10⁻¹¹'],['End coordinate','10⁻⁸','10⁻¹⁰']])}
 ${notes('<b>Open difference · '+jump('B051')+'</b><br>The reinforced excavation reached 0.220506 at 5.616992 versus 0.286901 at 5.617187 previously. A local material update exhausted the subdivision limit. The calculation exited successfully, but the terminal response remains unresolved.')}
 ${summaryPage()}
 ${block('Unfinished and specialist assignments',`<p>Eight solver cells reached a time limit. Three historical failures were withheld. One input requires a linear solver absent from the course wheel. Open each assignment for its scope.</p>${readingList(lost)}`)}
 ${block('Interpreting strength reduction',`<p>${jump('B134')} reports 1.42662659 as the equilibrated factor and 1.42668839 as the first nonconvergent factor. A narrow numerical interval alone cannot demonstrate a collapse mechanism. In ${jump('B154')} the calculation reached a ceiling of 1.10 without finding an upper failure bound.</p><p>PLAXIS comparisons are retained from the original studies. No new PLAXIS analyses were run for this site.</p>`)}
 </article></div></div>`
}
function manuals(){
 const books=[['Course-Manual.pdf','Course manual','51 pages','Installation, project files and twelve worked applications for the classroom.'],['Handbook.pdf','Complete handbook','646 pages','The teaching chapters plus the full 154 benchmark studies, equations and comparison figures.']];
 return section('Manuals and notebooks','Follow the teaching sequence or use the engineering studies as a reference while you work in JupyterLab.','Course materials')+
 `<div class="wrap page"><div class="manualgrid">${books.map(([pdf,t,size,desc],k)=>`<article><span class="eyebrow">${size}</span><h2>${t}</h2><p>${desc}</p>${lab?btn(man+pdf,'Open PDF','book','primary'):btn(k?'#benchmarks':'#installation',k?'Browse studies':'Begin online','book','primary')}</article>`).join('')}</div>
 ${lab?`<div class="buttons">${btn(man+'index.html','Illustrated chapters') }${btn('#projects','427 project paths','file')}${btn('../Docs/00_Introduction_OGS_OGSTools.pdf','Introduction to OGSTools') }${btn(man+'Guide.html','Workflow guide','terminal')}</div>`:notes('The full PDFs, executable notebooks and source projects belong to the authorised course group. Use your participant folder for these files. The online guides are readable without a solver installation.')}
 <div class="buttons">${btn('#projects','Project and mesh index','file')}${btn('#plaxis','PLAXIS comparisons','plot')}</div><section class="block"><h2>Study sequence</h2><p>Select a topic and open the associated calculations. Start with the MFront column in ${jump('B076')}.</p>
 ${sessions.map(([t,d,refs])=>`<details><summary>${t}</summary><p>${d}</p>${readingList(choices(ids(refs)).map(get))}</details>`).join('')}</section>
 <div class="block"><h2>Using the notebooks</h2><p>Work from the pinned development checkout with the Python environment activated. Open the editable notebook under <code>Tests</code> and keep its project and meshes together. A new run writes its own folder under <code>Runs/</code>. Choose the OGS Geotechnics course kernel.</p>
 ${code('source ../.venv/bin/activate\npython -m jupyterlab '+plan('B076').nb)}<p>Course authors · ${byline}<br>Chair of Soil Mechanics and Foundation Engineering, TU Bergakademie Freiberg</p></div></div>`
}
function closeMenu(){
 $('#menu').setAttribute('aria-expanded','false');$('#menu').innerHTML=icon('menu');nav.classList.remove('open')
}
function render(){
 closeMenu();finder.close();
 const [route,props]=(location.hash.slice(1)||'course').split('?'),[key,sub]=route.split('/'),pars=new URLSearchParams(props);
 const group=key==='study'?'benchmarks':key==='projects'?'manuals':key;
 const views={course:home,installation:()=>installation(sub),features:featurePage,materials:()=>materials(Object.hasOwn(laws,sub)?sub:({hs:'HardeningSoil',ss:'SoftSoil',mc:'MohrCoulombAbboSloan',rankine:'MohrCoulombAbboSloanTension',elastic:'StandardElasticityBrick',hb:'HoekBrownC2',mcc:'ModCamClay_semiExpl'})[sub]),plaxis,benchmarks:catalogue,study:()=>get(sub)?study(get(sub)):catalogue(),verification,manuals,projects};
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
 if(key==='plaxis'&&/^[0-3]$/.test(sub))requestAnimationFrame(()=>document.getElementById('px'+sub)?.scrollIntoView({block:'start'}));
}
function search(){
 finder.innerHTML=`<div class="searchbar">${input('search','Find a topic, material or benchmark…','Search course')}<button aria-label="Close search">${icon('close')}</button></div><div id="matches"></div>`;
 finder.showModal();const q=$('#search');q.focus();
 function update(){
  const s=norm(q.value.trim());
  const a=[...Object.entries(routes).map(([k,t])=>[k,t,'Course']),...Object.entries(laws).map(([k,a])=>['materials/'+k,a.title,'Material',k+' '+a.family+' '+a.question]),...features.map(z=>['features/'+z.id,z.title,z.id,z.task]),...visible.map(z=>['study/'+z.id,z.title,z.id,z])];
  const found=s?a.filter(([k,t,id,x])=>norm(t+' '+id+' '+(typeof x==='string'?x:'')).includes(s)||(typeof x==='object'&&matchCase(x,s))).sort((a,b)=>Number(norm(b[2])===s)-Number(norm(a[2])===s)):[['study/B076','K₀ ground initialisation','B076'],['installation','Linux installation','Guide'],['materials/HardeningSoil','Hardening Soil','Material'],['study/B145','Anchored excavation','B145'],['study/B138','Strip footing','B138']];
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

