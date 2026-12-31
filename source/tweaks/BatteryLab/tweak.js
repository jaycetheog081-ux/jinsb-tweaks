// BatteryLab — control the battery icon and percentage item visibility.
let enabled=true,saved=[];
const groups=[["UIStatusBarBatteryItemView",true],["UIStatusBarBatteryPercentItemView",false]];
function apply(){if(!enabled)return;for(const [n,isIcon] of groups){let list=[];try{list=views(n)||[]}catch(e){}for(const v of list){try{if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v,h:!!v.isHidden()});v.setHidden_(isIcon?false:!pref("showPercent"))}catch(e){}}}}
function restore(){for(const x of saved){try{x.v.setHidden_(x.h)}catch(e){}}saved=[];}
for(const [n] of groups){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.02,apply);return r})}catch(e){}}
apply();every(1.5,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
