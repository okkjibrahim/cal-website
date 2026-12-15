"use strict";
const endpoint="https://pexiziiayabopxhbizyn.supabase.co/functions/v1/cal-site-release";
const fallback="https://pexiziiayabopxhbizyn.supabase.co/storage/v1/object/public/cal-apk/releases/57/8f188f73-4687-42f2-81a7-18c3084a3ad4.apk";
let newest=57,busy=false;
function safe(d){
 return d&&d.format==="cal-site-release-v1"&&Number.isSafeInteger(d.version_code)&&d.version_code>=newest&&typeof d.version_name==="string"&&/^\d+\.\d+\.\d+-native$/.test(d.version_name)&&Number.isSafeInteger(d.size)&&d.size>0&&d.size<=32*1024*1024&&typeof d.notes==="string"&&d.notes.length<=3000&&(d.download_url===endpoint+"?download=1"||d.version_code===57&&d.download_url===fallback);
}
async function refreshRelease(){
 if(busy||document.visibilityState==="hidden")return;
 busy=true;
 try{
  const res=await fetch(endpoint,{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(8000)});
  if(!res.ok)throw Error("release unavailable");
  const d=await res.json();
  if(!safe(d))return;
  newest=d.version_code;
  const v=d.version_name.replace(/-native$/,""),size=(d.size/1000000).toFixed(2)+" MB";
  document.getElementById("release-meta").textContent="Android APK · "+v+" · "+size;
  document.getElementById("release-version").textContent="النسخة الرسمية لأندرويد · الإصدار "+v+" · "+size;
  document.getElementById("release-notes").textContent=d.notes;
  document.getElementById("release-status").textContent="آخر إصدار متاح للتحميل";
  document.querySelectorAll("a.download").forEach(a=>{a.href=d.download_url;a.setAttribute("aria-label","تحميل تطبيق Cal لأندرويد، الإصدار "+v);});
 }catch{const el=document.getElementById("release-status");if(el)el.textContent="يعرض الموقع آخر إصدار معروف حالياً.";}finally{busy=false;}
}
refreshRelease();
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")refreshRelease();});
setInterval(refreshRelease,60000);
