// AboutCustomizer - styles Settings > General > About and toggles Serial Number on tap.
// Runs inside the Settings app (com.apple.Preferences); inject it from jinsb's Apps tab.
// Works by finding the About table from its visible cells, so it does not depend
// on private class names being loaded before the script starts.
const ACCENTS = {
  Purple: [0.72, 0.45, 1.0],
  Blue: [0.35, 0.68, 1.0],
  Pink: [1.0, 0.42, 0.76],
  Green: [0.35, 0.90, 0.62]
};

let on = true;
let styledTable = null;
let serialHidden = false;
let serialOriginal = null;
let loggedFound = false;
let touchToggledAt = 0;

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

function isSerialTitle(text) {
  const t = String(text || "").trim().toLowerCase();
  return t.indexOf("serial") >= 0 || t.indexOf("序列号") >= 0 || t.indexOf("序號") >= 0 ||
         t.indexOf("seriennummer") >= 0 || t.indexOf("numéro de série") >= 0 ||
         t.indexOf("número de serie") >= 0;
}

function isAboutTitle(text) {
  const t = String(text || "").trim().toLowerCase();
  return isSerialTitle(t) || t.indexOf("model name") >= 0 || t.indexOf("model number") >= 0 ||
         t.indexOf("ios version") >= 0 || t.indexOf("device name") >= 0 ||
         t.indexOf("型号名称") >= 0 || t.indexOf("型号号码") >= 0 || t.indexOf("软件版本") >= 0;
}

function labelTexts(cell) {
  const out = { title: "", detail: "" };
  if (!cell) return out;
  try {
    const tl = cell.textLabel ? cell.textLabel() : null;
    if (tl && tl.text) out.title = String(tl.text() || "");
  } catch (e) {}
  try {
    const dl = cell.detailTextLabel ? cell.detailTextLabel() : null;
    if (dl && dl.text) out.detail = String(dl.text() || "");
  } catch (e) {}
  if (!out.title) {
    // Fallback for cells that use custom labels in their content view.
    try {
      const labels = views("UILabel");
      const target = cell;
      if (labels) {
        for (let i = 0; i < labels.length; i++) {
          try {
            const l = labels[i];
            if (l.superview() && l.superview().isDescendantOfView_(target)) {
              const t = String(l.text ? (l.text() || "") : "");
              if (!out.title && !isSerialTitle(t) && t.length > 1) out.title = t;
              else if (!out.detail && isSerialTitle(out.title)) out.detail = t;
            }
          } catch (e2) {}
        }
      }
    } catch (e) {}
  }
  return out;
}

function cellForTouchView(view) {
  let cur = view;
  for (let i = 0; cur && i < 8; i++) {
    try {
      const clsName = String(cur.class());
      if (clsName.indexOf("Cell") >= 0) return cur;
      if (cur.respondsToSelector_("textLabel") && cur.respondsToSelector_("detailTextLabel")) return cur;
    } catch (e) {}
    try { cur = cur.superview(); } catch (e) { cur = null; }
  }
  return null;
}

function visibleCells(table) {
  try {
    const cells = table.visibleCells();
    if (cells) return cells;
  } catch (e) {}
  return [];
}

function tableLooksLikeAbout(table) {
  let cells;
  try { cells = visibleCells(table); } catch (e) { return false; }
  if (!cells || !cells.length) return false;
  for (let i = 0; i < cells.length; i++) {
    const texts = labelTexts(cells[i]);
    if (isAboutTitle(texts.title)) return true;
  }
  return false;
}

function findAboutTable() {
  let tables;
  try { tables = views("UITableView"); } catch (e) { return null; }
  if (!tables) return null;
  for (let i = 0; i < tables.length; i++) {
    const t = tables[i];
    if (t && tableLooksLikeAbout(t)) return t;
  }
  return null;
}

