// Bolders Reborn — jinsb adaptation for SBFloatyFolderView-based folders.
let enabled=true;
const folderListClass="SBFloatyFolderScrollView";
const listClass="SBIconListView";
const titleClass="SBFolderTitleTextField";
function isFolderList(v){
  try { const p=v.superview(); return !!p && p.isKindOfClass_(cls(folderListClass)); } catch(e) { return false; }
}
function apply(){
  if(!enabled)return;
  const rows=Math.max(2,Math.min(6,Math.round(Number(pref("rows"))||4)));
  const columns=Math.max(2,Math.min(6,Math.round(Number(pref("columns"))||4)));
  const scale=Math.max(.65,Math.min(1.15,Number(pref("iconScale"))||.92));
  for(const v of (views(listClass)||[])){
    try {
      if(!isFolderList(v))continue;
      const layout=v.layout();
      const config=layout && layout.layoutConfiguration ? layout.layoutConfiguration() : null;
      if(config){
        if(config.setNumberOfPortraitRows_)config.setNumberOfPortraitRows_(rows);
        if(config.setNumberOfPortraitColumns_)config.setNumberOfPortraitColumns_(columns);
        if(config.setNumberOfLandscapeRows_)config.setNumberOfLandscapeRows_(rows);
        if(config.setNumberOfLandscapeColumns_)config.setNumberOfLandscapeColumns_(columns);
      }
      const icons=v.subviews()||[];
      for(const icon of icons){
        try { if(icon.respondsToSelector_("setIconContentScale:"))icon.setIconContentScale_(scale); } catch(e){}
      }
    } catch(e){}
  }
  const titleScale=Math.max(.7,Math.min(1.3,Number(pref("titleScale"))||1));
  const offset=Number(pref("titleOffset"))||0;
  for(const title of (views(titleClass)||[])){
    try { title.setTransform_([titleScale,0,0,titleScale,0,offset]); } catch(e){}
  }
}
for(const n of [listClass,titleClass]){
  try { if(cls(n))hook(n,"layoutSubviews",(s,o)=>{const r=o();after(.04,apply);return r;}); } catch(e){}
}
apply();
every(2,apply);
onPrefs(apply);
onSwitch(s=>{enabled=s;if(s)apply();});
