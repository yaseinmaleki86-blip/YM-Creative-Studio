
export const families=[["concept","آموزش مفهوم","editorial"],["steps","آموزش مرحله‌ای","checklist"],["tips","نکات طلایی","quote"],["mistakes","اشتباهات رایج","checklist"],["faq","پرسش و پاسخ","split"],["compare","مقایسه","split"],["check","چک‌لیست","checklist"],["myth","باور و واقعیت","split"],["roadmap","نقشه راه","checklist"],["stats","آمار مستند","minimal"],["example","مثال کاربردی","editorial"],["glossary","واژه‌نامه","quote"],["tool","معرفی ابزار","split"],["service","معرفی خدمت","editorial"],["portfolio","نمونه‌کار","split"],["before","قبل و بعد","split"],["price","تعرفه","checklist"],["brand","برندینگ","minimal"],["cta","دعوت به اقدام","minimal"],["case","مطالعه موردی","editorial"]];
export function templates(){
 return families.flatMap(([family,label,kind],k)=>Array.from({length:25},(_,v)=>{
 const layout=Math.floor(v/5), density=v%5;
 return {id:'YM-'+String(k+1).padStart(2,'0')+'-'+String(v+1).padStart(2,'0'),family,label,kind,layout,variant:density,padding:48+density*12,accent:['#D4AF37','#F4D88A','#C99B40','#E7BD64','#D9B76A'][density],titleRatio:.22+density*.025+(k%4)*.012,rail:.16+(k%5)*.019+density*.008,ornament:k,version:2};
 }));
}
export function recommend(title,body,bank=templates()){
 const count=body.trim().split(/\n+/).filter(Boolean).length;
 const length=body.length+title.length;
 const combined=title+' '+body;
 const keywords=[['مراحل|گام|مرحله','steps'],['اشتباه|خطا','mistakes'],['چک.?لیست','check'],['مقایسه|تفاوت','compare'],['قیمت|تعرفه|هزینه','price'],['سؤال|سوال|پرسش','faq'],['نکته|ترفند','tips'],['نمونه.?کار','portfolio'],['ابزار','tool'],['نقشه.?راه','roadmap'],['آمار|درصد','stats']];
 const preferred=keywords.find(([p])=>new RegExp(p,'i').test(combined))?.[1];
 const ranked=bank.map(t=>({...t,score:100-Math.abs(t.variant-Math.min(4,Math.floor(length/130)))*4+(t.family===preferred?35:0)+(t.kind==='checklist'&&count>=3?18:0)+(t.kind==='quote'&&length<120?12:0)+(t.kind==='editorial'&&length>=120?12:0)+(t.layout===0&&length>300?12:0),reason:(t.family===preferred?'موضوع متن؛ ':'')+(t.kind==='checklist'&&count>=3?'مناسب فهرست نکات؛ ':'')+(length>300?'اولویت فضای متن':'تناسب طول متن و چیدمان')})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 const first=[], seen=new Set();
 for(const t of ranked){const key=t.family+'-'+t.layout;if(!seen.has(key)){first.push(t);seen.add(key);}if(first.length===10)break;}
 return first;
}
export function suggestions(title,body,tip){
 const out=[];
 if(!title.trim())out.push('عنوان آموزشی مشخص وارد کنید.');
 if(title.length>70)out.push('عنوان را کوتاه‌تر کنید؛ ترجیحاً کمتر از ۷۰ نویسه.');
 if(body.length>450)out.push('متن بلند است؛ تقسیم به چند اسلاید خوانایی را بهتر می‌کند.');
 if(body.trim().split(/\n+/).filter(Boolean).length>=3)out.push('قالب فهرستی یا مرحله‌ای را امتحان کنید.');
 if(!tip.trim())out.push('در صورت نیاز یک جمع‌بندی یا دعوت به اقدام اضافه کنید.');
 if(/\d+\s*[%٪]|[۰-۹]+\s*٪/.test(body))out.push('برای آمار و درصدها منبع معتبر و تاریخ بررسی کنید.');
 if(/  +|[،.!؟][^\s\n]/.test(body))out.push('فاصله‌ها و نشانه‌گذاری متن را بررسی کنید.');
 return out.length?out:['ساختار متن برای یک پست کوتاه مناسب به نظر می‌رسد؛ پیش‌نمایش را بررسی کنید.'];
}
export function wrapWords(text,measure,maxWidth){
 const out=[];
 for(const p of text.split("\n")){
  let line="";
  for(const word of p.split(/\s+/).filter(Boolean)){
   if(measure(word)>maxWidth){
    if(line){out.push(line);line="";}
    let part="";
    for(const c of Array.from(word)){if(part&&measure(part+c)>maxWidth){out.push(part);part=c;}else part+=c;}
    line=part;continue;
   }
   const next=line?line+" "+word:word;
   if(line&&measure(next)>maxWidth){out.push(line);line=word;}else line=next;
  }
  out.push(line);
 }
 return out;
}

export function fitText(text,measureAt,width,height,max,min){
 for(let size=max;size>=min;size-=1){
  const lines=wrapWords(text,s=>measureAt(s,size),width);
  const step=Math.ceil(size*1.48);
  if(lines.length*step<=height&&lines.every(s=>measureAt(s,size)<=width))return {size,lines,step,ok:true};
 }
 return {size:min,lines:[],step:Math.ceil(min*1.48),ok:false};
}