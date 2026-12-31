// MotionLab — scale standard UIView animation durations.
let enabled=true;
function install(){try{if(!cls("UIView"))return;hook("+UIView","animateWithDuration:animations:",(self,orig,duration,animations)=>{if(!enabled)return orig(duration,animations);const factor=Math.max(.25,Math.min(2,Number(pref("duration"))||1));return orig(duration*factor,animations)})}catch(e){log("MotionLab hook unavailable: "+e)}}
install();onPrefs(()=>{});onSwitch(s=>{enabled=s});
