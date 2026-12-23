---
title: "Different convergence rates in the central limit theorem"
subtitle: "Why Bernoulli and uniform sums approach a Gaussian at different Wasserstein rates."
description: "Why quantitative central limit theorems matter, and why symmetric Bernoulli and continuous uniform sums have different Wasserstein-1 convergence rates. Exact constants, lattice corrections, and interactive CDF error plots."
date: "2026-11-30"
topic: "Central limit theorem"
keywords:
  - "central limit theorem"
  - "CLT"
  - "Wasserstein-1 distance"
  - "W1"
  - "Gaussian approximation"
  - "sharp asymptotic constants"
  - "Bernoulli sums"
  - "symmetric lattice distributions"
  - "continuous uniform distribution"
  - "Irwin–Hall distribution"
  - "Edgeworth expansion"
  - "continuity correction"
  - "sawtooth error"
  - "lattice span"
  - "fourth cumulant"
  - "kurtosis"
  - "skewness"
  - "Hermite polynomials"
  - "Cramér condition"
  - "characteristic functions"
  - "cumulative distribution functions"
  - "CDF error"
  - "integrated remainder"
  - "tail estimates"
  - "Berry–Esseen theorem"
  - "Andrew Campbell Berry"
  - "Carl-Gustav Esseen"
  - "Kolmogorov distance"
  - "quantitative central limit theorem"
  - "Valentin Petrov"
  - "Rabi Bhattacharya"
  - "Ranga Rao"
  - "Gabriel Peyré"
  - "théorème central limite"
  - "approximation gaussienne"
  - "lois sur réseau"
  - "développement d'Edgeworth"
  - "vitesse de convergence"
proofs: true
embedded_experiment: true
---

<p>The central limit theorem justifies replacing a normalized sum of independent random variables by a Gaussian. This approximation underlies much of statistics, from estimating measurement errors to calculating threshold probabilities. But a limiting theorem alone does not tell us how many observations are needed for the approximation to be accurate.</p>
<p>Andrew C. Berry in 1941 and Carl-Gustav Esseen in 1942 independently gave quantitative bounds <a href="#ref-berry">[5]</a>, <a href="#ref-esseen">[6]</a>. For centered, unit-variance independent copies of a variable with finite third absolute moment, the Berry–Esseen theorem bounds the largest CDF error by a universal constant times that moment divided by \(\sqrt n\). Such an estimate controls the error in using Gaussian probabilities at any threshold. It is an upper bound, and particular distributions can converge faster.</p>
<p>Here we use the Wasserstein distance \(W_1\). It integrates the absolute CDF error over the line, so even regions far from the maximum can contribute. We compute the leading error for two simple distributions. Even though both are symmetric and bounded, they converge at different powers of the sample size. These sharper Wasserstein asymptotics are distinct from the original Berry–Esseen estimates.</p>

<!--more-->

<figure class="portrait-pair"><div class="portrait-pair-images"><div><img src="{{ '/blog/imgs/andrew-campbell-berry.jpg' | relative_url }}" width="147" height="184" alt="Andrew Campbell Berry, smiling and wearing glasses" loading="lazy"><p>Andrew C. Berry</p></div><div><img src="{{ '/blog/imgs/carl-gustav-esseen.jpg' | relative_url }}" width="395" height="441" alt="Carl-Gustav Esseen seated by a window, wearing glasses and a cardigan" loading="lazy"><p>Carl-Gustav Esseen</p></div></div><figcaption>Their independent quantitative analyses provide the historical starting point for our comparison. Berry's portrait is reproduced in <a href="https://pdyszewski.github.io/rpr1/tempo-zbie%C5%BCno%C5%9Bci-w-ctg.html">Dariusz Buraczewski and Piotr Dyszewski's probability lecture notes at the University of Wrocław</a>. Esseen's photograph comes from <a href="https://bernoullisociety.org/oldnews/02a/bn_3.html">Allan Gut and Lars Holst's obituary in <em>Bernoulli News</em>, May 2002</a>.</figcaption></figure>
<p>Compare a fair coin taking values \(\pm1\) with a continuous uniform variable on \([-\sqrt3,\sqrt3]\). Both have mean zero, variance one, and zero skewness. Yet their normalized sums satisfy</p>

