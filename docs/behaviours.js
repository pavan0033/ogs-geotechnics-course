'use strict';
// Formulae are authored as TeX. Only the course renderer interprets the delimiters.
const laws = {};
const T = String.raw;
function behaviour(key,title,family,question,yieldLaw,potential,flow,evolution,lab) {
  laws[key]={title,family,question,yieldLaw,potential,flow,evolution,lab};
}

const capq=T`Take $P_1\ge P_2\ge P_3$ as the compression-positive principal stress magnitudes. The mean pressure and the deviatoric measure used for the cap are
$$\begin{aligned}
 p&=\frac{P_1+P_2+P_3}{3},\\[4pt]
 \widetilde q&=P_1-P_2+\frac{3+\sin\varphi}{3-\sin\varphi}(P_2-P_3).
\end{aligned}$$`;
behaviour('HardeningSoil','Hardening Soil','Advanced soils','Why do excavation and reloading follow different stiffness paths?',
capq+T`
The cap limits compression. Its size is controlled by the preconsolidation pressure $p_c$ and its shape by $\alpha$.
$$F_c=p^2+\left(\frac{\widetilde q}{\alpha}\right)^2-p_c^2\le 0.$$
On the ordered shear branch set $q=P_1-P_3$. The asymptotic strength $q_a$ depends on confinement, whereas the plastic shear history $\gamma^p$ determines when primary loading resumes.
$$\begin{aligned}
 q_a&=\frac{2(P_3\sin\varphi+c\cos\varphi)}{(1-\sin\varphi)R_f},\\[4pt]
 F_s&=\frac{2q_a q}{E_i(q_a-q)}-\frac{2q}{E_{\mathrm{ur}}}-\gamma^p .
\end{aligned}$$
This form applies before the asymptote. The code multiplies the residual by $q_a-q$. Mohr–Coulomb strength and three Rankine limits bound the response.`,
T`The cap has associated flow, $G_c=F_c$. On the shear branch the mobilised friction angle governs dilation. Above the mobilisation threshold the positive part of Rowe’s relation gives
$$\sin\psi_{\mathrm{mob}}=\left\langle \frac{\sin\varphi_{\mathrm{mob}}-\sin\varphi_{\mathrm{cv}}}{1-\sin\varphi_{\mathrm{mob}}\sin\varphi_{\mathrm{cv}}}\right\rangle_+.$$
Here $\langle x\rangle_+=\max(0,x)$ and $\varphi_{\mathrm{cv}}$ is the constant-volume friction angle. The limiting shear branch uses peak dilation. The tensile flow is principal.`,
T`The solver combines one cap multiplier, six shear-hardening branches, six limiting shear branches and three tension branches. Only active mechanisms contribute to the plastic strain increment.
$$\Delta\boldsymbol{\varepsilon}^{p}=\sum_{i\in\mathcal A}\Delta\lambda_i\,\mathbf m_i,\qquad \Delta\lambda_i\ge0.$$
The directions $\mathbf m_i$ depend on the active mechanisms. Elastic unloading uses $E_{\mathrm{ur}}$ and $\nu_{\mathrm{ur}}$.`,
T`The shear history $\gamma^p$ accumulates the shear and limiting shear multipliers. For $b=c\cot\varphi$ and bulk modulus ratio $R_K$, the cap hardening modulus scales the compressive increment of cap plastic volume.
$$H_c=\frac{E_{\mathrm{ur}}^{\mathrm{ref}}}{3(1-2\nu_{\mathrm{ur}})(R_K-1)}
\left(\frac{p_c+b}{p_{\mathrm{ref}}+b}\right)^m.$$
The overconsolidation ratio and $K_0$ set the initial cap. The stored CapPressure has the opposite sign to the positive magnitude $p_c$.`,
T`Run drained compression at several confinements before simulating a wall. Read InitialStiffnessReference as $E_i^{\mathrm{ref}}$. Identify $E_{\mathrm{ur}}$ from unloading, then fit $m$ and the compression cap separately. Inspect CapPressure and PlasticShearStrain after every cut. A frozen Safety calculation holds its working history.`);

