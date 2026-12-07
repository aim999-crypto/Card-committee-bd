/* বিজ্ঞাপন: ব্যানার sandboxed iframe-এ চলে, তাই বিজ্ঞাপনের স্ক্রিপ্ট সাইট/ডাটায় হাত দিতে পারে না */
window.BCS_ADS=function(a){
 if(!a||!a.enabled)return;
 const slot=(id,code,w,h)=>{const el=document.getElementById(id);if(!el||!code||!code.trim())return;
  const f=document.createElement("iframe");f.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox");
  f.width=w||300;f.height=h||250;f.style.cssText="border:0;max-width:100%;display:block;margin:auto";f.loading="lazy";
  f.srcdoc='<!doctype html><body style="margin:0;display:flex;justify-content:center">'+code+'</body>';el.append(f);el.hidden=false};
 slot("adTop",a.topCode,a.topW,a.topH);slot("adBottom",a.bottomCode,a.bottomW,a.bottomH);
 if(a.globalScript&&a.globalScript.trim()){const t=document.createElement("template");t.innerHTML=a.globalScript;
  t.content.querySelectorAll("script").forEach(s=>{if(s.src&&!/^(https:)?\/\//.test(s.getAttribute("src")))return;const n=document.createElement("script");[...s.attributes].forEach(x=>n.setAttribute(x.name,x.value));n.text=s.text;document.body.append(n)})}
};
