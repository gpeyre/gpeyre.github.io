/* Optional end-to-end QA: BLOG_PLAYWRIGHT_PATH=/path/to/playwright node tests/blog-browser.test.js */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const { chromium } = require(process.env.BLOG_PLAYWRIGHT_PATH || "playwright");
const base = process.env.BLOG_PREVIEW_URL || "http://127.0.0.1:4173";
const screenshotDir = process.env.BLOG_SCREENSHOT_DIR || "/private/tmp";
const logPointPosition = n => Math.round(Math.log(n / 10) / Math.log(40) * 10000) / 10000;
const catalogue = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/blog-search-index.js"), "utf8"), catalogue);
const publishedRecords = Array.from(catalogue.window.BLOG_SEARCH_RECORDS).filter(post => post.status === "published");

(async () => {
    const browser = await chromium.launch({ headless: true, channel: "chrome" });
    try {
        const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        await page.goto(base + "/blog/", { waitUntil: "networkidle" });
        for (const [format, type] of [["rss", "application/rss+xml"], ["atom", "application/atom+xml"]]) {
            const link = page.locator('.blog-subscribe a[type="' + type + '"]');
            assert.equal(await link.count(), 1);
            assert.ok(await link.isVisible(), format + " subscription link must be visible");
            assert.equal(await link.getAttribute("href"), "/blog/" + format + ".xml");
            assert.equal(await page.locator('head link[rel="alternate"][type="' + type + '"]').getAttribute("href"),
                "https://www.gpeyre.com/blog/" + format + ".xml");
            const feedResponse = await page.request.get(base + "/blog/" + format + ".xml");
            assert.equal(feedResponse.status(), 200);
            const feedResult = await page.evaluate(({ xml, format }) => {
                const doc = new DOMParser().parseFromString(xml, "application/xml");
                return { errors: doc.querySelectorAll("parsererror").length,
                    entries: format === "rss" ? doc.querySelectorAll("item").length :
                        doc.getElementsByTagNameNS("http://www.w3.org/2005/Atom", "entry").length };
            }, { xml: await feedResponse.text(), format });
            assert.equal(feedResult.errors, 0, format + " must be valid XML");
            assert.equal(feedResult.entries, await page.locator(".blog-preview").count());
        }
        assert.equal(await page.locator(".blog-preview").count(), publishedRecords.length);
        const dates = await page.locator(".blog-preview time").evaluateAll(nodes => nodes.map(n => n.dateTime));
        assert.deepEqual(dates, dates.slice().sort().reverse());
        const paths = await page.locator(".blog-preview h2 a").evaluateAll(nodes => nodes.map(n => new URL(n.href).pathname));
        assert.equal(new Set(paths).size, publishedRecords.length);
        assert.deepEqual(paths.slice().sort(), publishedRecords.map(post => post.url).sort(), "The archive must include every published search destination");
        assert.ok(paths.includes("/blog/2026/10/18/heat-equation-over-quantiles/"));
        assert.ok(paths.includes("/blog/2026/10/17/when-independence-is-optimal/"));
        assert.ok(paths.includes("/blog/2026/10/16/token-sample-complexity-attention/"));
        assert.ok(paths.includes("/blog/2026/10/15/icnn-universality-and-depth/"));
        assert.ok(paths.includes("/blog/2026/10/16/stone-weierstrass-approximate-products/"));
        assert.ok(paths.includes("/blog/2026/10/14/translation-equivariance-optimal-transport/"));
        assert.ok(paths.includes("/blog/2026/10/13/mean-field-conservation-laws/"));
        assert.ok(paths.includes("/blog/2026/10/10/barycentric-projection-map/"));
        assert.ok(paths.includes("/blog/2026/10/03/inverse-optimisation-gap-loss/"));
        assert.ok(paths.includes("/blog/2026/06/15/diffusion-versus-optimal-transport/"));
        assert.ok(paths.includes("/blog/2026/09/15/gaussian-preserving-wasserstein-flows/"));
        assert.ok(paths.includes("/blog/2026/04/06/muon-spectral-wasserstein/"));
        assert.ok(paths.includes("/blog/2025/08/09/positive-definite-congruence/"));
        assert.ok(paths.includes("/blog/2025/07/02/linear-rank-preservers/"));
        assert.ok(paths.includes("/blog/2025/03/28/tout-comprendre-intelligence-artificielle/"));
        for (const width of [768, 820, 1024]) {
            await page.setViewportSize({ width, height: 900 });
            await page.goto(base + "/");
            assert.ok(await page.locator("nav.navbar").evaluate(n => n.getBoundingClientRect().height < 70), "Menu wraps at " + width);
        }
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.goto(base + "/blog/", { waitUntil: "networkidle" });
        await page.screenshot({ path: screenshotDir + "/blog-archive-desktop.png" });
        const nonfinite = /(?:NaN|Infinity|undefined)/;

        for (const path of paths) {
            const response = await page.goto(base + path, { waitUntil: "networkidle" });
            assert.equal(response.status(), 200);
            assert.equal(await page.locator(".blog-subscribe a").count(), 2, "Each article must link to both feeds");
            await page.waitForFunction(() => window.MathJax && MathJax.Hub && MathJax.isReady);
            await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(resolve)));
            assert.equal(await page.locator(".MathJax_Error, .merror").count(), 0, path);
            if (!/clarifications|mathematical-nexus|machine-learners|tout-comprendre-intelligence-artificielle/.test(path)) {
                assert.ok(await page.evaluate(() => MathJax.Hub.getAllJax().length > 0), "No mathematics rendered: " + path);
            }
            const proofPanels = page.locator("article details.blog-proof");
            if (await proofPanels.count() && !path.includes("icnn-universality-and-depth")) {
                assert.ok(await proofPanels.evaluateAll(nodes => nodes.every(n => !n.open)), "Proofs must start collapsed: " + path);
                assert.equal(await page.locator("article details.blog-proof h2, article details.blog-proof h3").count(), 0,
                    "Proof steps use italics rather than article headings: " + path);
                // DOM order visits each outer proof before its nested lemma.
                for (const proof of await proofPanels.all()) {
                    await proof.locator(":scope > summary").click();
                    await page.waitForFunction(() => !document.querySelector("details.blog-proof[aria-busy]"));
                    assert.ok(await proof.evaluate(n => n.open));
                    assert.ok(await proof.locator(":scope > .blog-proof-body").isVisible());
                    const missing = await proof.locator(".MathJax_SVG svg").evaluateAll(nodes => nodes.filter(n =>
                        !n.closest("details:not([open])") && n.getBoundingClientRect().width === 0).length);
                    assert.equal(missing, 0, "Math must appear when a proof opens: " + path);
                }
            }
            if (path.includes("stone-weierstrass-approximate-products")) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2026-10-16");
                assert.equal(await page.locator("h1").textContent(), "Stone–Weierstrass and Universal Approximation");
                const headings = await page.locator("article > h2").allTextContents();
                assert.ok(headings.includes("Universality for ReLU networks"));
                assert.ok(!headings.includes("The ReLU construction"));
                const portraits = page.locator("article .portrait-pair img");
                assert.equal(await portraits.count(), 2);
                for (const portrait of await portraits.all()) {
                    await portrait.scrollIntoViewIfNeeded();
                    await portrait.evaluate(img => img.decode());
                    assert.ok(await portrait.evaluate(img => img.naturalWidth > 500));
                    assert.ok(await portrait.getAttribute("alt"));
                }
                assert.equal(await page.locator("article a[href='https://arxiv.org/abs/2408.01367']").count(), 1);
                const mathematics = await page.evaluate(() => MathJax.Hub.getAllJax().map(jax => jax.originalText));
                for (const formula of ["fg\\in\\overline{\\mathcal F}", "m_\\delta(u,v)", "q_M(t)", "S_M(x)", "\\frac{Ae^R R^2}{2M^2}"]) {
                    assert.ok(mathematics.some(text => text.includes(formula)), "Missing Stone–Weierstrass mathematics: " + formula);
                }
                await page.evaluate(() => scrollTo(0, 0));
                await page.screenshot({ path: screenshotDir + "/blog-stone-weierstrass-desktop.png" });
            }
            if (path.includes("covariance-gauges")) {
                assert.equal(await page.locator('article img[src*="matrixnorm"]').count(), 0);
                assert.ok(await page.evaluate(() => MathJax.Hub.getAllJax().some(jax =>
                    jax.originalText.includes("\\Updownarrow") && jax.originalText.includes("\\gamma(A)"))),
                    "The covariance equivalence must be rendered from LaTeX, not an image");
                await page.locator(".blog-prose .MathJax_SVG_Display").nth(1).screenshot({
                    path: screenshotDir + "/blog-covariance-equivalence-desktop.png",
                    style: ".navbar { visibility: hidden; }"
                });
            }
            if (path.includes("muon-spectral-wasserstein")) {
                assert.equal(await page.locator("article a[href='https://arxiv.org/abs/2604.04891']").count(), 1);
                assert.ok(await page.evaluate(() => MathJax.Hub.getAllJax().some(jax =>
                    jax.originalText.includes("\\mathsf W_\\gamma(\\mu,\\nu)^2"))),
                    "The spectral Wasserstein definition must render as mathematics");
                await page.screenshot({ path: screenshotDir + "/blog-muon-desktop.png", fullPage: true });
            }
            const algebraPost = path.includes("positive-definite-congruence") ? {
                slug: "congruence", date: "2025-08-09",
                source: "https://bsky.app/profile/gabrielpeyre.bsky.social/post/3lvxnbcglps2u",
                formula: "\\Psi_Y^{-1}(X)"
            } : path.includes("linear-rank-preservers") ? {
                slug: "rank-preservers", date: "2025-07-02",
                source: "https://doi.org/10.4153/CJM-1959-008-0",
                formula: "\\boxed{T(X)=AX^\\top B.}"
            } : null;
            if (algebraPost) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), algebraPost.date);
                assert.equal(await page.locator("article a[href='" + algebraPost.source + "']").count(), 1);
                assert.equal(await page.locator("article img").count(), 0, "The mathematical statements must be LaTeX, not images");
                assert.ok(await page.evaluate(formula => MathJax.Hub.getAllJax().some(jax =>
                    jax.originalText.includes(formula)), algebraPost.formula));
                assert.ok(await page.locator("article > details.blog-proof").count() >= 1, "The detailed proof must be expandable");
                await page.screenshot({ path: screenshotDir + "/blog-" + algebraPost.slug + "-desktop.png" });
                await page.locator(".blog-prose .MathJax_SVG_Display").nth(algebraPost.slug === "congruence" ? 2 : 4).screenshot({
                    path: screenshotDir + "/blog-" + algebraPost.slug + "-theorem-desktop.png",
                    style: ".navbar { visibility: hidden; }"
                });
            }
            const isCappeBook = path.includes("tout-comprendre-intelligence-artificielle");
            if (isCappeBook) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2025-03-28");
                for (const author of ["olivier-cappe", "claire-marc"]) {
                    assert.equal(await page.locator("article a[href='https://www.cnrseditions.fr/auteur/" + author + "/']").count(), 1);
                }
                assert.ok(await page.locator("article").textContent().then(text => text.includes("sharing my office with Olivier")));
                const cover = page.locator("article img[src='/blog/imgs/book-cappe.webp']");
                assert.equal(await cover.count(), 1);
                await cover.scrollIntoViewIfNeeded();
                await cover.evaluate(img => img.decode());
                assert.ok((await cover.getAttribute("alt")).includes("Olivier Cappé and Claire Marc"));
                await page.evaluate(() => scrollTo(0, 0));
                await page.screenshot({ path: screenshotDir + "/blog-cappe-book-desktop.png", fullPage: true });
            }
            const isGaussianFlow = path.includes("gaussian-preserving-wasserstein-flows");
            if (isGaussianFlow) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2026-09-15");
                for (const source of ["https://www.gpeyre.com/ot4ml/", "https://hugolav.github.io/",
                    "https://doi.org/10.1002/mana.19901470121", "https://doi.org/10.1137/S0036141096303359"]) {
                    assert.equal(await page.locator("article a[href='" + source + "']").count(), 1);
                }
                const prose = await page.locator("article").textContent();
                for (const phrase of ["16.5", "Ornstein–Uhlenbeck", "Adding a linear restoring drift to the heat equation", "finite entropy"]) {
                    assert.ok(prose.includes(phrase), "Missing qualification: " + phrase);
                }
                assert.ok(await page.locator("article h2").count() >= 7);
                const mathematics = await page.evaluate(() => MathJax.Hub.getAllJax().map(jax => jax.originalText));
                for (const formula of ["\\mathsf G\\alpha=\\mathcal N(m_\\alpha,\\Sigma_\\alpha)",
                    "W_2(\\mathsf G\\alpha,\\mathsf G\\beta)", "\\mathrm{KL}(\\alpha\\mid\\mathsf G\\alpha)",
                    "\\partial_t\\rho", "\\mathcal N(m_0,\\Sigma_0)*\\mathcal N(0,2tI)",
                    "E_t=\\exp(-tB^{-1})", "\\Sigma_t&=B+E_t(\\Sigma_0-B)E_t"]) {
                    assert.ok(mathematics.some(tex => tex.includes(formula)), "Missing formula: " + formula);
                }
                assert.equal(await page.locator('[data-figure="gaussian-flow"]').count(), 1);
                await page.screenshot({ path: screenshotDir + "/blog-gaussian-flows-desktop.png" });
            }
            const isDiffusion = path.includes("diffusion-versus-optimal-transport");
            const isInverse = path.includes("inverse-optimisation-gap-loss");
            const isBarycentric = path.includes("barycentric-projection-map");
            const isICNN = path.includes("icnn-universality-and-depth");
            if (isICNN) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2026-10-15");
                for (const number of [1, 2, 3]) {
                    const statement = page.locator("#theorem-" + number).locator("..");
                    assert.ok((await statement.textContent()).includes("Theorem " + number + "."));
                }
                const proofs = page.locator("article details.blog-proof");
                assert.equal(await proofs.count(), 6);
                assert.ok(await proofs.evaluateAll(nodes => nodes.every(n => !n.open)));
                const second = page.locator("article > details.blog-proof").nth(1);
                const lemma = second.locator("details.blog-proof");
                await second.locator(":scope > summary").focus();
                await page.keyboard.press("Enter");
                await page.waitForFunction(() => document.querySelectorAll("article > details.blog-proof")[1].open);
                assert.ok(await second.locator(":scope > .blog-proof-body").isVisible());
                assert.ok(!(await lemma.evaluate(n => n.open)));
                const steps = second.locator(".blog-proof-body > p > em");
                assert.equal(await steps.count(), 3);
                assert.equal(await second.locator("h2, h3").count(), 0);
                await lemma.locator(":scope > summary").click();
                await page.waitForFunction(() => !document.querySelector("article details.blog-proof[aria-busy]"));
                assert.ok(await lemma.locator(".blog-proof-body").isVisible());
                const outerX = await second.locator(":scope > .blog-proof-body").evaluate(n => n.getBoundingClientRect().x);
                const innerX = await lemma.locator(".blog-proof-body").evaluate(n => n.getBoundingClientRect().x);
                assert.ok(innerX > outerX + 20, "Lemma proof must be visibly indented inside the theorem proof");
                await lemma.locator(":scope > summary").click();
                await second.locator(":scope > summary").click();
                const third = page.locator("article > details.blog-proof").nth(2);
                await third.locator(":scope > summary").click();
                await page.waitForFunction(() => !document.querySelector("article details.blog-proof[aria-busy]"));
                const geometricLemmas = third.locator("details.blog-proof");
                assert.equal(await geometricLemmas.count(), 2);
                assert.ok(await geometricLemmas.evaluateAll(nodes => nodes.every(n => !n.open)));
                assert.equal(await third.locator("h2, h3").count(), 0);
                const thirdX = await third.locator(":scope > .blog-proof-body").evaluate(n => n.getBoundingClientRect().x);
                for (const geometricLemma of await geometricLemmas.all()) {
                    await geometricLemma.locator(":scope > summary").click();
                    await page.waitForFunction(() => !document.querySelector("article details.blog-proof[aria-busy]"));
                    assert.ok(await geometricLemma.locator(":scope > .blog-proof-body").isVisible());
                    const lemmaX = await geometricLemma.locator(":scope > .blog-proof-body").evaluate(n => n.getBoundingClientRect().x);
                    assert.ok(lemmaX > thirdX + 20, "Geometric lemmas must be visibly nested inside Theorem 3");
                    assert.ok(await geometricLemma.locator(".MathJax_SVG svg").evaluateAll(nodes =>
                        nodes.length > 0 && nodes.every(n => n.getBoundingClientRect().width > 0)));
                    await geometricLemma.locator(":scope > summary").click();
                }
                await third.locator(":scope > summary").click();
                assert.ok(await proofs.evaluateAll(nodes => nodes.every(n => !n.open)));
                const headings = await page.locator("article > h2").allTextContents();
                assert.ok(headings.includes("Non-universality at fixed depth"));
                assert.ok(headings.indexOf("Non-universality at fixed depth") < headings.indexOf("Numerical experimentation"));
                assert.ok(!headings.includes("Depth and approximation accuracy"));
            }
            if (isBarycentric) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2026-10-10");
                const prose = await page.locator("article").textContent();
                for (const phrase of ["subgradient selection", "at most", "modified target", "cyclically monotone",
                    "weak OT", "log-sum-exp", "three quarters", "finite second moments",
                    "For an arbitrary coupling", "sufficient conditions", "optimal quadratic Kantorovich coupling",
                    "solution of the quadratic entropic OT problem", "Corollary 1 (entropic OT)",
                    "Positivity and the marginal constraints alone would be insufficient", "Projection onto deterministic couplings",
                    "fiberwise Wasserstein distance", "unique nearest deterministic coupling", "Pythagorean identity",
                    "every coupling", "ordinary Wasserstein distance on the product space allows it to move"]) {
                    assert.ok(prose.includes(phrase), "Missing barycentric qualification: " + phrase);
                }
                const opening = await page.locator(".blog-prose > p").nth(1).textContent();
                assert.ok(opening.includes("quadratic Kantorovich OT or quadratic entropic OT"));
                assert.ok(opening.includes("For an arbitrary coupling, the resulting map need not be optimal"));
                const tex = await page.evaluate(() => MathJax.Hub.getAllJax().map(jax => jax.originalText));
                for (const formula of ["T_\\pi(x_i)=\\frac1{a_i}", "T_\\varepsilon(x)=x-\\nabla f_\\varepsilon(x)",
                    "\\nabla\\Phi_\\varepsilon(x)", "\\operatorname{Cov}_{q(x)}(Y)",
                    "D_\\alpha^2(\\pi,\\rho)", "W_2^2(\\pi_x,\\rho_x)",
                    "\\operatorname*{argmin}_{\\rho\\in\\mathcal M_\\alpha}",
                    "D_\\alpha^2(P(\\pi),\\rho_S)", "P(P(\\pi))=P(\\pi)"]) {
                    assert.ok(tex.some(t => t.includes(formula)), "Missing barycentric formula: " + formula);
                }
                const bibliography = page.locator("article #bibliography + ol");
                assert.equal(await bibliography.locator("li").count(), 6);
                const citations = await page.locator('article a[href^="#ref-"]').evaluateAll(nodes => nodes.map(n => n.hash.slice(1)));
                assert.equal(new Set(citations).size, 6);
                for (const id of citations) assert.equal(await bibliography.locator('[id="' + id + '"]').count(), 1);
                for (const source of ["https://link.springer.com/book/10.1007/b137080", "https://arxiv.org/abs/1803.00567",
                    "https://arxiv.org/abs/2109.12004", "https://doi.org/10.1016/j.jfa.2017.08.015",
                    "https://arxiv.org/abs/1808.02681", "https://arxiv.org/abs/2411.13969"]) {
                    assert.equal(await page.locator("article a[href='" + source + "']").count(), 1);
                }
            }
            if (isInverse) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2026-10-03");
                for (const source of ["https://doi.org/10.1287/opre.2022.0382", "https://arxiv.org/abs/2505.07124",
                    "https://arxiv.org/abs/2310.05461", "https://arxiv.org/abs/2604.22670",
                    "https://proceedings.mlr.press/v89/blondel19a.html", "https://www.jmlr.org/papers/v21/19-021.html",
                    "https://papers.nips.cc/paper_files/paper/2022/hash/510cfd9945f8bde6f0cf9b27ff1f8a76-Abstract-Conference.html"]) {
                    assert.equal(await page.locator("article a[href='" + source + "']").count(), 1);
                }
                const prose = await page.locator("article").textContent();
                for (const phrase of ["piecewise linear", "Fenchel–Young", "mixture of two", "recomputed"]) assert.ok(prose.includes(phrase));
                for (const removed of ["To construct paired data without guessing", "More samples and the emergence of curvature",
                    "The link with cost-space curvature", "log cosh"]) assert.ok(!prose.includes(removed));
                const bibliography = page.locator("article #bibliography + ol");
                assert.equal(await bibliography.locator("li").count(), 7);
                const citations = await page.locator('article a[href^="#ref-"]').evaluateAll(nodes => nodes.map(n => n.hash.slice(1)));
                assert.equal(new Set(citations).size, 7);
                for (const id of citations) assert.equal(await bibliography.locator('[id="' + id + '"]').count(), 1);
                const tex = await page.evaluate(() => MathJax.Hub.getAllJax().map(jax => jax.originalText));
                assert.ok(tex.some(t => t.includes("L_\\Omega(-\\theta,\\hat z)")));
                assert.ok(tex.some(t => t.includes("L_\\Omega(-c_\\theta,\\hat\\pi)")));
                assert.equal(await page.locator("article img").count(), 0);
            }
            if (isDiffusion) {
                assert.equal(await page.locator(".blog-eyebrow time").getAttribute("datetime"), "2026-06-15");
                for (const source of ["https://arxiv.org/abs/2011.13456", "https://doi.org/10.1002/cpa.3160440402"]) {
                    assert.equal(await page.locator("article a[href='" + source + "']").count(), 1);
                }
                const prose = await page.locator("article").textContent();
                for (const phrase of ["factor-of-two", "empirical measures", "Curved", "Laguerre"]) assert.ok(prose.includes(phrase));
                const tex = await page.evaluate(() => MathJax.Hub.getAllJax().map(jax => jax.originalText));
                assert.ok(tex.some(t => t.includes("T_{\\mathrm{diff}}=\\Phi_1")));
                assert.ok(tex.some(t => t.includes("T_{\\mathrm{OT}}\\in")));
                assert.equal(await page.locator(".diffusion-panels canvas").count(), 2);
                const positions = await page.locator(".diffusion-panels canvas").evaluateAll(nodes => nodes.map(n => {
                    const box = n.getBoundingClientRect(); return { x: box.x, y: box.y };
                }));
                assert.ok(positions[1].x > positions[0].x && Math.abs(positions[1].y - positions[0].y) < 1);
                await page.screenshot({ path: screenshotDir + "/blog-diffusion-post-desktop.png" });
            }
            const brokenImages = await page.locator("article img").evaluateAll(nodes => nodes.filter(n => n.complete && !n.naturalWidth).map(n => n.src));
            assert.deepEqual(brokenImages, []);
            assert.equal(await page.locator("h1").count(), 1);
            assert.ok(await page.locator(".blog-pagination a").count() >= 1);
            const hasFigure = await page.locator("[data-figure]").count();
            if (hasFigure) {
                const figure = page.locator("[data-figure]");
                const kind = await figure.getAttribute("data-figure");
                await figure.scrollIntoViewIfNeeded();
                assert.ok((await figure.getAttribute("class")).includes("js-ready"));
                assert.ok(!nonfinite.test(await page.locator("[data-status]").textContent()));
                for (const slider of await figure.locator('input[type="range"]').all()) {
                    for (const endpoint of ["min", "max"]) {
                        await slider.evaluate((input, end) => { input.value = input[end]; input.dispatchEvent(new Event("input", { bubbles: true })); }, endpoint);
                        assert.ok(!nonfinite.test(await page.locator("[data-status]").textContent()));
                    }
                }
                if (kind === "icnn") await figure.locator('[data-param="width"]').fill("6");
                else await page.locator("[data-reset]").click();
                if (kind === "gaussian-flow") {
                    const read = () => figure.evaluate(n => ({ kl: +n.dataset.kl, initialKL: +n.dataset.initialKl,
                        mean: JSON.parse(n.dataset.mean), covariance: JSON.parse(n.dataset.covariance) }));
                    const zero = await read();
                    assert.ok(Math.abs(zero.kl - zero.initialKL) < 1e-12);
                    assert.equal(await figure.locator('[data-param="angle"]').inputValue(), "110");
                    assert.equal(await figure.locator('[data-param="anisotropy"]').inputValue(), "3");
                    await figure.locator('[data-param="time"]').fill("1");
                    const evolved = await read();
                    assert.ok(evolved.kl < zero.kl);
                    assert.notDeepEqual(evolved.mean, zero.mean);
                    const beforeAngle = await figure.locator("canvas").evaluate(n => n.toDataURL());
                    await figure.locator('[data-param="angle"]').fill("40");
                    assert.notEqual(await figure.locator("canvas").evaluate(n => n.toDataURL()), beforeAngle);
                    const beforeAnisotropy = (await read()).covariance;
                    await figure.locator('[data-param="anisotropy"]').fill("6");
                    assert.notDeepEqual((await read()).covariance, beforeAnisotropy);
                    await figure.screenshot({ path: screenshotDir + "/blog-gaussian-kl-anisotropic.png", style: ".navbar { visibility: hidden; }" });
                    await figure.locator('[data-param="anisotropy"]').fill("1");
                    const round = await read();
                    await figure.locator('[data-param="angle"]').fill("130");
                    const rotated = await read();
                    assert.ok(Math.abs(round.kl - rotated.kl) < 1e-10, "A circular target must be rotation invariant");
                    await figure.screenshot({ path: screenshotDir + "/blog-gaussian-kl-isotropic.png", style: ".navbar { visibility: hidden; }" });
                    await figure.locator("[data-reset]").click();
                }
                if (kind === "diffusion") {
                    const verifyCosts = async () => {
                        const values = await figure.evaluate(n => ({ d: +n.dataset.diffusionCost, ot: +n.dataset.otCost,
                            changed: +n.dataset.changed, n: +n.dataset.particles }));
                        assert.ok(values.ot <= values.d + 1e-10);
                        assert.equal(values.n, 240);
                        return values;
                    };
                    assert.ok((await verifyCosts()).changed >= 5);
                    const first = await figure.locator("canvas").first().evaluate(n => n.toDataURL());
                    await figure.locator("[data-highlight]").click();
                    assert.equal(await figure.locator("[data-highlight]").getAttribute("aria-pressed"), "true");
                    assert.notEqual(await figure.locator("canvas").first().evaluate(n => n.toDataURL()), first);
                    await figure.screenshot({ path: screenshotDir + "/blog-diffusion-highlight.png", style: ".navbar { visibility: hidden; }" });
                    await figure.locator('[data-param="sigma"]').fill("0");
                    await verifyCosts();
                    await figure.screenshot({ path: screenshotDir + "/blog-diffusion-dirac.png", style: ".navbar { visibility: hidden; }" });
                    await figure.locator("[data-reset]").click();
                    assert.equal(await figure.locator("[data-highlight]").getAttribute("aria-pressed"), "false");
                }
                if (kind === "inverse") {
                    const pointSlider = figure.locator('[data-param="points"]'), costSlider = figure.locator('[data-param="theta"]');
                    const setPoints = n => pointSlider.fill(String(logPointPosition(n)));
                    const ready = async (n, t, seed = 17) => page.waitForFunction(({ n, t, seed }) => {
                        const f = document.querySelector('[data-figure="inverse"]');
                        return +f.dataset.points === n && +f.dataset.theta === t && +f.dataset.seed === seed && f.dataset.curveReady === "true";
                    }, { n, t, seed }, { timeout: 120000 });
                    const values = () => figure.evaluate(n => ({ n: +n.dataset.points, gap: +n.dataset.gap,
                        observed: +n.dataset.observedCost, optimal: +n.dataset.optimalCost, shown: +n.dataset.pairingsShown }));
                    assert.equal(await pointSlider.getAttribute("min"), "0");
                    assert.equal(await pointSlider.getAttribute("max"), "1");
                    assert.equal(await pointSlider.getAttribute("data-min-points"), "10");
                    assert.equal(await pointSlider.getAttribute("data-max-points"), "400");
                    await ready(300, 0.4);
                    await page.waitForFunction(() => +document.querySelector('[data-figure="inverse"]').dataset.curvesReady === 4,
                        null, { timeout: 120000 });
                    assert.equal(await pointSlider.getAttribute("aria-valuetext"), "300 points in each marginal");
                    // Halfway on a log slider is the geometric, not arithmetic, mean.
                    await pointSlider.fill("0.5"); await ready(63, 0.4);
                    assert.equal(await pointSlider.getAttribute("aria-valuetext"), "63 points in each marginal");
                    assert.equal(await figure.locator('[data-value="points"]').textContent(), "63");
                    await setPoints(300); await ready(300, 0.4);
                    const initial = await values();
                    assert.ok(initial.gap > 0 && initial.optimal < initial.observed);
                    assert.ok(Math.abs(initial.observed - initial.optimal - initial.gap) < 1e-9);
                    assert.equal(initial.shown, 120);
                    await figure.screenshot({ path: screenshotDir + "/blog-inverse-default.png", style: ".navbar { visibility: hidden; }" });
                    const initialPairs = await figure.locator("canvas").first().evaluate(n => n.toDataURL());
                    await costSlider.fill("1"); await ready(300, 1);
                    assert.ok((await values()).gap < 1e-9, "The generating cost must give zero gap");
                    assert.notEqual(await figure.locator("canvas").first().evaluate(n => n.toDataURL()), initialPairs);
                    await costSlider.fill("2.6"); await ready(300, 2.6);
                    assert.ok((await values()).gap > 0);
                    const pairing = await figure.locator("canvas").first().evaluate(n => n.toDataURL());
                    await figure.locator("[data-observed]").click();
                    assert.equal(await figure.locator("[data-observed]").getAttribute("aria-pressed"), "true");
                    await page.waitForFunction(image => document.querySelector('[data-panel="marginals"]').toDataURL() !== image, pairing);
                    const loss = await figure.locator("canvas").last().evaluate(n => n.toDataURL());
                    await figure.locator("[data-compare]").click();
                    assert.equal(await figure.locator("[data-compare]").getAttribute("aria-pressed"), "false");
                    await page.waitForFunction(image => document.querySelector('[data-panel="loss"]').toDataURL() !== image, loss);
                    await setPoints(10); await ready(10, 2.6);
                    assert.equal((await values()).shown, 10);
                    await costSlider.fill("1"); await ready(10, 1);
                    assert.ok((await values()).gap < 1e-9, "The reference pairing must be recomputed for the smaller marginal samples");
                    await costSlider.fill("2.6"); await ready(10, 2.6);
                    await setPoints(200); await ready(200, 2.6);
                    assert.equal((await values()).shown, 120);
                    assert.ok((await values()).gap > 0);
                    await figure.screenshot({ path: screenshotDir + "/blog-inverse-200.png", style: ".navbar { visibility: hidden; }" });
                    await setPoints(400); await ready(400, 2.6);
                    assert.equal((await values()).shown, 120);
                    assert.ok((await values()).gap > 0);
                    // The expensive solve is not performed on the UI thread.
                    // A new cost request must be accepted while it is pending.
                    await costSlider.fill("0.3");
                    await page.waitForFunction(() => document.querySelector('[data-figure="inverse"]').dataset.sceneReady === "false");
                    const responsiveness = await page.evaluate(() => new Promise(resolve => {
                        const start = performance.now(); requestAnimationFrame(() => resolve(performance.now() - start));
                    }));
                    assert.ok(responsiveness < 500, "The 400-point solve must not freeze the controls");
                    await costSlider.fill("0.9"); await costSlider.fill("1"); await ready(400, 1);
                    assert.ok((await values()).gap < 1e-9);
                    await costSlider.fill("2.6"); await ready(400, 2.6);
                    await figure.screenshot({ path: screenshotDir + "/blog-inverse-400.png", style: ".navbar { visibility: hidden; }" });
                    // A newer slider request must not be overwritten by an older worker response.
                    await setPoints(40); await setPoints(170); await setPoints(30);
                    await ready(30, 2.6);
                    await figure.locator("[data-resample]").click(); await ready(30, 2.6, 18);
                    await figure.locator("[data-reset]").click(); await ready(300, 0.4);
                    assert.equal(await figure.locator("[data-compare]").getAttribute("aria-pressed"), "true");
                    assert.equal(await figure.locator("[data-observed]").getAttribute("aria-pressed"), "false");
                    await page.waitForFunction(() => +document.querySelector('[data-figure="inverse"]').dataset.curvesReady === 4,
                        null, { timeout: 120000 });
                } else if (kind === "icnn") {
                    const slider = figure.locator('[data-param="width"]');
                    const ready = (width, exact, view = "residual", zoom = true) => page.waitForFunction(({ width, exact, view, zoom }) => {
                        const f = document.querySelector('[data-figure="icnn"]');
                        return f.dataset.ready === "true" && +f.dataset.width === width && f.dataset.extraLayer === String(exact) &&
                            f.dataset.view === view && f.dataset.zoom === String(zoom);
                    }, { width, exact, view, zoom });
                    await ready(64, false);
                    assert.equal(await figure.locator("canvas").count(), 4);
                    const view = figure.locator('[data-param="view"]'), zoom = figure.locator('[data-zoom]');
                    assert.equal(await view.inputValue(), "residual"); assert.ok(await zoom.isChecked());
                    assert.ok(+(await figure.getAttribute("data-slice-min")) < -0.015);
                    assert.ok(+(await figure.getAttribute("data-slice-max")) > 0.014);
                    assert.ok((await figure.locator('[data-error="three"]').textContent()).includes("0.0174"));
                    const positions = await figure.locator('canvas[data-panel="two"], canvas[data-panel="three"]').evaluateAll(nodes =>
                        nodes.map(n => { const b = n.getBoundingClientRect(); return { x: b.x, y: b.y }; }));
                    assert.ok(Math.abs(positions[0].y - positions[1].y) < 1 && positions[1].x > positions[0].x);
                    await slider.fill("0"); await ready(1, false);
                    assert.equal(await slider.getAttribute("aria-valuetext"), "1 neuron per hidden layer");
                    const first = await figure.locator('[data-panel="two"]').evaluate(n => n.toDataURL());
                    assert.equal(+(await figure.getAttribute("data-one-error")), 0.25);
                    assert.ok(+(await figure.getAttribute("data-clipped-three")) > 0);
                    assert.ok(+(await figure.getAttribute("data-slice-clipped")) > 0);
                    assert.ok((await figure.locator('[data-clipping="three"]').textContent()).length > 0);
                    assert.ok(+(await figure.getAttribute("data-three-error")) > 0.102, "Whole-square diagnostics must detect the narrow width-1 dip missed by the old grid");
                    await zoom.uncheck(); await ready(1, false, "residual", false);
                    assert.equal(+(await figure.getAttribute("data-clipped-three")), 0);
                    assert.equal(+(await figure.getAttribute("data-slice-clipped")), 0);
                    assert.equal(+(await figure.getAttribute("data-three-scale")), 0.12);
                    await zoom.check(); await ready(1, false);
                    await slider.fill("6"); await ready(64, false);
                    assert.notEqual(await figure.locator('[data-panel="two"]').evaluate(n => n.toDataURL()), first);
                    assert.ok(Math.abs(+(await figure.getAttribute("data-one-error")) - 1 / 65 ** 2) < 1e-12);
                    assert.ok(+(await figure.getAttribute("data-two-error")) >= 1 / 12);
                    assert.equal(+(await figure.getAttribute("data-clipped-three")), 0);
                    assert.equal(+(await figure.getAttribute("data-three-scale")), 0.025);
                    assert.equal(+(await figure.getAttribute("data-slice-scale")), 0.035);
                    await figure.screenshot({ path: screenshotDir + "/blog-icnn-width64.png", style: ".navbar { visibility: hidden; }" });
                    const residual = await figure.locator('[data-panel="three"]').evaluate(n => n.toDataURL());
                    await view.selectOption("values"); await ready(64, false, "values");
                    assert.notEqual(await figure.locator('[data-panel="three"]').evaluate(n => n.toDataURL()), residual);
                    await figure.screenshot({ path: screenshotDir + "/blog-icnn-values.png", style: ".navbar { visibility: hidden; }" });
                    await view.selectOption("residual"); await ready(64, false);
                    await figure.locator("[data-exact]").check(); await ready(64, true);
                    assert.equal(+(await figure.getAttribute("data-two-error")), 0);
                    assert.equal(+(await figure.getAttribute("data-three-error")), 0);
                    assert.equal(+(await figure.getAttribute("data-slice-min")), 0);
                    assert.equal(+(await figure.getAttribute("data-slice-max")), 0);
                    assert.equal(+(await figure.getAttribute("data-three-scale")), 0.025);
                    assert.equal(+(await figure.getAttribute("data-slice-scale")), 0.035);
                    assert.ok((await figure.locator('[data-architecture="three"]').textContent()).includes("L = 4"));
                    await figure.screenshot({ path: screenshotDir + "/blog-icnn-extra-layer.png", style: ".navbar { visibility: hidden; }" });
                    await slider.fill("0"); await ready(1, true);
                    assert.equal(+(await figure.getAttribute("data-one-error")), 0.25);
                    assert.equal(+(await figure.getAttribute("data-three-error")), 0);
                    await figure.locator("[data-exact]").uncheck(); await ready(1, false);
                    assert.ok(+(await figure.getAttribute("data-three-error")) > 0);
                    await slider.fill("6"); await ready(64, false);
                } else if (kind === "barycentric") {
                    const source = figure.locator('[data-param="source"]'), target = figure.locator('[data-param="target"]');
                    const motion = figure.locator('[data-param="motion"]'), epsilon = figure.locator('[data-param="epsilon"]');
                    const ready = (n, m, mode, angle, eps = 0.2) => page.waitForFunction(({ n, m, mode, angle, eps }) => {
                        const f = document.querySelector('[data-figure="barycentric"]');
                        return f.dataset.ready === "true" && +f.dataset.sourcePoints === n && +f.dataset.targetPoints === m &&
                            f.dataset.mode === mode && +f.dataset.motion === angle && +f.dataset.epsilon === (mode === "exact" ? 0 : eps);
                    }, { n, m, mode, angle, eps }, { timeout: 120000 });
                    const values = () => figure.evaluate(f => ({ n: +f.dataset.sourcePoints, m: +f.dataset.targetPoints,
                        residual: +f.dataset.residual, cost: +f.dataset.cost, meanError: +f.dataset.meanError,
                        barycenters: +f.dataset.barycenters, shown: +f.dataset.couplingsShown }));
                    await ready(12, 240, "entropic", 0);
                    const initial = await values();
                    assert.equal(initial.barycenters, 12); assert.ok(initial.shown > 0);
                    assert.ok(initial.residual < 1.1e-10 && initial.meanError < 1e-7);
                    await figure.screenshot({ path: screenshotDir + "/blog-barycentric-default.png", style: ".navbar { visibility: hidden; }" });
                    const first = await figure.locator("canvas").evaluate(n => n.toDataURL());
                    await motion.fill("85"); await target.fill("310"); await source.fill("13");
                    await ready(13, 310, "entropic", 85);
                    assert.notEqual(await figure.locator("canvas").evaluate(n => n.toDataURL()), first);
                    await epsilon.fill("1"); await ready(13, 310, "entropic", 85, 1);
                    const entropicCost = (await values()).cost;
                    await figure.locator("[data-exact]").click(); await ready(13, 310, "exact", 85);
                    assert.ok(await epsilon.isDisabled());
                    const unregularized = await values();
                    assert.ok(unregularized.cost <= entropicCost + 1e-8);
                    assert.equal(unregularized.barycenters, 13);
                    assert.ok(unregularized.residual < 1e-12 && unregularized.meanError < 1e-10);
                    await figure.screenshot({ path: screenshotDir + "/blog-barycentric-exact.png", style: ".navbar { visibility: hidden; }" });
                    // A large coprime solve must yield to controls, and a newer
                    // request must not be overwritten by that older solve.
                    await source.fill("39"); await target.fill("590");
                    const responsiveness = await page.evaluate(() => new Promise(resolve => {
                        const start = performance.now(); requestAnimationFrame(() => resolve(performance.now() - start));
                    }));
                    assert.ok(responsiveness < 500, "The unequal-cardinality solve must not freeze controls");
                    await motion.fill("-180"); await source.fill("3"); await target.fill("30");
                    await ready(3, 30, "exact", -180);
                    assert.equal((await values()).barycenters, 3);
                    await source.fill("40"); await target.fill("600"); await motion.fill("73");
                    await ready(40, 600, "exact", 73);
                    await figure.locator("[data-exact]").click();
                    await epsilon.fill("0.05"); await ready(40, 600, "entropic", 73, 0.05);
                    assert.ok((await values()).residual < 1.1e-10);
                    await figure.locator("[data-reset]").click(); await ready(12, 240, "entropic", 0);
                    assert.equal(await figure.locator("[data-exact]").getAttribute("aria-pressed"), "false");
                    assert.ok(await epsilon.isEnabled());
                } else {
                    const scrub = page.locator('[data-param="' + (kind === "sinkhorn" ? "iteration" : kind === "gaussian" ? "weight" : "time") + '"]');
                    if (kind === "sinkhorn") {
                        assert.equal(await figure.locator('[data-param="epsilon"]').inputValue(), "0.22");
                        assert.equal(await figure.locator('[data-param="duration"]').inputValue(), "1.5");
                        assert.ok(await figure.locator('[data-step="-1"]').isDisabled());
                        await figure.locator('[data-step="1"]').click();
                        assert.equal(await scrub.inputValue(), "1");
                        await figure.locator('[data-step="-1"]').click();
                        assert.equal(await scrub.inputValue(), "0");
                    }
                    await page.locator("[data-play]").click();
                    await page.waitForTimeout(1100);
                    if (kind === "sinkhorn") {
                        assert.equal(await scrub.inputValue(), "0", "The first iterate must be held for 1.5 seconds");
                        await page.waitForTimeout(700);
                    }
                    assert.ok(Number(await scrub.inputValue()) > 0, "Animation did not advance: " + kind);
                    if (kind === "gaussian-flow") {
                        assert.ok(Number(await scrub.inputValue()) < 1, "The early Gaussian transient should remain visible");
                    }
                    if (kind === "diffusion") {
                        assert.ok(Number(await scrub.inputValue()) < 0.2, "Diffusion playback should take ten seconds");
                    }
                    await page.locator("[data-play]").click();
                    assert.equal(await page.locator("[data-play]").getAttribute("aria-pressed"), "false");
                    if (kind === "sinkhorn") {
                        assert.equal(await scrub.inputValue(), "1", "Slow playback should advance exactly once");
                        await figure.locator('[data-param="duration"]').fill("0.5");
                        await page.locator("[data-play]").click();
                        await page.waitForTimeout(700);
                        assert.equal(await scrub.inputValue(), "2", "The playback-speed control should change the delay");
                        await figure.locator('[data-step="-1"]').click();
                        assert.equal(await scrub.inputValue(), "1");
                        assert.equal(await page.locator("[data-play]").getAttribute("aria-pressed"), "false");
                    }
                    await page.locator("[data-reset]").click();
                    if (kind === "pl") await scrub.fill("2");
                    if (kind === "gaussian-flow") {
                        for (const t of ["0", "0.5", "2", "20"]) {
                            await scrub.fill(t);
                            await figure.screenshot({ path: screenshotDir + "/blog-gaussian-kl-time-" + t + ".png",
                                style: ".navbar { visibility: hidden; }" });
                        }
                        assert.ok(Number(await figure.getAttribute("data-kl")) < 1e-4, "The default flow should approach its target");
                        await scrub.fill("19.9");
                        await figure.locator("[data-play]").click();
                        await page.waitForTimeout(350);
                        assert.equal(await scrub.inputValue(), "20");
                        assert.equal(await figure.locator("[data-play]").getAttribute("aria-pressed"), "false");
                        await figure.locator("[data-reset]").click();
                        await scrub.fill("0.5");
                    }
                    if (kind === "sinkhorn") {
                        for (const k of [0, 1, 4, 8, 24]) {
                            await scrub.fill(String(k));
                            await figure.screenshot({ path: screenshotDir + "/blog-sinkhorn-step-" + k + ".png", style: ".navbar { visibility: hidden; }" });
                        }
                        await scrub.fill("8");
                    }
                    if (kind === "diffusion") {
                        for (const t of ["0.5", "1"]) {
                            await scrub.fill(t);
                            await figure.screenshot({ path: screenshotDir + "/blog-diffusion-progress-" + t + ".png",
                                style: ".navbar { visibility: hidden; }" });
                        }
                        await scrub.fill("0.98");
                        await figure.locator("[data-play]").click();
                        await page.waitForTimeout(550);
                        assert.equal(await scrub.inputValue(), "1");
                        assert.equal(await figure.locator("[data-play]").getAttribute("aria-pressed"), "false");
                        await figure.locator("[data-reset]").click();
                    }
                }
                await figure.screenshot({ path: screenshotDir + "/blog-figure-" + kind + ".png", style: ".navbar { visibility: hidden; }" });
            }
            const overflows = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
            assert.equal(overflows, false, "Desktop overflow: " + path);
            await page.setViewportSize({ width: 390, height: 844 });
            await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, "Mobile overflow: " + path);
            if (isInverse) {
                await page.evaluate(() => document.activeElement.blur());
                const clipped = await page.locator(".blog-prose .MathJax_SVG_Display").evaluateAll(nodes =>
                    nodes.flatMap((n, i) => !n.closest(".blog-proof") && n.scrollWidth > n.clientWidth + 2 ? [i] : []));
                assert.deepEqual(clipped, [], "The inverse optimisation equations must fit the mobile column");
            }
            if (isBarycentric) {
                await page.setViewportSize({ width: 320, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
                assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
                const clipped = await page.locator(".blog-prose .MathJax_SVG_Display").evaluateAll(nodes =>
                    nodes.flatMap((n, i) => !n.closest(".blog-proof") && n.scrollWidth > n.clientWidth + 2 ? [i] : []));
                assert.deepEqual(clipped, [], "The barycentric equations must fit the narrow mobile column");
                const figure = page.locator('[data-figure="barycentric"]');
                assert.ok((await figure.locator("canvas").boundingBox()).height >= 320);
                await figure.screenshot({ path: screenshotDir + "/blog-barycentric-320.png", style: ".navbar { visibility: hidden; }" });
                await page.setViewportSize({ width: 390, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
            }
            if (isICNN) {
                await page.setViewportSize({ width: 320, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
                assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
                const clipped = await page.locator(".blog-prose .MathJax_SVG_Display").evaluateAll(nodes =>
                    nodes.flatMap((n, i) => !n.closest("details:not([open])") && n.scrollWidth > n.clientWidth + 2 ? [i] : []));
                assert.deepEqual(clipped, [], "ICNN equations must fit the narrow mobile column");
                const positions = await page.locator(".icnn-panel canvas").evaluateAll(nodes => nodes.map(n => {
                    const b = n.getBoundingClientRect(); return { x: b.x, y: b.y, height: b.height }; }));
                assert.ok(positions.every(p => p.height >= 200));
                assert.equal(positions.length, 4);
                assert.ok(positions.every((p, i) => i === 0 || p.y > positions[i - 1].y));
                assert.ok(Math.abs(positions[1].x - positions[2].x) < 1);
                await page.locator('[data-figure="icnn"]').screenshot({ path: screenshotDir + "/blog-icnn-320.png",
                    style: ".navbar { visibility: hidden; }" });
                await page.setViewportSize({ width: 390, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
            }
            if (hasFigure) await page.locator("[data-figure]").screenshot({ path: screenshotDir + "/blog-figure-" + await page.locator("[data-figure]").getAttribute("data-figure") + "-mobile.png" });
            if (isInverse) {
                const positions = await page.locator(".inverse-panels canvas").evaluateAll(nodes => nodes.map(n => {
                    const box = n.getBoundingClientRect(); return { x: box.x, y: box.y, width: box.width, height: box.height };
                }));
                assert.ok(Math.abs(positions[1].x - positions[0].x) < 1 && positions[1].y > positions[0].y);
                assert.ok(positions.every(p => p.width >= 300 && p.height >= 290), "The mobile figure must stay readable");
                await page.setViewportSize({ width: 320, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
                assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
                await page.locator('[data-param="points"]').fill(String(logPointPosition(40)));
                await page.waitForFunction(() => {
                    const f = document.querySelector('[data-figure="inverse"]');
                    return +f.dataset.points === 40 && f.dataset.curveReady === "true";
                });
                await page.locator('[data-figure="inverse"]').screenshot({ path: screenshotDir + "/blog-inverse-320.png", style: ".navbar { visibility: hidden; }" });
                await page.setViewportSize({ width: 390, height: 844 });
            }
            if (isDiffusion) {
                const positions = await page.locator(".diffusion-panels canvas").evaluateAll(nodes => nodes.map(n => {
                    const box = n.getBoundingClientRect(); return { x: box.x, y: box.y, width: box.width };
                }));
                assert.ok(Math.abs(positions[1].x - positions[0].x) < 1 && positions[1].y > positions[0].y);
                assert.ok(positions.every(p => p.width >= 300));
                const displays = page.locator(".blog-prose .MathJax_SVG_Display");
                await page.setViewportSize({ width: 360, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
                const clipped = await displays.evaluateAll(nodes => nodes.flatMap((node, index) =>
                    node.scrollWidth > node.clientWidth + 2 ? [index] : []));
                assert.deepEqual(clipped, [], "The diffusion equations must fit the mobile column");
                await page.locator("[data-figure]").screenshot({ path: screenshotDir + "/blog-diffusion-360.png",
                    style: ".navbar { visibility: hidden; }" });
                await page.setViewportSize({ width: 390, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
                for (const index of [4, 5, 6, 8, 9, 11]) await displays.nth(index).screenshot({
                    path: screenshotDir + "/blog-diffusion-equation-" + index + "-mobile.png",
                    style: ".navbar { visibility: hidden; }"
                });
                await page.evaluate(() => scrollTo(0, 0));
                await page.screenshot({ path: screenshotDir + "/blog-diffusion-post-mobile.png" });
            }
            if (path.includes("covariance-gauges")) {
                await page.locator(".blog-prose .MathJax_SVG_Display").nth(1).screenshot({
                    path: screenshotDir + "/blog-covariance-equivalence-mobile.png",
                    style: ".navbar { visibility: hidden; }"
                });
            }
            if (path.includes("muon-spectral-wasserstein")) {
                await page.screenshot({ path: screenshotDir + "/blog-muon-mobile.png", fullPage: true });
            }
            if (algebraPost) {
                await page.evaluate(() => scrollTo(0, 0));
                await page.screenshot({ path: screenshotDir + "/blog-" + algebraPost.slug + "-mobile.png" });
                const displays = page.locator(".blog-prose .MathJax_SVG_Display");
                for (const index of [2, 4, 6, await displays.count() - 1]) {
                    await displays.nth(index).screenshot({
                        path: screenshotDir + "/blog-" + algebraPost.slug + "-equation-" + index + "-mobile.png",
                        style: ".navbar { visibility: hidden; }"
                    });
                }
            }
            if (isCappeBook) {
                await page.evaluate(() => scrollTo(0, 0));
                await page.screenshot({ path: screenshotDir + "/blog-cappe-book-mobile.png", fullPage: true });
            }
            if (isGaussianFlow) {
                await page.evaluate(() => scrollTo(0, 0));
                await page.screenshot({ path: screenshotDir + "/blog-gaussian-flows-mobile.png" });
                const displays = page.locator(".blog-prose .MathJax_SVG_Display");
                for (const index of [1, 2, 6, 9, 12, 18, 20, 21, 22, await displays.count() - 1]) {
                    await displays.nth(index).screenshot({
                        path: screenshotDir + "/blog-gaussian-flows-equation-" + index + "-mobile.png",
                        style: ".navbar { visibility: hidden; }"
                    });
                }
                await page.setViewportSize({ width: 360, height: 844 });
                await page.evaluate(() => new Promise(resolve => MathJax.Hub.Queue(["Rerender", MathJax.Hub], resolve)));
                for (const index of [20, 21, 22]) {
                    assert.ok(await displays.nth(index).evaluate(n => n.scrollWidth <= n.clientWidth + 2),
                        "The Gaussian closed form must fit a narrow mobile screen");
                }
                await page.locator('[data-figure="gaussian-flow"]').screenshot({ path: screenshotDir + "/blog-gaussian-kl-360.png",
                    style: ".navbar { visibility: hidden; }" });
                await page.setViewportSize({ width: 390, height: 844 });
            }
            await page.setViewportSize({ width: 1280, height: 900 });
            console.log("Verified " + path);
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(base + "/blog/", { waitUntil: "networkidle" });
        await page.screenshot({ path: screenshotDir + "/blog-archive-mobile.png" });
        await page.locator(".navbar-toggle").click();
        assert.ok(await page.locator(".navbar-nav a").filter({ hasText: /^Blog$/ }).isVisible());
        await page.goto(base + "/", { waitUntil: "networkidle" });
        await page.locator(".navbar-toggle").click();
        await page.locator(".navbar-nav a").filter({ hasText: /^Blog$/ }).click();
        assert.equal(new URL(page.url()).pathname, "/blog/");
        for (const path of ["/blog/blog-todo.md", "/blog/README.md", "/tests/blog-math.test.js", "/scripts/train-blog-icnn.py"]) {
            assert.equal((await context.request.get(base + path)).status(), 404, "Authoring file leaked: " + path);
        }
        assert.deepEqual(errors, []);
        const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
        const fallback = await noJS.newPage();
        await fallback.goto(base + "/blog/2026/06/15/diffusion-versus-optimal-transport/");
        assert.ok(await fallback.locator(".figure-fallback img").isVisible());
        assert.ok(await fallback.locator(".figure-controls").isHidden());
        await fallback.goto(base + "/blog/2026/10/03/inverse-optimisation-gap-loss/");
        assert.ok(await fallback.locator(".figure-fallback").isVisible());
        assert.ok(await fallback.locator(".figure-controls").isHidden());
        assert.ok((await fallback.locator("article").textContent()).includes("A supremum of affine functions is convex"));
        await fallback.locator("article details.blog-proof > summary").click();
        assert.ok(await fallback.locator("article details.blog-proof > .blog-proof-body").isVisible());
        await fallback.goto(base + "/blog/2026/10/15/icnn-universality-and-depth/");
        assert.ok(await fallback.locator(".figure-fallback").isVisible());
        assert.ok(await fallback.locator(".figure-controls").isHidden());
        assert.ok((await fallback.locator("article").textContent()).includes("why exact impossibility also rules out approximation"));
        await noJS.close();
        console.log("Blog browser QA passed: all " + paths.length + " posts, feeds, maths, images, figures, navigation, mobile widths, and no-JavaScript fallbacks.");
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
