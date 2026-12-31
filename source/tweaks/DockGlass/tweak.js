// DockGlass — customize the actual dock background views.
let enabled=true,saved=[];
const targets=["SBDockBackgroundView","SBDockView"];
function remember(v){if(saved.some(x=>x.v.isEqual_(v)))return;let a=1,r=0,m=false;try{a=Number(v.alpha())}catch(e){}try{r=Number(v.layer().cornerRadius())}catch(e){}try{m=!!v.layer().masksToBounds()}catch(e){}saved.push({v,a,r,m});}
function restore(){for(const x of saved){try{x.v.setAlpha_(x.a);x.v.layer().setCornerRadius_(x.r);x.v.layer().setMasksToBounds_(x.m)}catch(e){}}saved=[];}
function apply(){if(!enabled)return;const a=Math.max(0,Math.min(1,Number(pref("opacity"))));const r=Math.max(0,Math.min(60,Number(pref("radius"))));for(const n of targets){let list=[];try{list=views(n)||[]}catch(e){}for(const v of list){try{remember(v);v.setAlpha_(a);v.layer().setCornerRadius_(r);v.layer().setMasksToBounds_(true)}catch(e){}}}}
for(const n of targets){try{if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.02,apply);return r})}catch(e){}}
apply();every(1.5,apply);onPrefs(()=>{restore();apply()});onSwitch(s=>{enabled=s;if(s)apply();else restore()});
