---
title: "Wasserstein distance without quantiles"
subtitle: "An exact formula for one-dimensional quadratic transport in terms of the two cumulative distribution functions."
description: "A triangle-area proof of the exact one-dimensional quadratic Wasserstein formula using only CDFs, with numerical quadrature and an unbiased estimator."
date: "2026-12-02"
topic: "One-dimensional transport"
keywords:
  - "CDF-only Wasserstein formula"
  - "cumulative distribution functions"
  - "inverse CDF"
  - "quantile functions"
  - "one-dimensional optimal transport"
  - "quadratic Wasserstein distance"
  - "W2"
  - "monotone coupling"
  - "triangle-area identity"
  - "Tonelli theorem"
  - "positive-part integral"
  - "triangular quadrature"
  - "centroid quadrature"
  - "unbiased Monte Carlo estimator"
  - "CDF approximation error"
  - "finite-window clipping"
  - "tail bounds"
  - "Gaussian mixtures"
  - "distributed empirical data"
  - "data-parallel estimation"
  - "sliced Wasserstein distance"
  - "Sergey Bobkov"
  - "Michel Ledoux"
  - "Eustasio del Barrio"
  - "Christophe Vauthier"
  - "Quentin Mérigot"
  - "Anna Korba"
  - "Gabriel Peyré"
  - "fonction de répartition"
  - "distance de Wasserstein"
  - "transport sans quantiles"
  - "estimation sans inversion"
  - "intégration numérique"
proofs: true
embedded_experiment: true
---

<p>One-dimensional optimal transport is often introduced as a sorting problem: line up the source and target quantiles, and match equal ranks. This gives an exact formula for Wasserstein distance. But sometimes a cumulative distribution function is easy to evaluate while its inverse is inconvenient. Gaussian mixtures are one example; data distributed across many machines are another.</p>
<p>For the quadratic distance, an exact alternative uses only CDF values. It works with atoms as well as densities, and can be evaluated by numerical integration or sampling. The proof is a change in integration order over a triangular region. The identity is recorded by Bobkov and Ledoux, who credit Eustasio del Barrio <a href="#ref-bobkov">[1]</a>. Its recent use for data-parallel sliced-Wasserstein estimation is due to Vauthier, Mérigot, and Korba <a href="#ref-cdf">[2]</a>. The formula also appears as <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.2.6.45">Proposition 2.45 in my book</a> <a href="#ref-book">[3]</a>.</p>

<!--more-->

<h2>A CDF formula for quadratic Wasserstein distance</h2>
<p>For a probability law \(\alpha\) on \(\mathbb R\), write</p>

$$
  F_\alpha(x)=\alpha((-\infty,x]),
  \qquad
  Q_\alpha(r)=\inf\{x:F_\alpha(x)\ge r\}.
$$

<p>The <em>square</em> of the quadratic Wasserstein distance is the least mean squared displacement over all couplings. If both laws have finite second moment, monotone matching gives</p>

$$
  W_2^2(\alpha,\beta)
  =\int_0^1|Q_\alpha(r)-Q_\beta(r)|^2\,dr.
$$

<p>We keep the optimal coupling and change the order in which its cost is integrated. For \(x&lt;y\), define the nonnegative function</p>

$$
  H(x,y)
  =(F_\alpha(x)-F_\beta(y))_+
   +(F_\beta(x)-F_\alpha(y))_+,
$$

<p>where \(a_+=\max(a,0)\). The first term measures how many quantile levels have their source position to the left of \(x\) and target position to the right of \(y\). The second records motion in the opposite direction.</p>
<p id="theorem-1"><strong>Theorem 1 (the CDF-only formula).</strong> For \(\alpha,\beta\in\mathcal P_2(\mathbb R)\),</p>

$$
  W_2^2(\alpha,\beta)
  =2\int_{\mathbb R}\int_x^\infty H(x,y)\,dy\,dx.
$$