behaviour('SoftSoil','Soft Soil','Advanced soils','How does a compressible soil remember its largest past load?',
capq+T`
For a frictional material let $b=c\cot\varphi$. The compression cap depends on $p_c$ and the shape parameter $M$.
$$F_c=(p-p_c)(p+b)+\left(\frac{\widetilde q}{M}\right)^2\le0.$$
Frictional and tensile limits also constrain the stress state.`,
T`The cap is associated, so $G_c=F_c$. The shear flow uses the dilation angle $\psi$. Each active tensile plane follows its principal direction.`,
T`The pressure and deviatoric components of the cap normal are
$$\frac{\partial G_c}{\partial p}=2p+b-p_c,\qquad
\frac{\partial G_c}{\partial\widetilde q}=\frac{2\widetilde q}{M^2}.$$
The elastic bulk stiffness scales with $\left[\max(p,p_{\min})+b\right]/\kappa^*$.`,
T`For extension-positive plastic volume, the update outside a frozen phase is
$$p_{c,n+1}=p_{c,n}\exp\left(-\frac{\Delta\varepsilon_v^p}{\lambda^*-\kappa^*}\right).$$
Compression makes $\Delta\varepsilon_v^p$ negative and increases $p_c$. The modified compression and swelling indices are normalised slopes.`,
T`Check $\lambda^*>\kappa^*$ and initialise PreconsolidationPressure in stress units. Plot volume change against log pressure, unload and identify the recompression slope. Separate the cap evolution from the frozen Safety interval.`);

