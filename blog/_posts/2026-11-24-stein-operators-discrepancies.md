---
title: "Stein operators and probability discrepancies"
subtitle: "Characterizing distributions by integration by parts, and measuring the failure of these identities."
description: "Stein identities characterize probability distributions. Their residuals control the Wasserstein distance; other test spaces give Fisher information and kernel discrepancies, with an interactive Gaussian-mixture example."
date: "2026-11-24"
topic: "Probability identities & discrepancies"
keywords:
  - "Stein operator"
  - "Stein identity"
  - "Stein characterization"
  - "Charles Stein"
  - "Gaussian integration by parts"
  - "normal distribution"
  - "Gaussian mixture"
  - "score function"
  - "logarithmic derivative"
  - "divergence form"
  - "Langevin Stein operator"
  - "Langevin diffusion"
  - "Ornstein Uhlenbeck"
  - "diffusion generator"
  - "Fokker Planck equation"
  - "Stein discrepancy"
  - "relative Fisher information"
  - "Fisher divergence"
  - "score matching"
  - "Hyvarinen"
  - "kernel Stein discrepancy"
  - "KSD"
  - "reproducing kernel Hilbert space"
  - "RKHS"
  - "goodness of fit"
  - "normalizing constant"
  - "Stein equation"
  - "probability metric"
  - "Kullback Leibler divergence"
  - "entropy dissipation"
  - "Wasserstein gradient flow"
  - "compactly supported test function"
  - "Gaussian moments"
  - "operateur de Stein"
  - "Wasserstein distance"
  - "Lipschitz observable"
  - "Kantorovich Rubinstein duality"
  - "Stein factors"
proofs: true
embedded_experiment: true
---

