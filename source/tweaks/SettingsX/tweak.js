// SettingsX: guarded styling for recognized iOS 27 views.
let enabled=true,saved=[];const targets=["PSTableCell","PSListController"];
function apply(){if(!enabled)return;for(const n of targets){let a;try{a=views(n);}catch(e){continue;}if(!a)continue;for(let i=0;i<a.length;i++){const v=a[i];try{if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v,a:Number(v.alpha()),r:Number(v.layer().cornerRadius())});v.layer().setCornerRadius_(Math.max(0,Math.min(28,Number(pref("radius"))||12)));v.layer().setMasksToBounds_(true);}catch(e){}}}}
function restore(){for(const x of saved){try{x.v.setAlpha_(x.a);x.v.layer().setCornerRadius_(x.r);}catch(e){}}saved=[];}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.03,apply);return r;});}catch(e){}}
try{apply();every(2,apply);onPrefs(()=>{restore();apply();});onSwitch(s=>{enabled=s;if(s)apply();else restore();});}catch(e){}
// Safari toolbar and global animation controls are intentionally left inert until selectors are verified.
