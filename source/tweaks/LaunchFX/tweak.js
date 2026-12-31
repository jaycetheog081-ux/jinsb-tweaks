// LaunchFX — timing adjustment for recognized icon animations.
let enabled=true;const targets=["SBIconView","SBIconController","SBIconImageView"];
for(const n of targets){try{if(cls(n))hook(n,"_animateIconToHomeScreen",(s,o,...a)=>{if(!enabled)return o(...a);let d=Number(pref("duration"))||1;if(pref("reduce"))d=.35;try{cls("UIView").setAnimationDuration_(d)}catch(e){}return o(...a)})}catch(e){}}
onSwitch(s=>{enabled=s});
