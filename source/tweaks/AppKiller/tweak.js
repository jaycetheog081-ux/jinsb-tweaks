// AppKiller — opt-in close-all action, only through recognized switcher controller.
let enabled=true;
function closeAll(){try{let apps=views("SBDisplayItem")||[];for(const item of apps){try{let id=String(item.bundleIdentifier()||"");if(pref("excludeCurrent")){let front=String(UIApplication.sharedApplication()._frontmostApplication().bundleIdentifier()||"");if(id===front)continue}let c=cls("FBSystemService");if(c){let svc=c.sharedInstance();svc.terminateApplication_(id)}}catch(e){}}}catch(e){}}
try{if(cls("SBFluidSwitcherViewController"))hook("SBFluidSwitcherViewController","viewDidAppear:",(s,o)=>{let r=o();after(.25,()=>{if(enabled&&pref("closeAllEnabled")){try{let v=s.view();v.setAccessibilityHint_("Use the configured AppKiller close-all action")}catch(e){}}});return r})}catch(e){}
onSwitch(s=>{enabled=s});
