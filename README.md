# Houdini27 Tweaks — a jinsb source

A third-party JavaScript tweak source for [jinsb](https://github.com/34306/jinsb), targeting iOS 27.0–27.2.1.

## Add the source

In **jinsb → Sources → + Add a source**, add:

```
https://jaycetheog081-ux.github.io/jinsb-tweaks/
```

Refresh the source after each update.

## Where tweaks run

- **SpringBoard tweaks**: enable them in the **Tweaks** tab.
- **App-specific tweaks**: use the **Apps** tab and inject into the target app.

App-specific packages:
- AboutCustomizer, SettingsPlus and SettingsX — `com.apple.Preferences`
- SafariPlus — `com.apple.mobilesafari`

## Stability notice

This source is experimental on iOS 27. Private SpringBoard class names and selectors can change between builds. A tweak appearing in the source does not mean its target class exists on every device.

The stability pass removed repeated background polling from folder, dock, icon, lock-screen, volume and related view tweaks. Those tweaks now apply when their target views lay out or when preferences change.

**Temporarily disabled for safety:**
- **MobileGoose** — removed its custom overlay window and global `UIWindow sendEvent:` hook, which could intercept unrelated touches.
- **LaunchFX** and **MotionLab** — removed their global `+UIView animateWithDuration:animations:` hooks because they alter unrelated animations and conflict with each other.
- **AppKiller** and **ChargeFX** — remain parked until their iOS 27 APIs are verified.

## Known overlaps

- Do not enable **Solo** and **iOS 6 Dock** together; both style the dock background.
- Do not enable **DockGlass** with **Solo** or **iOS 6 Dock**.
- **Bolders Reborn**, **ClassicFolders 2** and **FolderFlow** all modify folder views. Test only one at a time.
- **Dock5** and **Solo** both affect dock presentation; use one at a time.

## Gravity port scope\n\nGravity is temporarily disabled. Its `SBHomeScreenWindow -motionEnded:withEvent:` hook caused SpringBoard to respring on the target iOS 27 build. No hooks or animations are installed until a safe motion-event trigger is verified.\n\n## KBPro port status\n\nKBPro 4.0.0 is a native keyboard UI tweak. The current external jinsb JavaScript API does not expose UIKit view construction or the native keyboard UI integration needed to create and wire its Select, Copy and Paste buttons. A JavaScript-only package cannot faithfully implement KBPro; do not publish a fake/stub package. The upstream release targets iOS 15 and later, rootful/rootless, and notched iPhones.\n\n## Solo port scope

The original Solo is a full Home Screen redesign with a vertical dock, carousel, widgets, clock, media and shortcut pages. Its original implementation is not part of this JavaScript source. This source includes a conservative Solo-inspired dock styling port only; it does not reproduce the carousel, widgets, vertical dock controller or original unlock/page animations. [Official Solo feature listing](https://havoc.app/package/solo).

## Other compatibility notes

This source uses jinsb's documented JavaScript API: `cls`, `views`, `hook`, `pref`, `onPrefs`, `onSwitch`, `after`, `every` and `whenGone`. UIKit globals such as `UIView` and `CGAffineTransformMakeScale` are not exposed; transforms are six-number arrays.

Bolders Reborn, ClassicFolders 2 and iOS 6 Dock are JavaScript adaptations, not binary ports. ClassicFolders 2 styles the existing folder presentation; it does not replace SpringBoard's folder controller with the original split-screen implementation. iOS 6 Dock recreates the glass-panel appearance rather than original reflection artwork.

Test one tweak at a time. If SpringBoard starts respringing or behaving incorrectly, disable the most recently enabled tweak first.

## Velvet - Liquid Glass port

The **Velvet** package is an experimental iOS 27 adaptation for jinsb. It currently styles recognized notification surfaces with configurable corner radius, optional translucent tint derived from an icon view's tint color, optional border and optional glow. It restores the original view properties when disabled or when preferences change.

This is not a complete port of the native Velvet - Liquid Glass release: it does not yet implement icon-palette sampling, per-app profiles, the native Settings pane, live test banner, import/export, or custom title/message/time colors. It is not device-verified on iOS 27. Enable it by itself first; do not run it alongside **NotifyX**, which also changes notification banner appearance.

Upstream reference: [sahinkaa/VelvetLiquidGlass](https://github.com/sahinkaa/VelvetLiquidGlass). The upstream release is a native Theos tweak for iOS 26, not a jinsb JavaScript package.

## SquareLock

SquareLock is an experimental iOS 27 jinsb adaptation that removes the rounded corners from the lock-screen cover-sheet view while the lock screen is presented or dismissed. It targets `CSCoverSheetView` and `SBLockScreenView`; exact class availability and behavior can vary by iOS build. The tweak has not been verified on-device.

## Drift (experimental jinsb adaptation)

This package adapts a small subset of Drift's dock visual effects: configurable edge fade and icon shrinking. It does **not** implement Drift's defining feature—an expanded, horizontally scrollable dock holding up to 50 apps/folders—or its floating in-app dock, reflection, haptics, or drag-to-scroll behavior. Those require deeper SpringBoard model and dock-container integration than this JavaScript source runtime currently exposes. It is not a drop-in replacement for the paid native Drift package and has not been device-tested.

The original Drift is described as a scrollable dock with up to 50 apps/folders and additional effects. See the [release discussion](https://www.reddit.com/r/jailbreak/comments/1xn0jxd/drift_a_dock_with_room_for_all_your_favourite_apps/) and [1.1.0 feature announcement](https://www.reddit.com/r/jailbreak/comments/1xoc85j/drift_110_new_dock_effects_reflections_and_a/).

## Jade Control Center

Jade 0.2 builds a custom UIKit view hierarchy inside the recognized Control Center content host, with a Jade-inspired dark translucent panel, time/date header, connectivity tiles, brightness/volume sliders, media card, and utility modules. Its appearance is configurable through the package preferences.

This is a native-view visual port, not a complete functional clone yet: the connectivity tiles, media controls, power actions, Bluetooth-device list, and weather card are currently presentation elements. Brightness/volume sliders are currently visual controls and are not wired to system services. Bottom-corner presentation gestures, module drag/reordering, preset import/export, and full theming are not implemented. The target private Control Center host classes can vary across iOS builds, so this requires on-device testing before daily use.

Upstream feature reference: [Jade on Chariz](https://chariz.com/buy/jade/).
## Build

```sh
python3 ../jinsb/tools/make_source.py source -o docs
```

GitHub Actions rebuilds `docs/` when files in `source/` change.


## iOS 7 Control Center

**iOS 7 Control Center** recreates the classic translucent Control Center composition inside the recognized Control Center host: five circular quick-toggle-style buttons, brightness, Now Playing, AirDrop/AirPlay and the four bottom utility shortcuts. It uses UIKit blur where available and adapts the layout to the host bounds.

This first release is a visual recreation. The toggle circles, media transport glyphs, AirDrop/AirPlay row and utility shortcuts are not yet connected to system services; the brightness slider currently displays the device brightness but is not yet wired to change it. The private Control Center host classes vary by iOS build, so test it by itself and disable it if the Control Center presentation misbehaves.
