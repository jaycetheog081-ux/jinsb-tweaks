// AboutCustomizer - styles Settings > General > About and toggles Serial Number on tap.
// Runs inside the Settings app (com.apple.Preferences); inject it from jinsb's Apps tab.
const ACCENTS = {
  Purple: [0.72, 0.45, 1.0],
  Blue: [0.35, 0.68, 1.0],
  Pink: [1.0, 0.42, 0.76],
  Green: [0.35, 0.90, 0.62]
};

let on = true;
let hooksInstalled = false;
let lastController = null;
let styledTable = null;
let serialHidden = false;
let serialOriginal = null;

function accent() {
  return ACCENTS[String(pref("accent") || "Purple")] || ACCENTS.Purple;
}

function color(r, g, b, a) {
  return cls("UIColor").colorWithRed_green_blue_alpha_(r, g, b, a);
}

function accentColor(alpha) {
  const c = accent();
  return color(c[0], c[1], c[2], alpha === undefined ? 1 : alpha);
}

function appWindows() {
  try { return cls("UIApplication").sharedApplication().windows(); } catch (e) { return []; }
}

function tableOf(ctrl) {
  if (!ctrl) return null;
  try { if (ctrl.respondsToSelector_("table")) { const t = ctrl.table(); if (t) return t; } } catch (e) {}
  try { if (ctrl.respondsToSelector_("tableView")) { const t = ctrl.tableView(); if (t) return t; } } catch (e) {}
  return null;
}

function findAboutInVC(vc, depth) {
  if (!vc || depth > 8) return null;
  try {
    const name = String(vc.class());
    if (name.indexOf("PSGAboutController") >= 0 || name.indexOf("AboutController") >= 0) return vc;
  } catch (e) {}
  try {
    if (vc.respondsToSelector_("topViewController")) {
      const top = vc.topViewController();
      if (top) { const r = findAboutInVC(top, depth + 1); if (r) return r; }
    }
  } catch (e) {}
  try {
    const p = vc.presentedViewController();
    if (p) { const r = findAboutInVC(p, depth + 1); if (r) return r; }
  } catch (e) {}
  try {
    const cs = vc.children();
    if (cs) for (let i = 0; i < cs.length; i++) {
      const r = findAboutInVC(cs[i], depth + 1);
      if (r) return r;
    }
  } catch (e) {}
  return null;
}

function findAboutController() {
  if (lastController) {
    try {
      if (lastController.view() && lastController.view().window()) return lastController;
    } catch (e) {}
  }
  const wins = appWindows();
  for (let i = 0; i < wins.length; i++) {
    try {
      const root = wins[i].rootViewController();
      const found = findAboutInVC(root, 0);
      if (found) { lastController = found; return found; }
    } catch (e) {}
  }
  return null;
}

function isSerialTitle(text) {
  const t = String(text || "").toLowerCase();
  return t.indexOf("serial") >= 0 || t.indexOf("序列号") >= 0 || t.indexOf("序號") >= 0 ||
         t.indexOf("seriennummer") >= 0 || t.indexOf("numéro de série") >= 0 ||
         t.indexOf("número de serie") >= 0;
}

function visibleCells(table) {
  try {
    const cells = table.visibleCells();
    if (cells) return cells;
  } catch (e) {}
  try { return views("UITableViewCell"); } catch (e) { return []; }
}

function updateSerialCell(cell) {
  if (!cell) return;
  try {
    const titleLabel = cell.textLabel();
    const detailLabel = cell.detailTextLabel();
    if (!titleLabel || !detailLabel) return;
    const title = titleLabel.text();
    if (!isSerialTitle(title)) return;
    if (!serialHidden) {
      const current = detailLabel.text();
      if (!serialOriginal && current && String(current).indexOf("tap to show") < 0) serialOriginal = String(current);
      if (serialOriginal && String(current) !== serialOriginal) detailLabel.setText_(serialOriginal);
    } else {
      detailLabel.setText_("Hidden \u00B7 tap to show");
    }
  } catch (e) {}
}

function styleCell(cell, corner) {
  if (!cell) return;
  try {
    const bg = color(0.115, 0.070, 0.185, 1.0);
    cell.setBackgroundColor_(bg);
    try { cell.contentView().setBackgroundColor_(bg); } catch (e) {}
    cell.setClipsToBounds_(true);
    cell.layer().setCornerRadius_(corner);
    cell.layer().setMasksToBounds_(true);
    const titleLabel = cell.textLabel();
    if (titleLabel) titleLabel.setTextColor_(color(0.96, 0.94, 1.0, 1.0));
    const detailLabel = cell.detailTextLabel();
    if (detailLabel) detailLabel.setTextColor_(accentColor(0.92));
  } catch (e) {}
  updateSerialCell(cell);
}

