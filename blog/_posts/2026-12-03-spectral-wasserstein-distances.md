---
title: "Spectral Wasserstein distances"
subtitle: "Measuring transport through the second moments of displacement."
description: "Transport costs based on the second-moment matrix of displacement, with cost-robust and dynamic formulations, proofs, and a numerical comparison of Schatten gauges."
date: "2026-12-03"
topic: "Spectral geometry & robust transport"
keywords:
  - "spectral Wasserstein distance"
  - "spectral optimal transport"
  - "displacement covariance"
  - "displacement second moment"
  - "Schatten gauge"
  - "Schatten norm"
  - "Schatten quasi-norm"
  - "Schatten anti-norm"
  - "nuclear norm"
  - "operator norm"
  - "trace norm"
  - "robust optimal transport"
  - "cost-robust transport"
  - "adversarial ground cost"
  - "subspace robust Wasserstein"
  - "projection robust Wasserstein"
  - "Ky Fan norm"
  - "François-Pierre Paty"
  - "Marco Cuturi"
  - "Gabriel Peyré"
  - "Muon"
  - "matrix geometry"
  - "positive semidefinite order"
  - "Loewner monotonicity"
  - "Sion minimax theorem"
  - "Benamou–Brenier formulation"
  - "continuity equation"
  - "conditional expectation"
  - "superposition principle"
  - "geodesic"
  - "displacement interpolation"
  - "coupling relaxation"
  - "fractional transport"
  - "triangle inequality"
  - "half-Schatten threshold"
  - "perspective transform"
  - "transport spectral"
  - "covariance des déplacements"
  - "transport robuste"
proofs: true
embedded_experiment: true
---

<p>Quadratic optimal transport minimizes the average squared distance traveled by mass. Two couplings can have the same cost but distribute their motion differently: one may use all directions evenly, while the other moves mostly along a single axis. The usual Wasserstein cost sums these directional contributions.</p>
<p>In <em>Muon Dynamics as a Spectral Wasserstein Flow</em> <a href="#ref-muon">[1]</a>, I keep the matrix of displacement second moments and apply a matrix gauge to it. This defines the <em>spectral Wasserstein distance</em> \(\mathsf W_\gamma\). It has both a formulation in terms of quadratic ground costs and a dynamic formulation of Benamou–Brenier type.</p>
<p>The construction extends the subspace robust Wasserstein distances of François-Pierre Paty and Marco Cuturi <a href="#ref-paty">[2]</a>. Below are proofs of the robust and dynamic formulations, followed by a numerical comparison of Schatten gauges. The range of admissible exponents differs between the results: the distance and dynamic formula remain meaningful down to \(p=1/2\), even though the convex robust-cost interpretation stops at \(p=1\).</p>

<!--more-->

<h2>Displacement matrices and spectral transport costs</h2>
<p>Let \(\mu,\nu\in\mathcal P_2(\mathbb R^d)\): probability measures with finite second moments. A coupling \(\pi\in\Pi(\mu,\nu)\) is a joint law of \((X,Y)\) with these marginals. Define</p>

$$
 S_\pi=\mathbb E[(Y-X)(Y-X)^\top].
$$

<p>This positive semidefinite matrix records directional mean-square displacement: for a unit vector \(u\), \(u^\top S_\pi u=\mathbb E[\langle u,Y-X\rangle^2]\). Although often called the displacement covariance, it is an <em>uncentered</em> second moment: motion of the mean is included.</p>
<p>Given a continuous, positive one-homogeneous gauge \(\gamma\), positive on nonzero positive semidefinite matrices, set</p>

$$
 \mathsf W_\gamma(\mu,\nu)^2
 =\min_{\pi\in\Pi(\mu,\nu)}\gamma(S_\pi).
$$

<p>For the main theory, \(\gamma\) is convex and monotone in the Loewner order: \(0\preceq A\preceq B\) implies \(\gamma(A)\le\gamma(B)\). The monotone matrix norms in the paper satisfy these assumptions. The minimum exists: couplings with fixed marginals are weakly compact, and their displacement matrices vary continuously under weak convergence, since those marginals have fixed finite second moments.</p>
<p>Consider the Schatten family. If \(\lambda_1,\ldots,\lambda_d\) are the eigenvalues of \(S\succeq0\), define</p>

$$
 \gamma_p(S)=\left(\sum_i\lambda_i^p\right)^{1/p},
 \qquad 0\lt p\lt \infty,
