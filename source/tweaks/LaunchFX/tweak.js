// LaunchFX — adjust UIKit animation duration for Home Screen launch transitions.
let enabled=true;
try{if(cls("UIView"))hook("+UIView","animateWithDuration:animations:",(self,orig,duration,animations)=>{if(!enabled)return orig(duration,animations);let d=Number(pref("duration"))||1;if(pref("reduce"))d=.35;return orig(duration*d,animations)})}catch(e){log("LaunchFX animation hook unavailable: "+e)}
onSwitch(s=>{enabled=s});