$$
 \begin{aligned}
 W_1(\operatorname{Law}(S_n^{\mathrm B}),\gamma)
   &\sim\frac{1}{2\sqrt n},\\
 W_1(\operatorname{Law}(S_n^{\mathrm U}),\gamma)
   &\sim\frac{C_{\mathrm U}}n,
 \end{aligned}
$$

<p>where \(\gamma=\mathcal N(0,1)\) and</p>

$$
 C_{\mathrm U}
 =\frac{1+4e^{-3/2}}{10\sqrt{2\pi}}
 \approx0.0755.
$$

<p>The difference comes from the small staircases in the coin-sum CDF. Their width is still of order \(n^{-1/2}\), regardless of symmetry. This is the phenomenon behind <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.10.1.3">Propositions 10.3–10.4 of <em>Optimal Transport for Machine Learners</em></a> <a href="#ref-book">[1]</a>.</p>

<h2>The CDF formula for one-dimensional Wasserstein distance</h2>
<p>For probability laws \(\mu,\nu\) on the line with finite first moments,</p>

$$
 \begin{aligned}
 W_1(\mu,\nu)
 &=\inf_{(X,Y):\,X\sim\mu,\,Y\sim\nu}\mathbb E|X-Y|\\
 &=\int_{\mathbb R}|F_\mu(x)-F_\nu(x)|\,dx.
 \end{aligned}
$$

<p>The optimal coupling matches equal quantiles. The area between quantile graphs equals the area between the CDF graphs, which gives the second formula <a href="#ref-computational">[2]</a>. The absolute value matters: positive and negative CDF errors cannot cancel.</p>
<p>Let \(X_1,X_2,\ldots\) be independent copies of a centered, unit-variance variable \(X\), and put \(S_n=n^{-1/2}\sum_{i=1}^nX_i\). Write \(F_n\) for its CDF and \(\Phi,\phi\) for the standard Gaussian CDF and density. To evaluate the integral, we need to know how \(F_n-\Phi\) varies along the line. A bound on the maximum error leaves this information out.</p>

<h2>Lattice corrections</h2>
<p>A lattice of span \(h\) is a set \(a+h\mathbb Z\). The <em>maximal span</em> is the largest spacing of a lattice containing the support. The two values of a fair \(\pm1\) variable are \(2\) units apart. A lattice of spacing \(1\) also contains them, but the maximal span gives the actual spacing \(2/\sqrt n\) of the normalized sum.</p>
<p id="theorem-1"><strong>Theorem 1 (the symmetric lattice rate).</strong> Suppose \(X\) is symmetric, centered, has variance one, and has finite support contained in a lattice of maximal span \(h&gt;0\). Then</p>

$$
 W_1(\operatorname{Law}(S_n),\gamma)
 =\frac{h}{4\sqrt n}+o(n^{-1/2}).
$$

<p>Thus the fair-coin constant is \(1/2\).</p>
<details class="blog-proof"><summary>Proof: average the absolute continuity correction</summary><div class="blog-proof-body" markdown="1">
<p>The lattice Edgeworth expansion gives</p>

$$
 \begin{aligned}
 F_n(x)-\Phi(x)
 &=\frac h{\sqrt n}\,
   \psi\!\left(\frac{\sqrt n\,x-na}{h}\right)\phi(x)+r_n(x),\\
 \psi(u)&=\tfrac12-\{u\},\qquad
 \|r_n\|_{L^1}=o(n^{-1/2}),
 \end{aligned}
$$

