// Gravity is temporarily disabled.
// The SBHomeScreenWindow motionEnded:withEvent: hook caused SpringBoard
// to respring on the target iOS 27 build. No hooks or animations are installed.
log("Gravity disabled: shake hook is not safe on this iOS 27 build.");
