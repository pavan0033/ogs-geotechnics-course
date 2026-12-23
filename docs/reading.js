'use strict';
// Delimiters are recognised only in authored lessons. Leave XML, paths and code literal.
const formulas=new Map();
function tex(source,display=false){
 const key=(display?'D':'I')+source;
 if(!formulas.has(key)){
  const html=katex.renderToString(source.trim(),{displayMode:display,output:'htmlAndMathml',trust:false,strict:'error',throwOnError:true});
  formulas.set(key,display?`<div class="math-line"><div class="formula">${html}</div></div>`:html);
 }
 return formulas.get(key);
}
function prose(text){
 return text.split('$$').map((part,i)=>{
  if(i%2)return tex(part,true);
  return part.trim()?'<p>'+part.trim().split('$').map((v,j)=>j%2?tex(v):esc(v)).join('')+'</p>':'';
 }).join('\n');
}
const inputs={
 YoungModulus:['E','Pa','Young’s modulus in uniaxial loading'],
 PoissonRatio:[T`\nu`,'1','Lateral contraction per unit axial extension'],
 UnloadingStiffnessReference:[T`E_{\mathrm{ur}}^{\mathrm{ref}}`,'Pa','Unloading and reloading stiffness at reference pressure'],
 InitialStiffnessReference:[T`E_i^{\mathrm{ref}}`,'Pa','Initial tangent of the primary loading curve at reference pressure'],
 UnloadingPoissonRatio:[T`\nu_{\mathrm{ur}}`,'1','Poisson ratio on elastic unloading and reloading'],
 PressureExponent:['m','1','Stress dependence of stiffness'],
 FailureRatio:['R_f','1','Failure stress divided by the hyperbolic asymptote'],
 ReferencePressure:[T`p_{\mathrm{ref}}`,'Pa','Pressure at which the reference stiffnesses apply'],
 NormallyConsolidatedK0:[T`K_0^{\mathrm{NC}}`,'1','At-rest lateral stress ratio for normally consolidated soil'],
 BulkModulusRatio:['R_K','1','Ratio controlling cap hardening'],
 MinimumElasticPressure:[T`p_{\min}`,'Pa','Lower pressure bound for the stiffness law'],
 OCR:[T`\mathrm{OCR}`,'1','Overconsolidation ratio for initialisation'],
 CompressionIndex:[T`\lambda^*`,'1','Modified compression index on virgin loading'],
 SwellingIndex:[T`\kappa^*`,'1','Modified swelling index on unloading'],
 Cohesion:['c','Pa','Cohesion intercept of the shear envelope'],
 FrictionAngle:[T`\varphi`,'°','Friction angle governing shear resistance'],
 DilatancyAngle:[T`\psi`,'°','Dilatancy angle governing plastic volume change'],
 TransitionAngle:[T`\theta_T`,'°','Lode angle at the transition to the rounded sector'],
 TensionCutOffParameter:['a','Pa','Stress scale for apex smoothing'],
 TensileStrength:['f_t','Pa','Principal tension limit'],
 FrictionParameter:[T`\alpha_y`,'1','Pressure sensitivity of the yield function'],
 DilatancyParameter:[T`\alpha_g`,'1','Pressure sensitivity of the plastic potential'],
 PlaneCohesion:['c_w','Pa','Cohesion on the plane of weakness'],
 PlaneFrictionAngle:[T`\varphi_w`,'°','Friction on the plane of weakness'],
 PlaneDilatancyAngle:[T`\psi_w`,'°','Dilatancy on the plane of weakness'],
 Normals:[T`\mathbf n`,'1','Orientation of each plane of weakness'],
 NormalFactor:['k_n','1','Normal stress scaling'],
 ShearFactor:['k_s','1','Shear stress scaling'],
 CriticalStateLineSlope:['M','1','Slope of the critical-state line'],
 SwellingLineSlope:[T`\kappa`,'1','Swelling slope in logarithmic pressure space'],
 VirginConsolidationLineSlope:[T`\lambda`,'1','Virgin compression slope in logarithmic pressure space'],
 InitialVolumeRatio:['v_0','1','Initial specific volume'],
 CharacteristicPreConsolidationPressure:[T`p_{c,\mathrm{char}}`,'Pa','Characteristic preconsolidation pressure'],
 'Initial CapPressure':['-p_{c,0}','Pa','Signed initial cap pressure'],
 'Initial PreconsolidationPressure':['p_{c,0}','Pa','Initial preconsolidation pressure'],
 ThermalExpansion:[T`\alpha`,'1/K','Linear coefficient of thermal expansion'],
 BiotCoefficient:[T`\alpha_B`,'1','Biot coefficient for pressure coupling'],
 BishopsExponent:['m','1','Saturation exponent in the Bishop weighting'],
 BubblePressure:['p_b','Pa','Air entry pressure scale'],
 UpperSaturationLimit:[T`S_{\max}`,'1','Upper saturation bound'],
 LowerSaturationLimit:[T`S_{\min}`,'1','Lower saturation bound'],
 ResidualLiquidSaturation:['S_{L,r}','1','Residual liquid saturation'],
 ResidualGasSaturation:['S_{G,r}','1','Residual gas saturation'],
 KelvinShearModulus:['G_K','Pa','Kelvin spring shear modulus'],
 KelvinViscosity:[T`\eta_K`,'Pa·s','Viscosity of the Kelvin element'],
 MaxwellViscosity:[T`\eta_M`,'Pa·s','Viscosity of the Maxwell element'],
 ReferenceStress:[T`\sigma_0`,'Pa','Reference stress for the creep law'],
 SaltGrainSize:['d','m','Characteristic grain size'],
 PowerLawExponent:['n','1','Stress exponent in the power law'],
 HardeningExponent:[T`m_{\mathrm{up}}`,'1','Transient creep hardening exponent'],
 PrimaryPowerLawExponent:['n_p','1','Stress exponent in primary creep'],
 InitialJ2:[T`\rho`,'Pa','Stress scale used in the regularisation of the second invariant'],
 J2TOL:[T`\delta_{\mathrm{tol}}`,'Pa','Stress tolerance for regularising the second invariant']
};
for(const surface of ['F','G']){
 const label=surface==='F'?'yield function':'plastic potential';
 for(const [name,sym,unit,meaning] of [['UniaxialCompressiveStrength',T`\sigma_{\mathrm{ci}}`,'Pa','Intact compressive strength'],['CurveFittingParameter','m_b','1','Rock mass parameter'],['EstimatedParameter','s','1','Rock mass constant'],['Exponent','a','1','Envelope exponent']]){
  inputs[name+surface]=[sym+'^{'+surface+'}',unit,meaning+' for the '+label];
 }
}
function parameter(k,n){
 const alias={poissons_ratio:'PoissonRatio',youngs_modulus:'YoungModulus',Em:'YoungModulus',nu:'PoissonRatio','Initial VolumeRatio':'InitialVolumeRatio','Initial PreConsolidationPressure':'Initial PreconsolidationPressure'};
 if(n==='CapShape')return [k==='SoftSoil'?'M':T`\alpha`,'1','Shape of the compression cap'];
 if(k==='DruckerPrager'&&n==='Cohesion')return ['K','Pa','Shear intercept in invariant space'];
 return inputs[alias[n]||n]||['','—',n.replace(/([a-z])([A-Z])/g,'$1 $2').replaceAll('_',' ')];
}
function numeric(value){
 const m=String(value).match(/^([+-]?\d+(?:\.\d+)?)[eE]([+-]?\d+)$/);
 return m?`<span title="${esc(value)}">${tex(m[1]+T`\times 10^{${Number(m[2])}}`)}</span>`:esc(value);
}
function fieldName(n){return esc(n).replace(/([a-z])([A-Z])/g,'$1<wbr>$2')}
function propertyTable(k,props){
 return '<div class="symbols">'+table(['Symbol','Property or state','Input','SI guide'],props.map(([n,v])=>{
  const [sym,u]=parameter(k,n);
  return [sym?tex(sym):'—',`<code>${fieldName(n)}</code>`,numeric(v),esc(u)];
 }))+'</div>';
}
function materialInputs(k){
 const ortho=/Ortho|Aniso/.test(k);
 const brick=/^(MohrCoulomb|DruckerPrager|HoekBrown|StandardElasticity|Lubby2|GuentherSalzer|PowerLawLinearCreep|WeakPlaneModel$|ModCamClay_semiExpl_constE)/.test(k);
 const names=[...new Set([...(brick&&!ortho?['YoungModulus','PoissonRatio']:[]),...book.parameters[k]])];
 const directional=ortho?prose(T`In the local material axes supply the directional elastic constants $E_i$, $\nu_{ij}$ and $G_{ij}$ required by the orthotropic elasticity interface.`):'';
 const fixed=k==='GuentherSalzerDilatancy_semi_expl'?'<p>The Asse calibration in this implementation uses MPa and days. Check the fixed coefficients in the source before applying a different unit system.</p>':'';
 const rows=names.map(n=>{
  const [sym,unit,definition]=parameter(k,n);
  return [sym?tex(sym):'—',`<code>${fieldName(n)}</code>`,esc(definition),esc(unit)];
 });
 return directional+fixed+(rows.length?'<div class="symbols">'+table(['Symbol','Input name','Meaning','SI guide'],rows)+'</div>':'')+
 '<p class="fine">Use a consistent unit system throughout the project. A dash indicates a model-specific entry. Check the MFront interface for defaults, external states and units.</p>';
}
function navigation(title,groups,active,root){
 return `<div role="navigation" class="chapter-nav" aria-label="${esc(title)}">
 <a class="chapter-root" href="#${root}">${esc(title)}</a>
 ${groups.map(([name,items])=>`<details ${items.some(([id])=>id===active)?'open':''}>
 <summary>${esc(name)}</summary>${items.map(([id,label])=>`<a href="#${root}/${id}" ${id===active?'aria-current="page"':''}>${esc(label)}</a>`).join('')}</details>`).join('')}</div>`;
}
function materialPage(k){
 const model=laws[k], ids=Object.keys(laws);
 const assigned=id=>visible.filter(z=>plan(z.id).materials.some(m=>m[1]===id));
 const groups=[...new Set(ids.map(id=>laws[id].family))].map(f=>[f,ids.filter(id=>laws[id].family===f).map(id=>[id,laws[id].title])]);
 const side=navigation('Material library',groups,k,'materials');
 const shell=body=>`<div class="wrap page twocol reference"><aside class="side">${side}</aside><article class="article">${body}</article></div>`;
 if(!model)return shell(`<p class="eyebrow">MFront · ${ids.length} behaviours</p>
 <h1>Material library</h1><p class="intro">Choose a material by its deformation mechanism. Follow the stress path from the equations to the inputs in an OGS project.</p>
 <p>The library covers several OGS processes. Check process support before using a model with the small-deformation course wheel.</p>
 ${groups.map(([family,items])=>block(family,items.map(([id,title])=>{
  const count=assigned(id).length;
  return `<div class="model-entry"><a href="#materials/${id}">${esc(title)}</a><small>${count?count+' '+(count===1?'study':'studies'):'Source guide'}</small><p>${esc(laws[id].question)}</p></div>`;
 }).join(''))).join('')}`);
 const studies=assigned(k);
 const reversible=['Elastic reference','Coupled response','Finite strain'].includes(model.family);
 const viscous=model.family==='Time dependence'&&k!=='BDT';
 const headings=reversible?['Elastic domain',model.family==='Finite strain'?'Strain energy':'Constitutive assumption','Stress update','Reversibility']:
 viscous?['Creep regime','Driving stress','Strain rate','State variables']:['Yield function','Plastic potential','Flow rule','Hardening and history'];
 const notation=`<details class="notation"><summary>Stress convention and symbols</summary>
 ${prose(T`The OGS stress tensor $\boldsymbol{\sigma}$ is positive in tension. Soil pressure $p$ and compressive principal magnitudes are positive in compression. For drained skeleton laws use effective stress.
 $$\begin{aligned}
 I_1&=\operatorname{tr}\boldsymbol{\sigma}, & p&=-I_1/3,\\
 \mathbf s&=\boldsymbol{\sigma}+p\mathbf I, & J_2&=\tfrac12\mathbf s:\mathbf s.
 \end{aligned}$$
 Unless otherwise defined, $q=\sqrt{3J_2}$. The identity tensor is $\mathbf I$ and the colon denotes double contraction.`)}</details>`;
 const worked=studies.length?`<details><summary>Inspect ${studies[0].id} material values</summary>${mats(plan(studies[0].id))}</details>${readingList(studies)}`:
 notes('No dedicated solver exercise is assigned to this variant. Check process compatibility and state variables before using it.');
 return shell(`<div class="crumb"><a href="#materials">Materials</a><span>/</span>${esc(model.family)}</div>
 <h1>${esc(model.title)}</h1><p class="intro">${esc(model.question)}</p>
 <div class="source-row">${icon('file')} ${modelLink(k)} <small>GitLab · members</small></div>
 ${k==='NeoHooke'?'':notation}
 ${[model.yieldLaw,model.potential,model.flow,model.evolution].map((s,i)=>block(headings[i],prose(s))).join('')}
 ${block('Material parameters',materialInputs(k))}
 ${block('Engineering check',prose(model.lab))}
 ${block('Worked examples',worked)}`);
}

