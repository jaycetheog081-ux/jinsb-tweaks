# Houdini27 Tweaks — a jinsb source

A third-party JavaScript tweak source for [jinsb](https://github.com/34306/jinsb), targeting iOS 27.0–27.2.1.

## Add the source

In **jinsb → Sources → + Add a source**, add:

```
https://jaycetheog081-ux.github.io/jinsb-tweaks/
```

Refresh the source after each update.

## Important: where tweaks run

- **SpringBoard tweaks**: install them, then enable them in the **Tweaks** tab.
- **App-specific tweaks**: open the **Apps** tab, select the target app, and tap **Inject**. These do not run in SpringBoard.

App-specific packages:
- **AboutCustomizer** — `com.apple.Preferences`
- **SettingsPlus** — `com.apple.Preferences`
- **SettingsX** — `com.apple.Preferences`
- **SafariPlus** — `com.apple.mobilesafari`

## Tweaks

| Tweak | Function |
|---|---|
| MobileGoose | Draggable goose overlay with optional HONK bubbles. |
| FloatingClock | Floating clock pill with position, size, seconds and 24-hour settings. |
| NoBadges | Hides Home Screen and Dock notification badges. |
| NoNewAppDots | Hides newly-installed / updated app dots. |
| CleanLabels | Hides Home Screen and Dock icon labels. |
| DockCustomizer | Dock background opacity and corner radius. |
| DockGlass | Dock background opacity and corner radius, using the dock background view. |
| iOS 6 Dock | iOS 6-inspired glass dock panel styling. |
| Dock5 | Scales the dock icon list. |
| StatusBarCustomizer | Hides selected status-bar items. |
| StatusPlus | Hides selected status-bar items. |
| StatusKit | Hides carrier, time and battery status items. |
| BatteryPill | Floating battery percentage pill. |
| BatteryLab | Shows or hides the status-bar battery percentage. |
| FolderCustomizer | Folder surface opacity and corner radius. |
| FolderFlow | Folder surface opacity, radius and icon scale. |
| Bolders Reborn | Folder grid density, icon sizing and title positioning. |
| ClassicFolders 2 | iOS 6-inspired folder surface and compact styling. |
| IconShapes | Icon artwork shape and radius. |
| Iconify | Icon artwork radius and scale. |
| GhostIcons | Icon label visibility, artwork opacity and shadow. |
| GridMaster | Home Screen icon-list scale. |
| CCSquircle | Control Center module corner styling. |
| CCEnhancer | Control Center module opacity and radius. |
| ControlX | Control Center module opacity and radius. |
| SwitcherPlus | App-switcher card opacity and radius. |
| MultiTaskX | App-switcher card opacity, radius and scale. |
| NotifyX | Notification banner opacity and radius. |
| NotiCenter | Notification card opacity and radius. |
| LockScreenX | Lock Screen clock/date visibility and scale. |
| DepthX | Experimental Lock Screen wallpaper view styling. |
| SpringMotion | Home Screen icon-layer animation speed. |
| MotionLab | Experimental global UIView animation duration scaling. |
| LaunchFX | Home Screen launch animation duration scaling. |
| VolumeX | Volume HUD scale and opacity. |
| Ersatz | Configurable text replacement in UIKit labels and text inputs. |
| AppLibraryPlus | App Library search visibility and category-folder opacity. |
| KeyFlow | Experimental keyboard key appearance controls; keyboard views may not be visible to SpringBoard injection. |
| SafariPlus | Safari toolbar visibility and compact scaling (inject into Safari). |
| SettingsPlus | Hides selected Settings rows by title (inject into Settings). |
| SettingsX | Settings cell radius and separator visibility (inject into Settings). |
| AboutCustomizer | Settings About screen appearance (inject into Settings). |

**Parked / not functional yet:** AppKiller and ChargeFX are intentionally inactive. AppKiller needs a verified iOS 27 app-dismissal API; ChargeFX needs a verified charging-overlay selector. They are kept safe rather than pretending to perform those actions.

## Compatibility notes

This source uses jinsb's documented JavaScript API: `cls`, `views`, `hook`, `pref`, `onPrefs`, `onSwitch`, `after`, `every`, and `whenGone`. It does not expose UIKit globals such as `UIView` or `CGAffineTransformMakeScale`; transforms are passed as six-number arrays.

Private class names vary between iOS builds. Bolders Reborn, ClassicFolders 2 and iOS 6 Dock are JavaScript adaptations, not binary ports. The ClassicFolders 2 adaptation styles the existing folder presentation; it does not replace SpringBoard's folder controller with the original split-screen implementation. The iOS 6 Dock adaptation recreates the glass-panel appearance rather than the original artwork/reflection assets. Some packages are still experimental and need testing on the target device. Test one tweak at a time and disable any tweak that causes a respring or crash.

## Build

```sh
python3 ../jinsb/tools/make_source.py source -o docs
```

GitHub Actions rebuilds `docs/` when files in `source/` change.
