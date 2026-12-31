// StatusBarCustomizer - hide selected status-bar item views in SpringBoard.
let on = true;
const targets = {
  battery: ["UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView"],
  carrier: ["UIStatusBarCellularOperatorNameItemView", "UIStatusBarServiceItemView"],
  wifi: ["UIStatusBarWifiItemView", "UIStatusBarWiFiItemView"],
  signal: ["UIStatusBarSignalStrengthItemView", "UIStatusBarCellularSignalStrengthItemView"],
  time: ["UIStatusBarTimeItemView"]
};

function hidden(key) {
  return !!pref(key);
}

function apply() {
  for (const key of Object.keys(targets)) {
    const hide = on && hidden(key);
    for (const name of targets[key]) {
      let list;
      try { list = views(name); } catch (e) { continue; }
      if (!list) continue;
      for (let i = 0; i < list.length; i++) {
        try {
          whenGone(list[i], "setHidden:", 0);
          list[i].setHidden_(hide);
        } catch (e) {}
      }
    }
  }
}

apply();
every(1.5, apply);
onPrefs(apply);
onSwitch(state => { on = state; apply(); });
