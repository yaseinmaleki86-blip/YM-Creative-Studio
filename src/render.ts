import {fitText} from './engine.mjs';
export const sizes: Record<string,[number,number]>={'4:5':[1080,1350],'1:1':[1080,1080],'3:4':[1080,1440],'9:16':[1080,1920]};
export type Draft={title:string;body:string;tip:string;ratio:string;handle:string};
export type Template={id:string;kind:string;variant:number;padding:number;accent:string;titleRatio:number;version:number};
function crown(ctx:CanvasRenderingContext2D,x:number,y:number,gold:string){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle=gold;ctx.fillStyle=gold;ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(-26,12);ctx.lineTo(-34,-13);ctx.lineTo(-12,0);ctx.lineTo(0,-24);ctx.lineTo(12,0);ctx.lineTo(34,-13);ctx.lineTo(26,12);ctx.closePath();ctx.stroke();
 ctx.fillRect(-25,17,50,3);ctx.font='bold 34px Georgia';ctx.textAlign='center';ctx.fillText('YM',0,55);ctx.restore();
}
export function render(canvas:HTMLCanvasElement,d:Draft,t:Template){
 const [w,h]=sizes[d.ratio]||sizes['4:5'];canvas.width=w;canvas.height=h;
 const c=canvas.getContext('2d');if(!c)return {ok:false,issues:['خطای رندر']};
 const p=t.padding,a=t.accent;
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#1b1b1e');bg.addColorStop(.45,'#080809');bg.addColorStop(1,'#141416');c.fillStyle=bg;c.fillRect(0,0,w,h);
 c.strokeStyle=a;c.lineWidth=2;c.strokeRect(26,26,w-52,h-52);
 c.globalAlpha=.16;c.lineWidth=14;c.beginPath();c.moveTo(0,200+t.variant*40);c.lineTo(200+t.variant*40,0);c.moveTo(w-180,h);c.lineTo(w,h-180);c.stroke();c.globalAlpha=1;
 crown(c,w-p-45,p+25,a);
 c.textAlign='left';c.fillStyle=a;c.font='22px Arial';c.direction='ltr';c.fillText('YM  /  DIGITAL KNOWLEDGE',p,p+30);
 c.fillStyle=a;c.fillRect(p,150,w-2*p,2);
 const issues:string[]=[];
 function block(text:string,x:number,y:number,bw:number,bh:number,max:number,min:number,color:string,bold:boolean){
  if(!text.trim())return;
  const font=(s:number)=>(bold?'700 ':'400 ')+s+'px Tahoma, Arial, sans-serif';
  const fit=fitText(text,(str:string,s:number)=>{c.font=font(s);return c.measureText(str).width;},bw,bh,max,min);
  if(!fit.ok){issues.push('متن طولانی است؛ متن را کوتاه کنید یا به چند اسلاید تقسیم کنید.');return;}
  c.font=font(fit.size);c.fillStyle=color;c.direction='rtl';c.textAlign='right';c.textBaseline='top';
  fit.lines.forEach((line:string,i:number)=>c.fillText(line,x+bw,y+i*fit.step));
 }
 const top=190,foot=h-100,tipH=d.tip.trim()?Math.min(180,Math.floor(h*.14)):0;
 const usable=foot-top-tipH-(tipH?36:0);
 const titleH=Math.floor(usable*t.titleRatio);
 const bodyY=top+titleH+28, bodyH=usable-titleH-28;
 if(t.kind==='split'){
  const side=Math.round(w*.22);c.strokeStyle=a;c.strokeRect(p,bodyY,side-16,bodyH);
  c.fillStyle=a;c.textAlign='center';c.font='bold 70px Georgia';c.fillText('YM',p+(side-16)/2,bodyY+bodyH/2);
  block(d.title,p,top,w-2*p,titleH,78,40,a,true);
  block(d.body,p+side+24,bodyY+20,w-2*p-side-44,bodyH-40,47,30,'#F7F5EF',false);
 }else{
  block(d.title,p,top,w-2*p,titleH,t.kind==='minimal'?86:76,40,a,true);
  if(t.kind==='editorial'||t.kind==='checklist'){c.fillStyle='#171719';c.fillRect(p,bodyY,w-2*p,bodyH);c.strokeStyle='#66532b';c.strokeRect(p,bodyY,w-2*p,bodyH);}
  if(t.kind==='quote'){c.fillStyle=a;c.fillRect(w-p-5,bodyY,5,bodyH);}
  const content=t.kind==='checklist'?d.body.split('\n').map(s=>s.trim()? '✓  '+s:s).join('\n'):d.body;
  block(content,p+32,bodyY+25,w-2*p-64,bodyH-50,t.kind==='quote'?54:46,30,'#F7F5EF',false);
 }
 if(tipH){const y=foot-tipH;c.fillStyle='#30271a';c.fillRect(p,y,w-2*p,tipH);c.strokeStyle=a;c.strokeRect(p,y,w-2*p,tipH);block(d.tip,p+24,y+18,w-2*p-48,tipH-36,42,28,'#F4D88A',true);}
 c.fillStyle=a;c.fillRect(p,foot+18,w-2*p,1);c.textAlign='center';c.direction='rtl';c.font='24px Tahoma, Arial';c.fillText(d.handle||'YM  •  DIGITAL STUDIO',w/2,foot+45);
 return {ok:issues.length===0,issues};
}
