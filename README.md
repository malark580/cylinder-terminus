# Cylinder Lite for Cyanide Terminus

Experimental JavaScript reimplementation of selected [Cylinder](https://github.com/rweichler/cylinder) Home Screen effects by rweichler and contributors. No original Lua, binaries or assets are included.

> **Unavailable on iOS 27.** [Cyanide Terminus Beta 4](https://github.com/kolbicz/Cyanide-terminus/blob/beta-4/Cyanide/ios27_availability.m#L45-L46) disables both RepoTweaks and QuickLoader on iOS 27. This script needs a running JavaScript timer to track swipes.

## Home Styles for iOS 27

[Download the preset pack](https://raw.githubusercontent.com/malark580/cylinder-terminus/main/HomeStyles/HomeStyles.zip) or [view the settings table](HomeStyles/README.md). Orbit lowers the grid, Pocket shrinks the icons, and Gallery centers the grid. Default restores standard sizes and spacing.

Enter the values manually in **Home Layout Extras**. The ZIP includes an offline preview and an optional source patch for custom builds. These layouts have not been tested on an iPhone.

## Install Cylinder Lite on builds with live JavaScript support

1. Open [Cyanide Terminus](https://github.com/kolbicz/Cyanide-terminus) and add this source in RepoTweaks Store.

   `https://raw.githubusercontent.com/malark580/cylinder-terminus/main/repotweaks.json`

2. Install and enable **Cylinder Lite**. Pick a slider value and apply the tweaks.
3. Swipe between two regular Home Screen pages. Try a slow swipe first.

Alternatively save [Cylinder.js](https://raw.githubusercontent.com/malark580/cylinder-terminus/main/Cylinder.js) to Files and import it in QuickLoader. Use one loader at a time.

| Value | Page effect |
| --- | --- |
| 1 | Outward cube turn |
| 2 | Inward cube turn |
| 3 | Fade |
| 4 | Zoom |
| 5 | Full page spin |

## Compatibility and recovery

Version 0.1.0 has passed simulated bridge tests only. No iPhone or iOS build has been verified. This is a partial port. It has no Lua loader, individual icon effects or perspective projection. The cube modes use a horizontal shift and Y rotation. The script expects SBIconListView pages directly under the Home Screen pager and UIKit's usual boxed geometry descriptions.

The script polls every 40 ms while Cyanide keeps the JavaScript session active. Suspension can stop the effect. Bridge latency can cause dropped frames and polling can increase battery use. Each animation expires after 160 ms. The runner has no script teardown callback, so stopping it may leave retained objects until respring. As with other SpringBoard tweaks, a crash or respring is possible. Disable the tweak and reapply, then respring if needed.

Run `node test.cjs` to check the mock bridge. On hardware check the Cylinder log, both swipe directions, cancellation, layout changes and timer survival after leaving Cyanide.