<p>If both laws are supported in \([a,b]\), the integration region reduces to the triangle \(a&lt;x&lt;y&lt;b\). No continuity or density assumption is needed.</p>
<details class="blog-proof">
<summary>Proof: integrate the triangle swept out by each matched pair</summary>
<div class="blog-proof-body" markdown="1">
<p>For \(u&lt;v\), the region \(u\le x&lt;y&lt;v\) is a triangle of area \((v-u)^2/2\). Thus, for arbitrary \(u,v\),</p>

$$
  |u-v|^2
  =2\iint_{x\lt y}
  \left[
  \mathbf1_{\{u\le x,\ y\lt v\}}
  +\mathbf1_{\{v\le x,\ y\lt u\}}
  \right]dx\,dy.
$$

<p>Substitute \(u=Q_\alpha(r)\), \(v=Q_\beta(r)\), and integrate over \(r\in(0,1)\). The generalized-inverse identities give, up to irrelevant endpoints,</p>

$$
  \begin{aligned}
  Q_\alpha(r)\le x&\iff r\le F_\alpha(x),\\
  Q_\beta(r)\gt y&\iff r\gt F_\beta(y).
  \end{aligned}
$$

<p>The set of \(r\)'s satisfying both has length \((F_\alpha(x)-F_\beta(y))_+\). The reverse direction gives the other positive part. All integrands are nonnegative, so Tonelli's theorem permits the change in integration order, even before finiteness is established. The second moments make the resulting Wasserstein value finite. \(\square\)</p>
</div></details>
<p>The formula requires both the triangular region and two different thresholds \(x,y\). Replacing the triangle by the full square would give a different value. The integral \(\int|F_\alpha(x)-F_\beta(x)|^2\,dx\) gives a Cramér-type discrepancy, which generally differs from \(W_2^2\). In contrast, \(W_1=\int|F_\alpha-F_\beta|\) does use a single threshold.</p>

<h2>An example with sinusoidal density</h2>
<p>Take the uniform law \(\beta\) on \([0,1]\), and let \(\alpha\) have density</p>

$$
  \rho_\alpha(x)=1+\lambda\sin(2\pi x),
  \qquad |\lambda|\lt 1.
$$

<p>Its CDF is explicit:</p>

$$
  F_\alpha(x)=x+\frac{\lambda}{2\pi}(1-\cos(2\pi x)),
  \qquad 0\le x\le1.
$$

<p>Although its inverse has no comparably simple expression, the exact transport cost is</p>

$$
  W_2^2(\alpha,\beta)=\frac{3\lambda^2}{8\pi^2}.
$$

<details class="blog-proof">
<summary>Proof: for a uniform target, the source CDF is the transport map</summary>
<div class="blog-proof-body" markdown="1">
<p>The density is strictly positive, so \(F_\alpha\) is increasing and sends \(\alpha\) to the uniform law. It is therefore the optimal map. Consequently,</p>

$$
  W_2^2(\alpha,\beta)
  =\int_0^1|F_\alpha(x)-x|^2
              (1+\lambda\sin(2\pi x))\,dx.
$$

<p>The integral of \((1-\cos(2\pi x))^2\) is \(3/2\). Its product with \(\sin(2\pi x)\) integrates to zero, either by symmetry under \(x\mapsto1-x\) or by direct differentiation. This gives the claimed value. \(\square\)</p>
</div></details>
<p>This provides an independent reference for the numerical CDF integral. With \(\lambda=0.6\), the value is \(0.135/\pi^2\). Refining the integration grid converges to this value, although individual errors need not decrease monotonically with every choice of grid size. The identity itself has no numerical error.</p>
<p>In the experiment, both \(\alpha\) (red) and \(\beta\) (blue) belong to this sinusoidal family on \([0,1]\), with independent amplitudes \(\lambda_\alpha\) and \(\lambda_\beta\). A positive amplitude moves mass toward the left half; a negative one moves it toward the right. Set one amplitude to zero to make that law uniform and check the closed-form cost for the other amplitude, or set both amplitudes equal to see the integrand vanish.</p>
<figure>
  <iframe class="idea-experiment" data-experiment="cdf" title="Two distributions, their cumulative functions, and the CDF-only Wasserstein integrand" src="{{ '/blog/preparations/assets/ot-lab/index.html' | relative_url }}?topic=cdf" loading="lazy"></iframe>
  <figcaption>The first two panels show the densities and their cumulative functions, in the same colors. The third shades \(H(x,y)\) on the ordered triangle \(x&lt;y\), using a fixed color scale as the laws change. Twice the integral over this triangle is \(W_2^2\). The resolution slider controls the quadrature: off-diagonal cells use their midpoints and the diagonal half-cells use their triangular centroids. The heatmap uses a coarser grid if needed to keep the display responsive.</figcaption>
