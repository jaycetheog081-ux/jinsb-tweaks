# Write-up

## Target

[INFERRED] iPhone 13-class device, iOS 17.x, A15, PAC/PPL/TXM enabled, rootless, Dopamine 2.x. No live device or jailbreak build was supplied. The repository declares an iOS 27.0–27.2.1 `jinsb` target in `README.md`; that range is [VERSION-SENSITIVE] and must be checked against the running device before installation.

## Changes

Added four SpringBoard JavaScript tweaks:

- `DockCustomizer`: adjusts dock opacity and corner radius. It targets `SBDockBackgroundView` and `SBDockView`.
- `StatusBarCustomizer`: hides selected battery, carrier, Wi-Fi, cellular signal, and time status-bar views.
- `FolderCustomizer`: adjusts folder opacity and corner radius. It targets `SBFolderBackgroundView`, `SBFolderView`, and `SBFolderIconListView`.
- `IconShapes`: applies squircle, circle, rounded, or square masks to `SBIconImageView` and `SBFolderIconImageView`.

Each tweak records changed view state and restores it when disabled or when preferences change. New package icons reuse the existing CleanLabels artwork.

## Verification

Observed locally:

- `source/tweaks/` contains twelve tweak directories.
- `docs/repo.json` contains twelve package entries.
- Every published package exists and parses as JSON.
- Published package IDs and versions match their source package metadata.
- Published package hashes match `docs/repo.json`.
- New published scripts match their source scripts after normalizing Windows line endings.
- Node.js `v24.22.3` accepted all twelve tweak scripts with `node --check`.
- `git diff --check` reports no whitespace errors.

Not verified:

- No iPhone was connected.
- No `jinsb` builder was available in this checkout.
- Private class names and selectors are [VERSION-SENSITIVE]. Their presence must be rediscovered with runtime class inspection on the target build.
- The declared iOS 27.0–27.2.1 range remains an untested boundary.

## Reproduce

From the repository root:

```powershell
node -e "const fs=require('fs'); const path=require('path'); const repo=JSON.parse(fs.readFileSync('docs/repo.json')); for(const e of repo.packages){const p=path.join('docs',e.file); const j=JSON.parse(fs.readFileSync(p)); const h=require('crypto').createHash('sha256').update(fs.readFileSync(p)).digest('hex'); if(h!==e.sha256) throw Error('hash mismatch '+e.id); const source=path.join('source/tweaks',j.name,'tweak.js'); if(j.script.replace(/\\r\\n/g,'\\n')!==fs.readFileSync(source,'utf8').replace(/\\r\\n/g,'\\n')) throw Error('script mismatch '+j.name);} console.log('published packages passed');"
Get-ChildItem source/tweaks -Recurse -Filter tweak.js | ForEach-Object { node --check $_.FullName; if ($LASTEXITCODE -ne 0) { throw "Syntax failure: $($_.FullName)" } }
git diff --check
```

The `sha256` values are [VERSION-SENSITIVE] to exact published JSON bytes. Regenerate each one with `node -e "const fs=require('fs'),crypto=require('crypto'); const p=process.argv[1]; console.log(crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'))" <published-package>` after rebuilding `docs/`.

The private class and selector targets are [VERSION-SENSITIVE]. Rediscover them by enumerating runtime view classes and method encodings on the target build before changing a failed target string.

## Failure modes

- A rebuilt package changes its bytes but not `docs/repo.json`: the hash validation fails before installation.
- A source tweak contains unsupported JavaScript: `node --check` catches syntax errors, but it cannot validate `jinsb` runtime APIs.
- A private SpringBoard class is renamed or absent: the guarded lookup skips that target and the tweak has no effect for that view.
- A view is recreated after layout: the periodic pass and layout hook reapply the preference values.
- A tweak is disabled: saved alpha, corner radius, and mask state are restored for views already seen by the tweak.
