// #624 / #625: a folder in the pinned section and one among the normal tabs, not hovered: their
// box colour and outline; and a folder's arrow beside a short and a long name
const pollFor = async (ok, ms = 4000) => {
  for (let waited = 0; waited < ms && !ok(); waited += 50) {
    await wait(50);
  }
};
const [a, b, c, d, e, f] = await addTabs(["A", "B", "C", "D", "E", "F"]);
const pinned = gZenFolders.createFolder([a, b], { label: "Linux", renameFolder: false });
const long = gZenFolders.createFolder([c, d], { label: "browser extension stuff here", renameFolder: false });
await wait(800);
// a folder among the normal tabs, if this Zen has them
let normal = null;
try {
  normal = gZenFolders.createFolder([e, f], { label: "trying", renameFolder: false });
  await wait(300);
  for (const t of [e, f]) if (t.pinned) gBrowser.unpinTab(t);
  await wait(300);
  if (normal.closest("[zen-workspace-pinned-tabs], .zen-workspace-pinned-tabs-section, #vertical-pinned-tabs-container")) {
    // move it into the normal section
    const normalBox = gZenWorkspaces.activeWorkspaceStrip;
    normalBox?.prepend(normal);
  }
} catch (err) {
  normal = { error: String(err) };
}
EU.synthesizeMouseAtCenter(document.getElementById("tabbrowser-tabpanels"), { type: "mousemove" }, window);
await wait(800);
await atRest();
const look = (folder) => {
  if (!folder?.localName) return folder;
  const before = getComputedStyle(folder, "::before");
  const after = getComputedStyle(folder, "::after");
  const label = folder.labelElement || folder.querySelector(".tab-group-label");
  const lb = label?.getBoundingClientRect();
  const range = document.createRange();
  range.selectNodeContents(label);
  const text = [...range.getClientRects()].map((r) => [round(r.left), round(r.top), round(r.width), round(r.height)]);
  const mark = getComputedStyle(label, "::after");
  return {
    tag: folder.localName,
    attrs: [...folder.attributes].map((x) => `${x.name}=${x.value}`),
    parents: [folder.parentElement?.localName + "#" + folder.parentElement?.id + "." + folder.parentElement?.className, folder.parentElement?.parentElement?.id],
    pinnedSection: !!folder.closest(".zen-workspace-pinned-tabs-section, [class*=pinned]"),
    boxBg: before.backgroundColor,
    outline: after.opacity,
    hover: folder.matches(":hover"),
    label: { display: getComputedStyle(label).display, box: lb && [round(lb.left), round(lb.top), round(lb.width), round(lb.height)], text, font: getComputedStyle(label).fontSize, lineHeight: getComputedStyle(label).lineHeight },
    pad: getComputedStyle(label).paddingInlineEnd,
    markTop: mark.top,
    markPos: mark.position,
    // (the arrow's box: at the label's end, in its padding; and its middle against the text's)
    arrow: lb && mark.position === "absolute" ? { left: round(lb.right - 14), gapAfterText: round(lb.right - 14 - (text.at(-1)?.[0] + text.at(-1)?.[2])), midVsText: round(lb.top + parseFloat(mark.top) + 7 - (text[0]?.[1] + text[0]?.[3] / 2)) } : null,
    mark: { display: mark.display, width: mark.width, height: mark.height, flexShrink: mark.flexShrink, va: mark.verticalAlign },
    labelParentDisplay: getComputedStyle(label.parentElement).display,
    siblings: [...label.parentElement.children].map((k) => {
      const kb = k.getBoundingClientRect();
      return `${k.localName}.${k.className} ${getComputedStyle(k).display} flex:${getComputedStyle(k).flex} [${round(kb.left)},${round(kb.width)}]`;
    }),
    labelAfter: (() => {
      const cs = getComputedStyle(label.parentElement, "::after");
      return `${cs.content} ${cs.display}`;
    })(),
  };
};
const result = { pinned: look(pinned), long: look(long), normal: look(normal) };
const side = document.getElementById("navigator-toolbox");
await capture("tmp-folders-sidebar", side);
for (const [name, fo] of Object.entries({ pinned, long, normal })) {
  if (fo?.localName) await capture(`tmp-folders-${name}`, fo.labelElement?.parentElement || fo);
}
done({ ...result, ziaErrors: ziaErrors() });
