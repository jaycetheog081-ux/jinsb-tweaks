// NoBadges - hide SBIconBadgeView on every Home Screen and Dock icon.
let on = true;

function apply(hide) {
  for (const badge of views("SBIconBadgeView")) {
    whenGone(badge, "setHidden:", 0);
    if (badge.isHidden() !== hide) badge.setHidden_(hide);
  }
}

apply(true);
onPrefs(() => apply(on));
onSwitch(state => { on = state; apply(on); });
every(1.5, () => apply(on));