let readingEvents;
function readingView(key,sub,pars){
 readingEvents?.abort();
 readingEvents=new AbortController();
 const signal=readingEvents.signal;
 main.dataset.view=key;
 if(key==='features'){
  const groups=[['Project definition',0,10],['Constitutive models',10,15],['Solvers and fields',15,19],['Ground and construction',19,25],['Structures and contact',25,30],['Boundaries and execution',30,35]];
  $('.side',main).insertAdjacentHTML('beforeend',navigation('Feature guide',groups.map(([label,i,j])=>[label,features.slice(i,j).map(f=>[f.id,f.title])]),sub,'features'));
 }
 const layout=$('.twocol',main);
 if(!layout)return;
 const article=$(':scope > .article',layout),side=$(':scope > .side',layout);
 if(!side)return;
 if(article){
  layout.classList.add('reader');
  if(key==='study'){
   article.prepend(...$$(':scope > :is(.crumb,.studyhead,h1,.intro)',layout.parentElement));
   const z=get(sub);
   side.insertAdjacentHTML('beforeend',`<p><a href="#benchmarks?topic=${encodeURIComponent(z.topic)}">More in ${esc(z.topic)}</a></p>`);
  }
  if(key==='plaxis'||key==='installation'){
   const heading=$('.heading',main);
   article.prepend(...heading.children);heading.remove();
  }
 }
 const mobile=matchMedia('(max-width: 860px)');
 const wrapPanel=(node,label,query=mobile)=>{
  const panel=document.createElement('details');
  panel.className='page-panel '+node.className;
  panel.innerHTML=`<summary>${esc(label)}</summary>`;
  node.className='panel-content';
  node.replaceWith(panel);panel.append(node);
  const sync=()=>{panel.open=!query.matches};
  query.addEventListener('change',sync,{signal});sync();
  const current=$('[aria-current="page"]',panel);
  if(current&&panel.open&&current.getBoundingClientRect().bottom>innerHeight-30) panel.scrollTop=current.offsetTop-panel.clientHeight/2;
  return panel;
 };
 if(key==='features'){
  wrapPanel($('.chapter-nav',side),'Browse features');
  return;
 }
 const names={installation:'Installation options',materials:'Browse materials',study:'Study files and notebook',plaxis:'Comparison groups',verification:'Reference environment'};
 wrapPanel(side,names[key]||'Navigation');
 if(!article)return;
 const headings=$$('h2,h3',article).filter(h=>!h.closest('details,.comparison,.lecture,.resource,.studyfigure') && h.textContent.trim());
 if(!headings.length)return;
 const toc=document.createElement('div');toc.setAttribute('role','navigation');
 toc.className='outline';toc.setAttribute('aria-label','On this page');
 const prefix='#'+location.hash.slice(1).split('?')[0]+'?section=';
 const seen=new Set();
 const links=headings.map((h,i)=>{
  const name=h.textContent.trim().replace(/^0\d\s*/,'');
  let id=norm(name).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section';
  if(seen.has(id))id+='-'+i;
  seen.add(id);
  h.id='read-'+id;h.tabIndex=-1;
  const url=prefix+id;
  const a=document.createElement('a');a.textContent=name;a.href=url;
  if(h.tagName==='H3')a.className='nested';
  toc.append(a);
  const link=document.createElement('a');link.className='permalink';link.href=url;
  link.setAttribute('aria-label','Link to '+name);link.textContent='¶';h.append(link);
  return a;
 });
 layout.append(toc);
 const panel=wrapPanel(toc,'On this page',matchMedia('(max-width: 1110px)'));
 const focusSection=id=>{
  const h=headings.find(el=>el.id==='read-'+id);
  if(!h)return;
  if(innerWidth<=1110)panel.open=false;
  h.focus({preventScroll:true});h.scrollIntoView({block:'start'});
 };
 layout.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||!a.hash.startsWith(prefix)||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0)return;
  e.preventDefault();e.stopPropagation();
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  focusSection(a.hash.slice(prefix.length));
 },{signal});
 let last=-1,waiting=false;
 function highlight(){
  waiting=false;if(signal.aborted)return;
  const top=nav.getBoundingClientRect().bottom+48;
  let active=0;
  headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<=top)active=i});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=headings.length-1;
  if(active===last)return;
  links[last]?.removeAttribute('aria-current');
  const a=links[active];a.setAttribute('aria-current','location');last=active;
  if(innerWidth>1110&&panel.open){
   const b=a.getBoundingClientRect(),box=panel.getBoundingClientRect();
   if(b.top<box.top||b.bottom>box.bottom)panel.scrollTop+=b.top-box.top-box.height/2;
  }
 }
 const schedule=()=>{if(!waiting){waiting=true;requestAnimationFrame(highlight)}};
 addEventListener('scroll',schedule,{passive:true,signal});
 addEventListener('resize',schedule,{signal});
 schedule();
 if(pars.has('section'))document.fonts.ready.then(()=>requestAnimationFrame(()=>{
  if(!signal.aborted)focusSection(pars.get('section'));
 }));
}
function strengthLimit(){
 return prose(T`For uniform compression $p$ and applied shear $\tau$, reduce $c$ and $\tan\varphi$ by the same factor $F$. Tangency of the Mohr circle with the reduced envelope gives
 $$F=\sqrt{\left(\frac{p\tan\varphi+c}{\tau}\right)^2-\tan^2\varphi}.$$
 With $p=100\,\mathrm{kPa}$, $\tau=70\,\mathrm{kPa}$, $c=50\,\mathrm{kPa}$ and $\varphi=30^\circ$, the analytical limit is $F\approx1.42667751$.`);
}
function arcConstraint(){
 return prose(T`Initialise at zero traction. Increase confinement to $100\,\mathrm{kPa}$ and shear to $70\,\mathrm{kPa}$. Save the working checkpoint. During Safety the strength factor $F$ becomes an additional unknown alongside displacement.
 $$\Delta\mathbf u^\mathsf T\mathbf W\,\Delta\mathbf u+w_F(\Delta F)^2=(\Delta s)^2.$$
 The matrix $\mathbf W$ weights the displacement increments. Set $w_F=0$ for displacement control. The spherical option includes the factor increment in the arc length $\Delta s$. This plane-strain example uses $\psi=10^\circ$.`)+strengthLimit();
}
function columnEquation(){
 return prose(T`Take a dry column of height $H=10\,\mathrm m$ with lateral deformation restrained. Young’s modulus $E=30\,\mathrm{MPa}$ and Poisson’s ratio $\nu=1/3$ give the constrained modulus
 $$M=\frac{E(1-\nu)}{(1+\nu)(1-2\nu)}=45\,\mathrm{MPa}.$$
 Under a reversible surcharge $q=10\,\mathrm{kPa}$ the downward settlement is
 $$s=\frac{qH}{M}\approx 2.22222\,\mathrm{mm}.$$
 The initial base stresses are $\sigma_{yy}=-180\,\mathrm{kPa}$ and $\sigma_{xx}=-90\,\mathrm{kPa}$. Change the surcharge to see the analytical settlement.`);
}
function stationEquation(){
 return prose(T`At station $i$, use the same component, sign, units and reference stage for each result. A positive signed difference means the OGS value is larger in that convention.
 $$\begin{aligned}
 d_i&=u_i^{\mathrm{OGS}}-u_i^{\mathrm{PLAXIS}},\\[3pt]
 \mathrm{MAE}&=\frac{1}{N}\sum_{i=1}^{N}|d_i|.
 \end{aligned}$$
 The mean absolute error summarises $N$ paired observations. Inspect the signed profile to locate any systematic offset.`);
}
function peakEquation(){
 return prose(T`For node $i$ and saved frame $t$, form the Euclidean length of the displacement vector. Take the maximum over nodes and then over saved frames.
 $$\begin{aligned}
 U(t)&=\max_i\lVert\mathbf u_i(t)\rVert_2,\\
 U_{\mathrm{peak}}&=\max_t U(t).
 \end{aligned}$$
 The final maximum is $U(t_{\mathrm{end}})$. A local settlement or wall deflection needs a specific component and observation point.`);
}