const mcSurface=T`The rounded surface separates elastic states from shear failure. With cohesion $c$, friction angle $\varphi$ and apex smoothing stress $a$,
$$\begin{aligned}
 F={}&\frac{I_1}{3}\sin\varphi-c\cos\varphi\\[3pt]
 &+\sqrt{J_2 K_\varphi^2+a^2\sin^2\varphi}\le0.
\end{aligned}$$
In the central Lode sector the shape function is
$$K_\varphi(\theta)=\cos\theta-\frac{\sin\varphi}{\sqrt3}\sin\theta.$$
Across the transition angle, a quadratic in $\sin(3\theta)$ joins the rounded sectors with continuous first and second derivatives.`;
const mcFlow=T`Use the dilation angle $\psi$ in the pressure and Lode terms of the potential $G$. For nonzero angles the adjusted apex parameter is
$$a_G=a+c\left(\cot\psi-\cot\varphi\right).$$
The implementation treats zero angles separately. Only the gradient of $G$ enters the strain increment.`;
const mcRule=T`For an active shear mechanism the plastic strain increment follows the potential gradient.
$$\begin{gathered}
\Delta\boldsymbol{\varepsilon}^p=\Delta\lambda\frac{\partial G}{\partial\boldsymbol{\sigma}},\\[4pt]
\Delta\lambda\ge0,\quad F\le0,\quad\Delta\lambda F=0.
\end{gathered}$$
Changing $\psi$ changes the volume response in shear while leaving the specified friction envelope unchanged.`;
const perfect='The material is perfectly plastic at fixed properties. Accumulated strain records the path. Prescribed changes of strength during Safety belong to the process.';
const mcTest='Consolidate first. Load a drained sample at constant lateral stress, unload and reload. Check the first irreversible strain, volume change and elastic unloading slope. Keep the smoothing and tensile parameters separate.';
behaviour('MohrCoulombAbboSloan','Mohr–Coulomb','Soil plasticity','How does confinement raise the shear resistance?',mcSurface,mcFlow,mcRule,perfect,mcTest);
behaviour('MohrCoulombAbboSloanTension','Mohr–Coulomb with Rankine cut-off','Soil plasticity','When does a free face reach its tensile limit?',
mcSurface+T`
Each principal direction has an additional limit. The tensile strength $f_t$ is positive in tension and independent of $a$.
$$F_i^t=\sigma_i-f_t\le0,\qquad i=1,2,3.$$`,
mcFlow+T` Each Rankine surface has its own associated potential $G_i^t=F_i^t$.`,
mcRule+T` Add $\Delta\lambda_i^t\,\mathbf n_i\otimes\mathbf n_i$ for each active tensile plane. The return accounts for intersections and the tensile apex.`,
perfect+' Inspect tensile plastic strain as well as equivalent plastic strain.',
T`Release a vertical cut incrementally. Locate the first tensile point and compare the maximum tensile principal stress with $f_t$. Repeat with the same mesh and a different $f_t$ before attributing opening to shear.`);
behaviour('MohrCoulombAbboSloanAniso','Mohr–Coulomb with stress scaling','Soil plasticity','Does rotating the material change the strength?',
T`Form the scaled stress $\boldsymbol{\sigma}^*=\mathsf H\boldsymbol{\sigma}$ with the Hill mapping in the material axes. Evaluate the invariants below using $\boldsymbol{\sigma}^*$. `+mcSurface,
mcFlow+' Evaluate the potential in the scaled coordinates.',mcRule+' Transform the directional derivatives consistently with the stress mapping.',perfect,
'Rotate the specimen relative to the material axes. Keep normal stress and mesh density fixed. Recover the isotropic response when the scaling reduces to the identity.');
behaviour('MohrCoulombAbboSloanOrtho','Mohr–Coulomb with orthotropic elasticity','Soil plasticity','How does directional stiffness change the stress path?',mcSurface,mcFlow,mcRule+' The elastic predictor and return use the orthotropic stiffness tensor.',perfect,'Compare two orientations under prescribed strain and under prescribed stress. Distinguish the effect of directional elastic compliance from the yield criterion.');
const jointF=T`Resolve the traction on the plane with unit normal $\mathbf n$. The normal stress $\sigma_n$ is negative under compression.
$$\begin{gathered}
\mathbf t=\boldsymbol{\sigma}\mathbf n,\qquad \sigma_n=\mathbf n\cdot\mathbf t,\\[3pt]
\boldsymbol{\tau}=\mathbf t-\sigma_n\mathbf n.
\end{gathered}$$
The Coulomb surface on the plane has no separate opening cap.
$$F_w=\lVert\boldsymbol{\tau}\rVert+\sigma_n\tan\varphi_w-c_w.$$`;
const jointG=T`Dilation $\psi_w$ governs the normal component of slip independently of the friction angle $\varphi_w$.
$$G_w=\lVert\boldsymbol{\tau}\rVert+\sigma_n\tan\psi_w.$$`;
const jointTest=T`Check that the normal is in material coordinates. Resolve the traction, increase shear at fixed normal compression and compare slip onset with $c_w+|\sigma_n|\tan\varphi_w$. Repeat with $\psi_w=0$ to isolate dilation.`;
for(const ortho of [false,true]){
 behaviour('MohrCoulombAbboSloanUBI'+(ortho?'Ortho':''),'Ubiquitous joint · '+(ortho?'orthotropic':'isotropic')+' elasticity','Rock and joints','Does the rock matrix yield before a weak plane slips?',jointF+' The matrix has a second surface. '+mcSurface,jointG+' For the matrix, '+mcFlow, 'Use independent nonnegative multipliers for matrix and plane. The local $x$ direction is the plane normal. The elastic trial uses '+(ortho?'direction-dependent':'isotropic')+' moduli.',perfect,jointTest);
}
for(const direct of [false,true]){
 behaviour('WeakPlaneModel'+(direct?'_nonIter':''),'Weak plane · '+(direct?'direct update':'iterative return'),'Rock and joints','At what normal stress does the plane start to slip?',jointF,jointG,direct?'The explicit correction uses the trial overstress divided by the yield normal contracted with the elastic stiffness and plastic direction. Check the corrected stress after each increment.':'The implicit update enforces the weak-plane residual with a viscous regularising term in the multiplier equation. Plastic strain follows the potential gradient.', 'Strength parameters remain fixed. The regularisation controls the constitutive correction and supplies no independent hardening surface.',jointTest);
}
behaviour('DruckerPrager','Drucker–Prager','Soil plasticity','What changes when the deviatoric section is circular?',
T`The friction parameter $\alpha_y$ is dimensionless. Cohesion supplies the stress intercept $K$.
$$F=\alpha_y I_1+\sqrt{J_2}-K.$$`,
T`Specify the dilatancy parameter $\alpha_g$ independently.
$$G=\alpha_g I_1+\sqrt{J_2}.$$`,
T`Away from the apex the plastic strain increment is
$$\Delta\boldsymbol{\varepsilon}^p=\Delta\lambda\left(\alpha_g\mathbf I+\frac{\mathbf s}{2\sqrt{J_2}}\right).$$
Choosing $\alpha_g=\alpha_y$ gives associated flow.`,perfect,
T`Plot the yield point in $p$–$q$ space. Repeat compression and extension at the same $p$. To compare with Mohr–Coulomb, state which meridian you used to match the parameters.`);
behaviour('HoekBrownC2','Hoek–Brown','Rock and joints','How does the strength of the rock depend on confinement?',
T`On the compressive meridian, use compression-positive principal magnitudes $P_1$ and $P_3$. The envelope is
$$P_1-P_3=\sigma_{\mathrm{ci}}\left(m_b\frac{P_3}{\sigma_{\mathrm{ci}}}+s\right)^a.$$
The general residual uses the tension-positive stress invariant $I_1$. Its Lode function $K_\theta$ has a smooth continuation at the transition angle.
$$\begin{aligned}
F={}&\left(2\sqrt{J_2}\cos\theta\right)^{1/a}-s\,\sigma_{\mathrm{ci}}^{1/a}\\
&+m_b\,\sigma_{\mathrm{ci}}^{1/a-1}\left(\frac{I_1}{3}+\sqrt{J_2}\,K_\theta\right).
\end{aligned}$$`,
T`Use the separate $G$ parameters for compressive strength, curve fitting, exponent and estimated parameter. They define the potential independently of the $F$ parameters.`,
T`Plastic strain follows the gradient of the smoothed potential. Differences between $F$ and $G$ allow non-associated volumetric response.`,perfect,
'Confine a circular opening, then reduce the inner pressure. Subtract the displacement at confinement. Compare the radial profile, residual pressure and plastic radius at matched stations.');

