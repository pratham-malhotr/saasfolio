import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadCatalogModule } from "./lib/load-catalog.mjs";

// Real footer clicks and UI behavior. API writes are intercepted fixtures; no
// email, account, inquiry or newsletter record is created by this browser test.
const origin = (process.argv[2] || "http://127.0.0.1:3227").replace(/\/$/, "");
const reportPath = process.argv.find(value => value.startsWith("--report="))?.slice(9) || `docs/reports/browser-site-pages-${new Date().toISOString().slice(0, 10)}.json`;
const typeLabels = { lifetime: "Lifetime deal", free_trial: "Free trial" };
const { SUPPORT_EMAIL } = loadCatalogModule("lib/site-contact.ts");
const deployedServices = (await (await fetch(`${origin}/api/health`)).json()).checks;
const profile = await mkdtemp(join(tmpdir(), "saasfolio-site-pages-"));
const chrome = spawn(process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-pipe", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "about:blank"], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
let sequence = 0, buffer = "", activeSession, inquiryMode = "error", activeUrl = "about:blank", activeWidth = 0;
let servicesAvailable = true;
const pending = new Map();
const runtimeErrors = [], interceptionErrors = [], mockedWrites = [], failedResources = [], results = [];
chrome.stdio[4].on("data", chunk => {
  buffer += chunk.toString();
  let boundary;
  while ((boundary = buffer.indexOf("\0")) >= 0) {
    const message = JSON.parse(buffer.slice(0, boundary)); buffer = buffer.slice(boundary + 1);
    if (message.method === "Page.frameNavigated" && !message.params.frame.parentId) activeUrl = message.params.frame.url;
    if (message.method === "Page.navigatedWithinDocument") activeUrl = message.params.url;
    if (message.method === "Runtime.exceptionThrown") {
      const error = { url: activeUrl, width: activeWidth, description: message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text };
      runtimeErrors.push(error); console.error("Browser runtime exception:", JSON.stringify(error));
    }
    if (message.method === "Fetch.requestPaused") void intercept(message.params).catch(error => interceptionErrors.push(error.message));
    if (message.method === "Network.responseReceived") {
      const { response, type } = message.params;
      if (response.url.startsWith(origin) && response.status >= 400 && ["Document", "Script", "Stylesheet", "Image"].includes(type)) failedResources.push({ url: response.url, status: response.status, type });
    }
    if (!message.id || !pending.has(message.id)) continue;
    const { resolve, reject, timer } = pending.get(message.id); pending.delete(message.id); clearTimeout(timer);
    if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
  }
});
function send(method, params = {}, sessionId) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Chrome timed out: ${method}`)); }, 30000);
    pending.set(id, { resolve, reject, timer });
    chrome.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
  });
}
async function intercept({ requestId, request }) {
  const url = new URL(request.url);
  const reply = (body, responseCode = 200) => send("Fetch.fulfillRequest", { requestId, responseCode, responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Cache-Control", value: "no-store" }], body: Buffer.from(JSON.stringify(body)).toString("base64") }, activeSession);
  if (url.origin !== origin) return send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }, activeSession);
  if (url.pathname.startsWith("/api/")) {
    if (url.pathname === "/api/health") return reply({ checks: { accountsConfigured: false, formsConfigured: servicesAvailable, newsletterConfigured: servicesAvailable } });
    if (url.pathname === "/api/auth/session") return reply({ user: null });
    if (url.pathname === "/api/auth/capabilities") return reply({ available: false, providers: { google: false, apple: false }, recoveryAllowed: false });
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method)) {
      mockedWrites.push({ path: url.pathname, body: JSON.parse(request.postData || "{}") });
      if (url.pathname === "/api/inquiries") return inquiryMode === "error" ? reply({ error: "UI audit: temporary failure. Please retry." }, 503) : reply({ id: "UI-AUDIT-ONLY", ok: true });
    }
    return reply({ error: "This endpoint is outside this UI fixture." }, 503);
  }
  return send("Fetch.continueRequest", { requestId }, activeSession);
}
async function until(check, description) {
  for (let attempt = 0; attempt < 160; attempt++) {
    const value = await check(); if (value) return value;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Browser condition failed: ${description}`);
}
try {
  await send("Browser.getVersion");
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  activeSession = sessionId;
  const page = (method, params) => send(method, params, sessionId);
  const evaluate = async expression => {
    const result = await page("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  await page("Page.enable"); await page("Runtime.enable"); await page("Network.enable");
  const cpuRate = Number(process.env.BROWSER_CPU_RATE || 1);
  assert.ok(Number.isFinite(cpuRate) && cpuRate >= 1 && cpuRate <= 8, "BROWSER_CPU_RATE must be between 1 and 8");
  await page("Emulation.setCPUThrottlingRate", { rate: cpuRate });
  // Start as a visitor who already declined analytics. The consent notice
  // appears after hydration and can cover a target between the hit test and
  // the click; browser-privacy-smoke.mjs covers the notice itself.
  await page("Page.addScriptToEvaluateOnNewDocument", { source: "try{localStorage.setItem('saasfolio.analytics-consent.v1',JSON.stringify({version:1,allowed:false,at:Date.now()}))}catch{}" });
  await page("Page.addScriptToEvaluateOnNewDocument", { source: "window.auditClicks=[]; for(const type of ['mousedown','mouseup','click']) document.addEventListener(type,event=>auditClicks.push({type,href:event.target.closest('a')?.getAttribute('href'),y:event.clientY,scrollY}),true);" });
  await page("Fetch.enable", { patterns: [{ urlPattern: `${origin}/api/*` }, { urlPattern: "https://*" }] });
  await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  async function navigate(path, destination = path) {
    await page("Page.navigate", { url: `${origin}${path}` });
    await until(() => evaluate(`location.href === ${JSON.stringify(`${origin}${destination}`)} && document.readyState === 'complete' && !!document.querySelector('main')`), path);
  }
  async function click(selector) {
    await until(() => evaluate(`!!document.querySelector(${JSON.stringify(selector)})`), selector);
    await evaluate("document.fonts.ready.then(()=>true)");
    let previous, stable = 0;
    try {
      await until(async () => {
        // Deferred sections can replace their estimated height after a jump.
        // Recenter against the settled layout before sending a real click.
        const state = await evaluate(`(() => {const e=document.querySelector(${JSON.stringify(selector)});e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();return {rect:[r.x,r.y,r.width,r.height],clickable:r.width>0&&r.height>0&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};})()`);
        stable = JSON.stringify(state.rect) === JSON.stringify(previous) ? stable + 1 : 0;
        previous = state.rect;
        return stable >= 2 && state.clickable;
      }, `Stable and clickable ${selector}`);
    } catch (error) {
      console.error("Unclickable target", await evaluate(`(() => {const e=document.querySelector(${JSON.stringify(selector)}),r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {selector:${JSON.stringify(selector)},url:location.href,width:innerWidth,height:innerHeight,scrollY,rect:{x:r.x,y:r.y,width:r.width,height:r.height},hit:hit?.outerHTML.slice(0,600)};})()`));
      const shot = await page("Page.captureScreenshot", { format: "png" });
      await writeFile(join(tmpdir(), "saasfolio-page-click-failure.png"), Buffer.from(shot.data, "base64"));
      throw error;
    }
    const point = await evaluate(`(() => { const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
    await page("Input.dispatchMouseEvent", { type: "mouseMoved", ...point });
    await page("Input.dispatchMouseEvent", { type: "mousePressed", button: "left", clickCount: 1, ...point });
    await page("Input.dispatchMouseEvent", { type: "mouseReleased", button: "left", clickCount: 1, ...point });
  }
  async function enter(selector, value) {
    await evaluate(`(() => {const input=document.querySelector(${JSON.stringify(selector)}); input.focus(); input.select();})()`);
    await page("Input.insertText", { text: value });
  }
  async function select(selector, value) {
    await evaluate(`(() => {const input=document.querySelector(${JSON.stringify(selector)}); input.value=${JSON.stringify(value)}; input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  }
  async function press(key, code, keyCode, modifiers = 0) {
    const text = modifiers ? undefined : key === "Enter" ? "\r" : key.length === 1 ? key : undefined;
    await page("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode, modifiers, text, unmodifiedText: text });
    await page("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode, modifiers });
  }
  async function layout(width, path) {
    await until(() => evaluate("!!document.querySelector('main h1')"), `${path} primary heading`);
    // Chrome can report a loaded image without a size for a moment while decoding it.
    // Give it time to settle; a missing or broken file still fails below.
    for (let attempt = 0; attempt < 100 && await evaluate("[...document.images].some(image=>image.complete&&!image.naturalWidth)"); attempt++) await new Promise(resolve => setTimeout(resolve, 100));
    const state = await evaluate(`({ width:document.documentElement.scrollWidth, heading:document.querySelector('main h1').textContent.trim(), images:[...document.images].filter(image=>image.complete&&!image.naturalWidth).map(image=>image.src) })`);
    assert.ok(state.heading.length, `${path}: nonempty heading`);
    assert.ok(state.width <= width + 1, `${path}: ${state.width}px fits ${width}px viewport`);
    assert.deepEqual(state.images, [], `${path}: no broken images`);
    return state.heading;
  }
  for (const viewport of [{ width: 360, height: 800, mobile: true }, { width: 1440, height: 1000, mobile: false }]) {
    activeWidth = viewport.width;
    await page("Emulation.setDeviceMetricsOverride", { ...viewport, deviceScaleFactor: 1 });
    await page("Emulation.setTouchEmulationEnabled", { enabled: viewport.mobile });
    await navigate("/");
    if (!deployedServices.newsletterConfigured) {
      assert.ok(await evaluate("!!document.querySelector('main a[href=\"/articles\"]') && !!document.querySelector('main a[href=\"/submit\"]') && !document.querySelector('#newsletter form')"), "Discovery offers usable articles and brand submissions without advertising an unavailable newsletter");
    }
    if (!deployedServices.accountsConfigured) {
      assert.ok(await evaluate("!document.querySelector('header a[href=\"/login\"]') && !!document.querySelector('header a[href=\"/contact\"]')"), "Unavailable accounts are replaced by a public contact link");
      if (viewport.mobile) {
        await click('button[aria-label="Toggle menu"]');
        await until(() => evaluate("!!document.querySelector('#mobile-navigation') && document.querySelector('button[aria-controls=mobile-navigation]')?.getAttribute('aria-expanded') === 'true'"), "Mobile navigation opens");
        assert.ok(await evaluate("!document.querySelector('a[href=\"/login\"]') && !document.querySelector('a[href=\"/signup\"]') && !document.querySelector('a[href=\"/admin\"]')"), "The public mobile menu does not advertise unavailable accounts or staff access");
        await click('button[aria-label="Toggle menu"]');
        await until(() => evaluate("!document.querySelector('#mobile-navigation') && document.querySelector('button[aria-label=\"Toggle menu\"]')?.getAttribute('aria-expanded') === 'false'"), "Mobile navigation closes");
      }
    }
    const links = await evaluate("[...new Set([...document.querySelectorAll('footer a[href]')].map(link=>link.getAttribute('href')).filter(href=>href.startsWith('/')))]");
    for (const href of links) {
      const html = await (await fetch(new URL(href, origin))).text();
      const expectedTitle = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.replaceAll("&amp;", "&").replaceAll("&#x27;", "'");
      await navigate("/");
      await click(`footer a[href=${JSON.stringify(href)}]`);
      const destination = new URL(href, origin);
      try {
        await until(() => evaluate(`location.pathname === ${JSON.stringify(destination.pathname)} && location.search === ${JSON.stringify(destination.search)} && location.hash === ${JSON.stringify(destination.hash)} && document.title === ${JSON.stringify(expectedTitle)} && document.readyState === 'complete'`), `Footer ${href}`);
      } catch (error) {
        console.error({ href, expectedTitle, state: await evaluate("({href:location.href,title:document.title,clicks:window.auditClicks?.slice(-6),main:document.querySelector('main')?.textContent.slice(0,150)})") });
        throw error;
      }
      const heading = await layout(viewport.width, href);
      const navDestinations = await evaluate("[...document.querySelectorAll('header nav a[href]')].map(link=>link.getAttribute('href')).filter(href=>href.startsWith('/')&&!href.includes('?'))");
      const expectedNav = navDestinations.find(path => destination.pathname === path || destination.pathname.startsWith(`${path}/`));
      if (expectedNav) await until(() => evaluate(`document.querySelector('header nav a[aria-current="page"]')?.getAttribute('href') === ${JSON.stringify(expectedNav)}`), `${href}: active navigation updates after hydration`);
      if (destination.hash) assert.ok(await evaluate(`(() => {const target=document.getElementById(${JSON.stringify(decodeURIComponent(destination.hash.slice(1)))});return !!target&&target.getBoundingClientRect().top>=0&&target.getBoundingClientRect().top<innerHeight;})()`), `${href}: anchor scrolls into view`);
      const typeLabel = typeLabels[destination.searchParams.get("type")];
      if (typeLabel) assert.ok(await evaluate(`!!document.querySelector('[aria-label="Remove ${typeLabel} filter"]')`), `${href}: requested filter is active`);
      results.push({ width: viewport.width, href, heading });
    }
    // A second footer click on /deals must replace the existing local filter.
    await navigate("/deals?type=lifetime");
    await click('footer a[href="/deals?type=free_trial"]');
    await until(() => evaluate(`location.search === '?type=free_trial' && !!document.querySelector('[aria-label="Remove Free trial filter"]') && !document.querySelector('[aria-label="Remove Lifetime deal filter"]')`), "Same-page footer filter navigation");

    await navigate("/");
    await enter("#home-brand-search", "unmatched-software-query");
    await evaluate("document.querySelector('#home-brand-search').form.requestSubmit()");
    await until(() => evaluate("location.pathname === '/deals' && location.search === '?q=unmatched-software-query' && !!document.querySelector('main')?.textContent.includes('No matching offers')"), "Homepage search opens filtered deal results");
    assert.equal(await evaluate("document.querySelector('input[aria-label=\"Search software offers\"]').value"), "unmatched-software-query");
    await click('[aria-label="Clear search"]');
    await until(() => evaluate("document.querySelector('input[aria-label=\"Search software offers\"]').value === '' && !document.querySelector('main').textContent.includes('No matching offers')"), "Clearing search restores the deal catalog");

    await navigate("/contact");
    await until(() => evaluate("document.querySelector('#contact-form fieldset')?.disabled === false"), "Available contact form");
    const beforeValidation = mockedWrites.length;
    await evaluate("document.querySelector('#contact-form').requestSubmit()");
    assert.equal(mockedWrites.length, beforeValidation, "Blank contact form cannot submit");
    await enter("#form-name", "UI Audit"); await enter("#form-email", "ui-audit@example.test");
    await enter("#form-subject", "Browser fixture"); await enter("#form-message", "This is an intercepted browser fixture for the contact form.");
    inquiryMode = "error";
    await evaluate("document.querySelector('#contact-form').requestSubmit()");
    await until(() => evaluate("document.querySelector('#contact-form [role=alert]')?.textContent.includes('temporary failure')"), "Contact error is visible");
    assert.equal(await evaluate("document.querySelector('#form-name').value"), "UI Audit", "Failed submission preserves input");
    inquiryMode = "success";
    await evaluate("document.querySelector('#contact-form').requestSubmit()");
    await until(() => evaluate("document.querySelector('main').textContent.includes('UI-AUDIT-ONLY')"), "Contact retry has a reference number");
    const faq = "main details > summary";
    await evaluate(`document.querySelector(${JSON.stringify(faq)}).focus()`);
    await press("Enter", "Enter", 13);
    await until(() => evaluate(`document.querySelector(${JSON.stringify(faq)}).parentElement.open===true`), "FAQ opens with keyboard");
    await press(" ", "Space", 32);
    await until(() => evaluate(`document.querySelector(${JSON.stringify(faq)}).parentElement.open===false`), "FAQ closes with keyboard");

    const beforeDisclosure = mockedWrites.length;
    await navigate("/advertise", "/affiliate-disclosure");
    assert.ok(await evaluate("document.querySelector('main').textContent.includes('offers paid placement in the brand directory') && !document.querySelector('main form')"), "Retired advertising route shows the current funding disclosure");
    assert.equal(mockedWrites.length, beforeDisclosure, "Reading the disclosure does not send a partnership inquiry");

    await navigate("/savings-calculator");
    await enter('input[name="monthly"]', "20"); await enter('input[name="annual"]', "200"); await enter('input[name="fee"]', "10");
    await until(() => evaluate("document.querySelector('[data-savings-result]').textContent.includes('$30.00 (12.5%)')"), "Calculator includes access fee");
    await select('select[id$="-currency"]', "INR");
    await until(() => evaluate("document.querySelector('[data-savings-result]').textContent.includes('₹30.00')"), "Currency selector updates calculation formatting");

    await navigate("/compare");
    await until(() => evaluate("Object.keys(document.querySelector('#compare-tool-a')||{}).some(key=>key.startsWith('__reactProps'))"), "Comparison selector hydration");
    await select("#compare-tool-a", "notion"); await select("#compare-tool-b", "notion");
    await evaluate("document.querySelector('main form').requestSubmit()");
    await until(() => evaluate("document.querySelector('#comparison-error')?.textContent.includes('different tools')"), "Same-tool comparison has inline feedback");
    await select("#compare-tool-b", "linear");
    await evaluate("document.querySelector('main form').requestSubmit()");
    await until(() => evaluate("location.pathname==='/compare/notion-vs-linear' && document.querySelector('main h1')?.textContent.toLowerCase().includes('linear')"), "Custom comparison navigation");
    await layout(viewport.width, "/compare/notion-vs-linear");
    await until(() => evaluate("Object.keys(document.querySelector('#comparison-switch-b')||{}).some(key=>key.startsWith('__reactProps'))"), "Comparison switcher hydration");
    await select("#comparison-switch-b", "notion");
    await click('button[aria-label="Compare selected tools"]');
    await until(() => evaluate("document.querySelector('#comparison-switch-error')?.textContent.includes('different tools')"), "Comparison switcher has inline validation");
    await select("#comparison-switch-b", "asana");
    await click('button[aria-label="Compare selected tools"]');
    await until(() => evaluate("location.pathname==='/compare/notion-vs-asana' && document.querySelector('main h1')?.textContent.toLowerCase().includes('asana') && document.querySelector('#comparison-switch-b')?.value==='asana'"), "Comparison switcher navigation refreshes its controls");

    await navigate("/");
    await until(() => evaluate("Object.keys(document.querySelector('button[aria-label=\"Search deals and tools\"]')||{}).some(key=>key.startsWith('__reactProps'))"), "Home hydration");
    // A committed button can precede the Navbar's passive effect. Sending
    // Ctrl+K then invokes Chrome's own shortcut on Linux instead of the page.
    await until(async () => {
      const result = await page("Runtime.evaluate", { expression: "(getEventListeners(window).keydown || []).length > 0", includeCommandLineAPI: true, returnByValue: true });
      return result.result.value === true;
    }, "Search keyboard listener ready");
    const scriptsBefore = await evaluate("performance.getEntriesByType('resource').filter(entry=>entry.initiatorType==='script').map(entry=>entry.name)");
    await press("k", "KeyK", 75, 2);
    await until(() => evaluate("!!document.querySelector('[role=dialog] input[aria-label=\"Search brands, discounts and offers\"]')"), "Keyboard shortcut opens lazy search");
    const scriptsAfter = await evaluate("performance.getEntriesByType('resource').filter(entry=>entry.initiatorType==='script').map(entry=>entry.name)");
    assert.ok(scriptsAfter.some(script => !scriptsBefore.includes(script)), "Search code loads on demand after the shortcut");
    await press("Escape", "Escape", 27);
    await until(() => evaluate("!document.querySelector('[role=dialog]') && document.body.style.overflow!=='hidden'"), "Search closes and restores scrolling");

    servicesAvailable = false;
    await navigate("/contact?brand=notion#contact-form");
    await until(() => evaluate("!!document.querySelector('[data-contact-email-draft]') && !document.querySelector('form#contact-form')"), "Unavailable contact service provides a native email draft");
    const draft = new URL(await evaluate("document.querySelector('[data-contact-email-draft]').href"));
    assert.equal(draft.protocol, "mailto:");
    assert.equal(draft.pathname, SUPPORT_EMAIL, "Contact draft addresses the publisher's public mailbox");
    assert.equal(draft.searchParams.get("subject"), "Notion: offer or link correction");
    assert.match(draft.searchParams.get("body"), /https:\/\/saasfolio\.tech\/(?:discounts|tools)\/notion/, "The brand correction retains the affected listing");
    assert.ok(await evaluate("!document.querySelector('#form-email') && !document.querySelector('#contact-form button[type=submit]')"), "The email contact route contains no unusable submission fields");
    await layout(viewport.width, "/contact?brand=notion#contact-form");
    for (const [path, kind, subject, fields] of [
      ["/submit", "submission", "Brand submission: My brand", ["Official website", "Pricing or documentation URL", "Product use case and limitations", "Contact email"]],
    ]) {
      await navigate(path);
      await until(() => evaluate(`!!document.querySelector('[data-inquiry-email-draft=${kind}]') && ${path === "/submit" ? "!!document.querySelector('main form')" : "!document.querySelector('main form')"}`), `${path}: unavailable web service provides email`);
      const inquiry = new URL(await evaluate(`document.querySelector('[data-inquiry-email-draft=${kind}]').href`));
      assert.equal(inquiry.protocol, "mailto:");
      assert.equal(inquiry.pathname, SUPPORT_EMAIL);
      assert.equal(inquiry.searchParams.get("subject"), subject);
      for (const field of fields) assert.ok(inquiry.searchParams.get("body").includes(field), `${path}: draft requests ${field}`);
      await layout(viewport.width, path);
    }
    servicesAvailable = true;
    console.log(`Passed ${viewport.width}px: ${links.length} footer destinations, same-route filters, FAQ keyboard, form validation/error/retry fixtures, affiliate disclosure redirect, calculator, comparison and lazy keyboard search.`);
  }
  assert.deepEqual(runtimeErrors, [], "No uncaught browser errors");
  assert.deepEqual(interceptionErrors, [], "No interception failures");
  assert.deepEqual(failedResources, [], "No broken page or local resources");
  assert.ok(mockedWrites.every(request => request.path === "/api/inquiries"), "Only the intended form fixtures received writes");
  const report = { checkedAt: new Date().toISOString(), origin, pages: results, mockedFormWrites: mockedWrites.length, runtimeErrors, failedResources, externalSubmissions: 0 };
  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log("All footer and page interaction checks passed. Form responses were mocked; no external submission was sent.");
} finally {
  try { await send("Browser.close"); } catch { chrome.kill("SIGTERM"); }
  await new Promise(resolve => chrome.exitCode === null ? chrome.once("exit", resolve) : resolve());
  for (let attempt = 0; attempt < 5; attempt++) {
    try { await rm(profile, { recursive: true, force: true }); break; }
    catch (error) { if (attempt === 4) throw error; await new Promise(resolve => setTimeout(resolve, 100)); }
  }
}
