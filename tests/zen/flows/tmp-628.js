// #628: compact mode, sidebar out, zia.compact.hide-toolbar off then on: the room above the
// essentials (from the sidebar's top edge) and the top row
const root = document.documentElement;
const box = (el) => {
  const r = el?.getBoundingClientRect();
  return r ? [round(r.left), round(r.top), round(r.width), round(r.height)] : null;
};
const [a, b, c] = await addTabs(["A", "B", "C"]);
for (const t of [a, b, c]) gZenPinnedTabManager.addToEssentials?.(t);
await wait(500);
const read = () => {
  const side = document.getElementById("navigator-toolbox");
  const ess = document.querySelector(".zen-essentials-container:not([hidden])") || document.getElementById("zen-essentials");
  const top = document.getElementById("zen-sidebar-top-buttons");
  const firstEss = gBrowser.tabs.find((t) => t.hasAttribute("zen-essential") && t.checkVisibility?.());
  const cs = getComputedStyle(top);
  return {
    side: box(side),
    titlebar: box(document.getElementById("titlebar")),
    topRow: box(top),
    topRowKids: [...top.children].filter((k) => k.checkVisibility?.()).map((k) => k.id || k.localName),
    topRowMargin: cs.marginTop,
    topRowHeight: cs.height,
    essentials: box(ess),
    firstEssential: box(firstEss),
    gapAboveEssential: firstEss ? round(firstEss.getBoundingClientRect().top - side.getBoundingClientRect().top) : null,
    rowDump: [...top.querySelectorAll("*")].slice(0, 25).map((k) => { const kb = k.getBoundingClientRect(); return `${k.localName}#${k.id}.${k.className} [${[...k.attributes].map((a) => a.name).filter((n) => !/^(id|class|style)$/.test(n)).join(",")}] ${Math.round(kb.width)}x${Math.round(kb.height)} empty=${k.matches(":empty")}`; }),
    matches: top.matches(":has(#zen-sidebar-top-buttons-customization-target > *:not(#zen-sidebar-top-buttons-separator), .titlebar-buttonbox-container)"),
    single: root.getAttribute("zen-single-toolbar"),
    vars: Object.fromEntries(["--zia-top-row-space", "--zia-card-top-gap", "--zia-card-gap", "--zen-toolbar-height", "--zen-sidebar-compact-top-offset"].map((v) => [v, getComputedStyle(root).getPropertyValue(v)])),
  };
};
const out = {};
for (const hide of [false, true]) {
  Services.prefs.setBoolPref("zia.compact.hide-toolbar", hide);
  if (root.getAttribute("zen-compact-mode") !== "true") gZenCompactModeManager.toggle();
  await until(() => root.getAttribute("zen-compact-mode") === "true");
  await atRest();
  if (!root.hasAttribute("zia-panel-open")) gZenCompactModeManager.toggleSidebar();
  await until(() => root.hasAttribute("zia-panel-open"));
  await wait(600);
  await atRest();
  out[hide ? "hideOn" : "hideOff"] = await steady(read);
  const s = document.getElementById("navigator-toolbox").getBoundingClientRect();
  await capture(`tmp-628-${hide ? "on" : "off"}`, { x: s.left, y: 0, width: s.width, height: 160 });
  gZenCompactModeManager.toggleSidebar();
  await until(() => !root.hasAttribute("zia-panel-open"));
  await atRest();
}
// and outside compact mode, for comparison
gZenCompactModeManager.toggle();
await until(() => root.getAttribute("zen-compact-mode") === "false");
await atRest();
out.normal = await steady(read);
const s = document.getElementById("navigator-toolbox").getBoundingClientRect();
await capture("tmp-628-normal", { x: s.left, y: 0, width: s.width, height: 160 });
done({ ...out, platform: AppConstants.platform, ziaErrors: ziaErrors() });