const clay={
 '':['pressure-dependent elasticity',T`At the start of the update the bulk modulus is $K=v_0\max(p,p_{c,\mathrm{char}})/\kappa$.`,T`The normalised pressure residual is implicit in $p_{c,n+1}-p_{c,\min}$.`],
 '_absP':['integrated pressure','The pressure-dependent hydrostatic law is integrated with the volumetric strain. Stay on the admissible compressive branch.',T`The integrated pressure update is
$$\frac{p_{c,n+1}-p_{c,\min}}{p_{c,n}-p_{c,\min}}=\exp\left(-\frac{v_0\,\Delta\varepsilon_v^p}{\lambda-\kappa}\right).$$`],
 '_constE':['constant elastic modulus','Young’s modulus is fixed. The mean pressure includes the ambient offset.',T`The implicit pressure update uses $p_{c,n+1}-p_{c,\min}$ in the hardening term.`],
 '_coupled':['coupled THM','The interface exchanges total stress. Evaluate yielding on effective stress and account for thermal strain, saturation weighting and directional swelling.','The implicit preconsolidation correction follows plastic volume after the effective-stress update.']
};
for(const [suffix,parts] of Object.entries(clay)){
 behaviour('ModCamClay_semiExpl'+suffix,'Modified Cam Clay · '+parts[0],'Critical state','Will this stress path compact or dilate?',
 T`Take $p$ positive in compression and use the equivalent stress $q=\sqrt{3J_2}$. The cap is an ellipse.
 $$F=q^2+M^2 p(p-p_c)\le 0.$$
 At $p=p_c/2$ the stress path can reach the critical-state line $q=Mp$. `+parts[1],
 T`Associated plasticity uses $G=F$. With tension-positive stresses the normal is
 $$\frac{\partial G}{\partial\boldsymbol{\sigma}}=3\mathbf s-\frac{M^2}{3}(2p-p_c)\mathbf I.$$`,
 T`The plastic strain increment $\Delta\boldsymbol{\varepsilon}^p$ follows the normalised yield normal. Compaction occurs on the wet side, dilation on the dry side and zero plastic volume change at critical state.`,
 T`The logarithmic hardening coefficient is $v_0/(\lambda-\kappa)$. `+parts[2],
 T`Prescribe initial effective stress inside the ellipse. Plot $p$, $q$ and $p_c$ through isotropic compression and unloading. Compare the swelling slope $\kappa$ with the virgin slope $\lambda$ and avoid initial tension.`);
}
const elastic='The constitutive update is reversible for a prescribed elastic state. There is no plastic yield surface.';
const noFlow='There is no plastic potential or plastic multiplier. The stress follows the elastic constitutive relation.';
const noHardening='There is no plastic strain history or hardening variable. Reversing the imposed mechanical strain recovers the elastic response.';
for(const ortho of [false,true]){
 behaviour('StandardElasticityBrick'+(ortho?'Ortho':''),'Small-strain elasticity · '+(ortho?'orthotropic':'isotropic'),'Elastic reference','What should a reversible load cycle predict?',elastic,noFlow,ortho?
 T`Use the directional stiffness $\mathbb C$ in the material frame. Enforce reciprocal Poisson ratios when constructing the compliance.
 $$\boldsymbol{\sigma}=\mathbb C:\boldsymbol{\varepsilon}^e,\qquad \frac{\nu_{ij}}{E_i}=\frac{\nu_{ji}}{E_j}.$$`:
 T`The spherical and deviatoric response follow from the Lamé constants $\lambda$ and $\mu$.
 $$\boldsymbol{\sigma}=\lambda\operatorname{tr}(\boldsymbol{\varepsilon}^e)\mathbf I+2\mu\boldsymbol{\varepsilon}^e.$$
 $$\mu=\frac{E}{2(1+\nu)},\qquad \lambda=\frac{E\nu}{(1+\nu)(1-2\nu)}.$$`,
 noHardening,ortho?'Apply unit strains in the material axes. Rotate the axes and transform the stress back before comparing directional stiffness.':
 T`For a laterally confined column of height $H$ under pressure $q$, evaluate the constrained modulus $M$ and settlement $s$.
 $$M=\frac{E(1-\nu)}{(1+\nu)(1-2\nu)},\qquad s=\frac{qH}{M}.$$
 Check that the support reaction balances the pressure resultant.`);
}
behaviour('NeoHooke','Neo-Hookean elasticity','Finite strain','Does a rigid rotation leave the strain energy unchanged?',elastic,
 T`Let $I_1$ and $I_3$ be the trace and determinant of $\mathbf C=\mathbf F^\mathsf T\mathbf F$. The stored energy is
 $$W=C_1(I_1-3)-C_1\ln I_3+D_2(\ln I_3)^2.$$`,
 T`Calculate the second Piola stress and push it forward to Cauchy stress. A positive volume ratio $J=\det\mathbf F$ is required.
 $$\mathbf S=2\frac{\partial W}{\partial\mathbf C},\qquad\boldsymbol{\sigma}=\frac{1}{J}\mathbf F\mathbf S\mathbf F^\mathsf T.$$`,noHardening,
 'Use a compatible finite-strain process. Try a rigid rotation, uniaxial extension and a volume change. Check process availability in the small-deformation wheel.');