<p>where \(\{u\}\) is the fractional part. Values at the jump points have no effect on the integral. Lattice local-limit and Edgeworth theory give this half-cell correction with \(\|r_n\|_\infty=O(n^{-1})\) <a href="#ref-petrov">[3]</a>, <a href="#ref-br">[4]</a>. A uniform fourth-moment bound then yields the stated \(L^1\) remainder by the <a href="#integrated-remainder">tail argument below</a>. Symmetry removes the smooth skewness term at order \(n^{-1/2}\).</p>
<p>The inequality \(\bigl||u+v|-|u|\bigr|\le|v|\) shows that the remainder changes the Wasserstein distance by \(o(n^{-1/2})\). The absolute sawtooth oscillates increasingly rapidly and has mean</p>

$$
 \int_0^1\left|\tfrac12-u\right|\,du=\frac14.
$$

<p>Consequently its integral against \(\phi\) tends to \(1/4\). To see this without a probabilistic argument, first use a compactly supported step function as weight: each interval contains an integer number of full periods plus two negligible partial periods. Then approximate \(\phi\) in \(L^1\), using the uniform bound \(|\psi|\le1/2\). Multiplying by \(h/\sqrt n\) proves the result. \(\square\)</p>
</div></details>
<p>Geometrically, one transports a smooth Gaussian mass within cells of width \(h/\sqrt n\) to lattice sites near their centers. The average distance to the center of an interval of width \(\delta\) is \(\delta/4\). The theorem gives this interpretation a precise form, with the same constant throughout this symmetric lattice class.</p>

<h2>Fourth-cumulant corrections for continuous laws</h2>
<p>For a symmetric law with a density, the staircase disappears. The first possible smooth correction comes from the fourth cumulant</p>

$$
 \kappa_4=\mathbb E[X^4]-3.
$$

<p>The value \(3\) is the fourth moment of a standard Gaussian, so \(\kappa_4\) measures a departure from Gaussian shape after variance and skewness have been matched.</p>
<p id="theorem-2"><strong>Theorem 2 (the symmetric density rate).</strong> Suppose \(X\) is symmetric, centered, has variance one, has a density, and has finite moments of every order. Then</p>

$$
 W_1(\operatorname{Law}(S_n),\gamma)
 =\frac{|\kappa_4|}{24n}
     \int_{\mathbb R}|x^3-3x|\phi(x)\,dx+o(n^{-1}).
$$

<p>These moment assumptions suffice for the argument. Some of them may be stronger than necessary. If \(\kappa_4=0\), the leading term vanishes and the formula gives just \(o(n^{-1})\).</p>
<details class="blog-proof"><summary>Proof: the first nonzero smooth Edgeworth term</summary><div class="blog-proof-body" markdown="1">
<p>For fixed frequency \(t\), the characteristic function has the expansion</p>

$$
 \mathbb E e^{itS_n}
 =e^{-t^2/2}
   \left(1+\frac{\kappa_4t^4}{24n}+o(n^{-1})\right).
$$

<p>Symmetry removes the cubic term. Fourier inversion suggests a fourth derivative of the Gaussian density; integrating once produces the third Hermite polynomial \(H_3(x)=x^3-3x\).</p>
<p>The Edgeworth theorem, together with a tail estimate, gives the integrated expansion</p>

$$
 F_n-\Phi
 =-\frac{\kappa_4}{24n}H_3\phi+r_n,
 \qquad \|r_n\|_{L^1}=o(n^{-1}).
$$

