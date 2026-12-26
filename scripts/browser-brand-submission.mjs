import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openChromePage } from "./lib/chrome-page.mjs";

const origin = process.argv[2] || "http://127.0.0.1:3245";
const browser = await openChromePage(origin);
const { page, evaluate, until } = browser;
const visits = [];
async function visit(path) {
  await page("Page.navigate", { url: `${origin}${path}` });
  await until(() => evaluate(`location.pathname === ${JSON.stringify(new URL(path, origin).pathname)} && document.readyState === 'complete' && !!document.querySelector('main h1')`), path);
  await until(() => evaluate("!!document.querySelector('main') && [...document.querySelectorAll('script[src]')].every(s=>s.src)"), "scripts");
}
async function type(id, value) {
  await evaluate(`(() => { const input = document.getElementById(${JSON.stringify(id)}); const proto = input.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : input.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(input, ${JSON.stringify(value)}); input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input', {bubbles:true})); })()`);
}
try {
  await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  for (const width of [390, 1440]) {
    await page("Emulation.setDeviceMetricsOverride", { width, height: 950, mobile: width === 390, deviceScaleFactor: 1 });
    for (const path of ["/", "/brands", "/brands?category=hosting", "/brands?q=notion", "/brands/promote", "/submit", "/articles/hostinger-hosting-review", "/articles/cloudflare-pages-review", "/articles/digitalocean-app-platform-review"]) {
      await visit(path);
      const state = await evaluate(`({ h1: document.querySelector('main h1').textContent, headings: document.querySelectorAll('main h1').length, width: document.documentElement.scrollWidth, canonical: document.querySelector('link[rel=canonical]')?.href, broken: [...document.querySelectorAll('main a[href^="#"]')].map(a=>a.hash.slice(1)).filter(id=>id && !document.getElementById(decodeURIComponent(id))) })`);
      assert.equal(state.headings, 1, path);
      assert.ok(state.width <= width + 1, `${path}: no horizontal overflow at ${width}`);
      assert.deepEqual(state.broken, [], `${path}: valid anchors`);
      if (path === "/brands?category=hosting") {
        assert.equal(await evaluate("document.querySelector('#directory-category').value"), "hosting");
        assert.ok(await evaluate("document.querySelectorAll('[data-brand]').length > 0"));
      }
      if (path === "/brands?q=notion") assert.ok(await evaluate("!!document.querySelector('[data-brand=notion]')"));
      if (path === "/brands/promote") {
        const monthly = await evaluate("decodeURIComponent(document.querySelector('main a[href^=mailto]').getAttribute('href'))");
        assert.match(monthly, /^mailto:prathammalhotracsai@gmail\.com\?subject=.*Monthly \(\$49 USD\)/);
        await until(() => evaluate("Object.keys(document.querySelectorAll('input[name=plan]')[1]).some(key=>key.startsWith('__reactProps'))"), "promotion plan hydration");
        await evaluate("document.querySelectorAll('input[name=plan]')[1].click()");
        const annual = await evaluate("decodeURIComponent(document.querySelector('main a[href^=mailto]').getAttribute('href'))");
        assert.match(annual, /^mailto:prathammalhotracsai@gmail\.com\?subject=.*Yearly \(\$349 USD\)/);
      }
      visits.push({ path, width, ...state });
      if (["/", "/submit"].includes(path)) {
        const screenshot = await page("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
        await writeFile(join(tmpdir(), `saasfolio-${path === "/" ? "directory" : "submission"}-${width}.png`), Buffer.from(screenshot.data, "base64"));
      }
    }
  }
  await visit("/submit");
  await until(() => evaluate("Object.keys(document.querySelector('#brand-name')).some(key=>key.startsWith('__reactProps'))"), "form hydration");
  await type("brand-name", "Example Studio");
  await type("brand-url", "https://example.com");
  await type("brand-tagline", "A collaborative publishing workspace for small teams planning and reviewing their next website.");
  await type("brand-category", "productivity");
  assert.ok(await evaluate("document.querySelector('aside').innerText.includes('Example Studio') && document.querySelector('aside').innerText.includes('example.com')"), "Preview updates from the form");
  assert.equal(await evaluate("document.querySelector('form[aria-label=\"Add your brand\"]').checkValidity()"), false, "Incomplete submissions are blocked");
  await type("brand-url", "https://www.hostinger.com");
  // Exact existing domains are used, never a broad substring match.
  const links = await evaluate("[...document.querySelectorAll('main a')].filter(a=>a.textContent.includes('View the listing')).map(a=>a.getAttribute('href'))");
  assert.deepEqual(links, ["/tools/hostinger"], "Duplicate detection normalizes the www subdomain");
  visits.push({ interaction: "live preview and required fields", existingDomainMatch: links });
  // Visitor code form. API responses are replaced in the page, so nothing is
  // sent and the result does not depend on this server's storage.
  const { identifier } = await page("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
    const real = window.fetch.bind(window);
    window.codeRequests = [];
    const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
    window.fetch = async (input, init) => {
      const url = String(input.url || input);
      if (url === "/api/health") return reply({ checks: { formsConfigured: !location.hash.includes("offline"), accountsConfigured: false } });
      if (url === "/api/auth/session") return reply({ user: null });
      if (url === "/api/inquiries" || url === "/api/codes/status") {
        const body = JSON.parse(init.body); window.codeRequests.push({ url, body });
        if (url === "/api/inquiries" && body.code === "OUTAGE1") return reply({ error: "Your submission could not be saved." }, 503);
        if (url === "/api/inquiries" && body.code === "LISTED1") return reply({ id: "11111111-2222-4333-8444-666666666666", message: "Saved", review: { decision: "declined", reason: "This code is already listed for Beehiiv." } }, 201);
        if (url === "/api/inquiries") return reply({ id: "11111111-2222-4333-8444-555555555555", message: "Saved", review: { decision: "checking", reason: "The provider page is being checked." } }, 201);
        if (body.email === "wrong@example.test") return reply({ error: "No submission matches that receipt and email." }, 404);
        return reply({ review: { decision: "declined", reason: "The code was not found on the published page." } });
      }
      return real(input, init);
    };
  })()` });
  const press = async (key, code) => { for (const kind of ["keyDown", "keyUp"]) await page("Input.dispatchKeyEvent", { type: kind, key, code: key, windowsVirtualKeyCode: code, ...(kind === "keyDown" && key === "Enter" ? { text: "\r" } : {}) }); };
  const formReady = () => until(() => evaluate("!!document.querySelector('#code-value') && !document.querySelector('form[aria-label=\"Share a discount code\"] fieldset').disabled"), "code form available");
  const fits = async (width, label) => assert.ok(await evaluate("document.documentElement.scrollWidth") <= width, `${label}: no horizontal overflow at ${width}`);
  const shot = async name => writeFile(join(tmpdir(), `saasfolio-${name}.png`), Buffer.from((await page("Page.captureScreenshot", { format: "png", captureBeyondViewport: true })).data, "base64"));
  const submitCode = () => evaluate("document.querySelector('form[aria-label=\"Share a discount code\"]').requestSubmit()");
  for (const width of [375, 1440]) {
    await page("Emulation.setDeviceMetricsOverride", { width, height: 900, mobile: width === 375, deviceScaleFactor: 1 });
    await visit("/submit/offer?brand=notion"); await formReady();
    assert.equal(await evaluate("document.querySelector('#code-brand').value"), "Notion", "Brand links preselect the brand");
    assert.match(await evaluate("document.querySelector('meta[name=robots]').content"), /noindex/);
    assert.match(await evaluate("document.querySelector('link[rel=canonical]').href"), /\/submit\/offer$/, "Brand links share one canonical");
    assert.ok(await evaluate("!document.querySelector('main a[href^=\"/login\"]')"), "Codes need no account");
    assert.match(await evaluate("document.querySelector('[data-code-disclosure]').textContent"), /may be declined[\s\S]*commission[\s\S]*Not confirmed/);
    assert.ok(await evaluate("[...document.querySelectorAll('main form :is(input,select,textarea):not([name=companyWebsite])')].every(field => field.labels.length > 0)"), "Every field has a label");
    await fits(width, "code form"); await shot(`code-form-${width}`);

    await visit("/submit/offer?brand=not-a-real-brand"); await formReady();
    assert.equal(await evaluate("document.querySelector('#code-brand').value"), "", "Unknown brands are ignored");
    await evaluate("document.querySelector('#code-brand').focus()");
    await page("Input.insertText", { text: "beeh" });
    await until(() => evaluate("document.querySelector('#code-brand').getAttribute('aria-expanded') === 'true' && document.querySelectorAll('[role=option]').length > 0"), "brand suggestions");
    assert.ok(await evaluate("!!document.getElementById(document.querySelector('#code-brand').getAttribute('aria-activedescendant'))"), "Active option is announced");
    await fits(width, "brand suggestions"); await shot(`code-picker-${width}`);
    await press("Enter", 13);
    await until(() => evaluate("document.querySelector('#code-brand').value === 'Beehiiv' && document.querySelector('#code-brand').getAttribute('aria-expanded') === 'false'"), "keyboard brand selection");
    await press("ArrowDown", 40); await press("ArrowDown", 40);
    assert.ok(await evaluate("document.querySelector('#code-brand').getAttribute('aria-activedescendant').endsWith('-1')"), "Arrow keys move through brands");
    await press("Escape", 27);
    assert.equal(await evaluate("document.querySelector('#code-brand').value"), "Beehiiv", "Escape keeps the chosen brand");

    await type("code-value", "Friend-20"); await type("code-description", "20% off the first year"); await type("code-email", "visitor@example.test");
    await evaluate("document.querySelector('input[name=consent]').click()");
    assert.equal(await evaluate("window.codeRequests.length"), 0);
    await type("code-type", "coupon"); await type("code-value", "OUTAGE1"); await submitCode();
    await until(() => evaluate("decodeURIComponent(document.querySelector('#code-form-error a[href^=mailto]')?.href || '').includes('OUTAGE1')"), "a storage outage offers the typed details by email");
    await type("code-value", "Friend-20"); await submitCode();
    await until(() => evaluate("document.activeElement.id === 'code-received' && !!document.querySelector('[data-review-decision=checking]')"), "receipt receives focus with its status");
    assert.deepEqual(await evaluate("window.codeRequests.at(-1).body"), { kind: "submission", submissionType: "code", toolSlug: "beehiiv", code: "Friend-20", codeType: "coupon", discountPercentage: 0, discountDescription: "20% off the first year", terms: "", expirationDate: "", sourceUrl: "", founderEmail: "visitor@example.test", consent: true, companyWebsite: "" });
    await until(() => evaluate("!!document.querySelector('[role=status] [data-review-decision=declined]')"), "status polling reaches the decision");
    const polls = await evaluate("window.codeRequests.filter(request => request.url === '/api/codes/status').length");
    await new Promise(resolve => setTimeout(resolve, 9000));
    assert.equal(await evaluate("window.codeRequests.filter(request => request.url === '/api/codes/status').length"), polls, "Polling stops on a final decision");
    assert.match(await evaluate("document.querySelector('#code-received').textContent"), /not accepted/, "A later decline replaces the pending result");
    await fits(width, "code receipt"); await shot(`code-receipt-${width}`);
    await type("status-receipt", "11111111-2222-4333-8444-555555555555"); await type("status-email", "wrong@example.test");
    await evaluate("document.querySelector('#status-receipt').form.requestSubmit()");
    await until(() => evaluate("[...document.querySelectorAll('main [role=alert]')].some(node => node.textContent.includes('No submission matches'))"), "status lookup error");

    await visit("/submit/offer?brand=beehiiv"); await formReady();
    await type("code-value", "LISTED1"); await type("code-description", "20% off the first year"); await type("code-email", "visitor@example.test");
    await evaluate("document.querySelector('input[name=consent]').click()"); await submitCode();
    await until(() => evaluate("document.querySelector('#code-received')?.textContent.includes('not accepted') && document.querySelector('[data-review-decision=declined]').textContent.includes('already listed')"), "an immediate decline is shown as the result");

    await evaluate("[...document.querySelectorAll('main button[aria-pressed]')].find(button => button.textContent.includes('Vendor Deal')).click()");
    await until(() => evaluate("!!document.querySelector('#submit-founderEmail') && !document.querySelector('#code-value')"), "deals need no account");
    assert.ok(await evaluate("[...document.querySelectorAll('main form :is(input,select,textarea):not([name=companyWebsite])')].every(field => field.labels.length > 0)"), "Every deal field has a label");
    for (const [field, value] of [["submit-toolName", "Example App"], ["submit-websiteUrl", "https://example.com"], ["submit-code", "TEAM30"], ["submit-discountPercentage", "30"], ["submit-discountDescription", "30% off team plans"], ["submit-founderEmail", "visitor@example.test"], ["submit-verificationProof", "https://example.com/pricing"]]) await type(field, value);
    await fits(width, "deal form"); await shot(`deal-form-${width}`);
    await evaluate("document.querySelector('#submit-toolName').form.requestSubmit()");
    await until(() => evaluate("document.querySelector('main').textContent.includes('SUBMISSION RECEIVED')"), "deal receipt");
    const deal = await evaluate("window.codeRequests.at(-1).body");
    assert.equal(deal.submissionType, "deal"); assert.equal(deal.couponCode, "TEAM30", "the coupon code is kept"); assert.equal(deal.founderEmail, "visitor@example.test");
    assert.ok(deal.tagline.length >= 5 && deal.differentiator.length >= 10, "the fields the API requires are sent");
    await visit("/submit/offer?brand=notion#offline");
    await until(() => evaluate("!!document.querySelector('[data-inquiry-email-draft=submission]') && !document.querySelector('#code-value')"), "email fallback when storage is unavailable");
    visits.push({ path: "/submit/offer", width, interaction: "picker, outage email, receipt, polling, lookup, deal mode and email fallback" });
  }
  await page("Page.removeScriptToEvaluateOnNewDocument", { identifier });
  await visit("/discounts/notion");
  assert.equal(await evaluate("document.querySelector('main a[href=\"/submit/offer?brand=notion\"]')?.rel"), "nofollow", "Brand pages invite a code without spending crawl budget");
  for (const [slug, indexed] of [["metricpulse", false], ["hetzner", true]]) {
    await visit(`/tools/${slug}`);
    assert.equal(await evaluate(`document.querySelector('main a[href="/submit/offer?brand=${slug}"]')?.rel`), "nofollow", `${slug}: brands without a guide invite a code too`);
    assert.equal(await evaluate("document.querySelector('meta[name=robots]').content.includes('noindex')"), !indexed, `${slug}: index state unchanged`);
    await fits(1440, slug);
  }
  await page("Emulation.setScriptExecutionDisabled", { value: true });
  for (const path of ["/", "/brands?category=hosting", "/submit"]) {
    await visit(path);
    assert.ok(await evaluate("document.querySelectorAll('main a[href]').length > 0"));
    if (path === "/submit") {
      assert.ok(await evaluate("!!document.querySelector('aside noscript a[href^=\"mailto:\"]')"));
      assert.equal(await evaluate("document.querySelector('main form').checkVisibility({checkVisibilityCSS:true})"), false, "No-JavaScript mode uses the native email alternative");
    }
    visits.push({ path, javascript: false });
  }
  assert.deepEqual(browser.runtimeErrors, []);
  assert.deepEqual(browser.failedAssets, []);
  assert.deepEqual(browser.writes, [], "Production preview never sends an inquiry or email");
  const report = { origin, generatedAt: new Date().toISOString(), visits, runtimeErrors: browser.runtimeErrors, failedAssets: browser.failedAssets, writes: browser.writes };
  await writeFile(`docs/reports/brand-submission-browser-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(report, null, 2) + "\n");
  console.log(`Brand directory browser checks passed: ${visits.length} page and interaction checks.`);
} finally { await browser.close(); }
