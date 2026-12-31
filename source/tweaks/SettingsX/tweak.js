// SettingsX — cell styling inside the Settings app.
let enabled=true,saved=[];const targets=["PSTableCell","UITableViewCell"];const separators=["UITableViewCellSeparatorView"];
function remember(v){if(saved.some(x=>x.v.isEqual_(v)))return;let r=0,m=false,h=false;try{r=Number(v.layer().cornerRadius())}catch(e){}try{m=!!v.layer().masksToBounds()}catch(e){}try{h=!!v.isHidden()}catch(e){}saved.push({v,r,m,h});}
function restore(){for(const x of saved){try{x.v.layer().setCornerRadius_(x.r);x.v.layer().setMasksToBounds_(x.m);x.v.setHidden_(x.h)}catch(e){}}saved=[];}
function apply(){if(!enabled)return;const r=Math.max(0,Math.min(28,Number(pref("radius"))||12));for(const n of targets.concat(separators)){let list=[];try{list=views(n)||[]}catch(e){}for(const v of list){try{remember(v);if(separators.includes(n))v.setHidden_(!!pref("hideSeparators"));else{v.layer().setCornerRadius_(r);v.layer().setMasksToBounds_(true)}}catch(e){}}}}
for(const n of targets.concat(separators)){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.02,apply);return r})}catch(e){}}
apply();every(1.5,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
