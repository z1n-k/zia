// #623 / #627: with ~40 tabs, a folder of 30 opened and shut (frame gaps while it moves, the
// click's own script time, layout work), and a tab drag's start (dragstart's script time, the
// first dragover's, frame gaps over the first half second)
const wu = window.windowUtils;
const names = Array.from({ length: 40 }, (_, i) => `T${i}`);
const tabs = await addTabs(names);
const folder = gZenFolders.createFolder(tabs.slice(5, 35), { label: "Windows apps", renameFolder: false });
gBrowser.selectedTab = tabs[0];
await until(() => folder.tabs.length >= 25, { timeout: 20000 }).catch(() => {});
const inFolder = folder.tabs.length;
await wait(500);
await atRest();
const row = folder.querySelector(".tab-group-label-container");
row.scrollIntoView({ block: "start" });
await wait(300);
await atRest();
const frames = async (ms) => {
  const gaps = [];
  let last = performance.now();
  const end = last + ms;
  while (performance.now() < end) {
    await frame();
    const now = performance.now();
    gaps.push(Math.round(now - last));
    last = now;
  }
  return { n: gaps.length, worst: Math.max(...gaps), over34: gaps.filter((g) => g > 34).length, first5: gaps.slice(0, 5) };
};
const measure = async (action, ms = 800) => {
  const c = wu.framesConstructed, r = wu.framesReflowed;
  const t0 = performance.now();
  action();
  const sync = Math.round(performance.now() - t0);
  const f = await frames(ms);
  return { sync, ...f, built: wu.framesConstructed - c, laidOut: wu.framesReflowed - r };
};
const click = () => { row.scrollIntoView({ block: "start" }); EU.synthesizeMouseAtCenter(row, {}, window); };
const folderRuns = [];
for (let i = 0; i < 3; i++) {
  if (!folder.collapsed) {
    click();
    await until(() => folder.collapsed);
    await atRest();
    await wait(300);
  }
  const open = await measure(click);
  await atRest();
  folderRuns.push({ open, collapsed: folder.collapsed });
}
// a drag of a tab outside the folder, started by hand so the start can be timed
const source = tabs[1];
source.scrollIntoView({ block: "center" });
await wait(300);
const service = Cc["@mozilla.org/widget/dragservice;1"].getService(Ci.nsIDragService);
const dragRuns = [];
for (let i = 0; i < 3; i++) {
  service.startDragSessionForTests(window, Ci.nsIDragService.DRAGDROP_ACTION_MOVE);
  const transfer = new DataTransfer();
  const fire = (type, target, x, y) => {
    const event = document.createEvent("DragEvent");
    event.initDragEvent(type, true, true, window, 0, window.mozInnerScreenX + x, window.mozInnerScreenY + y, x, y, false, false, false, false, 0, null, transfer);
    return target.dispatchEvent(event);
  };
  const b = source.getBoundingClientRect();
  const x = Math.round(b.left + b.width / 2), y = Math.round(b.top + b.height / 2);
  EU.synthesizeMouse(source, b.width / 2, b.height / 2, { type: "mousedown" }, window);
  const c = wu.framesConstructed, r = wu.framesReflowed;
  let t0 = performance.now();
  fire("dragstart", source, x, y);
  const startMs = Math.round(performance.now() - t0);
  wu.dragSession.dataTransfer = transfer;
  t0 = performance.now();
  fire("dragover", document.elementFromPoint(x, y + 8) || source, x, y + 8);
  const overMs = Math.round(performance.now() - t0);
  const f = await frames(500);
  // (moved on a little, then let go where it started)
  for (let k = 1; k <= 6; k++) {
    fire("dragover", document.elementFromPoint(x, y + 8 * k) || source, x, y + 8 * k);
    await frame();
  }
  fire("dragend", source, x, y + 48);
  wu.dragSession?.endDragSession(true);
  EU.synthesizeMouse(source, 2, 2, { type: "mouseup" }, window);
  await until(() => !document.querySelector("[zia-dragging-tab], [zia-landing], [zia-settling], [zia-drop-lock]")).catch(() => {});
  await atRest({ quiet: 300 });
  dragRuns.push({ startMs, overMs, ...f, built: wu.framesConstructed - c, laidOut: wu.framesReflowed - r });
}
done({ inFolder, platform: AppConstants.platform, zia: document.documentElement.hasAttribute("zia-js"), folderRuns, dragRuns, ziaErrors: ziaErrors() });
