// MobileGoose - a walking goose emoji and HONK bubbles over SpringBoard.
// Ported from pixelomer's MobileGoose idea / the Houdini27 RemoteCall port.
// The overlay is a small interactive window that follows the goose, so you can
// touch and drag the goose anywhere; touches outside it pass through normally.
const W = Number(device.width) || 390;
const H = Number(device.height) || 844;
const BOX_W = 120;
const BOX_H = 150;
const GOOSE_Y = 95;   // goose center inside the small window
const BUBBLE_Y = 15;  // HONK bubble center inside the small window

let on = true;
let win = null;
let root = null;
let goose = null;
let bubble = null;
let x = W * 0.5, y = H * 0.68;
let vx = 0.55, vy = -0.35;
let nextTurn = 0;
let nextHonk = 0;
let honkUntil = 0;
let dragging = false;
let dragStartX = 0, dragStartY = 0, dragWinX = 0, dragWinY = 0;

function mainScene() {
  try {
    const app = cls("UIApplication").sharedApplication();
    const wins = app.windows();
    for (let i = 0; i < wins.length; i++) {
      try { const s = wins[i].windowScene(); if (s) return s; } catch (e) {}
    }
  } catch (e) {}
  return null;
}

function screenRef() {
  try {
    const app = cls("UIApplication").sharedApplication();
    const kw = app.keyWindow();
    if (kw && !(win && kw.isEqual_(win))) return kw;
    const wins = app.windows();
    for (let i = 0; i < wins.length; i++) {
      const w = wins[i];
      if (win && w.isEqual_(win)) continue;
      const f = w.frame();
      if (f && Number(f[2]) >= W - 2 && Number(f[3]) >= H - 2) return w;
    }
  } catch (e) {}
  return null;
}

function makeWindow() {
  const scene = mainScene();
  if (!scene) { log("no SpringBoard window scene"); return false; }
  const w = cls("UIWindow").alloc().initWithWindowScene_(scene);
  if (!w) { log("UIWindow init failed"); return false; }
  w.setWindowLevel_(1000010);
  w.setOpaque_(false);
  w.setBackgroundColor_(cls("UIColor").clearColor());
  w.setUserInteractionEnabled_(true);
  w.setClipsToBounds_(false);
  w.setFrame_([x - BOX_W / 2, y - GOOSE_Y, BOX_W, BOX_H]);

  const vc = cls("UIViewController").alloc().init();
  const view = cls("UIView").alloc().initWithFrame_([0, 0, BOX_W, BOX_H]);
  view.setBackgroundColor_(cls("UIColor").clearColor());
  view.setUserInteractionEnabled_(true);
  vc.setView_(view);
  w.setRootViewController_(vc);
  w.setHidden_(true);

  win = w;
  root = view;
  return true;
}

function style() {
  if (!goose) return;
  const size = Number(pref("size")) || 54;
  goose.setFont_(cls("UIFont").systemFontOfSize_(size));
  bubble.setFont_(cls("UIFont").boldSystemFontOfSize_(Math.max(12, size * 0.34)));
}

function build() {
  if (win) return;
  if (!makeWindow()) return;

  goose = cls("UILabel").alloc().initWithFrame_([0, 0, BOX_W, 100]);
  goose.setText_("\uD83E\uDEBF");
  goose.setBackgroundColor_(cls("UIColor").clearColor());
  goose.setTextAlignment_(1);
  goose.setUserInteractionEnabled_(false);
  goose.setCenter_([BOX_W / 2, GOOSE_Y]);
  root.addSubview_(goose);

  bubble = cls("UILabel").alloc().initWithFrame_([0, 0, 96, 30]);
  bubble.setText_("HONK!");
  bubble.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.12, 0.05, 0.18, 1));
  bubble.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 0.78, 0.32, 0.96));
  bubble.setTextAlignment_(1);
  bubble.setUserInteractionEnabled_(false);
  bubble.setClipsToBounds_(true);
  bubble.layer().setCornerRadius_(15);
  bubble.setCenter_([BOX_W / 2, BUBBLE_Y]);
  bubble.setHidden_(true);
  root.addSubview_(bubble);
  style();
}

