// #630: a site's prompt in its tab (as the "open this link with an app?" one): its box's corners
const base = serve({ "/p": "<title>P</title><body>page<script>setTimeout(() => confirm('Allow this site to open the link?'), 400)</script>" });
const tab = gBrowser.addTab(`${base}/p`, { triggeringPrincipal: SYSTEM });
gBrowser.selectedTab = tab;
let box = null;
const find = () => [...document.querySelectorAll(".dialogBox, dialog, .content-prompt-dialog")].find((el) => el.getBoundingClientRect().width > 50);
try {
  await until(() => (box = find()), { what: "the tab dialog", timeout: 8000 });
} catch (e) {
  done({ failed: String(e), dialogish: [...document.querySelectorAll("[class*=dialog], [class*=Dialog]")].map((el) => `${el.localName}.${el.className} ${Math.round(el.getBoundingClientRect().width)}`).slice(0, 30) });
}
await wait(700);
await atRest();
const read = (el) => {
  const cs = el.ownerDocument.defaultView.getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return { tag: el.localName, id: el.id, cls: String(el.className), radius: cs.borderTopLeftRadius, shape: cs.cornerShape, bg: cs.backgroundColor, size: [round(r.width), round(r.height)] };
};
const chain = [];
for (let el = box; el && el !== document.documentElement && chain.length < 4; el = el.parentElement) chain.push(read(el));
const inner = [...box.querySelectorAll("*")].slice(0, 4).map(read);
// inside the dialog's own document
let sub = null;
try {
  const doc = box.querySelector("browser")?.contentDocument;
  sub = doc && [doc.documentElement, doc.body, doc.querySelector("dialog")].filter(Boolean).map(read);
} catch (e) {
  sub = String(e);
}
const r = box.getBoundingClientRect();
await capture("tmp-630-dialog", { x: r.left - 10, y: r.top - 10, width: r.width + 20, height: r.height + 20 });
done({ platform: AppConstants.platform, squircle: getComputedStyle(document.documentElement).getPropertyValue("--zen-squircle-value"), chain, inner, sub, ziaErrors: ziaErrors() });
