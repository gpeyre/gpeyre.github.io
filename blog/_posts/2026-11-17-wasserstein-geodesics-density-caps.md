---
title: "Why optimal transport respects a density cap"
subtitle: "Preserving density bounds along quadratic Wasserstein geodesics in Euclidean space."
description: "Preservation of a constant upper density bound along quadratic Wasserstein geodesics, with a determinant-based proof and a one-dimensional Gaussian-mixture experiment."
date: "2026-11-17"
topic: "Displacement convexity"
keywords:
  - "Wasserstein geodesics"
  - "density cap"
  - "displacement interpolation"
  - "displacement convexity"
  - "geodesic convexity"
  - "congestion constraint"
  - "crowd motion"
  - "quadratic optimal transport"
  - "Brenier map"
  - "convex potential"
  - "Jacobian determinant"
  - "determinant-root inequality"
  - "mass conservation"
  - "change of variables"
  - "reciprocal density"
  - "entropy convexity"
  - "relative entropy"
  - "interaction energies"
  - "Benamou–Brenier formulation"
  - "kinetic action"
  - "continuity equation"
  - "no-flux boundary condition"
  - "convex domains"
  - "quantile interpolation"
  - "Robert McCann"
  - "Jean-David Benamou"
  - "Yann Brenier"
  - "Filippo Santambrogio"
  - "Gabriel Peyré"
  - "borne de densité"
  - "contrainte de congestion"
  - "convexité par déplacement"
  - "géodésiques de Wasserstein"
  - "conservation de la masse"
proofs: true
embedded_experiment: true
---

<p>Suppose a population must move from one density to another, without exceeding a prescribed density along the way. In a convex Euclidean domain, the ordinary quadratic optimal transport path already meets this requirement whenever both endpoint densities lie below the same constant cap. There is no need to modify the path.</p>
<p>This follows from <em>displacement convexity</em>: convexity along the straight trajectories of optimally matched particles. We first recall this notion, then use a change-of-variables argument to prove the density bound. The result is discussed in <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.15.2.22">Proposition 15.22 of <em>Optimal Transport for Machine Learners</em></a> <a href="#ref-book">[1]</a>.</p>

<!--more-->

## Mixture and displacement interpolation

<p>Let \(\alpha_0,\alpha_1\in\mathcal P_2(\mathbb R^d)\), the probability laws with finite second moment. The ordinary mixture \((1-t)\alpha_0+t\alpha_1\) removes mass from one distribution and adds it to the other. Displacement interpolation instead matches particles and moves them. If \(\pi\) is a quadratic optimal coupling, define</p>

$$
 \alpha_t=((1-t)x+ty)_\#\pi,\qquad 0\le t\le1.
$$

<p>This is a constant-speed geodesic for the quadratic Wasserstein distance:</p>

$$
 W_2(\alpha_s,\alpha_t)=|s-t|W_2(\alpha_0,\alpha_1).
$$

