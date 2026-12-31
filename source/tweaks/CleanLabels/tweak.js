// CleanLabels - hide SBIconView labels via setLabelHidden: and _shouldShowLabel.
let on = true;

try {
  hook("SBIconView", "_shouldShowLabel", (self, orig) => false);
} catch (e) { log("hook: " + e); }

function apply(hide) {
  for (const icon of views("SBIconView")) {
    try {
      if (icon.respondsToSelector_("setLabelHidden:")) {
        icon.setLabelHidden_(hide);
        if (icon.respondsToSelector_("_updateLabel")) icon._updateLabel();
      }
    } catch (e) {}
  }
}

apply(true);
onPrefs(() => apply(on));
onSwitch(state => { on = state; apply(on); });
every(2, () => apply(on));
