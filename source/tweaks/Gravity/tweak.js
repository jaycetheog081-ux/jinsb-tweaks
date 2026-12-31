// Gravity — conservative shake-triggered Home Screen icon drop.
 // Transform-only: never changes icon frames, centers, hierarchy or SpringBoard layout.
let enabled = true;
let fallen = false;
let animating = false;
let saved = [];

function iconViews() {
  try { return views("SBIconView") || []; } catch (e) { return []; }
}

function remember(v) {
  if (saved.some(x => x.v.isEqual_(v))) return;
  try {
    const t = v.transform();
    if (Array.isArray(t) && t.length >= 6) saved.push({v, t});
  } catch (e) {}
}

function restore() {
  animating = false;
  for (const x of saved) {
    try { x.v.setTransform_(x.t); } catch (e) {}
  }
  saved = [];
  fallen = false;
}

function setDrop(progress, distance, rotate) {
  for (const x of saved) {
    try {
      const t = x.t;
      const angle = rotate ? progress * 0.32 : 0;
      const c = Math.cos(angle), s = Math.sin(angle);
      const a = t[0], b = t[1], c0 = t[2], d = t[3];
      const tx = t[4], ty = t[5] + distance * progress;
      x.v.setTransform_([
        a * c + b * s,
        -a * s + b * c,
        c0 * c + d * s,
        -c0 * s + d * c,
        tx, ty
      ]);
    } catch (e) {}
  }
}

function fall() {
  if (!enabled || fallen || animating) return;
  saved = [];
  for (const v of iconViews()) remember(v);
  if (!saved.length) return;

  const distance = Math.max(60, Math.min(420, Number(pref("dropDistance")) || 180));
  const duration = Math.max(0.2, Math.min(1.2, Number(pref("duration")) || 0.55));
  const rotate = !!pref("rotation");
  const steps = Math.max(8, Math.round(duration / 0.025));
  let step = 0;
  animating = true;

  function tick() {
    if (!enabled || !animating) return;
    step++;
    const p = Math.min(1, step / steps);
    const eased = 1 - Math.pow(1 - p, 3);
    setDrop(eased, distance, rotate);
    if (p >= 1) {
      animating = false;
      fallen = true;
      return;
    }
    after(duration / steps, tick);
  }
  after(0.01, tick);
}

function toggleGravity() {
  if (!enabled) return;
  if (fallen || animating) restore();
  else fall();
}

// UIEventSubtypeMotionShake is 1. The hook is installed only when the
// SpringBoard window class and selector exist on this OS build.
try {
  if (cls("SBHomeScreenWindow")) {
    hook("SBHomeScreenWindow", "motionEnded:withEvent:", (self, orig, motion, event) => {
      const result = orig(motion, event);
      if (Number(motion) === 1) toggleGravity();
      return result;
    });
  } else {
    log("Gravity: SBHomeScreenWindow unavailable; shake activation disabled on this build.");
  }
} catch (e) {
  log("Gravity: shake hook unavailable: " + e);
}

onSwitch(state => {
  enabled = state;
  if (!enabled) restore();
});
onPrefs(() => {
  if (fallen || animating) {
    restore();
    fall();
  }
});
log("Gravity loaded. Shake to drop icons; shake again to restore.");