<p>For a standard Gaussian random variable \(Z\), integration by parts gives \(\mathbb E[f'(Z)]=\mathbb E[Zf(Z)]\). This is more than a formula for computing expectations: if a probability distribution satisfies it for every suitable test function, that distribution must be Gaussian.</p>
<p>Charles Stein used this characterization to study normal approximation <a href="#ref-stein">[1]</a>. Here we prove the identity and its converse, then extend them to smooth densities in several dimensions. Taking the largest violation over a unit ball of test functions gives a <em>Stein discrepancy</em>. Bounded-Lipschitz tests provide bounds on transport distances. Other choices of norm recover relative Fisher information or give a discrepancy computable from samples.</p>

<!--more-->

<figure class="portrait-figure"><img src="{{ '/blog/imgs/charles-stein-1982.jpg' | relative_url }}" width="400" height="283" loading="lazy" decoding="async" alt="Charles Stein in Berkeley in 1982, photographed by George M. Bergman"><figcaption>Charles Stein, Berkeley, 1982. George M. Bergman, Archives of the Mathematisches Forschungsinstitut Oberwolfach. Unmodified photograph, <a href="{{ '/blog/imgs/charles-stein-LICENSE.txt' | relative_url }}">GNU Free Documentation License 1.2</a>. <a href="https://opc.mfo.de/detail?photo_id=6059">Source</a> · <a href="https://commons.wikimedia.org/wiki/Template:George_Bergman_GFDL-1.2">Reuse permission</a>.</figcaption></figure>

<h2 id="gaussian-identity">Gaussian integration by parts</h2>
<p>Write \(\gamma(x)=(2\pi)^{-1/2}e^{-x^2/2}\) for the standard Gaussian density. Since \(\gamma'(x)=-x\gamma(x)\), define the one-dimensional Gaussian Stein operator by</p>


$$
\mathcal T_\gamma f(x)=f'(x)-xf(x)
 =\frac{(\gamma f)'(x)}{\gamma(x)}.
$$


<p>For \(f\in C_c^\infty(\mathbb R)\), meaning a smooth function with compact support,</p>


$$
\mathbb E_\gamma[\mathcal T_\gamma f]
 =\int_{\mathbb R}(\gamma f)'(x)\,dx=0.
$$


<p>The same calculation applies to noncompactly supported functions when the terms are integrable and the boundary term vanishes. In particular it applies to polynomials under a Gaussian. Choosing \(f(x)=1,x,x^2,x^3\) gives, successively, its first four moment identities. Laws with very different shapes can agree in their mean and second moment and thus give the same results for the first two tests.</p>
<p>For \(Z\sim\mathcal N(m,\sigma^2)\), with \(\sigma>0\), the corresponding identity is</p>


$$
\mathbb E[(Z-m)f(Z)]=\sigma^2\mathbb E[f'(Z)].
$$


<p>This follows either by rescaling or by differentiating the Gaussian density. Multiplying a Stein operator by a nonzero constant does not change its zero-expectation identities.</p>

<h2 id="experiment">Numerical experiment: Gaussian-mixture tests</h2>
<p>The dashed reference is always \(P=\mathcal N(0,1)\). Two sliders change the candidate distribution: the first separates and narrows three Gaussian components, while the second moves them together along the real line. Neither slider represents time. For \(\theta,b\in[-1,1]\), put</p>


$$
a=2\theta,\qquad \sigma=1-0.75|\theta|,
 \qquad m=1.5b,
$$




$$
\begin{aligned}
 Q_{\theta,b}={}&0.2\,\mathcal N(m-1.1a,\sigma^2)\\
 &+0.5\,\mathcal N(m-0.1a,\sigma^2)
 +0.3\,\mathcal N(m+0.9a,\sigma^2).
 \end{aligned}
$$


<p>At \(\theta=0\), the components coincide and give a single Gaussian. Setting both sliders to zero recovers the standard Gaussian exactly. As \(|\theta|\) increases, the bumps separate and their standard deviation decreases from \(1\) to \(1/4\); changing its sign reflects their relative arrangement. The position slider translates all three bumps without changing their weights or widths. In this family, the mean is \(m\) and the variance is \(\sigma^2+0.49a^2\): neither is constrained to match the reference.</p>
<p>The left panel displays the density. Each bar in the right panel corresponds to one test function \(f\) and shows its signed <em>Stein residual</em></p>


$$
R_f(\theta,b)=\mathbb E_{Q_{\theta,b}}[f'(X)]-
               \mathbb E_{Q_{\theta,b}}[Xf(X)].
$$


<p>Zero is at the vertical center: positive residuals extend upward, negative ones downward. A small sketch of \(f\) appears below each bar. To make every test's variation visible, its bar uses a separate fixed scale \(c_f\), calibrated over the full two-slider range, and displays \(R_f/c_f\). These scales do not change when a slider moves. Bar heights are therefore <em>not</em> directly comparable across tests; the numerical details give the unscaled expectations and scale factors. The function sketches also use their own vertical scales.</p>
<figure><iframe class="idea-experiment" data-experiment="stein" title="Gaussian mixtures and signed Stein residuals with separation and position controls" src="{{ '/blog/preparations/assets/stein-operator/index.html' | relative_url }}" loading="lazy" style="width:100%;height:950px;border:0;"></iframe><figcaption>Move and separate the bumps, then reset to the standard Gaussian to see all bars return to zero. Each bar shows the expectation of \(f'-xf\) on its own scale; the sketch underneath shows \(f\). We compute these expectations analytically from Gaussian moments and characteristic functions, without sampling.</figcaption></figure>
<p>For example, the tests \(f=1\) and \(f=x\) have residuals \(-\mathbb E X\) and \(1-\mathbb E X^2\). The next two, \(f=x^2-1\) and \(f=x^3-3x\), give \(3\mathbb E X-\mathbb E X^3\) and \(6\mathbb E X^2-\mathbb E X^4-3\). They probe more than the mean and variance. A finite panel of tests is not a certificate that an arbitrary distribution is Gaussian; the following characterization requires an entire function class.</p>

<h2 id="gaussian-characterization">Characterization of the Gaussian law</h2>
<p id="theorem-1"><strong>Theorem 1.</strong> A probability measure \(Q\) on \(\mathbb R\) is the standard Gaussian law if and only if</p>


$$
\int\mathcal T_\gamma f\,dQ=0
 \qquad\text{for every }f\in C_c^\infty(\mathbb R).
$$


<p>No moment assumption on \(Q\) is needed in this statement: both \(f'\) and \(xf\) are bounded and compactly supported. The characterization requires the identity for an infinite family of tests. Matching finitely many moments would leave other laws possible.</p>
<details class="blog-proof">
<summary>Proof: solve the first-order equation for centered tests</summary>
<div class="blog-proof-body" markdown="1">

<p>The forward implication was just proved. For the converse, first take a smooth, compactly supported function \(g\) with \(\int g\gamma=0\). The function</p>


$$
f(x)=\frac1{\gamma(x)}\int_{-\infty}^x g(t)\gamma(t)\,dt
$$


<p>is smooth and compactly supported: the integral vanishes before the support of \(g\), and also after it because its total integral is zero. Differentiation gives \(\mathcal T_\gamma f=g\), so the assumed identities imply \(\int g\,dQ=0\).</p>
<p>To handle an arbitrary \(h\in C_c^\infty\), fix a nonnegative bump \(\eta\in C_c^\infty\) with \(\int\eta\gamma=1\), and apply the previous argument to \(g=h-(\int h\gamma)\eta\). We obtain</p>


$$
\int h\,dQ=c\int h\gamma,
 \qquad c=\int\eta\,dQ.
$$


<p>Equality against all smooth compactly supported tests identifies the measures: \(Q=c\gamma(x)\,dx\). Since both have mass one, \(c=1\). \(\square\)</p>

</div>
</details>

<p>The equation used in this proof is also the starting point of <em>Stein's method</em>. For a bounded smooth observable \(h\), solve</p>


$$
\mathcal T_\gamma f_h=h-\mathbb E_\gamma h,
 \qquad
 f_h(x)=\frac1{\gamma(x)}\int_{-\infty}^x
 (h(t)-\mathbb E_\gamma h)\gamma(t)\,dt.
$$


<p>Whenever the expectations exist,</p>


$$
\mathbb E_Q h-\mathbb E_\gamma h
 =\mathbb E_Q[\mathcal T_\gamma f_h].
$$


<p>Thus an error in distribution becomes an expectation involving a derivative. Bounds on the solutions \(f_h\), uniform over a chosen class of observables \(h\), turn this identity into normal-approximation bounds. This is the link with questions about <a href="{{ '/blog/preparations/central-limit-wasserstein-constants.html' | relative_url }}">rates in the central limit theorem</a>.</p>

<h2 id="general-densities">Smooth densities and the divergence-form operator</h2>
<p>Let \(\Omega\subset\mathbb R^d\) be a connected open set, and let \(p\) be a strictly positive \(C^1\) probability density on \(\Omega\). Its <em>score</em> is the vector field</p>


$$
s_p(x)=\nabla\log p(x).
$$


<p>For a vector-valued test function \(f:\Omega\to\mathbb R^d\), define the <em>Langevin Stein operator</em></p>


$$
\boxed{\quad
 \mathcal T_p f
 =\operatorname{div}f+s_p\cdot f
 =\frac1p\operatorname{div}(pf).
 \quad}
$$


<p>The divergence is \(\operatorname{div}f=\sum_{j=1}^d\partial_j f_j\), so the output is a scalar. For every \(f\in C_c^1(\Omega;\mathbb R^d)\), integration of the divergence gives \(\mathbb E_p[\mathcal T_p f]=0\). The normalizing constant cancels: if \(p=e^{-V}/Z\), then \(s_p=-\nabla V\), whether or not \(Z\) can be computed.</p>
<p id="theorem-2"><strong>Theorem 2.</strong> Under these assumptions, a probability measure \(Q\) on \(\Omega\) equals \(p(x)\,dx\) if and only if \(\mathbb E_Q[\mathcal T_p f]=0\) for every \(f\in C_c^1(\Omega;\mathbb R^d)\).</p>
<details class="blog-proof">
<summary>Proof: the identities determine the density up to a constant</summary>
<div class="blog-proof-body" markdown="1">

<p>First suppose \(Q\) has a positive \(C^1\) density \(q\). Integration by parts against \(q\) gives</p>


$$
\mathbb E_q[\mathcal T_p f]
 =\int q\,(s_p-s_q)\cdot f
 =-\int q\,\nabla\log(q/p)\cdot f.
$$


<p>If this is zero for every compactly supported field, then \(\nabla\log(q/p)=0\). Connectedness implies \(q=cp\), and normalization gives \(c=1\).</p>
<p>The density assumption on \(Q\) is unnecessary. Define the locally finite measure \(d\nu=p^{-1}dQ\). Testing with \(f=g/p\) for \(g\in C_c^1(\Omega;\mathbb R^d)\) yields</p>


$$
\int\operatorname{div}g\,d\nu=0.
$$


<p>All distributional derivatives of \(\nu\) therefore vanish. Such a distribution is constant on a connected open set: locally convolve it with a smooth compactly supported mollifier; the result has zero gradient and is constant on each ball, and overlapping balls identify the constants. Passing to the limit gives \(\nu=c\,dx\). Thus \(Q=cp\,dx\), and normalization finishes the proof. \(\square\)</p>

</div>
</details>

<p>The assumptions have a purpose. On a smooth bounded domain, test fields extending to the boundary produce the boundary term \(\int_{\partial\Omega}pf\cdot n\); it must vanish. On a disconnected support, local tests cannot determine how much probability lies in each component. For a singular or discrete target, \(\nabla\log p\) is not available in this form; other Stein operators are needed. For instance, the Poisson law with mean \(\lambda\) satisfies \(\mathbb E[\lambda f(N+1)-Nf(N)]=0\) for bounded \(f\), by shifting the summation index. To extend Stein’s method to general distributions, one adapts the operator to the law. This avoids assuming a density formula valid for every measure <a href="#ref-ley">[2]</a>.</p>
<p>For \(P=\mathcal N(m,\Sigma)\), with \(\Sigma\) positive definite, the formula specializes to</p>


$$
\mathcal T_p f(x)=\operatorname{div}f(x)
 -\langle\Sigma^{-1}(x-m),f(x)\rangle.
$$


<p>Equivalently, scalar tests \(u\) satisfy \(\mathbb E[(X-m)u(X)]=\Sigma\mathbb E[\nabla u(X)]\). This is the multivariate Gaussian integration-by-parts identity.</p>

<h2 id="langevin-generator">The Langevin generator</h2>
<p>The first-order Stein operator acts on a vector field. Restricting it to gradient fields \(f=\nabla u\) gives a second-order operator on scalar functions:</p>


$$
\mathcal L_pu=\mathcal T_p(\nabla u)
 =\Delta u+s_p\cdot\nabla u
 =\frac1p\operatorname{div}(p\nabla u).
$$


<p>On \(\mathbb R^d\), with sufficient regularity and growth control for the diffusion to be well posed, this is the generator of</p>


$$
dX_t=s_p(X_t)\,dt+\sqrt2\,dB_t.
$$


<p>Here \(B_t\) is standard Brownian motion; the factor \(\sqrt2\) fixes the convention for the Laplacian. If \(q_t\) denotes the evolving density, its Fokker–Planck equation is</p>


$$
\partial_tq_t=\Delta q_t-\operatorname{div}(q_ts_p)
 =\operatorname{div}\!\left(q_t\nabla\log\frac{q_t}{p}\right).
$$


<p>Substituting \(q_t=p\) gives zero. Under the usual integrability and decay assumptions, \(p\) is invariant. For the standard Gaussian, this is the Ornstein–Uhlenbeck diffusion \(dX_t=-X_t\,dt+\sqrt2\,dB_t\). The distinction between \(\mathcal T_p\) and \(\mathcal L_p\) avoids confusing a vector-field identity with a scalar diffusion generator <a href="#ref-diffusion">[3]</a>.</p>

<h2 id="stein-discrepancies">From identities to discrepancies</h2>
<p>Fix a class \(\mathcal F\) of test fields on which the Stein identity holds under \(P\), and for which the following expectations under \(Q\) exist. Define</p>


$$
\mathcal S_{\mathcal F}(Q,P)
 =\sup_{f\in\mathcal F}\left|\mathbb E_Q[\mathcal T_p f]\right|.
$$


<p>Usually \(\mathcal F\) is a unit ball in a normed function space. The norm prevents a nonzero residual from being made arbitrarily large just by multiplying its test field. If the ball is symmetric, the absolute value can be omitted.</p>
<p>This quantity vanishes when \(Q=P\). Whether the converse holds depends on the test class: Theorem 2 uses all compactly supported fields, whereas a few polynomial tests miss many distributions. A Stein discrepancy is generally asymmetric, and is not automatically a distance or a divergence separating every pair of probability measures. The operator alone does not specify the discrepancy.</p>

<h3 id="flat-distance"><span id="wasserstein-bound">A Wasserstein bound</span></h3>
<p>Let \(Q\) be a probability measure on \(\mathbb R\) with finite first moment. Its Wasserstein distance to the standard Gaussian is the least average distance needed to transport one law to the other:</p>


$$
W_1(Q,\gamma)
 =\inf_{\pi\in\Pi(Q,\gamma)}\int_{\mathbb R^2}|x-y|\,d\pi(x,y).
$$


<p>Here \(\Pi(Q,\gamma)\) consists of joint laws with marginals \(Q\) and \(\gamma\). Kantorovich–Rubinstein duality expresses the same distance using observables:</p>


$$
W_1(Q,\gamma)
 =\sup_{\operatorname{Lip}(h)\le1}
 |\mathbb E_Qh-\mathbb E_\gamma h|.
$$


<p>There is no bound on the amplitude of \(h\). The Stein equation converts these Lipschitz observables into tests for the discrepancy</p>


$$
S_\gamma(Q)
 =\sup_{\substack{f\in C^1(\mathbb R)\\
 \|f\|_\infty\le1,\;\|f'\|_\infty\le1}}
 \left|\mathbb E_Q[f'(X)-Xf(X)]\right|.
$$


<p>The first-moment assumption makes these expectations finite, since \(|f'(x)-xf(x)|\le1+|x|\). Gaussian integration by parts gives \(S_\gamma(\gamma)=0\).</p>
<p id="theorem-3"><strong>Theorem 3 (Wasserstein bound).</strong> For every probability measure \(Q\) with finite first moment,</p>


$$
\boxed{\quad
 W_1(Q,\gamma)\le S_\gamma(Q).
 \quad}
$$


<details class="blog-proof">
<summary>Proof using the Gaussian Stein equation</summary>
<div class="blog-proof-body" markdown="1">

<p>Take any 1-Lipschitz \(h\), possibly unbounded. Subtracting \(h(0)\) changes neither the difference of expectations nor the centered Stein equation, so we may assume \(h(0)=0\). Then \(|h(x)|\le|x|\), and both expectations exist. Write \(\gamma(h)=\mathbb E_\gamma h\). The function</p>


$$
f_h(x)=\frac1{\gamma(x)}\int_{-\infty}^x
 (h(t)-\gamma(h))\gamma(t)\,dt
$$


<p>belongs to \(C^1\) and solves \(\mathcal T_\gamma f_h=h-\gamma(h)\). The Gaussian <em>Stein-factor bounds</em> apply to all Lipschitz observables, including unbounded ones <a href="#ref-gaunt">[8]</a>:</p>


$$
\begin{aligned}
 \|f_h\|_\infty&\le\operatorname{Lip}(h)\le1,\\
 \|f_h'\|_\infty&\le\sqrt{2/\pi}\,\operatorname{Lip}(h)\le1.
 \end{aligned}
$$


<p>The Lipschitz constant alone controls these estimates, even when \(\|h\|_\infty\) is infinite. Thus \(f_h\) is admissible in \(S_\gamma\). Integrating its equation against the probability measure \(Q\) gives</p>


$$
\begin{aligned}
 |\mathbb E_Qh-\mathbb E_\gamma h|
 &=\left|\mathbb E_Q[\mathcal T_\gamma f_h]\right|\\
 &\le S_\gamma(Q).
 \end{aligned}
$$


<p>Take the supremum over all 1-Lipschitz \(h\), and apply Kantorovich–Rubinstein duality. \(\square\)</p>

</div>
</details>

<p>The observable \(h\) and the Stein test function \(f\) play different roles: \(h\) is merely 1-Lipschitz, while both \(f\) and \(f'\) are bounded. The upper bound can be strict. For example, \(S_\gamma(\delta_0)=1\), attained by \(f(x)=\tanh x\), whereas \(W_1(\delta_0,\gamma)=\mathbb E_\gamma|X|=\sqrt{2/\pi}\).</p>

<h3 id="fisher-information">An L² unit ball: relative Fisher information</h3>
<p>Suppose now that \(q,p\) are positive \(C^1\) densities on the same connected domain. Take the candidate-dependent unit ball</p>


$$
\mathcal F_q=
 \left\{f\in C_c^1(\Omega;\mathbb R^d):
 \int\|f\|^2q\le1\right\}.
$$


<p id="proposition-1"><strong>Proposition 1.</strong> If the relative Fisher information is finite, then</p>


$$
\mathcal S_{\mathcal F_q}(Q,P)^2=I(Q\mid P),
 \qquad
 I(Q\mid P)=\int\left\|\nabla\log\frac qp\right\|^2q.
$$


<details class="blog-proof">
<summary>Proof by L² duality</summary>
<div class="blog-proof-body" markdown="1">

<p>The integration-by-parts formula in Theorem 2 reads \(\mathbb E_q[\mathcal T_pf]=\langle s_p-s_q,f\rangle_{L^2(q)}\). Cauchy–Schwarz gives the upper bound \(\sqrt{I(Q\mid P)}\). For the reverse inequality, approximate \((s_p-s_q)/\sqrt I\) in \(L^2(q)\) by compactly supported \(C^1\) fields and normalize them into the unit ball. Such fields are dense in \(L^2(q)\). Their pairings tend to \(\sqrt I\). The case \(I=0\) is immediate. \(\square\)</p>

</div>
</details>

<p>Thus relative Fisher information is the <em>square</em> of this Stein discrepancy. It measures the mismatch of the two scores, averaged under \(q\). For example,</p>


$$
Q=\mathcal N(m,\sigma^2),\quad P=\mathcal N(0,1)
 \quad\Longrightarrow\quad
 I(Q\mid P)=m^2+(\sigma-\sigma^{-1})^2.
$$


<p>To check the formula, write \(X=m+\sigma Z\): then \(s_q(X)-s_p(X)=m+(\sigma-\sigma^{-1})Z\). More generally, using an \(L^r(q)\) unit ball, with \(1\lt r\lt\infty\), gives the \(L^{r'}(q)\) norm of the score difference, where \(1/r+1/r'=1\). These discrepancies compare scores and generally fall outside the class of Csiszár \(f\)-divergences.</p>
<p>This also explains <em>score matching</em> <a href="#ref-score-matching">[4]</a>. Under sufficient regularity, integrability of the displayed terms, and vanishing boundary terms, expanding the square gives</p>


$$
\tfrac12 I(Q\mid P)
 =\mathbb E_q\!\left[\tfrac12\|s_p\|^2+
 \operatorname{div}s_p\right]
 +\tfrac12\mathbb E_q\|s_q\|^2.
$$


<p>The last term does not depend on the model \(p\). Thus one can fit its score using expectations under the data distribution without evaluating the data score \(s_q\) or the model's normalizing constant. This objective is not the full Fisher information for an empirical measure, which has no smooth positive density.</p>

<h3 id="kernel-discrepancy">An RKHS unit ball: a sample-based discrepancy</h3>
<p>For a discrepancy that can be evaluated directly on samples, take a smooth positive-definite kernel \(k(x,y)\) and its reproducing kernel Hilbert space \(\mathcal H_k\). For vector fields use the product space \(\mathcal H_k^d\), with squared norm equal to the sum of the component squared norms. Assume its fields satisfy the Stein identity for \(p\), derivatives reproduce in the RKHS, and the feature expectations below are integrable. The unit ball gives the <em>kernel Stein discrepancy</em> (KSD), developed for goodness-of-fit testing in <a href="#ref-liu">[5]</a> and <a href="#ref-chwialkowski">[6]</a>.</p>
<p id="proposition-2"><strong>Proposition 2.</strong> With \(X,Y\) independent and distributed according to \(Q\),</p>


$$
\operatorname{KSD}_k(Q,P)^2
 =\mathbb E[k_p(X,Y)],
$$




$$
\begin{aligned}
 k_p(x,y)={}&k(x,y)s_p(x)\cdot s_p(y)\\
 &+s_p(x)\cdot\nabla_y k(x,y)
 +s_p(y)\cdot\nabla_x k(x,y)\\
 &+\operatorname{tr}(\nabla_x\nabla_y k(x,y)).
 \end{aligned}
$$


<details class="blog-proof">
<summary>Proof using the reproducing property</summary>
<div class="blog-proof-body" markdown="1">

<p>Derivative reproduction gives the feature field</p>


$$
\xi_p(x)=s_p(x)k(x,\cdot)+\nabla_x k(x,\cdot)
 \in\mathcal H_k^d,
$$


<p>such that \(\mathcal T_p f(x)=\langle f,\xi_p(x)\rangle_{\mathcal H_k^d}\). Consequently the supremum over the unit ball is \(\|w_Q\|_{\mathcal H_k^d}\), where \(w_Q=\mathbb E_Q\xi_p(X)\). Squaring, taking two independent copies, and expanding the inner product gives the formula, since \(k_p(x,y)=\langle\xi_p(x),\xi_p(y)\rangle\). A sufficient integrability condition is \(\mathbb E_Q\|\xi_p(X)\|&lt;\infty\). \(\square\)</p>

</div>
</details>

<p>For example, the Gaussian kernel \(k(x,y)=\exp(-\|x-y\|^2/(2h^2))\), with bandwidth \(h>0\), has explicit derivatives. Its Stein kernel is</p>


$$
k_p(x,y)=k(x,y)\left[
 s_p(x)\cdot s_p(y)
 +\frac{(s_p(x)-s_p(y))\cdot(x-y)}{h^2}
 +\frac d{h^2}-\frac{\|x-y\|^2}{h^4}\right].
$$


<p>For the empirical measure \(Q_n=n^{-1}\sum_i\delta_{x_i}\), the squared KSD is exactly</p>


$$
\operatorname{KSD}_k(Q_n,P)^2
 =\frac1{n^2}\sum_{i,j=1}^n k_p(x_i,x_j).
$$


<p>It requires only the sample locations, the target score, and kernel derivatives. The diagonal terms are included, and the result is nonnegative. The off-diagonal unbiased estimator used in statistical testing is a different quantity and can be negative.</p>
<p>A caution: not every kernel gives a separating discrepancy, and even separation does not imply that a vanishing discrepancy forces weak convergence. Gorham and Mackey give counterexamples for commonly used kernels and conditions under which other kernels do control convergence <a href="#ref-gorham">[7]</a>. What a small discrepancy tells us about the distribution therefore depends on the test space.</p>

<h2 id="entropy-dissipation">Relative entropy and Langevin evolution</h2>
<p>The Fisher example has a useful interpretation in optimal transport. For smooth positive densities on \(\mathbb R^d\) with finite \(\operatorname{KL}(q\mid p)\), let \(q_t=(\mathrm{Id}+tf)_\#q\) for a smooth compactly supported vector field \(f\). Differentiating relative entropy at \(t=0\) gives</p>


$$
\left.\frac d{dt}\operatorname{KL}(q_t\mid p)\right|_{t=0}
 =-\mathbb E_q[\mathcal T_p f].
$$


<details class="blog-proof">
<summary>Proof by change of variables</summary>
<div class="blog-proof-body" markdown="1">

<p>For sufficiently small \(t\), \(F_t(x)=x+tf(x)\) is a diffeomorphism. The change-of-variables formula yields</p>


$$
\operatorname{KL}((F_t)_\#q\mid p)
 =\int q(x)\left[
 \log q(x)-\log\det(I+tDf(x))-\log p(F_t(x))
 \right]dx.
$$


<p>Assuming the entropy is finite, differentiation of the varying terms is justified by compact support and smoothness. Their derivatives at zero are \(-\operatorname{div}f\) and \(-s_p\cdot f\). \(\square\)</p>

</div>
</details>

<p>The largest instantaneous entropy decrease among fields of \(L^2(q)\) norm at most one is therefore \(\sqrt{I(Q\mid P)}\). Along the Langevin Fokker–Planck equation, integration by parts gives the corresponding dissipation identity</p>


$$
\begin{aligned}
 \frac d{dt}\operatorname{KL}(q_t\mid p)
 &=\int\log(q_t/p)\,
 \operatorname{div}\!\left(q_t\nabla\log(q_t/p)\right)\\
 &=-I(Q_t\mid P).
 \end{aligned}
$$


<p>Here smoothness, integrability, and decay are needed to justify differentiation and remove boundary terms. This is the same quantity that appears in <a href="{{ '/blog/preparations/logarithmic-sobolev-wasserstein-pl.html' | relative_url }}">logarithmic Sobolev inequalities and convergence of Langevin diffusion</a>. A small Fisher information measures a small entropy gradient; converting it into an entropy or distance bound needs an additional inequality.</p>

<h2 id="bibliography">Bibliography</h2>
<ol class="references">
<li id="ref-stein">Charles Stein. <em>A bound for the error in the normal approximation to the distribution of a sum of dependent random variables</em>. Proceedings of the Sixth Berkeley Symposium on Mathematical Statistics and Probability, Vol. II, 583–602, 1972. <a href="https://digicoll.lib.berkeley.edu/record/113245">Paper</a>.</li>
<li id="ref-ley">Christophe Ley and Yvik Swan. <em>Stein's density approach and information inequalities</em>. Electronic Communications in Probability 18, no. 7, 2013. <a href="https://arxiv.org/abs/1210.3921">Paper</a>.</li>
<li id="ref-diffusion">Jackson Gorham, Andrew B. Duncan, Sebastian J. Vollmer, and Lester Mackey. <em>Measuring sample quality with diffusions</em>. Annals of Applied Probability 29(5), 2884–2928, 2019. <a href="https://arxiv.org/abs/1611.06972">Paper</a>.</li>
<li id="ref-score-matching">Aapo Hyvärinen. <em>Estimation of Non-Normalized Statistical Models by Score Matching</em>. Journal of Machine Learning Research 6, 695–709, 2005. <a href="https://jmlr.org/papers/v6/hyvarinen05a.html">Paper</a>.</li>
<li id="ref-liu">Qiang Liu, Jason Lee, and Michael Jordan. <em>A Kernelized Stein Discrepancy for Goodness-of-fit Tests</em>. ICML, PMLR 48, 276–284, 2016. <a href="https://proceedings.mlr.press/v48/liub16.html">Paper</a>.</li>
<li id="ref-chwialkowski">Kacper Chwialkowski, Heiko Strathmann, and Arthur Gretton. <em>A Kernel Test of Goodness of Fit</em>. ICML, PMLR 48, 2606–2615, 2016. <a href="https://proceedings.mlr.press/v48/chwialkowski16.html">Paper</a>.</li>
<li id="ref-gorham">Jackson Gorham and Lester Mackey. <em>Measuring Sample Quality with Kernels</em>. ICML, PMLR 70, 1292–1301, 2017. <a href="https://proceedings.mlr.press/v70/gorham17a.html">Paper</a>.</li>
<li id="ref-gaunt">Robert E. Gaunt. <em>On Stein factors in Stein's method for normal approximation</em>. Statistics &amp; Probability Letters 219, 110339, 2025. <a href="https://arxiv.org/abs/2410.05475">Paper</a>.</li>
</ol>
