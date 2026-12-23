---
title: "Muon as a spectral Wasserstein flow"
subtitle: "From matrix orthogonalization to a geometry of distributions."
description: "How Muon's polar update connects to a Wasserstein gradient flow defined through displacement covariances."
last_modified_at: '2026-10-27'
topic: Optimal transport
keywords:
  - "Muon"
  - "Muon optimizer"
  - "spectral Wasserstein flow"
  - "spectral Wasserstein distance"
  - "optimal transport"
  - "transport optimal"
  - "OT"
  - "Wasserstein gradient flow"
  - "matrix optimization"
  - "polar decomposition"
  - "polar descent"
  - "matrix orthogonalization"
  - "singular value decomposition"
  - "SVD"
  - "momentum matrix"
  - "operator norm"
  - "spectral norm"
  - "nuclear norm"
  - "covariance gauge"
  - "positive semidefinite order"
  - "displacement covariance"
  - "steepest descent"
  - "mean-field dynamics"
  - "particle optimization"
  - "continuous-time optimization"
  - "zero momentum"
  - "matrix geometry"
---

In my [paper *Muon Dynamics as a Spectral Wasserstein Flow*](https://arxiv.org/abs/2604.04891), I connect a matrix optimizer to optimal transport by changing how a distribution's motion is measured.

<!--more-->

**Muon** replaces the nonzero singular values of its momentum matrix by ones. Ignoring momentum and stochasticity, write $$G_k=\nabla F(X_k)=U_k\Sigma_k V_k^\top$$ using only its strictly positive singular values. This gives the update direction

$$
X_{k+1}=X_k-\eta_k U_kV_k^\top.
$$

Here $$U_kV_k^\top$$ is the partial polar factor; set it to zero when $$G_k=0$$. No arbitrary directions from a zero-singular-value subspace are added.

**The spectral Wasserstein distance** uses a continuous, convex, positively one-homogeneous gauge $$\gamma$$ on positive semidefinite matrices, positive away from zero and monotone in the positive semidefinite order. A monotone matrix norm restricted to that cone is one example. For probability measures on $$\mathbb R^d$$ with finite second moments, define

$$
\begin{aligned}
\Sigma_\pi&=\int(y-x)(y-x)^\top\,\mathrm d\pi(x,y),\\
\mathsf W_\gamma(\mu,\nu)^2
&=\inf_{\pi\in\Pi(\mu,\nu)}\gamma(\Sigma_\pi).
\end{aligned}
$$

Here $$\Pi(\mu,\nu)$$ denotes all couplings. The choice $$\gamma(S)=\operatorname{tr}(S)$$ recovers $$\mathsf W_2$$. On the positive semidefinite cone the trace agrees with the nuclear norm. On the full space of symmetric matrices the trace can be negative, so it fails to be a norm. The operator norm $$\gamma(S)=\|S\|_{\mathrm{op}}$$ measures the largest directional mean-square displacement.

**The connection** comes from the infinitesimal cost $$\gamma(\int vv^\top\,\mathrm d\mu)$$. For particles $$\mu_X=n^{-1}\sum_i\delta_{x_i}$$ stacked as rows of $$X$$, the operator choice gives $$n^{-1}\|\dot X\|_{\mathrm{op}}^2$$.

<span id="proposition-1"></span>
**Proposition 1 (the polar descent direction).** For a loss $$\mathcal F$$ with differentiable particle lift $$F(X)=n\mathcal F(\mu_X)$$, one steepest-descent velocity in this geometry is

$$
\begin{aligned}
G&=\nabla F(X)=U\Sigma V^\top,\\
\dot X&=-\|G\|_*UV^\top,
\end{aligned}
$$

where $$\|G\|_*=\sum_i\sigma_i$$ is the nuclear norm and the same partial-polar convention is used. Indeed, this velocity minimizes

$$
V\longmapsto \frac1n\langle G,V\rangle_{\mathrm F}
+\frac1{2n}\|V\|_{\mathrm{op}}^2:
$$

the dual inequality $$\langle G,V\rangle_{\mathrm F}\ge-\|G\|_*\|V\|_{\mathrm{op}}$$ is attained by the displayed choice. The minimizing velocity need not be unique at a rank-deficient nonzero gradient. This selected velocity is Muon's polar direction with a scalar speed factor; under the paper's regularity hypotheses, its idealized continuous-time, zero-momentum mean-field dynamics has the corresponding $$\mathsf W_\gamma$$ gradient-flow interpretation.
