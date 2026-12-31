// LockScreenX — guarded Lock Screen view customization.
const targets=["SBFLockScreenDateView","SBFLockScreenDateSubtitleView","SBFLockScreenTimeView","SBUILegibilityLabel"];
let enabled=true, saved=[];
function apply(){if(!enabled)return;for(const n of targets){let a=[];try{a=views(n)||[]}catch(e){}for(const v of a){try{if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v:v,hidden:!!v.isHidden(),transform:v.transform()});if(n.includes("Date")&&pref("hideDate"))v.setHidden_(true);if(n.includes("Time")&&pref("hideTime"))v.setHidden_(true);if(n.includes("Time")){let s=Number(pref("clockScale"))||1;v.setTransform_(CGAffineTransformMakeScale(s,s));}}catch(e){}}}}
function restore(){for(const x of saved){try{x.v.setHidden_(x.hidden);x.v.setTransform_(x.transform)}catch(e){}}saved=[]}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{let r=o();after(.05,apply);return r})}catch(e){}}
apply();every(3,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
