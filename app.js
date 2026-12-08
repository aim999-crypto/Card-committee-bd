(async function(){
const $=i=>document.getElementById(i);let cfg,side="front",img=null;
try{cfg=await BCS_LOAD()}catch(e){document.body.insertAdjacentHTML("afterbegin","<p style='padding:20px'>কনফিগ লোড হয়নি — লোকাল সার্ভার দিয়ে চালান (README দেখুন)।</p>");return}
document.title=cfg.site.title+" — Fun Card Studio";$("siteTitle").textContent=cfg.site.title;
cfg.categories.forEach((c,i)=>{const o=document.createElement("option");o.value=i;o.textContent=String(i+1).padStart(2,"0")+" · "+c.name;$("category").appendChild(o)});
const today=new Date().toISOString().slice(0,10);
function render(){const c=cfg.categories[+$("category").value]||{name:"",tagline:""};
 BCS.draw($("cv"),side,{cat:c.name,tag:c.tagline,name:$("personName").value.trim(),birth:$("birth").value,id:$("cardId").value.trim(),issue:today,signer:cfg.site.signer,role:cfg.site.role},cfg.site,img)}
["category","personName","birth","cardId"].forEach(i=>$(i).addEventListener("input",render));
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{side=b.dataset.s;document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x===b));render()});
$("photoInput").onchange=e=>{const f=e.target.files[0];if(!f||!f.type.startsWith("image/"))return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{img=i;render()};i.src=r.result};r.readAsDataURL(f)};
const E=window.BCS_ENV||{};let vid="";try{vid=localStorage.getItem("bcs_vid");if(!vid){vid=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now());localStorage.setItem("bcs_vid",vid)}}catch(e){}
function track(t){if(!E.url)return;try{fetch(E.url+"/rest/v1/events",{method:"POST",headers:{apikey:E.key,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({type:t,vid:vid||null}),keepalive:true}).catch(()=>{})}catch(e){}}
try{if(!sessionStorage.getItem("bcs_v")){sessionStorage.setItem("bcs_v","1");track("visit")}}catch(e){}
const G=Object.assign({gateEnabled:true,gateUrl:"https://asiafilm.org/4/04baa788d44798e21dcd640a1f8edbcf",gateFree:1,gateWait:10},cfg.ads||{});
const K="bcs_gate",st=()=>{try{return JSON.parse(localStorage.getItem(K))||{used:0,credits:0}}catch(e){return{used:0,credits:0}}},sv=x=>{try{localStorage.setItem(K,JSON.stringify(x))}catch(e){}};
const left=()=>{const x=st();return Math.max(0,G.gateFree+x.credits-x.used)};
function quota(){$("quota").textContent=G.gateEnabled?(left()>0?"🎟️ বাকি কার্ড: "+left():"🎟️ পরের কার্ডের জন্য বিজ্ঞাপন দেখতে হবে"):""}
let pending=null,waiting=false,hid=0;
function act(fn){if(!G.gateEnabled||left()>0){if(G.gateEnabled){const x=st();x.used++;sv(x)}fn();quota();return}
 pending=fn;$("gGo").hidden=false;$("gGo").disabled=false;$("gOk").hidden=true;$("gMsg").textContent="";$("gate").hidden=false}
$("gGo").onclick=()=>{track("ad_open");const w=window.open(G.gateUrl,"_blank","noopener");if(!w&&w!==undefined){}waiting=true;hid=0;$("gGo").disabled=true;$("gMsg").textContent="বিজ্ঞাপন পেজে ~"+G.gateWait+" সেকেন্ড থেকে এই ট্যাবে ফিরে আসুন।"};
document.addEventListener("visibilitychange",()=>{if(!waiting)return;if(document.hidden){hid=Date.now()}else if(hid){const a=(Date.now()-hid)/1000;hid=0;
 if(a>=G.gateWait){waiting=false;track("ad_watch");const x=st();x.credits++;sv(x);$("gGo").hidden=true;$("gOk").hidden=false;$("gMsg").textContent="ধন্যবাদ! আপনার কার্ড আনলক হয়েছে।"}
 else{$("gMsg").textContent="আরও "+Math.ceil(G.gateWait-a)+" সেকেন্ড বিজ্ঞাপন পেজে থাকতে হবে। আবার চেষ্টা করুন।";$("gGo").disabled=false;waiting=false}}});
$("gOk").onclick=()=>{$("gate").hidden=true;const f=pending;pending=null;if(f)act(f)};
$("gX").onclick=()=>{waiting=false;pending=null;$("gate").hidden=true};
$("downloadBtn").onclick=()=>act(()=>{track("download");$("cv").toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="bcs-card-"+side+".png";a.click()})});
$("printBtn").onclick=()=>act(()=>{track("print");window.print()});
quota();
$("resetBtn").onclick=()=>{$("personName").value="";$("birth").value="";$("cardId").value="";$("photoInput").value="";img=null;render()};
try{await document.fonts.load('700 30px "Hind Siliguri"',"বাংলা")}catch(e){}
render();BCS_ADS(cfg.ads);
})();
