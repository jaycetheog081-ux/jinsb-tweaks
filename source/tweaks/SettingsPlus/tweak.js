// SettingsPlus — title-based row filtering, scoped to Settings only.
let enabled=true,saved=[];
const rules=[["Apple Account","hideAppleAccount"],["Notifications","hideNotifications"],["General","hideGeneral"],["Privacy & Security","hidePrivacy"]];
function apply(){if(!enabled)return;let a=[];for(const n of ["PSListController","PSTableCell","UITableViewCell"]){try{a=a.concat(views(n)||[])}catch(e){}}for(const v of a){try{let t="";try{t=String(v.textLabel().text()||"")}catch(e){}for(const [word,key] of rules){if(t===word&&pref(key)){if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v,hidden:!!v.isHidden()});v.setHidden_(true)}}}catch(e){}}}
function restore(){for(const x of saved)try{x.v.setHidden_(x.hidden)}catch(e){}saved=[]}
for(const n of ["PSListController","UITableViewCell"])try{if(cls(n))hook(n,"viewDidAppear:",(s,o)=>{let r=o();after(.1,apply);return r})}catch(e){}
apply();every(4,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
