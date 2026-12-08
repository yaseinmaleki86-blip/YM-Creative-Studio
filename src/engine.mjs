export function templates(){
 const kinds=["editorial","split","quote","checklist","minimal"];
 return kinds.flatMap((kind,k)=>Array.from({length:5},(_,v)=>({id:`YM-${k+1}${v+1}`,kind,variant:v,padding:58+v*11,accent:["#D4AF37","#F4D88A","#C99B40","#E7BD64","#B58C3C"][v],titleRatio:[.27,.28,.29,.30,.31][v],version:1})));
}

export function recommend(title,body,bank=templates()){
 const count=body.trim().split(/\n+/).filter(Boolean).length;
 const length=body.length+title.length;
 return bank.map(t=>({...t,score:100-Math.abs(t.variant-Math.min(4,Math.floor(length/130)))*4+(t.kind==="checklist"&&count>=3?18:0)+(t.kind==="quote"&&length<120?15:0)+(t.kind==="editorial"&&length>=120?12:0)+(t.kind==="split"&&length<250?4:0)})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,10);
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