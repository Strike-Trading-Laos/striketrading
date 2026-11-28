export const EXPIRES_AT = Date.parse("2026-12-13T00:00:00+07:00");
const privateHeaders={"Cache-Control":"private, no-store, no-cache, max-age=0, must-revalidate","CDN-Cache-Control":"no-store","Netlify-CDN-Cache-Control":"no-store","Pragma":"no-cache","Expires":"0","X-Robots-Tag":"noindex, nofollow, noarchive","X-Content-Type-Options":"nosniff"};
const expiredPage=`<!doctype html><html lang="lo"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ໝົດກຳນົດ — STRIKE TRADING</title><body style="margin:0;background:#050706;color:#f3f5f2;font:18px/1.8 Arial,sans-serif;text-align:center;padding:15vh 24px"><a href="/"><img src="/assets/strike-trading-logo.jpg" alt="STRIKE TRADING" width="80" height="80"></a><h1 style="font-size:28px;color:#cfff2f">ໝົດກຳນົດການເຂົ້າເຖິງເອກະສານແລ້ວ</h1><p>ບໍ່ສາມາດອ່ານ ຫຼື ດາວໂຫຼດເອກະສານນີ້ໄດ້ອີກ</p><a href="/" style="display:inline-block;padding:12px 28px;background:#cfff2f;color:#050706;border-radius:7px;text-decoration:none">ກັບໜ້າຫຼັກ</a></body></html>`;
export default async function handler(request,context){
 const now=Date.now(),url=new URL(request.url);
 if(now>=EXPIRES_AT)return new Response(request.method==="HEAD"?null:expiredPage,{status:410,headers:{...privateHeaders,"Content-Type":"text/html; charset=utf-8"}});
 if(!["GET","HEAD"].includes(request.method))return new Response(null,{status:405,headers:{...privateHeaders,Allow:"GET, HEAD"}});
 if(url.pathname.replace(/\/$/,"")==="/10129112026/status")return new Response(request.method==="HEAD"?null:JSON.stringify({now,expiresAt:EXPIRES_AT,expired:false}),{headers:{...privateHeaders,"Content-Type":"application/json"}});
 const isPDF=url.pathname==="/10129112026/document.pdf";
 const origin=await context.next();
 const headers=new Headers(origin.headers);
 for(const [k,v]of Object.entries(privateHeaders))headers.set(k,v);
 if(isPDF&&origin.ok){headers.set("Content-Type","application/pdf");headers.set("Content-Disposition",(url.searchParams.get("download")==="1"?"attachment":"inline")+'; filename="StrikeTrading-Forex101.pdf"');}
 return new Response(request.method==="HEAD"?null:origin.body,{status:origin.status,statusText:origin.statusText,headers});
}
export const config={path:["/10129112026","/10129112026/*"],onError:"fail"};