<p>The analytic input is the usual uniform Edgeworth expansion <a href="#ref-petrov">[3]</a>, <a href="#ref-br">[4]</a>. It applies because a density makes the characteristic function \(\chi(t)=\mathbb E e^{itX}\) tend to zero at infinity, so Cramér's condition \(\limsup_{|t|\to\infty}|\chi(t)|&lt;1\) holds. The fixed-frequency calculation alone would not justify integration over the entire line.</p>
<details class="blog-proof" id="integrated-remainder"><summary>Why the remainders in both theorems can be integrated</summary><div class="blog-proof-body" markdown="1">
<p>Use the uniform Edgeworth expansion through order \(n^{-2}\). Symmetry removes the terms of orders \(n^{-1/2}\) and \(n^{-3/2}\); the remaining correction after the displayed \(n^{-1}\) term is a Gaussian times a polynomial, of order \(n^{-2}\). Thus \(\|r_n\|_\infty=O(n^{-2})\).</p>
<p>Also \(\sup_n\mathbb E|S_n|^8&lt;\infty\). Indeed, expanding the eighth power, independence and centering eliminate every term with a singly occurring index. At most four distinct indices remain, giving \(O(n^4)\) terms before normalization by \(n^4\).</p>
<p>Put \(R_n=n^{1/4}\). Integrating the uniform bound on \([-R_n,R_n]\) gives \(O(n^{-7/4})\). Outside this interval, with \(Z\sim\gamma\),</p>

$$
 \begin{aligned}
 \int_{|x|\gt R_n}|F_n(x)-\Phi(x)|\,dx
 &\le\mathbb E(|S_n|-R_n)_+
      +\mathbb E(|Z|-R_n)_+\\
 &\le\frac{\mathbb E|S_n|^8+\mathbb E|Z|^8}{R_n^7}
 =O(n^{-7/4}).
 \end{aligned}
$$

<p>The tail of \(n^{-1}H_3\phi\) is exponentially small. Combining the central interval and the tails proves \(\|r_n\|_1=o(n^{-1})\). This is the step which a pointwise expansion cannot replace.</p>
<p>For Theorem 1, the same argument uses \(\|r_n\|_\infty=O(n^{-1})\) and uniformly bounded fourth moments. With the same \(R_n=n^{1/4}\), the central integral is \(O(n^{-3/4})\), and the tail is \(O(R_n^{-3})=O(n^{-3/4})\); the sawtooth times \(\phi\) has a Gaussian tail. Thus \(\|r_n\|_1=o(n^{-1/2})\), as required there.</p>
</div></details>
<p>Apply \(\bigl||u+v|-|u|\bigr|\le|v|\) and integrate to obtain the formula. \(\square\)</p>
</div></details>

<h2>The asymptotic constant for the uniform distribution</h2>
<p>For \(X\) uniform on \([-\sqrt3,\sqrt3]\), \(\mathbb E[X^4]=9/5\), so \(\kappa_4=-6/5\). The remaining Gaussian integral can be evaluated without numerical quadrature.</p>
<details class="blog-proof"><summary>Calculation: split at the roots of the Hermite polynomial</summary><div class="blog-proof-body" markdown="1">
<p>The roots of \(H_3(x)=x(x^2-3)\) are \(0,\pm\sqrt3\), and</p>

$$
 \frac{d}{dx}\bigl[(x^2-1)\phi(x)\bigr]
 =-(x^3-3x)\phi(x).
$$

<p>By symmetry and integration over the two positive intervals,</p>

$$
 \int_{\mathbb R}|x^3-3x|\phi(x)\,dx
 =2\phi(0)+8\phi(\sqrt3).
$$

<p>Multiplication by \(|\kappa_4|/24=1/20\) gives</p>

$$
 C_{\mathrm U}
 =\frac{\phi(0)+4\phi(\sqrt3)}{10}
 =\frac{1+4e^{-3/2}}{10\sqrt{2\pi}}.
$$

</div></details>
<p>There are two distinct mechanisms: a rapidly oscillating lattice error of order \(n^{-1/2}\), and a smooth kurtosis error of order \(n^{-1}\). Both are visible before taking any absolute-value integral.</p>

