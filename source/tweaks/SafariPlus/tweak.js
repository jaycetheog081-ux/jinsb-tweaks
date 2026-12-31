// SafariPlus — runs inside MobileSafari and styles its toolbar views.
let enabled=true,saved=[];const targets=["BrowserToolbar","SafariToolbar"];
function remember(v){if(saved.some(x=>x.v.isEqual_(v)))return;let h=false,a=1,t=[1,0,0,1,0,0];try{h=!!v.isHidden()}catch(e){}try{a=Number(v.alpha())}catch(e){}try{t=v.transform()}catch(e){}saved.push({v,h,a,t});}
function restore(){for(const x of saved){try{x.v.setHidden_(x.h);x.v.setAlpha_(x.a);x.v.setTransform_(x.t)}catch(e){}}saved=[];}
function apply(){if(!enabled)return;for(const n of targets){let list=[];try{list=views(n)||[]}catch(e){}for(const v of list){try{remember(v);v.setHidden_(!!pref("hideToolbar"));const z=pref("compact") ? 0.9 : 1;v.setTransform_([z,0,0,z,0,0])}catch(e){}}}}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.02,apply);return r})}catch(e){}}
apply();every(1.5,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
