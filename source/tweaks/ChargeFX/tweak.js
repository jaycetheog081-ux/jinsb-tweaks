// ChargeFX — guarded charging overlay and sound hooks.
let enabled=true,saved=[];
const targets=["SBUIFlashlightController","SBChargingViewController","SBCoverSheetPresentationManager","SBPowerDownView"];
function apply(){if(!enabled)return;for(const n of targets){let a=[];try{a=views(n)||[]}catch(e){}for(const v of a){try{if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v,hidden:!!v.isHidden(),transform:v.transform()});if(pref("hideOverlay"))v.setHidden_(true);let z=Number(pref("overlayScale"))||1;v.setTransform_(CGAffineTransformMakeScale(z,z))}catch(e){}}}}
function restore(){for(const x of saved)try{x.v.setHidden_(x.hidden);x.v.setTransform_(x.transform)}catch(e){}saved=[]}
for(const n of targets)try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{let r=o();after(.04,apply);return r})}catch(e){}
try{if(cls("SpringBoard"))hook("SpringBoard","playChargingSound",(s,o,...a)=>pref("muteSound")?null:o(...a))}catch(e){}
apply();every(3,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
