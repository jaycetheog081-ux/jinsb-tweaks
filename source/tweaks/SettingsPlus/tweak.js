// SettingsPlus — hide selected Settings rows by their displayed title.
let enabled=true,saved=[];const rules=[["Apple Account","hideAppleAccount"],["Notifications","hideNotifications"],["General","hideGeneral"],["Privacy & Security","hidePrivacy"]];
function apply(){if(!enabled)return;let cells=[];for(const n of ["PSTableCell","UITableViewCell"]){try{cells=cells.concat(views(n)||[])}catch(e){}}for(const v of cells){try{let label=v.textLabel(),title=label?String(label.text()||""):"";for(const [word,key] of rules){if(title===word&&pref(key)){if(!saved.some(x=>x.v.isEqual_(v)))saved.push({v,hidden:!!v.isHidden()});v.setHidden_(true)}}}catch(e){}}}
function restore(){for(const x of saved){try{x.v.setHidden_(x.hidden)}catch(e){}}saved=[];}
try{if(cls("PSListController"))hook("PSListController","viewDidAppear:",(s,o,animated)=>{const r=o(animated);after(.1,apply);return r})}catch(e){}
apply();every(2,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
