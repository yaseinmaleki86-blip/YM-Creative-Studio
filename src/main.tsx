import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {templates,recommend,families,suggestions} from './engine.mjs';
import {render,sizes,type Draft,type Template} from './render';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/700.css';
import ArtStudio from './ArtStudio';
import './style.css';
const initial:Draft={title:'چرا سایت برای کسب‌وکار مهم است؟',body:'محصولات خود را در یک ویترین مستقل معرفی کنید.\nثبت سفارش را ساده‌تر کنید.\nاطلاعات تماس و خدمات را همیشه در دسترس قرار دهید.',tip:'سایت مکمل شبکه اجتماعی است.',ratio:'4:5',handle:''};
const bank=templates();
function load():Draft{try{const d=JSON.parse(localStorage.getItem('ym-draft')||'null');if(!d)return initial;return {...initial,...Object.fromEntries(Object.keys(initial).filter(k=>typeof d[k]==='string').map(k=>[k,d[k]]))};}catch{return initial;}}
function App(){
 const [mode,setMode]=useState<'art'|'basic'>('art');
 const [draft,setDraft]=useState<Draft>(load),[selected,setSelected]=useState<Template>(bank[0]),[choices,setChoices]=useState<Template[]>(bank.slice(0,10)),[all,setAll]=useState(false),[issues,setIssues]=useState<string[]>([]),[status,setStatus]=useState(''),[format,setFormat]=useState('png');
 const [query,setQuery]=useState(''),[family,setFamily]=useState(''),[page,setPage]=useState(0),[favorites,setFavorites]=useState<string[]>(()=>{try{const v=JSON.parse(localStorage.getItem('ym-favorites')||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[];}catch{return [];}}),[onlyFav,setOnlyFav]=useState(false);
 const canvas=useRef<HTMLCanvasElement>(null);
 const filtered=bank.filter(t=>(!family||t.family===family)&&(!onlyFav||favorites.includes(t.id))&&(!query||(t.id+' '+t.label).toLowerCase().includes(query.toLowerCase())));
 const pageSize=20,pages=Math.max(1,Math.ceil(filtered.length/pageSize)),visible=all?filtered.slice(page*pageSize,(page+1)*pageSize):choices;
 function toggleFav(id:string){setFavorites(old=>{const next=old.includes(id)?old.filter(x=>x!==id):[...old,id];try{localStorage.setItem('ym-favorites',JSON.stringify(next));}catch{}return next;});}
 const advice=suggestions(draft.title,draft.body,draft.tip);
 useEffect(()=>{if(canvas.current){const r=render(canvas.current,draft,selected);setIssues(r.issues);}try{localStorage.setItem('ym-draft',JSON.stringify(draft));}catch{setStatus('ذخیره محلی در دسترس نیست.');}},[draft,selected,mode]);
 const field=(k:keyof Draft,v:string)=>setDraft(prev=>({...prev,[k]:v}));
 function generate(){const result=recommend(draft.title,draft.body);const valid=result.filter(t=>render(document.createElement('canvas'),draft,t,.25).ok);const list=valid.length?valid:result;setChoices(list);setSelected(list[0]);setAll(false);setStatus('طرح‌ها بر اساس موضوع، طول متن و تناسب چیدمان پیشنهاد شدند. موتور قواعد محلی فعال است.');}
 function download(){if(!canvas.current||issues.length)return;canvas.current.toBlob(blob=>{if(!blob){setStatus('خطا در خروجی تصویر');return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='YM-'+selected.id+'.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);},format==='jpg'?'image/jpeg':'image/png',.95);}
 return <><header><div className="brand"><img src={new URL('./logo.svg',import.meta.url).href} alt="YM"/><div><b>YM Creative Studio</b><small>استودیوی طراحی محتوای دیجیتال</small></div></div><span className="mode">بدون API پولی · نسخه ۰.۳</span></header>
 <main><section className="hero"><small>استودیوی اختصاصی برند YM</small><h1>متن تو، طراحی ما.</h1><p>موضوع یا محتوای آموزشی را وارد کن و طرح مناسب بگیر.</p></section>
 <nav className="studioTabs"><button className={mode==='art'?'current':''} onClick={()=>setMode('art')}>قالب‌های گرافیکی</button><button className={mode==='basic'?'current':''} onClick={()=>setMode('basic')}>آرشیو چیدمان ساده</button></nav>
 {mode==='art'?<ArtStudio draft={draft} setDraft={setDraft}/>:<><div className="workspace"><section className="panel editor"><h2>۱. متن پست</h2><label>عنوان<input value={draft.title} onChange={e=>field('title',e.target.value)}/></label><label>متن آموزشی<textarea rows={7} value={draft.body} onChange={e=>field('body',e.target.value)}/></label><label>نکته طلایی یا دعوت به اقدام<input value={draft.tip} onChange={e=>field('tip',e.target.value)}/></label><details><summary>تنظیمات حرفه‌ای</summary><label>نام کاربری یا فوتر<input value={draft.handle} onChange={e=>field('handle',e.target.value)}/></label><label>ابعاد<select value={draft.ratio} onChange={e=>field('ratio',e.target.value)}>{Object.entries(sizes).map(([k,v])=><option key={k} value={k}>{k} — {v.join(' × ')}</option>)}</select></label><label>فرمت<select value={format} onChange={e=>setFormat(e.target.value)}><option value="png">PNG</option><option value="jpg">JPEG</option></select></label></details><button className="gold" onClick={generate}>۲. ساخت هوشمند طرح</button><button className="secondary" onClick={download} disabled={!!issues.length}>۳. دانلود تصویر</button><p role="status">{status}</p><div className="advice"><b>پیشنهادهای هوشمند (قواعد محلی)</b>{advice.map((s:string)=><p key={s}>{s}</p>)}{selected.reason&&<small>{selected.reason}</small>}</div></section>
 <section className="panel preview"><div className="row"><h2>پیش‌نمایش زنده</h2><small>{selected.id}</small></div><canvas ref={canvas} aria-label="پیش‌نمایش پست"/>{issues.map((s,i)=><p className="warning" key={i}>{s}</p>)}<p className="muted">تصویر خروجی دقیقاً از همین بوم ساخته می‌شود. در صورت طولانی بودن متن، دانلود مسدود می‌شود.</p></section></div>

 <section className="panel library"><div className="row"><h2>{all?'آرشیو '+bank.length+' ترکیب ساده':'طرح‌های پیشنهادی'}</h2><button className="secondary" onClick={()=>{setAll(!all);setPage(0);}}>{all?'پیشنهادها':'نمایش همه'}</button></div>
 {all&&<div className="filters"><input aria-label="جستجوی قالب" placeholder="نام یا شناسه قالب..." value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}}/><select aria-label="دسته قالب" value={family} onChange={e=>{setFamily(e.target.value);setPage(0);}}><option value="">همه دسته‌ها</option>{families.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select><button className="secondary" onClick={()=>{setOnlyFav(!onlyFav);setPage(0);}}>{onlyFav?'همه قالب‌ها':'★ علاقه‌مندی‌ها'}</button></div>}
 <div className="tiles">{visible.map(t=><div key={t.id} className={'tile '+(selected.id===t.id?'active':'')}><button className="choose" onClick={()=>setSelected(t)}><Thumbnail t={t}/><span>{t.label} · {t.id}</span></button><button className="fav" aria-label={favorites.includes(t.id)?'حذف از علاقه‌مندی':'افزودن به علاقه‌مندی'} onClick={()=>toggleFav(t.id)}>{favorites.includes(t.id)?'★':'☆'}</button></div>)}</div>
 {all&&<div className="pager"><button className="secondary" disabled={page===0} onClick={()=>setPage(p=>p-1)}>قبلی</button><span>{page+1} / {pages} · {filtered.length} قالب</span><button className="secondary" disabled={page+1>=pages} onClick={()=>setPage(p=>p+1)}>بعدی</button></div>}{!visible.length&&<p>قالبی پیدا نشد.</p>}</section>
 </>}
 </main><footer>YM Creative Studio · موتور قواعد محلی · بدون ارسال متن به سرویس بیرونی</footer></>;
}
function Thumbnail({t}:{t:Template}){const ref=useRef<HTMLCanvasElement>(null);useEffect(()=>{if(ref.current)render(ref.current,{...initial,ratio:'4:5'},t,.22)},[t]);return <canvas ref={ref} aria-label={'نمونه '+t.id}/>;}
createRoot(document.getElementById('root')!).render(<App/>);