</figure>

<h2>An unbiased Monte Carlo estimator</h2>
<p>For compactly supported laws, the formula gives an unbiased Monte Carlo estimator. Draw two independent uniforms on \([a,b]\), sort them into \(X&lt;Y\), and evaluate \(H(X,Y)\). The sorted pair is uniform on the triangle, whose area is \((b-a)^2/2\).</p>
<p id="proposition-1"><strong>Proposition 1 (an unbiased CDF estimator).</strong> For independent triangle samples \((X_\ell,Y_\ell)\), set</p>

$$
  \widehat D_L
  =\frac{(b-a)^2}{L}\sum_{\ell=1}^L H(X_\ell,Y_\ell).
$$

<p>Then</p>

$$
  \mathbb E\widehat D_L=W_2^2(\alpha,\beta),
  \qquad
  \operatorname{Var}(\widehat D_L)
  \le\frac{(b-a)^4}{4L}.
$$

<details class="blog-proof">
<summary>Proof: use the area factor and a bounded random variable</summary>
<div class="blog-proof-body" markdown="1">
<p>Theorem 1 and the triangle area give \(W_2^2=(b-a)^2\mathbb EH(X,Y)\). For \(x&lt;y\), the two positive parts cannot both be positive. Otherwise monotonicity of the CDFs would imply</p>

$$
  F_\alpha(x)\gt F_\beta(y)\ge F_\beta(x)
  \gt F_\alpha(y)\ge F_\alpha(x),
$$

<p>a contradiction. Hence \(0\le H\le1\). A random variable in \([0,1]\) has variance at most \(1/4\), and averaging \(L\) independent copies divides the variance by \(L\). \(\square\)</p>
</div></details>
<p>This unbiasedness assumes exact CDF evaluations. With empirical CDFs, condition on the data. The Monte Carlo average then estimates the squared Wasserstein distance between the empirical laws without bias. For the population laws, the positive part in the integrand can introduce bias.</p>
<p>Errors in evaluating genuine CDFs can nevertheless be controlled. If two approximating laws on \([a,b]\) satisfy \(\|\widehat F_\alpha-F_\alpha\|_\infty\le\delta_\alpha\) and \(\|\widehat F_\beta-F_\beta\|_\infty\le\delta_\beta\), then</p>

$$
  \left|W_2^2(\widehat\alpha,\widehat\beta)
         -W_2^2(\alpha,\beta)\right|
  \le (b-a)^2(\delta_\alpha+\delta_\beta).
$$

<p>Indeed, the two positive parts cannot be simultaneously positive, so \(H\) is the maximum of zero and the two CDF differences. Changing each difference by at most \(\delta_\alpha+\delta_\beta\) changes their maximum by at most that amount. Integrate over a triangle of area \((b-a)^2/2\). This bound concerns CDF approximation; quadrature or Monte Carlo error must still be added separately.</p>

