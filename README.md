<!--
  Images live on the readme-images branch; docs/readme-images.md lists every slot.
  A slot still waiting for its image is an IMAGE comment: drop the file in and swap
  the comment for the image.
-->

<div align="center">

<!-- IMAGE logo.svg: the Zia mark, about 96px tall, readable on dark and light -->

# Zia

**Zen, made better.**

A [Sine](https://github.com/CosmoCreeper/Sine) mod that reshapes Zen Browser from the frame in. 

[Install](#install) · [Highlights](#highlights) · [Settings](#settings) · [Good to know](#good-to-know) · [Changelog](CHANGELOG.md)

</div>

> [!IMPORTANT]
> **Zia is no longer maintained.** v2.122.28 is the last release. It still installs and works with the Zen versions it was tested on, but future Zen updates may break it, and there won't be fixes. The code is [MIT licensed](LICENSE), so you're welcome to fork it.

![Zia](https://raw.githubusercontent.com/z1n-k/zia/readme-images/hero.webp)

## Install

1. Install [Sine](https://github.com/CosmoCreeper/Sine).
2. In Zen, open **Settings → Sine Mods**, and in Sine's settings turn on **installing JS from unofficial sources**.
3. Paste `z1n-k/zia` into the box under the marketplace, then restart Zen.

Zia works with all three of Zen's layouts: **Sidebar and Top Toolbar**, **Only Sidebar** and **Collapsed Sidebar**. If Zia doesn't load, open `about:support` and click **Clear startup cache**.

> [!TIP]
> Space and folder icons carry much of the look. [Watch how to set them up](https://vimeo.com/1228144298).

## Highlights

### One card, in the site's colour

The page and its toolbar are one rounded card. The toolbar takes the colour of the site you're on.

<p>
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/toolbar-light.webp" alt="The toolbar on a light page" width="49%">
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/toolbar-dark.webp" alt="The toolbar on a dark page" width="49%">
</p>

<!-- IMAGE nav-buttons.gif (800×200, ~4s loop): back, forward and reload animating -->

<details>
<summary>Colour and toolbar</summary>

- The colour follows the page as you scroll, and each site's is remembered.
- Prefer another colour for a site? Right-click the toolbar, choose **Toolbar Color for This Site…** and click any part of the page.
- Back, forward and reload are animated.
- Right-click an extension's button to give it one of Zia's icons or your own SVG.

</details>

### A quieter address bar

Short rows, one size of text, nothing extra. It sits at the top or the bottom, centred if you like.

<!-- IMAGE address-bar.webp (1600×900): the pop-up open, typing an address -->

<details>
<summary>Address bar details</summary>

- The address reads as `domain / title`.
- As you type an address, the site's icon replaces the magnifying glass.
- Open tabs are marked **Switch to tab**.
- A paperclip copies the page's link.

</details>

### The sidebar, refined

Essentials become tiles, a space's colour carries through, and folders get colours, covers and a gentle spring.

<p>
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/sidebar.png" alt="Essentials and folders in the sidebar" width="49%">
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/space-colour.png" alt="A coloured space carried through the sidebar" width="49%">
</p>

<!-- IMAGE tab-drag.gif (600×900, ~5s): a tab dragged into a folder, then onto the essentials, where it becomes a tile -->

<details>
<summary>Tabs and spaces</summary>

- Drag a tab and the rows slide aside for it; over the essentials it becomes a tile.
- Hover a tab for a card with a picture of the page, its title and a few actions. Tabs asleep keep their last picture.
- Hold **Cmd** (**Ctrl** on Windows and Linux) to number your tabs, type a number and let go to go there. Settings can make it **Option** (**Alt**) instead.
- **Cmd/Ctrl+Z** reopens what you just closed, folders and splits included.
- Space icons at the foot of the sidebar can shrink to dots, each showing as you point at it.

<img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/tab-numbers.webp" alt="Holding Cmd: each essential and tab shows its number" width="360">

</details>

<details>
<summary>Folders</summary>

- A glass folder in the folder's colour, holding a sheet for each tab inside.
- Give it a colour from its right-click menu, or an icon to show on its front.
- **Bookmark Folder** in its right-click menu saves it whole, subfolders included.

<p>
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/folder-icon-tinted.png" alt="A tinted folder, open, its sheets fanned out" width="49%">
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/folder-icon-empty.png" alt="An empty folder with its Drag tabs here slot" width="49%">
</p>

</details>

<details>
<summary>Icons</summary>

5,166 [Tabler](https://tabler.io/icons) icons for folders and spaces, with a search that knows their tags, or an SVG of your own.

<img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/icon-picker.png" alt="The icon picker" width="360">

</details>

<details>
<summary>Glance</summary>

Zen's link preview gets its own look: a card that springs from an essential, or a small picture of the page tucked under its tab. Optionally, a glance opens with a genie effect, growing out of the link.

Links can open in Glance as you click them: every link, or only links to other sites. Shift+click opens a new tab instead.

<p>
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/glance-essential.png" alt="A glance card from an essential" width="49%">
  <img src="https://raw.githubusercontent.com/z1n-k/zia/readme-images/glance-tab-picture.png" alt="A glanced page tucked under its tab" width="49%">
</p>

</details>

### Frosted where it floats

The compact sidebar, hover cards and address pop-up are frosted, the page blurred behind them. Over a playing video they turn solid, which keeps the video's colours; **Blur over video** keeps the glass. The sidebar can let your desktop show through, too.

![The compact sidebar as frosted glass over a photo](https://raw.githubusercontent.com/z1n-k/zia/readme-images/glass-compact-sidebar.webp)

### Split view, by dragging

Drag a tab over the page and drop cards rise either side. Each site gets its own toolbar.

![Dragging a tab into a split](https://raw.githubusercontent.com/z1n-k/zia/readme-images/split-drag.png)

### Music, in its colours

A player card with the artwork and a soft glow in its colours, and sound bars on playing tabs.

![The music player card](https://raw.githubusercontent.com/z1n-k/zia/readme-images/music-card.png)

### Picture-in-picture, out of the way

Just the video until you hover. Throw it at a screen edge, or right-click it, to tuck it away. Tucked, it can peek out in full as you point at it, and a playing video can pop out as you leave its tab.

![Picture-in-picture with its controls](https://raw.githubusercontent.com/z1n-k/zia/readme-images/pip-controls.webp)

<!-- IMAGE pip-tuck.gif (1200×700, ~5s): the window thrown at the edge, tucking, then pulled back out -->

### Four videos, one tab

Right-click a video and choose **Add to Multiview**. Up to four videos or live streams share one tab.

![Multiview with four videos](https://raw.githubusercontent.com/z1n-k/zia/readme-images/multiview-wall.webp)

### And more

- **Bookmarks and History** as a second sidebar beside the page.
- **The Library** drawn the way Zia draws the sidebar.
- **PDFs** in a cleaner viewer.
- **Smart folders:** a model on your machine names new folders and picks their icons.
- **Download names:** finished downloads renamed by AI, with an undo.

## Settings

Open **Zia Settings** from the **⋯** menu, or find them under Zia in Sine. Almost everything can be switched off.

<details>
<summary>Every setting and its default</summary>

| Setting | Default |
| --- | --- |
| **Look** | — |
| Site-coloured toolbar | On |
| Accent-coloured loading bar | Off |
| Hide selected-tab glow | Off |
| Site-tinted glow | Off |
| Dim asleep tabs | Off |
| Hide pinned-tab slash | Off |
| Glass edges | Off |
| Blur over video | Off |
| Zia page corners | On |
| Edge-to-edge page | Off |
| Ultra effects | On |
| **Tabs and essentials** | — |
| Hover cards | On |
| See-through hover cards | On |
| Page pictures | On |
| Folder-coloured cards | Off |
| Sound bars | On |
| Always animate sound bars | Off |
| Tab numbers | On |
| Always show tab numbers | Off |
| Typed number colour | Zia blue |
| Cmd/Ctrl+Z reopens tabs | On |
| Glance thumbnails | On |
| Links open in Glance | Off |
| Narrower essentials | On |
| Two essentials per row | Off |
| Stretch the last essential | Off |
| Split essentials | On |
| **Sidebar and folders** | — |
| Sidebar text size | Default |
| Space name and icon | At the top of the sidebar |
| Space switcher as dots | Off |
| Springy folders | On |
| Folder colour on hover only | Off |
| Icon picker | On |
| Smart folder names | Off |
| Zia-style panels | On |
| Panels beside the page | On |
| Zen's Library look | Off |
| See-through compact sidebar | On |
| Hide toolbar with sidebar out | Off |
| Toolbar over the page | Off |
| **Address bar and new tabs** | — |
| Zia address bar | On |
| Zia address pop-up | On |
| See-through pop-up | On |
| Site-coloured pop-up | Off |
| Title only | Off |
| Full address | Off |
| Centred address | Off |
| Pop-up text from the left | Off |
| Centred address bar | Off |
| Address bar position | Top |
| Zia find bar | On |
| Real new tabs | On |
| Search page in new tabs | On |
| New tabs start in the address bar | Off |
| **Page** | — |
| Swipe arrow | On |
| Split drop cards | On |
| Zia PDF viewer | On |
| Link previews | Off |
| Hide window buttons (Windows, Linux) | Off |
| Dimmed window buttons (Windows) | Off |
| ⋯ menu | On |
| **Media** | — |
| Music player card | On |
| Keep player with picture-in-picture | On |
| YouTube channel art | Off |
| No emoji in the player | On |
| Zia picture-in-picture controls | On |
| Tuck picture-in-picture | On |
| Tuck into | The nearest side |
| Full peek | Off |
| Auto picture-in-picture | Off |
| Multiview | On |
| Multiview icon colour | Zia blue |
| **Download names** | — |
| Rename downloads with AI | Off |
| AI service | Mistral AI |
| The service's key, model and address | Per service |
| Renaming log | Off |
| **Install count** | — |
| Count this install | On |
| **Welcome tour** | — |
| Tour after updates | On |
| Show the welcome tour | Off |
| Show what's new | Off |

</details>

<details>
<summary>Smart folders and download names</summary>

**Smart folders.** Set `browser.ml.enable` to `true` in `about:config`, restart Zen, then turn on **Smart folder names**. The first use downloads a model of about 25 MB. Nothing is sent anywhere.

**Download names.** Turn on **Rename downloads with AI**, restart Zen, then choose a service and add its key, or use Ollama on your own machine. The service is told the page's address, and for a picture gets a small copy of it. Downloads from private windows are never sent.

</details>

<details>
<summary>Zen settings Zia changes</summary>

Mostly as defaults, so a value you set yourself in `about:config` is kept. The exceptions are noted.

- `zen.widget.mac.mono-window-controls` → off, for macOS's own window buttons.
- `zen.urlbar.replace-newtab` → off, unless **Real new tabs** is off.
- `zen.splitView.enable-tab-drop` → off, unless **Split drop cards** is off.
- `browser.urlbar.trimHttps` → on, unless **Full address** is on.
- `browser.urlbar.untrimOnUserInteraction` → off at every start, and its `.featureGate` off, so the address isn't expanded as you click it.
- `browser.urlbar.suggest.calculator` and `browser.urlbar.unitConversion.enabled` → on.
- `media.videocontrols.picture-in-picture.improved-video-controls.enabled` → on.
- `media.videocontrols.picture-in-picture.enable-when-switching-tabs.enabled` follows **Auto picture-in-picture**.
- `zen.theme.acrylic-elements` → off, once, if you hadn't set it.

</details>

## Good to know

- Zia is tested on macOS, Windows and Linux, and looks its best in dark mode.
- **Install count:** once a day, Zia downloads a tiny file from this repository so GitHub can count how many use it. Nothing about you or your browsing is sent, and there's no ID. Turn it off with **Count this install** in Zia Settings.
- Other mods may conflict. If something looks off, turn them off and add them back one at a time.

<details>
<summary>Animations not moving?</summary>

Zia follows your system's reduced motion setting. To let Zen animate anyway, add a **Number** setting named `ui.prefersReducedMotion` in `about:config`, set it to `0` and restart Zen.

</details>

<details>
<summary>For developers</summary>

`zia.uc.js` and `chrome.css` are built from the parts in `src/js` and `src/css`, one file per feature. Edit the parts, then run `scripts/build.sh`. `scripts/build.sh --check` runs on every push.

</details>