<p>For an absolutely continuous source, the coupling is induced by the Brenier map \(T=\nabla\phi\), with \(\phi\) convex, and \(\alpha_t=(T_t)_\#\alpha_0\), where \(T_t=(1-t)\operatorname{Id}+tT\).</p>
<p>A functional \(\mathcal F\) is \(\lambda\)-displacement convex when</p>

$$
 \begin{aligned}
 \mathcal F(\alpha_t)
 \le{}&(1-t)\mathcal F(\alpha_0)+t\mathcal F(\alpha_1)\\
 &-\frac{\lambda}{2}t(1-t)W_2(\alpha_0,\alpha_1)^2.
 \end{aligned}
$$

<p>Here we require the inequality along the geodesics under discussion. For absolutely continuous endpoints the geodesic is unique. In settings where geodesics are not unique, “along every geodesic” and “along some geodesic” must be distinguished.</p>

## Displacement convexity of potential energy

<p>If \(V\) is a \(\lambda\)-convex function on \(\mathbb R^d\), apply its ordinary convexity inequality to each particle segment and integrate:</p>

$$
 \mathcal V(\alpha)=\int V(x)\,d\alpha(x)
 \quad\Longrightarrow\quad
 \mathcal V\text{ is }\lambda\text{-displacement convex}.
$$

<p>The converse follows by testing Dirac masses. Mixture convexity is different: \(\mathcal V\) is always linear along mixtures, even when \(V\) is nonconvex, so it does not test the convexity of the potential.</p>
<p>Similarly, if \(W(x,y)\) is jointly convex, then \(\frac12\iint W(x,y)\,d\alpha(x)d\alpha(y)\) is displacement convex. Apply the convexity of \(W\) to two independent copies of the optimal particle coupling. Internal energies, which depend on the density, require a different argument.</p>

## The change-of-variables formula

<p>Write \(\alpha_i=\rho_i\,dx\). In the smooth case, mass conservation along the transport map gives</p>

$$
 \rho_t(T_t(x))
 =\frac{\rho_0(x)}{\det((1-t)I+tDT(x))}.
$$

<p>The matrix \(DT\) is positive semidefinite because \(T\) is the gradient of a convex function. We can therefore apply the following determinant inequality.</p>
<p id="lemma-1"><strong>Lemma 1 (density along an optimal trajectory).</strong> For quadratic displacement interpolation between absolutely continuous measures,</p>

$$
 \begin{aligned}
 \rho_t(T_t(x))^{-1/d}
 \ge{}&(1-t)\rho_0(x)^{-1/d}\\
      &+t\rho_1(T(x))^{-1/d}
 \end{aligned}
$$

<p>for \(\alpha_0\)-almost every \(x\), whenever the endpoint densities are positive at the corresponding points.</p>

<details class="blog-proof">

<summary>Proof: the concavity of the determinant root</summary>

<div class="blog-proof-body" markdown="1">

<p>For a smooth positive-definite Jacobian, the endpoint identity gives \(\rho_1(T(x))=\rho_0(x)/\det DT(x)\). The matrix inequality</p>

$$
 \det((1-t)I+tA)^{1/d}
 \ge(1-t)+t\det(A)^{1/d},\qquad A\succeq0,
$$

<p>therefore yields the result after division by \(\rho_0(x)^{1/d}\).</p>

<details class="blog-proof">

<summary>Why does the determinant inequality hold?</summary>

<div class="blog-proof-body" markdown="1">

<p>For positive eigenvalues \(\lambda_1,\ldots,\lambda_d\), let \(g=(\prod_i\lambda_i)^{1/d}\). Expand \(\prod_i((1-t)+t\lambda_i)\) by choosing \(k\) factors \(\lambda_i\) at a time. For \(1\le k\le d\), the arithmetic–geometric mean inequality over all \(\binom dk\) such products gives</p>

$$
 \sum_{|S|=k}\prod_{i\in S}\lambda_i
 \ge\binom dk g^k.
$$

<p>Indeed, each eigenvalue occurs in exactly \(\binom{d-1}{k-1}\) subsets. Applying this bound to every coefficient in the expansion yields <span class="equation-scroll blog-equation-scroll" style="display:inline-block;vertical-align:middle">\(\det((1-t)I+tA)\ge((1-t)+tg)^d\)</span>. Zero eigenvalues follow by continuity.</p>

</div>

</details>

<p>For nonsmooth optimal maps, use their almost-everywhere approximate derivative and the change-of-variables theorem for Brenier maps. The derivative is symmetric positive semidefinite, and the same Jacobian identities hold almost everywhere on the positive-density sets. This is the standard optimal-Jacobian result underlying McCann's displacement-convexity theorem <a href="#ref-mccann">[2]</a>; smoothness of the map is not an additional hypothesis of the lemma. \(\square\)</p>

</div>

</details>

<p>For example, the convexity of \(-\log\det\) gives displacement convexity of the entropy \(\operatorname{Ent}(\rho)=\int\rho\log\rho\,dx\), when the integrals are well defined:</p>

$$
 \operatorname{Ent}(\alpha_t)
 =\operatorname{Ent}(\alpha_0)
  -\int\log\det((1-t)I+tDT)\,d\alpha_0.
$$

<p>Adding a finite \(\lambda\)-convex potential \(V\) gives \(\lambda\)-displacement convexity of \(\mathrm{KL}(\alpha\mid Z^{-1}e^{-V}dx)\), where \(Z=\int e^{-V}dx&lt;\infty\). One first adds the entropy and potential inequalities for finite-energy endpoints; the extended-valued statement follows by approximation. This avoids manipulating undefined differences of infinite integrals. The density cap below follows from the stronger determinant-root inequality.</p>

## Preservation of a uniform density bound

<p id="theorem-1"><strong>Theorem 1 (preservation of a density cap).</strong> Let \(\Omega\subset\mathbb R^d\) be convex, and let \(\alpha_0,\alpha_1\in\mathcal P_2(\Omega)\) have densities bounded above by a common constant \(0&lt;\kappa&lt;\infty\). Their quadratic Wasserstein geodesic stays in \(\Omega\) and satisfies</p>

$$
 0\le\rho_t\le\kappa
 \qquad\text{for every }t\in[0,1].
$$

<details class="blog-proof">

<summary>Proof: interpolate the reciprocal density</summary>

<div class="blog-proof-body" markdown="1">

<p>Both endpoint terms in Lemma 1 are at least \(\kappa^{-1/d}\). Their convex combination is therefore at least \(\kappa^{-1/d}\), giving \(\rho_t(T_t(x))\le\kappa\) almost everywhere. Convexity of \(\Omega\) keeps each segment between \(x\) and \(T(x)\) inside \(\Omega\). \(\square\)</p>

</div>

</details>

<p>The same proof gives a sharper bound for different endpoint caps \(\|\rho_i\|_\infty\le\kappa_i\):</p>

$$
 \|\rho_t\|_\infty
 \le\bigl((1-t)\kappa_0^{-1/d}
               +t\kappa_1^{-1/d}\bigr)^{-d}.
$$

<p>Optimality of the matching is essential. For example, let both endpoints be uniform on \([-1,1]\), with density \(1/2\). Matching \(x\) to \(-x\) has the correct marginals, but all interpolating particles collide at zero when \(t=1/2\). The resulting Dirac mass has no finite density cap. The optimal matching is instead the identity, which keeps the density unchanged.</p>
<p>Equivalently, the set</p>

$$
 \mathcal K_\kappa
 =\{\rho\,dx\in\mathcal P_2(\Omega):0\le\rho\le\kappa\}
$$

<p>is geodesically convex. Its indicator—zero on this set and \(+\infty\) outside—is a displacement-convex functional.</p>

## Density constraints in the Benamou–Brenier formulation

<p>The Benamou–Brenier formulation expresses transport as the least kinetic action among density–velocity pairs satisfying the continuity equation and fixed endpoints <a href="#ref-bb">[3]</a>:</p>

$$
 W_2(\alpha_0,\alpha_1)^2
 =\inf\int_0^1\int|v_t(x)|^2\,d\alpha_t(x)\,dt.
$$

<p>When motion is restricted to \(\Omega\), require each \(\alpha_t\) to be concentrated there and impose the continuity equation on \(\mathbb R^d\) after extension by zero; this encodes no flux through the boundary. Add the requirement \(\rho_t\le\kappa\). This can only increase the infimum. But Theorem 1 says that the ordinary optimal geodesic is feasible for the constrained problem, and its action is already \(W_2^2\). Thus the constrained and unconstrained values are equal.</p>
<p>The conclusion need not hold after changing these assumptions. A nonconvex domain may force particles around obstacles; a varying cap \(\kappa(x)\) may create a bottleneck; an additional running cost may favor paths other than the ordinary geodesic. Crowd-motion and congestion models can therefore behave differently. The theorem concerns a constant cap, a convex Euclidean domain, admissible endpoints, and pure kinetic transport.</p>

## Numerical experimentation: one-dimensional density bounds

<p>On the line, write \(Q_i\) for the endpoint quantiles. The interpolation is simply \(Q_t=(1-t)Q_0+tQ_1\). In the smooth strictly increasing example below, density satisfies \(\rho_t(Q_t(r))=1/Q_t'(r)\). A cap means \(Q_i'\ge1/\kappa\), a condition immediately preserved by interpolation.</p>
<p>Both endpoints are mixtures of localized Gaussians. Separate sliders select the source and target component counts \(k_0,k_1\), from one to eight; they need not be equal. With \(\varphi_\sigma(x)=(2\pi\sigma^2)^{-1/2}e^{-x^2/(2\sigma^2)}\), the initial choice \(k_0=k_1=2\) is</p>

$$
 \begin{aligned}
 \rho_0(x)&=0.55\varphi_\sigma(x+1.5)+0.45\varphi_\sigma(x-0.2),\\
 \rho_1(x)&=0.40\varphi_\sigma(x+0.2)+0.60\varphi_\sigma(x-1.5).
 \end{aligned}
$$

<p>The time slider interpolates the quantiles linearly, tracing the Wasserstein geodesic between the two mixtures. The bandwidth slider makes the Gaussian components narrower or broader. We invert the two Gaussian-mixture CDFs numerically, then evaluate the intermediate density using</p>

$$
 \rho_t(Q_t(r))=
 \left(\frac{1-t}{\rho_0(Q_0(r))}
       +\frac{t}{\rho_1(Q_1(r))}\right)^{-1}.
$$

<p>The dashed horizontal line is a certified common endpoint cap, close to the larger peak. For a mixture \(\rho(x)=\sum_{j=1}^k w_j\varphi_\sigma(x-m_j)\), all maxima lie between the extreme component centers: outside that interval every Gaussian varies in the same direction. Partition this interval into small cells \(I\). On each cell,</p>

$$
 \sup_{x\in I}\rho(x)\le
 \frac{1}{\sigma\sqrt{2\pi}}
 \sum_{j=1}^k w_j
 e^{-\operatorname{dist}(m_j,I)^2/(2\sigma^2)}.
$$

<p>Each term is bounded by evaluating its Gaussian at the closest point of the cell to its center. Taking the largest cell bound gives a global cap; for a single Gaussian, its peak is known exactly. The figure recomputes this bound for both mixtures when their counts or bandwidth change. The density plot uses a tight vertical range starting at zero; the right panel shows the corresponding quantiles.</p>
<figure><iframe class="idea-experiment" data-experiment="caps" title="Wasserstein interpolation between Gaussian mixtures with independently adjustable component counts and a certified density cap" src="{{ '/blog/preparations/assets/ot-lab/index.html?topic=caps' | relative_url }}" loading="lazy"></iframe><figcaption>Source density in red, target in blue, and the interpolated density in teal. Both endpoint laws live on the whole real line; the plotted rank interval omits only \(2\times10^{-9}\) of the mass, without renormalization. The harmonic-density formula gives the bound directly, with no constraint to enforce numerically.</figcaption></figure>

## References

<ol class="references">
<li id="ref-book">Gabriel Peyré. <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.15.2.22"><em>Optimal Transport for Machine Learners</em>, §15.2 and Proposition 15.22</a>. Book manuscript.</li>
<li id="ref-mccann">Robert J. McCann. <a href="https://www.math.toronto.edu/~mccann/papers/advances.pdf"><em>A Convexity Principle for Interacting Gases</em></a>. Advances in Mathematics 128(1), 153–179, 1997.</li>
<li id="ref-bb">Jean-David Benamou and Yann Brenier. <a href="https://doi.org/10.1007/s002110050002"><em>A Computational Fluid Mechanics Solution to the Monge–Kantorovich Mass Transfer Problem</em></a>. Numerische Mathematik 84, 375–393, 2000.</li>
<li id="ref-overview">Filippo Santambrogio. <a href="https://arxiv.org/abs/1609.03890"><em>{Euclidean, Metric, and Wasserstein} Gradient Flows: an Overview</em></a>. Bulletin of Mathematical Sciences 7, 87–154, 2017.</li>
</ol>
<p class="caption">For the relation between geodesic convexity, variational evolution, and density-constrained gradient flows, see also <a href="#ref-overview">[4]</a>.</p>
