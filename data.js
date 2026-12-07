/* কনফিগ লোড: Supabase থাকলে সেখান থেকে, না হলে config.json */
window.BCS_LOAD=async function(){
 const E=window.BCS_ENV||{};
 if(E.url&&E.key){try{const r=await fetch(E.url+"/rest/v1/site_config?id=eq.1&select=data",{headers:{apikey:E.key}});const j=await r.json();if(j[0]&&j[0].data&&j[0].data.categories)return j[0].data}catch(e){}}
 return await(await fetch("config.json",{cache:"no-store"})).json();
};
