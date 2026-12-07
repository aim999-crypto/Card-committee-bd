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
$("downloadBtn").onclick=()=>$("cv").toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="bcs-card-"+side+".png";a.click()});
$("printBtn").onclick=()=>window.print();
$("resetBtn").onclick=()=>{$("personName").value="";$("birth").value="";$("cardId").value="";$("photoInput").value="";img=null;render()};
try{await document.fonts.load('700 30px "Hind Siliguri"',"বাংলা")}catch(e){}
render();BCS_ADS(cfg.ads);
})();