$$


$$
 \gamma_\infty(S)=\lambda_{\max}(S).
$$

<p>At \(p=1\), \(\gamma_1(S)=\operatorname{tr}S\), so \(\mathsf W_{\gamma_1}=\mathsf W_2\). At \(p=2\) we measure the Frobenius norm of the displacement matrix. At \(p=\infty\), the cost is the largest directional mean-square displacement. For now take \(p\ge1\); we return to smaller exponents below. In \(\gamma_p\), the index selects the matrix gauge. The usual scalar \(p\)-Wasserstein cost uses the exponent on each individual displacement.</p>
<p>All these gauges agree on a rank-one matrix. Thus two Dirac masses have the same Euclidean distance for every \(p\). Their difference appears when motion uses several directions. For instance, the unique coupling from \(\delta_0\) to a centered law with second-moment matrix \(\sigma^2I_d\) gives</p>

$$
 \mathsf W_{\gamma_p}^2=\sigma^2d^{1/p},
 \qquad
 \mathsf W_{\gamma_\infty}^2=\sigma^2.
$$


<h2>The cost-robust formulation</h2>
<p>A convex monotone gauge has a positive-semidefinite support representation <a href="#ref-muon">[1]</a>:</p>

$$
 \gamma(S)=\max_{Q\in K_\gamma}\operatorname{tr}(QS),
 \qquad S\succeq0,
$$

<p>where \(K_\gamma\) is compact and convex, and every \(Q\in K_\gamma\) is positive semidefinite. One may take the set of all such \(Q\) satisfying \(\operatorname{tr}(QS)\le\gamma(S)\) for every \(S\succeq0\). The explicit sets below suffice for all our examples.</p>
<p>For Schatten \(p\ge1\), Hölder duality gives</p>

$$
 K_p=\{Q\succeq0:\lVert Q\rVert_{S_q}\le1\},
 \qquad \frac1p+\frac1q=1.
$$

<p>At \(p=1\), this is \(0\preceq Q\preceq I\), and the single matrix \(I\) already represents the trace. At \(p=\infty\), it is \(Q\succeq0\) with \(\operatorname{tr}Q\le1\); matrices of trace exactly one also suffice.</p>
<p>Each \(Q\) defines a quadratic ground cost and its transport value:</p>

$$
 c_Q(x,y)=(y-x)^\top Q(y-x),
 \qquad
 \mathsf W_Q^2=\min_{\pi\in\Pi(\mu,\nu)}\int c_Q\,d\pi.
$$

