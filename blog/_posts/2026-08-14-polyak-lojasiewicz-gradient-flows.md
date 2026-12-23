---
title: "Fast gradient flows without convexity"
subtitle: "The Polyak–Łojasiewicz condition, and a favourite banana-shaped valley."
description: "Why a gradient inequality can be enough for exponential convergence, illustrated by an interactive curved valley."
last_modified_at: '2026-10-27'
topic: Optimization
keywords:
  - "Polyak–Łojasiewicz inequality"
  - "Polyak Lojasiewicz condition"
  - "PL condition"
  - "P–L"
  - "gradient flow"
  - "gradient descent"
  - "nonconvex optimization"
  - "optimisation non convexe"
  - "exponential convergence"
  - "linear convergence"
  - "gradient domination"
  - "energy decay"
  - "objective value"
  - "stationary points"
  - "nonunique minimizers"
  - "banana-shaped valley"
  - "curved valley"
  - "sublevel set"
  - "local PL constant"
  - "shear transformation"
  - "proximal-gradient method"
  - "Boris Polyak"
  - "Stanisław Łojasiewicz"
  - "Hamed Karimi"
  - "Julie Nutini"
  - "Mark Schmidt"
  - "Mathematical Nexus"
figure: pl
proofs: true
---

Convexity is not the only route to fast optimization. The Polyak–Łojasiewicz (P–L) condition asks for something more directly connected to gradient descent: away from the minimum value, the gradient must remain large enough.

For a differentiable function with minimum value $$f_\star$$, the condition is

$$
\frac12\|\nabla f(x)\|^2\geq \mu\bigl(f(x)-f_\star\bigr),
\qquad \mu>0.
$$

It rules out stationary points with a nonoptimal value, and can hold even for a nonconvex function.

<!--more-->

<span id="proposition-1"></span>
**Proposition 1 (exponential energy decay).** Along the gradient flow $$\dot x=-\nabla f(x)$$, the P–L condition gives

$$
f(x(t))-f_\star
\leq e^{-2\mu t}\bigl(f(x(0))-f_\star\bigr).
$$

The estimate controls the **objective value**. It leaves open whether the trajectory converges to a unique minimizer.

<details class="blog-proof">
<summary>Proof: differentiate the energy</summary>
<div class="blog-proof-body" markdown="1">

Along the flow,

$$
\frac{\mathrm d}{\mathrm dt}(f(x(t))-f_\star)
=-\|\nabla f(x(t))\|^2
\leq -2\mu(f(x(t))-f_\star).
$$

Integration gives the stated exponential decay.

</div>
</details>

## A banana-shaped P–L example {#a-curved-valley}

One of my favourite illustrations is the [banana-shaped gradient flow in the Mathematical Nexus](https://www.gpeyre.com/mathematical-nexus/python/p-l-flow/banana_gradient_flow_interactive.html). Let $$I=[0,1]$$ and, for $$b\geq0$$, consider

$$
F_b(x,y)=\operatorname{dist}(x,I)^2+
\bigl(y+b(x-\tfrac12)^2\bigr)^2.
$$

Its minimizers form the parabolic arc $$y=-b(x-\tfrac12)^2$$, $$x\in I$$. For $$b>0$$ this set is not convex, so neither is the function. Nevertheless, its gradient flow has an exponential energy bound on each bounded sublevel set.

{% include blog-figure.html kind="pl" %}

There is a useful qualification here: this banana does **not** have one uniform, global P–L constant when $$b>0$$.

<span id="proposition-2"></span>
**Proposition 2 (P–L on a sublevel set).** On $$F_b\leq R$$,

$$
\frac12\|\nabla F_b\|^2
\geq
\frac{2}{\bigl[1+2b(\tfrac12+\sqrt R)\bigr]^2}\,F_b.
$$

The flow stays in its initial sublevel, so this is enough for exponential decay along every trajectory. The rate may depend on the starting sublevel.

<details class="blog-proof">
<summary>Proof: control the shear on each sublevel set</summary>
<div class="blog-proof-body" markdown="1">

Set

$$
r=x-\operatorname{proj}_I(x),\qquad
z=y+b(x-\tfrac12)^2,\qquad
c=2b(x-\tfrac12).
$$

Then $$F_b=r^2+z^2$$ and $$\nabla F_b=2(r+cz,z)$$. Inverting this shear gives

$$
\sqrt{r^2+z^2}
\leq (1+|c|)\sqrt{(r+cz)^2+z^2}.
$$

On $$F_b\leq R$$, one has $$|x-\tfrac12|\leq \tfrac12+\sqrt R$$. Combining these estimates gives the stated inequality.

</div>
</details>

<details class="blog-proof">
<summary>Why no positive global P–L constant exists when the valley bends</summary>
<div class="blog-proof-body" markdown="1">

Fix $$b>0$$ and take $$x>1$$. With the notation of the preceding proof, choose
$$z=-r/c$$, or equivalently $$y=-b(x-\tfrac12)^2-(x-1)/(2b(x-\tfrac12))$$.
This cancels the first component of the gradient. Consequently,

$$
\frac{\tfrac12\|\nabla F_b(x,y)\|^2}{F_b(x,y)}
=\frac{2z^2}{r^2+z^2}
=\frac{2}{1+c^2}\longrightarrow0
\qquad(x\to\infty).
$$

No fixed positive constant can bound this ratio below on the whole plane. This does not contradict Proposition 2: these points leave every bounded sublevel set. When $$b=0$$, by contrast, the ratio is exactly $$2$$ away from the minimizers, so the global P–L inequality holds with $$\mu=2$$.

</div>
</details>

## Karimi–Nutini–Schmidt and the P–L condition {#ten-years-of-a-useful-perspective}

The 2016 paper by Hamed Karimi, Julie Nutini, and Mark Schmidt, [*Linear Convergence of Gradient and Proximal-Gradient Methods Under the Polyak–Łojasiewicz Condition*](https://arxiv.org/abs/1608.04636), is an excellent entry point into this viewpoint, including its discrete and proximal variants.

*Update, 15 September 2026:* the paper received the **ECML PKDD 2026 Test-of-Time Award**, as [announced by PICUS Lab](https://it.linkedin.com/company/picuslab), the award committee chair’s research group.