function applicationEquation(id){
 const worked={
  B113:T`Take water unit weight $\gamma_w=9.81\,\mathrm{kN/m^3}$. For a face point that stays submerged, the signed water pressure change is
  $$\Delta p_w=\gamma_w\,(5-25)\,\mathrm m=-196.2\,\mathrm{kPa}.$$
  Use the wet hold as the displacement datum, $\Delta\mathbf u=\mathbf u_{\mathrm{low}}-\mathbf u_{\mathrm{wet}}$.`,
  B145:T`For lower jacking, subtract the second-cut maximum from the new displacement maximum.
  $$\Delta U_{\max}=(38.823-39.104)\,\mathrm{mm}.$$
  The controlling node can change between phases. A fixed wall station gives a different measurement.`,
  B138:T`With upward displacement positive, settlement $s$ and mean pressure $\bar q$ follow from the same seven nodes. Use vertical forces per unit out-of-plane length.
  $$\begin{aligned}
  s&=-\frac{1}{7}\sum_{i=1}^7 u_{y,i},\\
  \bar q&=\frac{-\sum_{i=1}^7 F_{y,i}}{0.5\,\mathrm m}.
  \end{aligned}$$`,
  B128:T`Let $t_f$ denote the end of fill. For each cut $k$, evaluate the displacement change at each retained node before comparing magnitudes.
  $$U_k=\max_i\lVert\mathbf u_i(t_k)-\mathbf u_i(t_f)\rVert_2.$$`,
  B109:T`Choose the unit normal $\mathbf n$ pointing from side A to side B. Project the displacement jump onto that same normal for each code.
  $$\Delta g_n=(\mathbf u_B-\mathbf u_A)\cdot\mathbf n.$$
  Positive $\Delta g_n$ denotes an increase in separation relative to the reference configuration.`,
  B065:T`Write the total released excavation force as $\mathbf R$. Partition it into increments before and after support installation.
  $$\begin{aligned}
  \Delta\mathbf R_1&=0.60\,\mathbf R,\\
  \Delta\mathbf R_2&=0.40\,\mathbf R.
  \end{aligned}$$
  To assess the movement after support installation, subtract the displacement at the end of the first release.`
 };
 return worked[id]?prose(worked[id]):'';
}
function crestEquation(){
 return prose(T`Use the crest node at $(2.5,30)\,\mathrm m$. Subtract the hold displacement before taking the length of the vector.
 $$r(t)=\lVert\mathbf u(t)-\mathbf u_{\mathrm{hold}}\rVert_2.$$
 Compare the strength factors at similar $r$. A step number alone does not identify a common deformation state.`);
}