function updateSerialCell(cell) {
  if (!cell) return;
  try {
    const texts = labelTexts(cell);
    if (!isSerialTitle(texts.title)) return;
    const detail = cell.detailTextLabel ? cell.detailTextLabel() : null;
    if (!detail) return;
    if (serialHidden) {
      detail.setText_("Hidden \u00B7 tap to show");
      detail.setTextColor_(accentColor(0.95));
    } else {
      if (!serialOriginal && texts.detail && texts.detail.indexOf("tap to show") < 0) serialOriginal = texts.detail;
      detail.setText_(serialOriginal || texts.detail || "");
      detail.setTextColor_(accentColor(0.92));
    }
    try {
      const title = cell.textLabel ? cell.textLabel() : null;
      if (title) title.setTextColor_(color(0.96, 0.94, 1.0, 1.0));
    } catch (e) {}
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
    const tl = cell.textLabel ? cell.textLabel() : null;
    if (tl) tl.setTextColor_(color(0.96, 0.94, 1.0, 1.0));
    const dl = cell.detailTextLabel ? cell.detailTextLabel() : null;
    if (dl) dl.setTextColor_(accentColor(0.92));
  } catch (e) {}
  updateSerialCell(cell);
}

function styleAboutTable(table) {
  if (!table) return;
  const cool = !!pref("cool");
  if (!cool) return;
  try { table.setOverrideUserInterfaceStyle_(2); } catch (e) {}
  try { table.setBackgroundColor_(color(0.035, 0.020, 0.075, 1.0)); } catch (e) {}
  try { table.setSeparatorStyle_(0); } catch (e) {}
  try { table.setTintColor_(accentColor(1.0)); } catch (e) {}

  const width = Number((table.bounds() || [0, 0, 390, 800])[2]) || 390;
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
  const corner = Number(pref("corner")) || 14;
  const cells = visibleCells(table);
  if (cells) for (let i = 0; i < cells.length; i++) styleCell(cells[i], corner);
}

function toggleSerial() {
  serialHidden = !serialHidden;
  const table = findAboutTable();
  if (!table) return;
  const cells = visibleCells(table);
  if (cells) for (let i = 0; i < cells.length; i++) updateSerialCell(cells[i]);
  log(serialHidden ? "Serial hidden" : "Serial shown");
}

function refresh() {
  if (!on) return;
  const table = findAboutTable();
  if (!table) { styledTable = null; return; }
  if (!loggedFound) { loggedFound = true; log("About screen found"); }
  styleAboutTable(table);
}

function installHooks() {
  try {
    if (cls("PSGAboutController")) {
      hook("PSGAboutController", "viewWillAppear:", (self, orig, animated) => {
        const r = orig(animated);
        after(0.05, refresh);
        return r;
      });
      hook("PSGAboutController", "viewDidAppear:", (self, orig, animated) => {
        const r = orig(animated);
        after(0.05, refresh);
        return r;
      });
      hook("PSGAboutController", "tableView:didSelectRowAtIndexPath:", (self, orig, table, indexPath) => {
        if (pref("hideSerial")) {
          try {
            const cell = table.cellForRowAtIndexPath_(indexPath);
            const texts = labelTexts(cell);
            if (isSerialTitle(texts.title)) {
              toggleSerial();
              table.deselectRowAtIndexPath_animated_(indexPath, true);
              return;
            }
          } catch (e) {}
        }
        return orig(table, indexPath);
      });
    }
  } catch (e) { log("PSGAboutController hooks: " + e); }
}

// Touch fallback that works even when PSGAboutController is not available:
// inspect touches inside Settings windows and toggle when a Serial cell is tapped.
hook("UIWindow", "sendEvent:", (self, orig, event) => {
  if (on && pref("hideSerial") && event) {
    try {
      const set = event.touchesForWindow_(self);
      const touches = set ? set.allObjects() : null;
      if (touches) {
        for (let i = 0; i < touches.length; i++) {
          const touch = touches[i];
          if (Number(touch.phase()) !== 3) continue; // ended
          const v = touch.view();
          const cell = cellForTouchView(v);
          if (!cell) continue;
          const texts = labelTexts(cell);
          if (!isSerialTitle(texts.title)) continue;
          const now = Date.now();
          if (now - touchToggledAt < 350) continue;
          touchToggledAt = now;
          toggleSerial();
        }
      }
    } catch (e) {}
  }
  return orig(event);
});

installHooks();
every(0.4, () => { refresh(); });
onPrefs(() => { styledTable = null; refresh(); });
onSwitch(state => {
  on = state;
  if (on) { styledTable = null; refresh(); }
});
