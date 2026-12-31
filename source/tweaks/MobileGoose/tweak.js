// MobileGoose - a walking goose emoji and periodic HONK bubbles over SpringBoard.
// Ported from pixelomer's MobileGoose idea / the Houdini27 RemoteCall port.
const W = Number(device.width) || 390;
const H = Number(device.height) || 844;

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

function makeWindow() {
  const scene = mainScene();
  if (!scene) { log("no SpringBoard window scene"); return false; }
  const w = cls("UIWindow").alloc().initWithWindowScene_(scene);
  if (!w) { log("UIWindow init failed"); return false; }
  w.setWindowLevel_(1000010);
  w.setOpaque_(false);
  w.setUserInteractionEnabled_(false);
  w.setBackgroundColor_(cls("UIColor").clearColor());
  w.setFrame_([0, 0, W, H]);

  const vc = cls("UIViewController").alloc().init();
  const view = cls("UIView").alloc().initWithFrame_([0, 0, W, H]);
  view.setBackgroundColor_(cls("UIColor").clearColor());
  view.setUserInteractionEnabled_(false);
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

  goose = cls("UILabel").alloc().initWithFrame_([0, 0, 120, 100]);
  goose.setText_("\uD83E\uDEBF");
  goose.setBackgroundColor_(cls("UIColor").clearColor());
  goose.setTextAlignment_(1);
  goose.setUserInteractionEnabled_(false);
  root.addSubview_(goose);

  bubble = cls("UILabel").alloc().initWithFrame_([0, 0, 96, 30]);
  bubble.setText_("HONK!");
  bubble.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.12, 0.05, 0.18, 1));
  bubble.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 0.78, 0.32, 0.96));
  bubble.setTextAlignment_(1);
  bubble.setUserInteractionEnabled_(false);
  bubble.setClipsToBounds_(true);
  bubble.layer().setCornerRadius_(15);
  bubble.setHidden_(true);
  root.addSubview_(bubble);
  style();
}

function resetPosition() {
  x = 44 + Math.random() * Math.max(1, W - 88);
  y = 80 + Math.random() * Math.max(1, H - 180);
  const a = Math.random() * Math.PI * 2;
  vx = Math.cos(a);
  vy = Math.sin(a) * 0.75;
  nextTurn = Date.now() + 1800 + Math.random() * 2200;
}

function apply(state) {
  on = state;
  build();
  if (!win) return;
  if (!on) {
    win.setHidden_(true);
    return;
  }
  style();
  goose.setCenter_([x, y]);
  bubble.setCenter_([x, y - 54]);
  win.setHidden_(false);
}

function tick() {
  if (!on || !goose || !win) return;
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
  const mins = 44, maxt = 90, maxb = H - 80;
  if (x < mins) { x = mins; vx = Math.abs(vx); }
  if (x > W - mins) { x = W - mins; vx = -Math.abs(vx); }
  if (y < maxt) { y = maxt; vy = Math.abs(vy); }
  if (y > maxb) { y = maxb; vy = -Math.abs(vy); }
  goose.setCenter_([x, y]);
  if (pref("sound") && now > nextHonk) {
    nextHonk = now + 2800 + Math.random() * 3600;
    honkUntil = now + 1150;
    const words = ["HONK!", "honk honk", "HONK!!", "quack!"];
    bubble.setText_(words[Math.floor(Math.random() * words.length)]);
  }
  if (bubble) {
    bubble.setCenter_([x, y - 54]);
    const show = !!pref("sound") && now < honkUntil;
    if (bubble.isHidden() === show) bubble.setHidden_(!show);
  }
}

apply(true);
resetPosition();
style();
every(0.08, tick);
onPrefs(() => { style(); if (on && goose) { goose.setCenter_([x, y]); bubble.setCenter_([x, y - 54]); } });
onSwitch(state => apply(state));
