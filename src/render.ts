import {fitText} from './engine.mjs';
export const sizes: Record<string,[number,number]>={'4:5':[1080,1350],'1:1':[1080,1080],'3:4':[1080,1440],'9:16':[1080,1920]};
export type Draft={title:string;body:string;tip:string;ratio:string;handle:string};
export type Template={id:string;kind:string;variant:number;padding:number;accent:string;titleRatio:number;version:number;family:string;label:string;layout:number;rail:number;ornament:number;score?:number;reason?:string};
function crown(ctx:CanvasRenderingContext2D,x:number,y:number,gold:string){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle=gold;ctx.fillStyle=gold;ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(-26,12);ctx.lineTo(-34,-13);ctx.lineTo(-12,0);ctx.lineTo(0,-24);ctx.lineTo(12,0);ctx.lineTo(34,-13);ctx.lineTo(26,12);ctx.closePath();ctx.stroke();
 ctx.fillRect(-25,17,50,3);ctx.font='bold 34px Georgia';ctx.textAlign='center';ctx.fillText('YM',0,55);ctx.restore();
}
export function render(canvas:HTMLCanvasElement,d:Draft,t:Template,scale=1){
 const [w,h]=sizes[d.ratio]||sizes['4:5'];canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const c=canvas.getContext('2d');if(!c)return {ok:false,issues:['خطای رندر']};
 c.scale(scale,scale);const p=t.padding,a=t.accent;
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#1b1b1e');bg.addColorStop(.45,'#080809');bg.addColorStop(1,'#141416');c.fillStyle=bg;c.fillRect(0,0,w,h);
 c.strokeStyle=a;c.lineWidth=2;c.strokeRect(26,26,w-52,h-52);
 c.globalAlpha=.16;c.lineWidth=14;c.beginPath();c.moveTo(0,200+t.variant*40);c.lineTo(200+t.variant*40,0);c.moveTo(w-180,h);c.lineTo(w,h-180);c.stroke();c.globalAlpha=1;
 crown(c,w-p-45,78,a);
 c.textAlign='left';c.fillStyle=a;c.font='22px Arial';c.direction='ltr';c.fillText('YM  /  DIGITAL KNOWLEDGE',p,88);
 c.fillStyle=a;c.fillRect(p,150,w-2*p,2);
 const issues:string[]=[];
 function block(text:string,x:number,y:number,bw:number,bh:number,max:number,min:number,color:string,bold:boolean,align:'right'|'center'='right'){
  if(!text.trim())return;
  const font=(s:number)=>(bold?'700 ':'400 ')+s+'px Vazirmatn, Tahoma, Arial, sans-serif';
  const fit=fitText(text,(str:string,s:number)=>{c.font=font(s);return c.measureText(str).width;},bw,bh,max,min);
  if(!fit.ok){issues.push('متن طولانی است؛ متن را کوتاه کنید یا به چند اسلاید تقسیم کنید.');return;}
  c.font=font(fit.size);c.fillStyle=color;c.direction='rtl';c.textAlign=align;c.textBaseline='top';
  fit.lines.forEach((line:string,i:number)=>c.fillText(line,align==='center'?x+bw/2:x+bw,y+i*fit.step));
 }
 const top=190,foot=h-100,tipH=d.tip.trim()?Math.min(180,Math.floor(h*.14)):0;
 const usable=foot-top-tipH-(tipH?36:0);

 const full=w-2*p, titleH=Math.floor(usable*t.titleRatio), bodyY=top+titleH+28, bodyH=usable-titleH-28;
 const rail=Math.round(full*t.rail), gap=24;
 const content=t.kind==='checklist'?d.body.split('\n').map(s=>s.trim()?'✓  '+s:s).join('\n'):d.body;
 function panel(x:number,y:number,bw:number,bh:number){c.fillStyle='#171719';c.fillRect(x,y,bw,bh);c.strokeStyle='#66532b';c.strokeRect(x,y,bw,bh);}
 function motif(x:number,y:number,bw:number,bh:number){
  c.save();c.translate(x+bw/2,y+bh/2);c.strokeStyle=a;c.fillStyle=a;c.globalAlpha=.68;c.lineWidth=3;
  const r=Math.min(bw,bh)*.32, n=3+t.ornament%6;
  for(let j=0;j<n;j++){c.beginPath();c.arc(0,0,r*(j+1)/n,0,Math.PI*2);c.stroke();}
  c.rotate(t.ornament*Math.PI/10);c.beginPath();c.moveTo(0,-r);c.lineTo(r,0);c.lineTo(0,r);c.lineTo(-r,0);c.closePath();c.stroke();c.restore();
 }
 const titleColor='#F4D88A';
 if(t.layout===1||t.layout===2){
  const left=t.layout===1, sx=left?p:p+full-rail, tx=left?p+rail+gap:p, tw=full-rail-gap;
  panel(sx,bodyY,rail,bodyH);motif(sx,bodyY,rail,bodyH);
  block(d.title,p,top,full,titleH,76,40,titleColor,true);
  panel(tx,bodyY,tw,bodyH);block(content,tx+24,bodyY+24,tw-48,bodyH-48,46,30,'#F7F5EF',false);
 }else if(t.layout===3){
  const band=Math.round(full*.10);
  panel(p,top,full,titleH);block(d.title,p+24,top+12,full-48,titleH-24,72,40,titleColor,true,'center');
  c.fillStyle='#30271a';c.fillRect(p,bodyY,band,bodyH);motif(p,bodyY,band,bodyH);
  block(content,p+band+24,bodyY+18,full-band-48,bodyH-36,46,30,'#F7F5EF',false);
 }else if(t.layout===4){
  const banner=Math.round(usable*.14);
  block(d.title,p,top,full,titleH,76,40,titleColor,true);
  panel(p,bodyY,full,bodyH-banner-12);
  block(content,p+28,bodyY+20,full-56,bodyH-banner-52,46,30,'#F7F5EF',false);
  c.fillStyle='#30271a';c.fillRect(p,bodyY+bodyH-banner,full,banner);motif(p,bodyY+bodyH-banner,full,banner);
 }else{
  block(d.title,p,top,full,titleH,80,40,titleColor,true);
  if(t.kind!=='minimal')panel(p,bodyY,full,bodyH);
  if(t.kind==='quote'){c.fillStyle=a;c.fillRect(w-p-6,bodyY,6,bodyH);}
  block(content,p+28,bodyY+20,full-56,bodyH-40,48,30,'#F7F5EF',false);
 }
 if(tipH){const y=foot-tipH;c.fillStyle='#30271a';c.fillRect(p,y,w-2*p,tipH);c.strokeStyle=a;c.strokeRect(p,y,w-2*p,tipH);block(d.tip,p+24,y+18,w-2*p-48,tipH-36,42,28,'#F4D88A',true);}
 c.fillStyle=a;c.fillRect(p,foot+18,w-2*p,1);c.textAlign='center';c.direction='rtl';c.font='24px Vazirmatn, Tahoma, Arial';c.textBaseline='middle';const footer=d.handle||'YM  •  DIGITAL STUDIO';if(c.measureText(footer).width>w-2*p)issues.push('متن فوتر بیش از حد طولانی است.');else c.fillText(footer,w/2,foot+45);
 return {ok:issues.length===0,issues};
}