function resetPosition() {
  x = 70 + Math.random() * Math.max(1, W - 140);
  y = 110 + Math.random() * Math.max(1, H - 220);
  const a = Math.random() * Math.PI * 2;
  vx = Math.cos(a);
  vy = Math.sin(a) * 0.75;
  nextTurn = Date.now() + 1800 + Math.random() * 2200;
  placeWindow();
}

function placeWindow() {
  if (!win) return;
  const half = BOX_W / 2;
  const minX = half, maxX = W - half;
  const minY = GOOSE_Y + 10, maxY = H - (BOX_H - GOOSE_Y) - 10;
  if (x < minX) x = minX;
  if (x > maxX) x = maxX;
  if (y < minY) y = minY;
  if (y > maxY) y = maxY;
  win.setFrame_([x - half, y - GOOSE_Y, BOX_W, BOX_H]);
}

function apply(state) {
  on = state;
  build();
  if (!win) return;
  if (!on) {
    dragging = false;
    win.setHidden_(true);
    return;
  }
  style();
  placeWindow();
  win.setHidden_(false);
}

function tick() {
  if (!on || !goose || !win || dragging) return;
  const now = Date.now();
  const speed = Number(pref("speed")) || 1;
  if (now > nextTurn) {
    const a = Math.random() * Math.PI * 2;
    vx = Math.cos(a);
    vy = Math.sin(a) * 0.75;
    nextTurn = now + 1800 + Math.random() * 2800;
  }
  const step = 3.2 * speed;
  x += vx * step;
  y += vy * step;
  const half = BOX_W / 2;
  const mins = half + 2, maxs = W - half - 2;
  const mint = GOOSE_Y + 12, maxb = H - (BOX_H - GOOSE_Y) - 12;
  if (x < mins) { x = mins; vx = Math.abs(vx); }
  if (x > maxs) { x = maxs; vx = -Math.abs(vx); }
  if (y < mint) { y = mint; vy = Math.abs(vy); }
  if (y > maxb) { y = maxb; vy = -Math.abs(vy); }
  placeWindow();

  if (pref("sound") && now > nextHonk) {
    nextHonk = now + 2800 + Math.random() * 3600;
    honkUntil = now + 1150;
    const words = ["HONK!", "honk honk", "HONK!!", "quack!"];
    bubble.setText_(words[Math.floor(Math.random() * words.length)]);
  }
  if (bubble) {
    const show = !!pref("sound") && now < honkUntil;
    if (bubble.isHidden() === show) bubble.setHidden_(!show);
  }
}

// Touch dragging: the small window only receives touches on/near the goose, so
// the rest of the Home Screen stays interactive.
hook("UIWindow", "sendEvent:", (self, orig, event) => {
  if (on && win && !dragging && !self.isEqual_(win)) return orig(event);
  if (on && win && self.isEqual_(win) && event) {
    try {
      const set = event.touchesForWindow_(self);
      const touches = set ? set.allObjects() : null;
      if (touches) {
        const ref = screenRef();
        for (let i = 0; i < touches.length; i++) {
          const touch = touches[i];
          const phase = Number(touch.phase());
          if (phase === 0) {
            const loc = ref ? touch.locationInView_(ref) : null;
            if (loc) {
              const f = win.frame();
              dragStartX = Number(loc[0]);
              dragStartY = Number(loc[1]);
              dragWinX = Number(f[0]);
              dragWinY = Number(f[1]);
              dragging = true;
              vx = 0;
              vy = 0;
              nextTurn = Date.now() + 2500;
            }
          } else if (phase === 1 && dragging) {
            const loc = ref ? touch.locationInView_(ref) : null;
            if (loc) {
              const nx = dragWinX + (Number(loc[0]) - dragStartX);
              const ny = dragWinY + (Number(loc[1]) - dragStartY);
              win.setFrame_([nx, ny, BOX_W, BOX_H]);
              x = nx + BOX_W / 2;
              y = ny + GOOSE_Y;
            }
          } else if ((phase === 3 || phase === 4) && dragging) {
            dragging = false;
            const f = win.frame();
            x = Number(f[0]) + BOX_W / 2;
            y = Number(f[1]) + GOOSE_Y;
            nextTurn = Date.now() + 1200;
          }
        }
      }
    } catch (e) {}
  }
  return orig(event);
});

apply(true);
resetPosition();
style();
every(0.08, tick);
onPrefs(() => { style(); placeWindow(); });
onSwitch(state => apply(state));