<h2>Gaussian mixtures and truncation</h2>
<p>A Gaussian-mixture CDF is a weighted sum of Gaussian CDFs. It can be evaluated directly, whereas evaluating its inverse requires root finding. For unbounded laws, restricting the formula to a finite triangle has a precise interpretation: it computes the distance between the laws <em>clipped</em> to that interval.</p>
<details class="blog-proof">
<summary>Controlled truncation: what a finite integration interval actually computes</summary>
<div class="blog-proof-body" markdown="1">
<p>For \(I=[a,b]\), let \(P_I(x)=\max(a,\min(b,x))\), \(\alpha_I=(P_I)_\#\alpha\), and \(\beta_I=(P_I)_\#\beta\). Their CDFs agree with the original ones in the interior of \(I\). Therefore</p>

$$
  D_I:=2\int_a^b\int_x^b H(x,y)\,dy\,dx
      =W_2^2(\alpha_I,\beta_I).
$$

<p>Define the root-mean-square clipping displacement by</p>

$$
  \delta_I(\alpha)
  =\left(\int\operatorname{dist}(x,I)^2\,d\alpha(x)\right)^{1/2}.
$$

<p>Clipping both coordinates of a coupling cannot increase its displacement, because \(P_I\) is 1-Lipschitz. Hence \(W_2(\alpha_I,\beta_I)\le W_2(\alpha,\beta)\). The triangle inequality and the explicit couplings \(x\mapsto P_I(x)\) give the reverse estimate with a tail error:</p>

$$
  0\le W_2(\alpha,\beta)-\sqrt{D_I}
    \le\delta_I(\alpha)+\delta_I(\beta).
$$

<p>Thus finite-window integration underestimates the true distance by a controlled amount. The bound also depends on how far the mass lies outside the interval: each displacement enters quadratically.</p>
</div></details>
<p>For distributed empirical data, each worker can contribute its local count below a threshold. Adding these weighted counts gives the global CDF. The CDFs must be aggregated <em>before</em> taking the positive parts; averaging local Wasserstein distances solves a different problem.</p>
<p>The same idea applies after projecting high-dimensional measures onto a line. For a direction \(\theta\), compute the CDFs of \(\theta^\top X\) and \(\theta^\top Y\), apply the formula, and average the resulting <em>squared</em> distances over uniformly sampled directions. This estimates the square of the <em>sliced</em> Wasserstein distance; take a square root to obtain the distance itself. It is a different metric from the full high-dimensional Wasserstein distance. The recent paper <a href="#ref-cdf">[2]</a> develops estimators tailored to this setting.</p>
<p>A two-dimensional quadrature is not necessarily cheaper than one-dimensional quantile integration or sorting a sample. The formula is useful when CDF values are easier to obtain, as for some structured distributions and distributed datasets. For other transport algorithms, see <a href="#ref-computational">[4]</a>.</p>

<h2>References</h2>
<ol class="references">
  <li id="ref-bobkov">Sergey Bobkov and Michel Ledoux. <a href="https://doi.org/10.1090/memo/1259"><em>One-Dimensional Empirical Measures, Order Statistics, and Kantorovich Transport Distances</em></a>. <em>Memoirs of the American Mathematical Society</em> 261(1259), 2019. <a href="https://www-users.cse.umn.edu/~bobko001/papers/2019_Memoirs%20BL%20One-dimensional%20Empirical%20Measures.pdf">Author-hosted PDF</a>.</li>
  <li id="ref-cdf">Christophe Vauthier, Quentin Mérigot, and Anna Korba. <a href="https://arxiv.org/abs/2606.30310"><em>Highly Data Parallelizable Estimation of the Sliced-Wasserstein Distance Using Cumulative Distribution Functions</em></a>. arXiv:2606.30310, 2026.</li>
  <li id="ref-book">Gabriel Peyré. <a href="https://arxiv.org/abs/2505.06589"><em>Optimal Transport for Machine Learners</em></a>, 2025–2026. <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.2.6.45">Proposition 2.45, p. 31</a>.</li>
  <li id="ref-computational">Gabriel Peyré and Marco Cuturi. <a href="https://arxiv.org/abs/1803.00567"><em>Computational Optimal Transport</em></a>. <em>Foundations and Trends in Machine Learning</em> 11(5–6), 355–607, 2019.</li>
</ol>
