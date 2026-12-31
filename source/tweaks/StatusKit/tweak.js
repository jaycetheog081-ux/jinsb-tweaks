// StatusKit: guarded styling for recognized iOS 27 views.
let enabled=true,saved=[];const targets=["UIStatusBar"];
function apply(){if(!enabled)return;for(const n of targets){let a;try{a=views(n);}catch(e){continue;}if(!a)continue;for(let i=0;i<a.length;i++){const v=a[i];try{if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v,a:Number(v.alpha()),r:Number(v.layer().cornerRadius())});if(pref("hideTime")||pref("hideCarrier")||pref("hideBattery"))v.setAlpha_(.01);}catch(e){}}}}
function restore(){for(const x of saved){try{x.v.setAlpha_(x.a);x.v.layer().setCornerRadius_(x.r);}catch(e){}}saved=[];}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.03,apply);return r;});}catch(e){}}
try{apply();every(2,apply);onPrefs(()=>{restore();apply();});onSwitch(s=>{enabled=s;if(s)apply();else restore();});}catch(e){}
// Safari toolbar and global animation controls are intentionally left inert until selectors are verified.