function styleTable(ctrl, table) {
  const cool = !!pref("cool");
  try { ctrl.setOverrideUserInterfaceStyle_(cool ? 2 : 0); } catch (e) {}
  if (!cool) return;
  try { table.setBackgroundColor_(color(0.035, 0.020, 0.075, 1.0)); } catch (e) {}
  try { table.setSeparatorStyle_(0); } catch (e) {}
  try { ctrl.view().setTintColor_(accentColor(1.0)); } catch (e) {}

  const bounds = table.bounds ? table.bounds() : [0, 0, 390, 800];
  const width = Number(bounds[2]) || 390;
  if (table !== styledTable) {
    styledTable = table;
    try {
      const header = cls("UIView").alloc().initWithFrame_([0, 0, width, 58]);
      header.setBackgroundColor_(cls("UIColor").clearColor());
      const pill = cls("UILabel").alloc().initWithFrame_([16, 12, width - 32, 34]);
      pill.setText_("Houdini27 \u00B7 iOS " + String(device.system || "27"));
      pill.setTextAlignment_(1);
      pill.setTextColor_(color(1, 1, 1, 0.95));
      pill.setFont_(cls("UIFont").systemFontOfSize_weight_(13, 0.4));
      pill.setBackgroundColor_(accentColor(0.28));
      pill.setClipsToBounds_(true);
      pill.layer().setCornerRadius_(17);
      header.addSubview_(pill);
      table.setTableHeaderView_(header);

      const footer = cls("UIView").alloc().initWithFrame_([0, 0, width, 52]);
      footer.setBackgroundColor_(cls("UIColor").clearColor());
      const hint = cls("UILabel").alloc().initWithFrame_([16, 8, width - 32, 36]);
      hint.setText_("Tap Serial Number to hide it for screenshots");
      hint.setTextAlignment_(1);
      hint.setNumberOfLines_(2);
      hint.setTextColor_(color(1, 1, 1, 0.55));
      hint.setFont_(cls("UIFont").systemFontOfSize_(12));
      footer.addSubview_(hint);
      table.setTableFooterView_(footer);
    } catch (e) {}
  }
}

function refresh() {
  if (!on) return;
  const ctrl = findAboutController();
  if (!ctrl) { lastController = null; return; }
  lastController = ctrl;
  const table = tableOf(ctrl);
  if (!table) return;
  const cool = !!pref("cool");
  styleTable(ctrl, table);
  if (!cool) return;
  const corner = Number(pref("corner")) || 14;
  const cells = visibleCells(table);
  if (cells) for (let i = 0; i < cells.length; i++) styleCell(cells[i], corner);
}

function toggleSerial() {
  serialHidden = !serialHidden;
  const ctrl = findAboutController();
  if (!ctrl) return;
  const table = tableOf(ctrl);
  if (!table) return;
  const cells = visibleCells(table);
  if (cells) for (let i = 0; i < cells.length; i++) {
    try {
      const cell = cells[i];
      const label = cell.textLabel();
      if (label && isSerialTitle(label.text())) {
        const detail = cell.detailTextLabel();
        if (!serialHidden) {
          if (!serialOriginal && detail) serialOriginal = String(detail.text() || "");
          if (detail && serialOriginal) detail.setText_(serialOriginal);
        } else if (detail) {
          detail.setText_("Hidden \u00B7 tap to show");
        }
      }
    } catch (e) {}
  }
}

function installHooks() {
  if (hooksInstalled) return;
  try { if (!cls("PSGAboutController")) return; } catch (e) { return; }
  try {
    hook("PSGAboutController", "viewWillAppear:", (self, orig, animated) => {
      lastController = self;
      const r = orig(animated);
      after(0.05, () => { lastController = self; refresh(); });
      return r;
    });
  } catch (e) { log("viewWillAppear hook: " + e); }
  try {
    hook("PSGAboutController", "viewDidAppear:", (self, orig, animated) => {
      lastController = self;
      const r = orig(animated);
      after(0.05, () => { lastController = self; refresh(); });
      return r;
    });
  } catch (e) { log("viewDidAppear hook: " + e); }
  try {
    hook("PSGAboutController", "tableView:didSelectRowAtIndexPath:", (self, orig, table, indexPath) => {
      if (pref("hideSerial")) {
        try {
          const cell = table.cellForRowAtIndexPath_(indexPath);
          const label = cell && cell.textLabel();
          if (label && isSerialTitle(label.text())) {
            toggleSerial();
            table.deselectRowAtIndexPath_animated_(indexPath, true);
            return;
          }
        } catch (e) {}
      }
      return orig(table, indexPath);
    });
  } catch (e) { log("didSelect hook: " + e); }
  hooksInstalled = true;
}

installHooks();
every(0.5, () => { installHooks(); refresh(); });
onPrefs(() => { styledTable = null; refresh(); });
onSwitch(state => {
  on = state;
  if (on) { styledTable = null; refresh(); }
});
