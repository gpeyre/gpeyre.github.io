---
title: "Bernstein polynomials on probability measures"
subtitle: "Approximating functionals of probability measures by averaging over independent samples."
description: "Polynomial approximation of functionals of probability measures through empirical sampling, with uniform convergence and dimension-dependent rates."
date: "2026-12-04"
topic: "Constructive approximation"
keywords:
  - "Bernstein polynomials"
  - "Bernstein–Schnabl operators"
  - "polynomials of probability measures"
  - "Wasserstein polynomials"
  - "constructive approximation"
  - "uniform approximation"
  - "empirical measures"
  - "sampling error"
  - "interaction order"
  - "compact metric spaces"
  - "Stone–Weierstrass theorem"
  - "binomial distribution"
  - "Hölder continuity"
  - "Wasserstein distance"
  - "convergence rates"
  - "dyadic partitions"
  - "multiscale transport"
  - "intrinsic dimension"
  - "Monte Carlo bias"
  - "mean field games"
  - "Sergei Bernstein"
  - "Roman Schnabl"
  - "Pierre Cardaliaguet"
  - "Nicolas Fournier"
  - "Arnaud Guillin"
  - "Jonathan Weed"
  - "Francis Bach"
  - "Gwendoline de Bie"
  - "Marco Cuturi"
  - "Gabriel Peyré"
  - "polynômes de mesures"
  - "approximation uniforme"
  - "mesure empirique"
  - "erreur d'échantillonnage"
proofs: true
embedded_experiment: true
---

<p>Suppose the input of a learning problem is a whole distribution: a population, a point cloud, or a collection of tokens of arbitrary size. We would like to approximate a continuous functional \(F(\mu)\) of that distribution by something finite. One construction is to draw \(n\) points from \(\mu\), evaluate \(F\) on their empirical distribution, and average the answer.</p>
<p>The resulting function is a <em>polynomial of the measure</em>. As \(n\) grows, it approximates every continuous functional, uniformly over all distributions on a compact space. Its approximation error is controlled by the sampling error of the empirical measure. Bernstein’s probabilistic proof of the Weierstrass theorem <a href="#ref-bernstein">[1]</a> already contains the idea; its extension to probability measures belongs to the Bernstein–Schnabl construction <a href="#ref-schnabl">[2]</a>.</p>
<p>The companion post <a href="{{ '/blog/2026/11/16/wasserstein-polynomials/' | relative_url }}">Polynomials of probability measures</a> explains the Stone–Weierstrass argument and its links to neural networks. Here the emphasis is constructive: which polynomial should we choose, why does it converge uniformly, and what determines its rate?</p>

<!--more-->

<aside class="note"><p>In my book <a href="#ref-book">[3]</a>, see §4.4, especially <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.4.4.36">Proposition 4.36, printed p. 81</a>, for particle polynomials and their approximation rates. Chapter 10 discusses empirical Wasserstein estimates.</p></aside>

<h2>Polynomials on probability measures</h2>
<p>Let \((K,d)\) be a nonempty compact metric space. Write \(\mathcal P(K)\) for its Borel probability measures. For \(1\le p&lt;\infty\), the Wasserstein distance is</p>

$$
 W_p(\mu,\nu)^p=\inf_{\pi\in\Pi(\mu,\nu)}
                   \int d(x,y)^p\,d\pi(x,y),
$$

<p>where \(\Pi(\mu,\nu)\) is the set of couplings with the prescribed marginals. Compactness makes every finite \(W_p\) induce the weak topology, and makes \(\mathcal P(K)\) compact.</p>
<p>A continuous interaction kernel \(\varphi:K^m\to\mathbb R\) gives a polynomial of order at most \(m\):</p>

$$
 P_\varphi(\mu)=\int_{K^m}\varphi(x_1,\ldots,x_m)\,
                         d\mu(x_1)\cdots d\mu(x_m).
$$

<p>The order counts how many particles enter the kernel, whatever powers of their coordinates we use. For instance, the mean is order one and a pair interaction is order two. Along a mixture \(\mu_t=(1-t)\mu+t\nu\), expanding the \(m\) factors shows that \(P_\varphi(\mu_t)\) is an ordinary polynomial in \(t\), of degree at most \(m\). The expansion uses the linear dependence of the mixture on its weight. Along a Wasserstein geodesic the particles themselves can move.</p>
<p>Products stay in the class: multiply the two kernels on separate groups of variables. Sums do too: add unused variables to a lower-order kernel, then add the kernels. Constants belong to it, and order-one observables \(\int\phi\,d\mu\) separate measures. These functions form an algebra, so Stone–Weierstrass proves density, as in Cardaliaguet’s mean field game notes <a href="#ref-cardaliaguet">[4]</a>. The following operator gives a particular approximating sequence.</p>

