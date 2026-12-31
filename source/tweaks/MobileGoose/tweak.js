// MobileGoose is temporarily parked.
// The previous implementation installed a custom UIWindow and globally hooked
// UIWindow sendEvent:. That can intercept unrelated touches and destabilize
// SpringBoard. No overlay or global event hook is installed in this safe build.
log("MobileGoose disabled: unsafe global UIWindow event interception removed.");