<p>It stretches and compresses directions before measuring transport. More precisely, \(\mathsf W_Q=\mathsf W_2((Q^{1/2})_\#\mu,(Q^{1/2})_\#\nu)\), where \(T_\#\mu\) denotes the law of \(T(X)\) for \(X\sim\mu\). Singular \(Q\) may erase some directions.</p>
<p id="theorem-1"><strong>Theorem 1 (cost-robust reformulation).</strong> Under the support-representation assumptions above,</p>

$$
 \mathsf W_\gamma(\mu,\nu)^2
 =\max_{Q\in K_\gamma}\mathsf W_Q(\mu,\nu)^2.
$$

<p>For each admissible quadratic cost, solve the corresponding transport problem, then take the largest value. The chosen matrix is shared by all transported pairs.</p>
<details class="blog-proof"><summary>Proof: a support function and a minimax exchange</summary><div class="blog-proof-body" markdown="1">
<p>For \(F(\pi,Q)=\operatorname{tr}(QS_\pi)\), the support formula gives</p>

$$
 \mathsf W_\gamma^2=\min_\pi\max_{Q\in K_\gamma}F(\pi,Q).
$$

<p>The coupling set and \(K_\gamma\) are convex and compact, and \(F\) is continuous and affine in each variable. Sion's minimax theorem <a href="#ref-sion">[3]</a> exchanges the two optimizations:</p>

$$
 \min_\pi\max_Q F(\pi,Q)
 =\max_Q\min_\pi F(\pi,Q)
 =\max_Q\mathsf W_Q^2.
$$

<details class="blog-proof"><summary>Why finite second moments suffice for continuity</summary><div class="blog-proof-body" markdown="1">
<p>The marginal terms \(\mathbb E[XX^\top]\) and \(\mathbb E[YY^\top]\) are fixed, so only cross moments vary with the coupling. Truncating a cross term makes it bounded and continuous. The omitted tail is uniformly small, since</p>

$$
 \mathbb E[|X||Y|\mathbf1_{|X|\gt R}]
 \le\sqrt{\mathbb E[|X|^2\mathbf1_{|X|\gt R}]
             \mathbb E|Y|^2},
$$

<p>and similarly with \(X,Y\) exchanged. These expectations depend only on the fixed marginals. Letting \(R\) grow proves continuity of the displacement matrix on the coupling set.</p>
</div></details>
<details class="blog-proof"><summary>Why the projected transport value equals the quadratic-cost value</summary><div class="blog-proof-body" markdown="1">
<p>Every coupling of \(\mu,\nu\) pushes forward to a coupling of their images under \(Q^{1/2}\), with the same cost. Conversely, any coupling of those images lifts to a coupling of the original laws by sampling independently from the conditional laws of \(X\) and \(Y\) on their respective fibers. Its quadratic cost is unchanged. This proves equality even when \(Q\) is singular.</p>
</div></details>
</div></details>
<p>The same representation proves the triangle inequality: each \(\mathsf W_Q\) is a pseudometric, and their maximum satisfies the triangle inequality. Separation follows from \(c\operatorname{tr}S\le\gamma(S)\le C\operatorname{tr}S\) for some positive constants. Hence \(\sqrt c\,\mathsf W_2\le\mathsf W_\gamma\le\sqrt C\,\mathsf W_2\): this is a genuine distance with the usual \(\mathsf W_2\) topology.</p>

<h3>Relation to subspace robust Wasserstein distances</h3>
<p>For the Ky Fan gauge \(\gamma_k(S)=\sum_{i=1}^k\lambda_i(S)\), with eigenvalues in decreasing order, the representing matrices satisfy</p>

$$
 0\preceq Q\preceq I,
 \qquad \operatorname{tr}Q=k.
$$

<p>This is exactly the <em>subspace robust Wasserstein</em> construction of Paty and Cuturi <a href="#ref-paty">[2]</a>. Their \(k=1\) case gives the operator-norm endpoint; \(k=d\) gives classical quadratic transport. Their later work develops a broader connection between regularized transport and adversarial ground costs <a href="#ref-adversarial">[4]</a>.</p>
<p>The convex matrix set matters. Restricting the adversary to actual rank-\(k\) orthogonal projectors gives the distinct <em>projection robust</em> problem, studied for instance by Lin, Fan, Ho, Cuturi, and Jordan <a href="#ref-projection">[5]</a>. In particular, spectral operator-norm transport need not equal the maximum of the one-dimensional projected Wasserstein distances.</p>

<h2>A Benamou–Brenier formulation</h2>
<p>A moving law \(\rho_t\) with a Borel velocity field \(v_t\) satisfies the continuity equation</p>

$$
 \partial_t\rho_t+\nabla\cdot(\rho_tv_t)=0.
$$

<p>This means that, for smooth test functions \(\psi\) compactly supported in space and smooth up to the endpoint times,</p>

$$
 \int_0^1\!\int(\partial_t\psi+\nabla\psi\cdot v_t)\,d\rho_t\,dt
 =\int\psi(1)\,d\nu-\int\psi(0)\,d\mu.
$$

<p>At each time form the global velocity second moment and its spectral action:</p>

$$
 S_t=\int v_t(x)v_t(x)^\top\,d\rho_t(x),
 \qquad
 \mathcal E_\gamma(\rho,v)=\int_0^1\gamma(S_t)\,dt.
$$

<p>The gauge is applied <em>after</em> averaging over space. Applying a Schatten gauge separately to each rank-one matrix \(v_tv_t^\top\) would simply give \(|v_t|^2\), recovering ordinary quadratic transport for every \(p\). Averaging first is what makes the cost depend on the distribution of motion across directions.</p>
<p id="theorem-2"><strong>Theorem 2 (spectral Benamou–Brenier formula).</strong> For a convex monotone gauge as above,</p>

$$
 \mathsf W_\gamma(\mu,\nu)^2
 =\min_{\substack{\partial_t\rho+\nabla\cdot(\rho v)=0\\
                  \rho_0=\mu,\ \rho_1=\nu}}
 \mathcal E_\gamma(\rho,v).
$$

<p>Use narrowly continuous curves of probabilities and velocities with \(\int_0^1\int|v_t|^2\,d\rho_t\,dt\lt \infty\). This is Theorem 4.2 of the paper <a href="#ref-muon">[1]</a>, extending the classical formulation of Benamou and Brenier <a href="#ref-bb">[6]</a>. Here the energy has no factor \(1/2\), so its value is the squared distance.</p>
<details class="blog-proof"><summary>Proof: conditional Jensen in space, Jensen in time</summary><div class="blog-proof-body" markdown="1">
<p><em>From a coupling to a flow.</em> Draw \((X,Y)\sim\pi\), put \(D=Y-X\), and move each pair along \(Z_t=X+tD\). Let \(\rho_t\) be the law of \(Z_t\). Its Eulerian velocity is</p>

$$
 v_t(z)=\mathbb E[D\mid Z_t=z].
$$

<p>Differentiating test functions along the segments proves the continuity equation. Conditional Jensen gives the matrix inequality</p>

$$
 S_t=\mathbb E[\mathbb E[D\mid Z_t]\,
                      \mathbb E[D\mid Z_t]^\top]
 \preceq\mathbb E[DD^\top]=S_\pi.
$$

<p>Thus \(\mathcal E_\gamma(\rho,v)\le\gamma(S_\pi)\) by monotonicity. The conditional mean is essential: several particle trajectories may pass through the same location.</p>
<p><em>From a flow to a coupling.</em> The superposition principle <a href="#ref-ags">[7]</a> represents a finite-energy solution as a probability law on absolutely continuous paths \(Z_t\), with \(\dot Z_t=v_t(Z_t)\) almost everywhere. Their endpoints give a coupling \(\pi\). Since \(Z_1-Z_0=\int_0^1\dot Z_t\,dt\), time Jensen yields</p>

$$
 S_\pi\preceq\int_0^1\mathbb E[\dot Z_t\dot Z_t^\top]\,dt
 =\int_0^1 S_t\,dt.
$$

<p>Apply monotonicity, then convexity of \(\gamma\):</p>

$$
 \gamma(S_\pi)
 \le\gamma\!\left(\int_0^1 S_t\,dt\right)
 \le\int_0^1\gamma(S_t)\,dt.
$$

<p>Taking infima gives the reverse bound. Starting from an optimal coupling also supplies an attaining flow, proving the minimum statement. \(\square\)</p>
</div></details>
<p>Optimal couplings therefore generate constant-speed geodesics by the same straight-segment interpolation as classical transport. Indeed, the restriction to a time interval gives an upper bound proportional to its length, and the triangle inequality forces equality.</p>
<p>There is also a useful link with the <a href="{{ '/blog/2026/11/09/perspective-transform-on-measures/' | relative_url }}">perspective transform</a>. Write momentum \(m=\rho v\). For positive densities,</p>

$$
 \gamma\!\left(\int\frac{mm^\top}{\rho}\,dx\right)
 =\max_{Q\in K_\gamma}\int\frac{m^\top Qm}{\rho}\,dx.
$$

<p>Each integrand is a quadratic perspective. Taking their supremum gives a convex action in mass and momentum, while continuity becomes \(\partial_t\rho+\nabla\cdot m=0\), linear in the unknowns. The closed perspective extends the formula to measures; for singular \(Q\), the local vacuum cost is zero on \(\ker Q\) and infinite in the other directions. The full action still forces finite-energy momentum to be absolutely continuous with respect to mass, because \(\gamma\) bounds Euclidean kinetic energy from below.</p>

<h2>Schatten exponents below one</h2>
<p>Exponents below one require different assumptions. The paper's main theory uses matrix norms, hence \(p\ge1\); Appendix E.4 of its October 2026 revision develops the extension below <a href="#ref-muon">[1]</a>. For \(0\lt p\lt 1\), \(\gamma_p\) is a Schatten anti-norm on positive matrices: it remains monotone, and convexity gives way to concavity <a href="#ref-antinorm">[8]</a>. The robust-cost theorem and convex coupling formulation above no longer apply. Nevertheless, the distance and dynamic statements extend further.</p>
<p id="theorem-3"><strong>Theorem 3 (the half-Schatten threshold).</strong> Define \(\mathsf W_{\gamma_p}\) by the same static formula. For every \(p\in[1/2,\infty]\), it is a distance and satisfies the same Benamou–Brenier formula with action \(\mathcal E_{\gamma_p}\). In dimension \(d\ge2\), for every \(0\lt p\lt 1/2\), the triangle inequality can fail. In dimension one, \(\gamma_p(s)=s\) for every \(p>0\), so all these choices simply give \(W_2\) and its usual dynamic formula.</p>
<details class="blog-proof"><summary>Proof: the square root lifts to a Schatten-2p norm</summary><div class="blog-proof-body" markdown="1">
<p><em>The norm associated with the second moment.</em> For a square-integrable random vector \(Z\) on a probability space \(\Omega\), define</p>

$$
 A_Z:L^2(\Omega)\longrightarrow\mathbb R^d,
 \qquad A_Zh=\mathbb E[Zh].
$$

<p>Its adjoint maps \(u\) to \(Z\cdot u\), so \(A_ZA_Z^*=\mathbb E[ZZ^\top]\). Consequently</p>

$$
 N_p(Z):=\sqrt{\gamma_p(\mathbb E[ZZ^\top])}
 =\lVert A_Z\rVert_{S_{2p}}.
$$

<p>For \(p=\infty\), use the operator norm. Since \(Z\mapsto A_Z\) is linear and injective, this is a norm on random vectors as soon as \(2p\ge1\): the triangle inequality is the ordinary Schatten norm inequality.</p>
<p><em>Gluing proves the metric property.</em> Glue a coupling of \((X,Y)\) to one of \((Y,Z)\) on a common probability space. Then</p>

$$
 N_p(Z-X)\le N_p(Y-X)+N_p(Z-Y).
$$

<p>Use optimal couplings on the right and minimize on the left. Symmetry is immediate, and separation follows from equivalence with the Euclidean \(L^2\) norm in fixed dimension.</p>
<p><em>The dynamic proof still works.</em> The coupling-to-flow argument uses only Loewner monotonicity, which \(\gamma_p\) retains for every positive \(p\). For the converse, use the same superposition law on paths and Minkowski in \(N_p\), then scalar Cauchy–Schwarz:</p>

$$
 N_p(Z_1-Z_0)
 \le\int_0^1N_p(\dot Z_t)\,dt
 \le\left(\int_0^1N_p(\dot Z_t)^2\,dt\right)^{1/2}.
$$

<p>The last squared norm is exactly \(\gamma_p(S_t)\). This replaces the convexity step that was unavailable below one, and proves static–dynamic equality.</p>
<details class="blog-proof"><summary>Why the lower endpoint 1/2 is sharp</summary><div class="blog-proof-body" markdown="1">
<p>In \(\mathbb R^2\), take</p>

$$
 \mu_0=\delta_0,\qquad \mu_1=\delta_{e_1},\qquad
 \mu_2=\tfrac12(\delta_{e_1+e_2}+\delta_{e_1-e_2}).
$$

<p>All relevant couplings are forced by the Dirac marginals. The two successive displacement matrices are \(e_1e_1^\top\) and \(e_2e_2^\top\); the direct displacement matrix is \(I_2\). Thus</p>

$$
 \mathsf W_{\gamma_p}(\mu_0,\mu_1)
 =\mathsf W_{\gamma_p}(\mu_1,\mu_2)=1,
$$


$$
 \mathsf W_{\gamma_p}(\mu_0,\mu_2)=2^{1/(2p)}.
$$

<p>The direct distance exceeds two exactly when \(p\lt 1/2\), violating the triangle inequality. \(\square\)</p>
</div></details>
</div></details>
<p>This extension does not restore convexity of the static coupling objective below one. A small example shows why. Transport the uniform pair \(\pm e_1\) to \(\pm e_2\). The two bijective matchings give</p>

$$
 S_\pm=\begin{pmatrix}1&\pm1\\\pm1&1\end{pmatrix},
 \qquad \gamma_p(S_\pm)=2.
$$

<p>Their equally weighted mixture gives \(I_2\), with \(\gamma_p(I_2)=2^{1/p}>2\) for \(p\lt 1\). Hence no supremum of linear quadratic costs can represent this gauge there. The metric property therefore does not require convexity of the static optimization problem.</p>

<h2>Numerical experimentation: dependence on the Schatten exponent</h2>
<p>The figure compares transport between two point clouds with several clusters and curved structure. Change the number of points in each cloud, then move \(p\) from \(1/2\) through \(1\) to the operator-norm endpoint. Changing \(p\) leaves the clouds fixed, so the resulting differences come from the transport cost.</p>
<p>For \(n\) points in each cloud, use the empirical measures</p>

$$
 \mu_n=\frac1n\sum_{i=1}^n\delta_{x_i},\qquad
 \nu_n=\frac1n\sum_{j=1}^n\delta_{y_j},
$$

<p>A coupling has nonnegative weights \(\pi_{ij}\), with every row and column summing to \(1/n\). Its displacement matrix is</p>

$$
 S_\pi=\sum_{i,j}\pi_{ij}(y_j-x_i)(y_j-x_i)^\top.
$$

<p>Edges show the computed coupling, with thickness indicating transported mass. Green particles follow the straight-segment interpolation. Read the ellipse as a summary of the displacements between the two clouds. Its axes describe the directions of motion and its scale stays fixed as \(p\) changes.</p>
<iframe class="idea-experiment" data-experiment="spectral-transport" title="Schatten-p transport between multi-cluster point clouds: coupling, interpolation, and displacement matrix" src="{{ '/blog/preparations/assets/spectral-transport/index.html' | relative_url }}" loading="lazy"></iframe>
<p class="caption">No entropy regularization is used. At \(p=1\), a linear assignment gives quadratic optimal transport. For finite \(p>1\), conditional-gradient steps combine assignments and report a convex optimality-gap estimate. At \(p=\infty\), a smooth spectral approximation is used internally, with its approximation error included in the bound. All displayed costs evaluate the actual requested gauge.</p>
<p>For \(p\lt 1\), concavity guarantees that some optimal plan is a matching, but finding the best one is a nonconvex problem. Here several initializations are refined and the best candidate is shown, without a global-optimality claim. Its displayed cost is an upper bound on the true optimum. Above one, mass splitting is allowed and can help balance the displacement spectrum. The slider stops at \(1/2\), the sharp metric threshold proved above.</p>

<h2>References</h2>
<ol class="references">
<li id="ref-muon">Gabriel Peyré. <a href="https://arxiv.org/abs/2604.04891v3"><em>Muon Dynamics as a Spectral Wasserstein Flow</em></a>. October 2026 revision. Sections 3–4 and Appendices A and E; Appendix E.4 treats root-norm gauges and the half-Schatten threshold.</li>
<li id="ref-paty">François-Pierre Paty and Marco Cuturi. <a href="https://proceedings.mlr.press/v97/paty19a.html"><em>Subspace Robust Wasserstein Distances</em></a>. ICML, PMLR 97, 5072–5081, 2019.</li>
<li id="ref-sion">Maurice Sion. <a href="https://msp.org/pjm/1958/8-1/pjm-v8-n1-p14-p.pdf"><em>On General Minimax Theorems</em></a>. Pacific Journal of Mathematics 8(1), 171–176, 1958.</li>
<li id="ref-adversarial">François-Pierre Paty and Marco Cuturi. <a href="https://proceedings.mlr.press/v119/paty20a.html"><em>Regularized Optimal Transport is Ground Cost Adversarial</em></a>. ICML, PMLR 119, 7532–7542, 2020.</li>
<li id="ref-projection">Tianyi Lin, Chenyou Fan, Nhat Ho, Marco Cuturi, and Michael I. Jordan. <a href="https://proceedings.neurips.cc/paper/2020/hash/6a61d423d02a1c56250dc23ae7ff12f3-Abstract.html"><em>Projection Robust Wasserstein Distance and Riemannian Optimization</em></a>. NeurIPS 33, 2020.</li>
<li id="ref-bb">Jean-David Benamou and Yann Brenier. <a href="https://doi.org/10.1007/s002110050002"><em>A Computational Fluid Mechanics Solution to the Monge–Kantorovich Mass Transfer Problem</em></a>. Numerische Mathematik 84, 375–393, 2000.</li>
<li id="ref-ags">Luigi Ambrosio, Nicola Gigli, and Giuseppe Savaré. <a href="https://link.springer.com/book/10.1007/978-3-7643-8722-8"><em>Gradient Flows in Metric Spaces and in the Space of Probability Measures</em></a>. Second edition, Birkhäuser, 2008. Theorem 8.2.1.</li>
<li id="ref-antinorm">Jean-Christophe Bourin and Fumio Hiai. <a href="https://arxiv.org/abs/1012.5171"><em>Norm and Anti-Norm Inequalities for Positive Semi-Definite Matrices</em></a>. 2011 preprint revision.</li>
</ol>