<h2>The Bernstein approximation operator</h2>
<p>For independent \(X_1,\ldots,X_n\sim\mu\), define</p>

$$
 \widehat\mu_n=\frac1n\sum_{i=1}^n\delta_{X_i},
 \qquad
 B_nF(\mu)=\mathbb E\,F(\widehat\mu_n).
$$

<p>This is a polynomial of order at most \(n\), with the symmetric kernel</p>

$$
 \varphi_n(x_1,\ldots,x_n)
   =F\!\left(\frac1n\sum_{i=1}^n\delta_{x_i}\right).
$$

<p>The kernel is continuous: pairing corresponding points gives</p>

$$
 W_p\!\left(\frac1n\sum_i\delta_{x_i},
            \frac1n\sum_i\delta_{y_i}\right)^p
 \le\frac1n\sum_i d(x_i,y_i)^p.
$$

<p>Moreover, \(B_n\) is linear in \(F\), preserves constants and positivity, and satisfies \(\|B_nF\|_\infty\le\|F\|_\infty\). Averaging cannot amplify a uniform error.</p>
<p>It also reproduces every linear observable exactly: if \(F(\mu)=\int\phi\,d\mu\), then \(B_nF(\mu)=\int\phi\,d\mu\), because the sample average is unbiased. Approximation enters when \(F\) depends nonlinearly on the distribution.</p>

<p id="theorem-1"><strong>Theorem 1 (uniform constructive approximation).</strong> If \(K\) is compact and \(F:\mathcal P(K)\to\mathbb R\) is continuous, then</p>

$$
 \sup_{\mu\in\mathcal P(K)}|B_nF(\mu)-F(\mu)|\longrightarrow0.
$$

