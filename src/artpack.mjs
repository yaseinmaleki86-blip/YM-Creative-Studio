export const schema='ym-art-pack-v1';
const ratios=['1:1','4:5','3:4','9:16'];
export function validatePack(raw){
 if(!raw||raw.schema!==schema||!Array.isArray(raw.templates)||raw.templates.length<1||raw.templates.length>60)throw Error('ساختار بسته قالب معتبر نیست.');
 const ids=new Set();
 const boxes=['title','body','tip','footer'];
 const out=raw.templates.map(t=>{
  if(!t||typeof t.id!=='string'||!(/^[a-zA-Z0-9_-]{1,60}$/).test(t.id)||ids.has(t.id)||typeof t.name!=='string'||!t.name.trim()||t.name.length>100||!ratios.includes(t.ratio))throw Error('شناسه یا مشخصات قالب معتبر نیست.');
  ids.add(t.id);
  if(typeof t.image!=='string'||t.image.length>8000000||!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(t.image))throw Error('تصویر قالب معتبر نیست.');
  for(const k of boxes){const b=t[k];if(!Array.isArray(b)||b.length!==4||b.some(v=>!Number.isFinite(v)||v<0||v>1)||b[2]<=0||b[3]<=0||b[0]+b[2]>1.001||b[1]+b[3]>1.001)throw Error('محدوده متن نامعتبر است.');}
  return {id:t.id,name:t.name,ratio:t.ratio,image:t.image,bakedLogo:t.bakedLogo===true,title:t.title,body:t.body,tip:t.tip,footer:t.footer,titleColor:t.titleColor==='#16100A'?'#16100A':'#F4D88A',align:t.align==='center'?'center':'right'};
 });
 return {schema,templates:out};
}
export function rankArt(templates,title,body){
 const count=body.length+title.length;
 return [...templates].sort((a,b)=>{
  const score=t=>(t.body[2]*t.body[3]+t.title[2]*t.title[3])*count+(t.id==='workspace'&&count>160?10:0)+(t.id==='royal'&&count<110?10:0);
  return score(b)-score(a)||a.id.localeCompare(b.id);
 });
}
export function containRect(iw,ih,w,h){
 const s=Math.min(w/iw,h/ih);return {x:(w-iw*s)/2,y:(h-ih*s)/2,w:iw*s,h:ih*s};
}
