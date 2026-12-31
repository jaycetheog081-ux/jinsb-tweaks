// LaunchFX — adjust UIKit animation duration while SpringBoard launches or dismisses views.
let enabled=true;
try{if(cls("UIView"))hook("+UIView","animateWithDuration:animations:",(self,orig,duration,animations)=>{if(!enabled)return orig(duration,animations);const factor=Math.max(.25,Math.min(2,Number(pref("duration"))||1));return orig(duration*factor,animations)})}catch(e){log("LaunchFX animation hook unavailable: "+e)}
onSwitch(s=>{enabled=s});
