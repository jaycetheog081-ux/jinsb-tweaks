// SquareLock — square the lock-screen surface during presentation/dismissal.
// Targets the lock-screen cover-sheet view itself, not notification cards or widgets.
let enabled = true;
let saved = [];

const targets = [
  "CSCoverSheetView",
  "SBLockScreenView"
];

function same(a, b) {
  try { return a && b && a.isEqual_(b); } catch (e) { return a === b; }
}

function remember(view) {
  if (saved.some(x => same(x.view, view))) return;
  try {
    const layer = view.layer();
    if (!layer) return;
    saved.push({
      view,
      radius: Number(layer.cornerRadius()),
      masks: !!layer.masksToBounds(),
      continuous: !!layer.cornerCurve()
    });
  } catch (e) {}
}

function restore() {
  for (const item of saved) {
    try {
      const layer = item.view.layer();
      layer.setCornerRadius_(item.radius);
      layer.setMasksToBounds_(item.masks);
    } catch (e) {}
  }
  saved = [];
}

function apply() {
  if (!enabled) return;
  let radius = Number(pref("cornerRadius"));
  if (!Number.isFinite(radius)) radius = 0;
  radius = Math.max(0, Math.min(24, radius));

  for (const name of targets) {
    let list = [];
    try { list = views(name) || []; } catch (e) {}
    for (const view of list) {
      try {
        const layer = view.layer();
        if (!layer) continue;
        remember(view);
        layer.setCornerRadius_(radius);
        if (radius === 0) layer.setMasksToBounds_(false);
      } catch (e) {}
    }
  }
}

for (const name of targets) {
  try {
    if (cls(name)) {
      hook(name, "layoutSubviews", (self, orig) => {
        const result = orig();
        after(0.02, apply);
        return result;
      });
    }
  } catch (e) {}
}

apply();
onPrefs(() => {
  restore();
  apply();
});
onSwitch(state => {
  enabled = state;
  if (state) apply();
  else restore();
});