<h2>Numerical experimentation</h2>
<p>Choose the number of summands to compare the laws of \(S_n=(X_1+\cdots+X_n)/\sqrt n\). Both inputs are centered with variance one, so no further adjustment is needed to compare their sums with the standard Gaussian. The top panels show Bernoulli sums in blue and continuous uniform sums in red, with the same dashed Gaussian density and fixed horizontal and vertical scales.</p>
<p>Read the probability from the <em>area</em> of each bar: multiply its height by its width. For the Bernoulli sum, the atom at \(x_k=(2k-n)/\sqrt n\) has mass \(2^{-n}\binom nk\). Its bar is centered at \(x_k\), has the lattice width \(h_n=2/\sqrt n\), and height \(2^{-n}\binom nk/h_n\). The underlying law still puts all that mass at the center of the bar. The uniform sum is genuinely continuous. Its red bars show the exact probability of each interval of width \(0.25\), divided by that width, using the continuous Irwin–Hall CDF. The heights are not fitted to the Gaussian, and the window is not renormalized.</p>
<figure><iframe class="idea-experiment" data-experiment="clt" title="Normalized Bernoulli and uniform sums as probability bars, with Gaussian comparison and Wasserstein convergence errors" src="{{ '/blog/preparations/assets/ot-lab/index.html' | relative_url }}?topic=clt" loading="lazy"></iframe><figcaption>The upper panels compare the distributions themselves. The lower-left panel shows \(W_1\) and its leading asymptotics, with dots at the selected \(n\). The lower-right panel rescales the Bernoulli CDF error by \(\sqrt n\) and the uniform error by \(n\), so both leading shapes remain visible as the errors shrink. We compute the distances separately from the histograms by integrating the absolute CDF errors over the whole line, including the Gaussian tails.</figcaption></figure>
<p>The rescaled quantities \(\sqrt n\,W_1\) and \(nW_1\) approach \(1/2\) for Bernoulli input and \(C_{\mathrm U}\) for continuous uniform input, respectively. Both bar plots can look close to the Gaussian even while their errors decay at different rates.</p>
<p>This distinction matters numerically. If we first replace a uniform variable by a fixed finite grid, we have changed it into a lattice law. At sufficiently large \(n\), the lattice term dominates and the asymptotic rate changes. Increasing the quadrature resolution for the continuous CDF is legitimate; changing the input into discrete mass is a different experiment.</p>
<p>Likewise, the coin characteristic function \(\cos t\) returns to modulus one at arbitrarily large frequencies. It fails Cramér's condition. More generally, merely being nonlattice is weaker than satisfying that condition. Symmetry and arbitrarily many finite moments cannot remove the coin's lattice obstruction.</p>

<h2>References</h2>
<ol class="references">
<li id="ref-book">Gabriel Peyré. <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.10.1.3"><em>Optimal Transport for Machine Learners</em>, Proposition 10.3</a> and <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.10.1.4">Proposition 10.4</a>. Book manuscript.</li>
<li id="ref-computational">Gabriel Peyré and Marco Cuturi. <a href="https://arxiv.org/abs/1803.00567"><em>Computational Optimal Transport</em></a>. Foundations and Trends in Machine Learning 11(5–6), 355–607, 2019.</li>
<li id="ref-petrov">Valentin V. Petrov. <a href="https://doi.org/10.1007/978-3-642-65809-9"><em>Sums of Independent Random Variables</em></a>. Springer, 1975. Chapters VI–VII.</li>
<li id="ref-br">Rabi N. Bhattacharya and R. Ranga Rao. <a href="https://doi.org/10.1137/1.9780898719895"><em>Normal Approximation and Asymptotic Expansions</em></a>. SIAM, 2010; original edition 1976. Chapters 4–5.</li>
<li id="ref-berry">Andrew C. Berry. <a href="https://doi.org/10.1090/S0002-9947-1941-0003498-3"><em>The accuracy of the Gaussian approximation to the sum of independent variates</em></a>. Transactions of the American Mathematical Society 49(1), 122–136, 1941.</li>
<li id="ref-esseen">Carl-Gustav Esseen. <a href="https://jugander.github.io/rare/Esseen1942_OnTheLiapounoffLimitOfError.pdf"><em>On the Liapounoff limit of error in the theory of probability</em></a>. Arkiv för Matematik, Astronomi och Fysik 28A(9), 1–19, 1942.</li>
</ol>
