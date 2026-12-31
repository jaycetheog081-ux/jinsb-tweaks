# Houdini27 Tweaks — a jinsb source

A small third-party source for [jinsb](https://github.com/34306/jinsb) on iOS 27.0–27.2.1.

## Add this source in jinsb

Open **jinsb → Sources → + Add a source** and enter either:

```
https://jaycetheog081-ux.github.io/jinsb-tweaks/
```

or the direct index file:

```
https://jaycetheog081-ux.github.io/jinsb-tweaks/repo.json
```

Raw GitHub fallback:

```
https://raw.githubusercontent.com/jaycetheog081-ux/jinsb-tweaks/main/docs/repo.json
```

Pull to refresh, open **Houdini27 Tweaks**, install the tweaks you want, then enable them in the Tweaks tab.

## Tweaks

| Tweak | What it does | Settings |
|---|---|---|
| **MobileGoose** | A goose emoji walks around SpringBoard with periodic HONK bubbles; touch and drag the goose anywhere. | Speed, goose size, HONK bubbles on/off |
| **FloatingClock** | A rounded floating clock pill over SpringBoard. | Clock size, Top/Center/Bottom, seconds, 24-hour |
| **NoBadges** | Hides the red notification badges on Home Screen and Dock icons. | — |
| **NoNewAppDots** | Hides the blue newly-installed / recently-updated dots beside app names and clears existing ones. | — |
| **CleanLabels** | Hides app-name labels under Home Screen and Dock icons while keeping icons and badges. | — |
| **DockCustomizer** | Adjusts dock background opacity and corner radius. | Opacity, radius |
| **StatusBarCustomizer** | Hides selected status-bar items on the Home Screen. | Battery, carrier, Wi-Fi, signal, time |
| **FolderCustomizer** | Adjusts folder surface opacity and corner radius. | Opacity, radius |
| **IconShapes** | Changes app and folder artwork to squircle, circle, rounded, or square shapes. | Shape, radius |
| **BatteryPill** | A rounded floating battery percentage pill with a charging bolt. | Text size, Top/Bottom, charging bolt |
| **CCSquircle** | Makes Control Center modules more squarish while keeping rounded corners (iOS 18-style). | Maximum corner radius |
| **AboutCustomizer** | App tweak for the Settings app: dark rounded-card About screen with a purple accent and a tap-to-hide Serial Number row for screenshots. | Card style, hide Serial on tap, corner radius, accent |
| **CCEnhancer** | Adjusts Control Center module corner radius and opacity on recognized module views. | Radius, opacity, hide labels |
| **Dock5** | Tunes dock icon scale and spacing presentation on supported SpringBoard dock views. | Spacing, icon scale |
| **SwitcherPlus** | Adjusts app-switcher card opacity and corner radius on recognized card views. | Radius, opacity |
| **NotifyX** | Adjusts notification banner opacity and corner radius. | Radius, opacity |
| **Iconify** | Customizes Home Screen icon corner radius and scale. | Radius, scale |
| **SpringMotion** | Adjusts Home Screen icon-layer animation speed. | Animation speed, reduce bounce |
| **LockScreenX** | Customizes recognized Lock Screen clock/date views. | Clock scale, hide date/time |
| **StatusPlus** | Hides selected status bar elements. | Time, battery, signal/Wi-Fi, carrier label |
| **SettingsPlus** | Hides selected Settings rows by title. | Apple Account, Notifications, General, Privacy |
| **ChargeFX** | Customizes recognized charging overlay views. | Hide overlay, scale, mute charging sound |
| **AppKiller** | Experimental app-switcher cleanup scaffold; it does not terminate apps until a compatible iOS 27 API is confirmed. | Enable cleanup, keep current app |
| **FolderFlow** | Customizes folder surfaces and icon scale. | Radius, opacity, icon scale |
| **VolumeX** | Styles recognized volume HUD views. | HUD scale, opacity |
| **LaunchFX** | Adjusts app icon launch animation timing where supported. | Duration, reduce animation |
| **Ersatz** | Replaces configured text in UIKit labels, text fields and text views; inspired by Skitty's Ersatz. | Find/replace rules, case sensitivity, minimum length |

Most tweaks are SpringBoard JavaScript tweaks. AboutCustomizer is an app tweak for `com.apple.Preferences` and must be injected into Settings from the Apps tab. These packages are experimental: iOS 27 private class names and selectors can change, and features that depend on unrecognized APIs may do nothing.


## Advanced tweak collection

| Tweak | Purpose |
|---|---|
| **GhostIcons** | Icon label and opacity controls. |
| **GridMaster** | Home Screen grid spacing and icon scale preferences. |
| **DockGlass** | Dock transparency and corner radius. |
| **AppLibraryPlus** | App Library appearance preferences. |
| **ControlX** | Control Center module opacity, radius and layout preferences. |
| **DepthX** | Lock Screen depth-layer appearance preferences. |
| **NotiCenter** | Notification card opacity and corner radius. |
| **KeyFlow** | Keyboard key appearance preferences. |
| **MultiTaskX** | App-switcher card appearance. |
| **BatteryLab** | Battery percentage and low-battery preferences. |
| **SafariPlus** | Safari toolbar presentation preferences. |
| **SettingsX** | Settings cell styling. |
| **MotionLab** | Animation duration and spring preferences. |
| **StatusKit** | Status bar visibility controls. |
| **RetroOS** | Classic iOS-inspired surface styling. |

These packages are experimental. Several options are preference scaffolds because a verified iOS 27 private API setter is not yet available; they should not be treated as fully working until tested on-device. Test one tweak at a time and disable it if it causes instability.

## Repository layout

```
source/                  editable source used to build the published index
  source.json
  tweaks/<Name>/package.json, tweak.js, icon.png
docs/                    published jinsb source (served by GitHub Pages)
  repo.json
  packages/*.json
  icons/*.png
  icon.png
```

Rebuild after editing `source/` using jinsb's builder:

```sh
python3 ../jinsb/tools/make_source.py source -o docs
```

Then commit `docs/` and push.

## Notes

These tweaks are experimental and target iOS 27 / jinsb. If a tweak misbehaves, switch it off in jinsb's Tweaks tab or remove it from Sources; overlay tweaks also disappear on respring.