<p>The convergence is uniform: the same particle count works for every input law, whether discrete, singular, or continuous.</p>
<details class="blog-proof">
<summary>Proof: reduce the whole space to a finite histogram</summary>
<div class="blog-proof-body" markdown="1">
<p>Fix \(\delta&gt;0\). Choose a finite \(\delta\)-net with \(M\) points, and a measurable nearest-point map \(q\). Set \(\mu^\delta=q_\#\mu\) and \(\widehat\mu_n^\delta=q_\#\widehat\mu_n\), using the same samples. Each original law is within \(\delta\) of its quantized version in \(W_p\).</p>
<p>Let \(w_j\) and \(\widehat w_j\) be the masses of the true and empirical histograms. Their expected mismatch satisfies</p>

$$
 \mathbb E\sum_{j=1}^M|\widehat w_j-w_j|
 \le\sum_{j=1}^M\sqrt{\frac{w_j(1-w_j)}n}
 \le\sqrt{\frac Mn}.
$$

<p>Keep the common mass in place and transport the unmatched mass, which is half this \(\ell^1\) difference, over distance at most \(D=\operatorname{diam}K\). Minkowski’s inequality and the triangle inequality give</p>

$$
 \sup_\mu\bigl(\mathbb E W_p(\widehat\mu_n,\mu)^p\bigr)^{1/p}
 \le 2\delta+D\left(\frac12\sqrt{\frac Mn}\right)^{1/p}.
$$

<p>First let \(n\to\infty\), then \(\delta\to0\). Thus the expected \(p\)-th transport error tends to zero uniformly in \(\mu\).</p>
<p>Finally \(F\) is bounded and uniformly continuous on the compact space \(\mathcal P(K)\). If \(\omega_F(\varepsilon)\) is its modulus of continuity, splitting according to whether \(W_p(\widehat\mu_n,\mu)\le\varepsilon\) gives</p>

$$
 |B_nF(\mu)-F(\mu)|
 \le\omega_F(\varepsilon)
 +\frac{2\|F\|_\infty}{\varepsilon^p}
       \mathbb E W_p(\widehat\mu_n,\mu)^p.
$$

<p>Let \(n\to\infty\), then \(\varepsilon\to0\). \(\square\)</p>
</div>
</details>

<h2>Dimension-dependent approximation rates</h2>
<p>Suppose now \(K\subset\mathbb R^d\) is compact and \(F\) is Hölder in \(W_p\): for some \(L\ge0\) and \(0&lt;\eta\le1\),</p>

$$
 |F(\mu)-F(\nu)|\le L\,W_p(\mu,\nu)^\eta.
$$

<p id="theorem-2"><strong>Theorem 2 (a uniform sampling rate).</strong> There is a constant \(C\), depending only on a bounding cube for \(K\), \(d,p,\eta\), such that</p>

$$
 \|B_nF-F\|_\infty\le CL\,r_n^\eta,
 \qquad
 r_n=
 \begin{cases}
 n^{-1/(2p)},&d\lt 2p,\\
 n^{-1/(2p)}(\log(1+n))^{1/p},&d=2p,\\
 n^{-1/d},&d\gt 2p.
 \end{cases}
$$

<p>These are general upper bounds over all laws on \(K\), of the type developed by Fournier and Guillin <a href="#ref-fournier">[5]</a>. A particular law or functional can converge faster. In the critical case the upper bound contains a logarithm. Whether one needs this factor can depend on the setting.</p>
<details class="blog-proof">
<summary>Proof: Hölder continuity followed by a multiscale histogram estimate</summary>
<div class="blog-proof-body" markdown="1">
<p>Jensen’s inequality immediately reduces the problem to empirical transport:</p>

$$
 |B_nF(\mu)-F(\mu)|
 \le L\,\mathbb E W_p(\widehat\mu_n,\mu)^\eta
 \le L\bigl(\mathbb E W_p(\widehat\mu_n,\mu)^p\bigr)^{\eta/p}.
$$

<p>After rescaling, work in \([0,1]^d\), partitioned at level \(j\) into \(2^{dj}\) dyadic cubes \(\mathcal D_j\). Boundary points are assigned consistently to one cube.</p>
<p id="lemma-1"><strong>Lemma 1 (transport by scales).</strong> For probability laws \(\mu,\nu\) on the cube,</p>

$$
 W_p(\mu,\nu)^p
 \le C_{d,p}\sum_{j\ge1}2^{-pj}
             \sum_{Q\in\mathcal D_j}|\mu(Q)-\nu(Q)|.
$$

<details class="blog-proof">
<summary>Proof of Lemma 1: balance mass from the leaves to the root</summary>
<div class="blog-proof-body" markdown="1">
<p>First replace each measure by its masses at the centers of level-\(J\) cubes. Within each parent cube, match as much of the surplus and deficit of its children as possible, then pass the remaining imbalance to the parent. Continue to the root, whose total imbalance is zero. This constructs a coupling.</p>
<p>The amount matched between children at level \(j\) is at most \(\frac12\sum_{Q\in\mathcal D_j}|\mu(Q)-\nu(Q)|\). Every such pair lies in one parent cube, so its distance is at most \(\sqrt d\,2^{-(j-1)}\). Charge its \(p\)-th power to this level and sum. The bound is independent of \(J\). The center approximations converge to the original laws in \(W_p\), so letting \(J\to\infty\) proves the claim. \(\square\)</p>
</div>
</details>
<p>For the empirical histogram, the variance calculation from the previous proof gives</p>

$$
 \mathbb E\sum_{Q\in\mathcal D_j}
       |\widehat\mu_n(Q)-\mu(Q)|
 \le \min\!\left\{2,\sqrt{\frac{2^{dj}}n}\right\}.
$$

<p>Thus</p>

$$
 \mathbb E W_p(\widehat\mu_n,\mu)^p
 \le C_{d,p}\sum_{j\ge1}2^{-pj}
                    \min\{1,2^{dj/2}n^{-1/2}\}.
$$

<p>Split at \(J=\lfloor(\log_2 n)/d\rfloor\). The coarse-scale sum is \(n^{-1/2}\sum_{j\le J}2^{j(d/2-p)}\); the fine-scale tail is at most \(C2^{-pJ}\). The coarse sum is bounded, grows like \(J\), or is dominated by its last term according as \(d&lt;2p\), \(d=2p\), or \(d&gt;2p\). These are exactly the three displayed rates for \(\mathbb E W_p^p\), followed by the exponent \(\eta/p\). \(\square\)</p>
</div>
</details>
<p>The threshold \(d=2p\) compares two effects: the \(n^{-1/2}\) fluctuations of the mass in a coarse cell, and the spatial resolution needed to locate many particles in high dimension. The intrinsic geometry of the law can give finer estimates than the ambient dimension alone <a href="#ref-weed">[6]</a>.</p>
<p>The low-dimensional exponent can already be attained on a <em>two-point space</em>. Put \(K=\{0,1\}\), \(\mu_*=(\delta_0+\delta_1)/2\), and \(F(\mu)=W_p(\mu,\mu_*)^\eta\). This is an \(\eta\)-Hölder functional with constant one. At \(\mu_*\), its Bernstein error is of order \(n^{-\eta/(2p)}\), exactly the first rate in Theorem 2.</p>
<details class="blog-proof">
<summary>Why two atoms can attain this rate</summary>
<div class="blog-proof-body" markdown="1">
<p>Write \(\mu_a=(1-a)\delta_0+a\delta_1\). Unmatched mass travels distance one, so \(W_p(\mu_a,\mu_b)^p=|a-b|\). If \(K_n\) has binomial law with parameters \(n,1/2\), then</p>

$$
 B_nF(\mu_*)-F(\mu_*)
 =\mathbb E\left|\frac{K_n}{n}-\frac12\right|^{\eta/p}.
$$

<p>The central limit theorem gives \((K_n-n/2)/\sqrt n\Rightarrow Z/2\), where \(Z\) is standard Gaussian. These variables have second moment \(1/4\), so their powers of order \(\eta/p\le1\) are uniformly integrable. Consequently,</p>

$$
 n^{\eta/(2p)}B_nF(\mu_*)
 \longrightarrow\mathbb E|Z/2|^{\eta/p}\gt 0.
$$

<p>Even on two points, the random imbalance between the sampled masses produces this error. The lower bound applies specifically to Bernstein sampling. Other polynomial approximations may do better.</p>
</div></details>

<h2>The classical Bernstein formula</h2>
<p>Take \(K=\{0,1\}\), \(\mu_a=(1-a)\delta_0+a\delta_1\), and write \(f(a)=F(\mu_a)\). The number of ones in the sample has binomial law, so</p>

$$
 B_nF(\mu_a)=
 \sum_{k=0}^n f(k/n)\binom nk a^k(1-a)^{n-k}.
$$

<p>This is precisely the classical Bernstein polynomial. It averages nearby values of \(f\), with a window whose width is \(\sqrt{a(1-a)/n}\).</p>
<p>Consider three examples. For \(f(a)=a\), the approximation is exact. For \(f(a)=a^2\),</p>

$$
 B_nf(a)=a^2+\frac{a(1-a)}n.
$$

<p>More generally, if \(F(\mu)=(\int x\,d\mu)^2\) on a bounded real interval, its bias is exactly \(\operatorname{Var}(\mu)/n\). After subtracting the square of the mean, independence leaves only the diagonal variance terms.</p>
<p>For the corner \(f(a)=|a-\tfrac12|\), the approximation rounds the tip. At \(a=\tfrac12\), for even \(n=2m\), a binomial-sum identity gives</p>

$$
 B_{2m}f(1/2)
 =\frac12\,\frac{\binom{2m}{m}}{4^m}
 \sim \frac1{\sqrt{2\pi n}}.
$$

<p>Thus the \(n^{-1/2}\) fluctuation scale is genuinely visible at a nonsmooth observable, even on a two-point space. A different choice of approximating polynomial could reduce this error.</p>

<h2 id="quantile-experiment">Numerical experiment: quantiles of Gaussian mixtures</h2>
<p>Take \(F_t(\mu)=Q_\mu(t)\), the \(t\)-quantile of a one-dimensional law, with \(0&lt;t&lt;1\). The level \(t=0.5\) gives the median. For Gaussian mixtures, the endpoint quantiles are not finite, so the figure uses interior levels only. This functional is not a polynomial of the measure: on \((1-a)\delta_0+a\delta_1\), it jumps from zero to one when \(a\) crosses \(1-t\). Here we can still evaluate the sampling operator on a smooth family of laws. The uniform approximation theorem on compact spaces requires continuity of the functional.</p>
<p>Let \(X_{(k)}\) denote the \(k\)-th smallest of \(n\) independent samples from \(\mu\). With the left-inverse convention for quantiles, the empirical \(t\)-quantile is \(X_{(k)}\) for \(k=\lceil nt\rceil\). Therefore</p>

$$
 B_nF_t(\mu)=\mathbb E[X_{(k)}],\qquad k=\lceil nt\rceil.
$$

<p>The experiment integrates this expectation directly. If \(G\) and \(\rho\) are the mixture CDF and density, respectively, the density of \(X_{(k)}\) at \(x\) is</p>

$$
 n\binom{n-1}{k-1}G(x)^{k-1}(1-G(x))^{n-k}\rho(x).
$$

<p>Indeed, one sample lies near \(x\), with \(k-1\) samples below it and \(n-k\) above. We integrate \(x\) against this density by quadrature, with negligible Gaussian tails outside the integration window. This avoids Monte Carlo noise. The rank \(\lceil nt\rceil\) changes in jumps, so the errors need not decrease at every integer \(n\).</p>
<p>To compare rates, the log–log plot uses sample sizes from \(20\) to \(20{,}000\), all multiples of \(20\). This makes \(nt\) an integer for each displayed level and avoids oscillations from rounding the rank. The dashed line has a prescribed slope of \(-1\), for comparison with \(1/n\) decay. For these smooth mixtures, expanding the population quantile around \(t\) explains that scale: the mean shift and variance of the uniform order statistic both have order \(1/n\). The leading bias can cancel or take a while to dominate, especially near a low-density valley between the peaks.</p>
<figure>
  <iframe class="idea-experiment" data-experiment="bernstein" title="Gaussian mixture densities and Bernstein errors for five quantiles" src="{{ '/blog/preparations/assets/ot-lab/index.html' | relative_url }}?topic=bernstein" loading="lazy"></iframe>
  <figcaption>The slider changes the two Gaussian centers and their weights, shifting the mixture and changing the heights of its peaks. The left panel marks the population quantiles; the matching colors on the right show \(|B_nF_t(\mu)-F_t(\mu)|\) against \(n\) on log–log axes. This is the absolute bias: we average the sample quantile before taking the absolute error. Reversing these operations would give the expected absolute error of one empirical quantile.</figcaption>
</figure>

<h2>Interaction order and representation complexity</h2>
<p>The construction is explicit, but the kernel \(\varphi_n\) lives on \(K^n\), a space of dimension \(dn\) in Euclidean coordinates. Representing a completely general kernel can be expensive. The rate in \(n\) describes how the error varies with <em>interaction order</em>. Translating it into a rate in network parameters or operations requires a separate estimate of the cost of representing the kernel.</p>
<p>There are two separate approximations if one evaluates \(B_nF\) by averaging \(R\) independent empirical clouds. The bias is \(B_nF-F\), studied above. The additional Monte Carlo fluctuation has root-mean-square size at most \(\|F\|_\infty/\sqrt R\). Increasing \(R\) reduces the Monte Carlo error and leaves the Bernstein approximation error unchanged.</p>
<p>To reduce this cost, an architecture can use low-order interactions, a small family of features, or compositions of simpler operations on the law. Examples include <em>Stochastic Deep Networks</em> <a href="#ref-debie">[7]</a> and the pooling constructions in the <a href="{{ '/blog/2026/11/16/wasserstein-polynomials/' | relative_url }}">companion post</a>. Their representation cost can be compared with that of the Bernstein operator.</p>

<h2>References</h2>
<ol class="references">
  <li id="ref-bernstein">Sergei N. Bernstein. <a href="https://www.mathnet.ru/eng/khmo107"><em>Démonstration du théorème de Weierstrass fondée sur le calcul des probabilités</em></a>. Communications of the Kharkov Mathematical Society, second series, 13(1), 1–2, 1912.</li>
  <li id="ref-schnabl">Roman Schnabl. <a href="https://doi.org/10.1007/BF01351885"><em>Zur Approximation durch Bernsteinpolynome auf gewissen Räumen von Wahrscheinlichkeitsmaßen</em></a>. Mathematische Annalen 180, 326–330, 1969.</li>
  <li id="ref-book">Gabriel Peyré. <a href="https://arxiv.org/abs/2505.06589"><em>Optimal Transport for Machine Learners</em></a>, 2025–2026. <a href="https://www.gpeyre.com/ot4ml/OT4ML/OT4ML.pdf#nameddest=thm.4.4.36">§4.4, Proposition 4.36</a>, and Chapter 10.</li>
  <li id="ref-cardaliaguet">Pierre Cardaliaguet. <a href="https://www.ceremade.dauphine.fr/~cardaliaguet/MFG100629.pdf"><em>Notes on Mean Field Games</em></a>, from P.-L. Lions’s lectures at the Collège de France, 2012. §5.3, Proposition 5.9.</li>
  <li id="ref-fournier">Nicolas Fournier and Arnaud Guillin. <a href="https://arxiv.org/abs/1312.2128"><em>On the rate of convergence in Wasserstein distance of the empirical measure</em></a>. Probability Theory and Related Fields 162, 707–738, 2015.</li>
  <li id="ref-weed">Jonathan Weed and Francis Bach. <a href="https://arxiv.org/abs/1707.00087"><em>Sharp asymptotic and finite-sample rates of convergence of empirical measures in Wasserstein distance</em></a>. Bernoulli 25(4A), 2620–2648, 2019.</li>
  <li id="ref-debie">Gwendoline de Bie, Gabriel Peyré, and Marco Cuturi. <a href="https://proceedings.mlr.press/v97/de-bie19a.html"><em>Stochastic Deep Networks</em></a>. ICML, PMLR 97, 1556–1565, 2019.</li>
</ol>