behaviour('SaintVenantKirchhoff','Saint Venant–Kirchhoff elasticity','Finite strain','Which strain and stress measures are work conjugate?',elastic,
 T`The energy is expressed in terms of Green–Lagrange strain $\mathbf E=(\mathbf F^\mathsf T\mathbf F-\mathbf I)/2$.
 $$W=\frac{\lambda}{2}\bigl(\operatorname{tr}\mathbf E\bigr)^2+\mu\,\mathbf E:\mathbf E.$$`,
 T`The work-conjugate measure is the second Piola stress.
 $$\mathbf S=\lambda\operatorname{tr}(\mathbf E)\mathbf I+2\mu\mathbf E.$$
 Check the stress measure requested by the interface.`,noHardening,'Use a compatible finite-strain driver. Compare the small-strain limit with linear elasticity and test objectivity with a rotation.');
for(const swelling of [false,true]){
 behaviour('ThermoPoroElasticity'+(swelling?'Swelling':''),swelling?'Thermo-poroelastic swelling':'Thermo-poroelasticity','Coupled response','Which parts of the stress increment come from temperature and pore pressure?',elastic,noFlow,
 T`The isotropic mechanical and thermal contributions are
 $$\begin{aligned}
 \Delta\boldsymbol{\sigma}_{\mathrm{mech}}&=\lambda\operatorname{tr}(\Delta\boldsymbol{\varepsilon})\mathbf I+2\mu\Delta\boldsymbol{\varepsilon},\\
 \Delta\boldsymbol{\sigma}_{T}&=-3K\alpha\Delta T\mathbf I.
 \end{aligned}$$
 A Biot-weighted pressure term uses saturation-dependent effective stress. `+(swelling?'Subtract the directional swelling contribution along each global axis.':T`The Bishop weighting follows $\chi=S_L^m$.`),
 swelling?'The directional stress change uses the difference of a bounded saturation potential between successive states. The coupling requires the prior saturation. There is no plastic cap.':'Saturation and pressure alter the total stress. No plastic hardening variable evolves.','Hold strain fixed. Change temperature alone and then pressure alone. Inspect the signs and saturation limits with a coupled driver. These source models require a compatible process and state variables.');
}
const creep='There is no rate-independent yield surface. Under sustained deviatoric stress, time and temperature affect the accumulated strain.';
const creepTest='Apply a constant deviatoric stress and hold temperature fixed. Compare strain rate at short and long times. Unload and track delayed recovery separately from permanent creep. Check the time unit in every viscosity and prefactor.';
for(const mod of [false,true]){
 behaviour('Lubby2'+(mod?'mod':''),'LUBBY2 · '+(mod?'eliminated increments':'implicit Burgers model'),'Time dependence','How much creep is recovered on unloading?',creep,
 T`The Kelvin element takes the difference $\mathbf s-2G_K\boldsymbol{\varepsilon}_K$. The Maxwell dashpot is driven by deviatoric stress $\mathbf s$.`,
 T`The coefficients are stress-dependent.
 $$\dot{\boldsymbol{\varepsilon}}_K=\frac{\mathbf s-2G_K\boldsymbol{\varepsilon}_K}{2\eta_K},\qquad
 \dot{\boldsymbol{\varepsilon}}_M=\frac{\mathbf s}{2\eta_M}.$$
 `+(mod?T`The implementation eliminates the Kelvin strain increment with denominator $2(\eta_K+\theta\Delta t\,G_K)$.`:'The implicit residual solves for the two increments.'),'Kelvin strain recovers on unloading. Maxwell strain persists. These state variables describe rheological memory.',creepTest);
}
behaviour('PowerLawLinearCreep','Power-law and linear creep','Time dependence','Which mechanism dominates at low stress?',creep,'Two deviatoric mechanisms act in parallel. Each uses a temperature-dependent rate coefficient.',
T`The equivalent rate combines a power of equivalent stress and a linear term. The tensor increments follow the deviatoric stress direction. Each activation energy $Q$ enters through an Arrhenius factor
$$\exp\left(-\frac{Q}{RT}\right).$$`,'Accumulate dislocation and pressure-solution strain increments. No moving plastic yield boundary is used.',creepTest);
for(const dil of [false,true]){
 behaviour('GuentherSalzer'+(dil?'Dilatancy_semi_expl':''),'Günther–Salzer · '+(dil?'with dilation':'salt creep'),'Time dependence','How does transient creep approach the steady rate?',creep,
 T`The steady equivalent rate combines two stress powers.
 $$\dot\varepsilon_s=A_{s1}(T)\left(\frac{q}{\sigma_0}\right)^{n_{s1}}+A_{s2}(T)\left(\frac{q}{\sigma_0}\right)^{n_{s2}}.$$
 The transient equation adds a strain-dependent resistance.`,
 T`The deviatoric increment follows $\sqrt{3/2}\,\mathbf s/\lVert\mathbf s\rVert$. The transient term depends on $(q/\sigma_0)^{n_p}$ and $(\varepsilon_{V0}+\varepsilon_V)^{-m_{\mathrm{up}}}$.`+(dil?' Above the dilation threshold an additional volumetric increment contributes to the total rate.':''),
 dil?'Dilatancy strain, the previous principal stress and the accumulated work affect the subsequent update.':'An implicit transient strain variable evolves with the stress and the steady rate.',creepTest);
}
behaviour('BDT','BDT · creep, plasticity and damage','Time dependence','How do confinement and temperature alter accumulated damage?',
T`Use $A=(q+I_1)/(3f_c)$ in the undamaged stress. The predictor tests the temperature-dependent threshold.
$$F=\left[(1-q_h)A^2+\frac{q}{f_c}\right]^2+(m_0 A-1)q_h^2.$$`,
T`The code computes separate deviatoric and isotropic coefficients of the plastic direction. It also integrates a deviatoric creep term driven by $q$.`,
'Subtract the plastic multiplier times the two flow components and the creep increment from the total strain increment. The nominal stress is reduced by the damage variable.',
T`The resistance increases quadratically with $(a+v_p)/R_v$ up to unity before temperature scaling. Damage is bounded between zero and one and grows with
$$1-\exp\left(-\frac{a+v_p-R_v}{\alpha_d}\right).$$`,
'Check the temperature convention in the source. Separate a sustained load from a rapid loading path. Plot accumulated plastic strain, viscous strain and damage before choosing parameters.');
