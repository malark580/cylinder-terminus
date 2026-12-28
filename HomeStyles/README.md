# Home Styles for Cyanide Terminus Beta 4

Open HomeStyles.html in a browser to preview the three layouts. The stock app accepts these settings manually in Home Layout Extras. Record your current values before changing them. Default sets all six padding values to zero and both scales to 100%. It does not recall custom values.

## Manual settings for iOS 27

In Home Layout Extras, enter one row below. Each pair lists the two fields in order. Enable Home Layout Extras and tap Run. These presets do not use RepoTweaks or QuickLoader.

| Style | Home left / right (pt) | Home top / bottom (pt) | Dock left / right (pt) | Home scale | Dock scale |
|---|---|---|---|---|---|
| Orbit | 8 / 8 | 42 / 0 | 0 / 0 | 82% | 104% |
| Pocket | 4 / 4 | 0 / 0 | 6 / 6 | 70% | 80% |
| Gallery | 18 / 18 | 14 / 14 | 0 / 0 | 86% | 94% |
| Default | 0 / 0 | 0 / 0 | 0 / 0 | 100% | 100% |

## Optional source patch

HomeStyles.patch is an optional settings UI change for the [Beta 4 source](https://github.com/kolbicz/Cyanide-terminus/tree/beta-4). From a clean checkout of that tag use `git apply /path/to/HomeStyles.patch`. The patch adds four buttons that fill the eight layout fields. They do not enable tweaks or start a run. Rebuilding the app is necessary for the buttons. The stock app cannot import the patch.

Tested patch application, isolated UIKit syntax and preview value mapping. No full app build or device test. Back up before using Beta 4 as a run can cause a restart.
