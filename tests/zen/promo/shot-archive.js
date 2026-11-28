// uses: film.js
// 4 Folders, macro (run at devPixelsPerPx 5): one folder's glass icon filling, a sheet for each
// tab, then past three turning into the glass archive box. The folder's row alone is captured.
await stage();
const tabs = await addTabs(["Notion", "Framer", "Raycast", "Arc", "Anthropic", "Linear"]);
const folder = gZenFolders.createFolder([tabs[0]], { label: "Reading", renameFolder: false });
await realWait(1200);
folder.collapsed = true;
await realWait(1200);
// (the folder's own row, just under the window's top row, measured once laid out)
await realWait(800);
const below = document.getElementById("zen-sidebar-top-buttons").getBoundingClientRect().bottom;
const side = document.getElementById("navigator-toolbox").getBoundingClientRect();
const rows = [...document.querySelectorAll("zen-folder")].map((f) => f.getBoundingClientRect());
const top = Math.max(below, (rows[0]?.top ?? below) - 6);
const area = { x: 0, y: Math.round(top), width: Math.round(side.right + 2), height: 48 };
const cues = {};
tabs.slice(1, 5).forEach((tab, i) => (cues[0.5 + i * 0.75] = async () => { folder.addTabs([tab]); folder.collapsed = true; await realWait(150); }));
await film("4-archive", 0.5 + 4 * 0.75 + 0.9, cues, area);
done({ area, checks: {} });
