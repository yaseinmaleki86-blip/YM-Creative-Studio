import {fitText} from './engine.mjs';
import {containRect} from './artpack.mjs';
import {sizes,type Draft} from './render';
export type ArtTemplate={id:string;name:string;ratio:string;image:string;bakedLogo:boolean;title:number[];body:number[];tip:number[];footer:number[];titleColor:string;align:string};
export function loadArt(src:string):Promise<HTMLImageElement>{return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{if(!im.naturalWidth||im.naturalWidth*im.naturalHeight>40000000)reject(Error('ابعاد تصویر نامعتبر است.'));else resolve(im);};im.onerror=()=>reject(Error('تصویر باز نشد.'));im.src=src;});}
export function renderArt(canvas:HTMLCanvasElement,d:Draft,t:ArtTemplate,img:HTMLImageElement,scale=1,logoOn=true){
 const [w,h]=sizes[d.ratio]||sizes[t.ratio]||sizes['4:5'];canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const c=canvas.getContext('2d');if(!c)return {ok:false,issues:['رندر در دسترس نیست.']};c.scale(scale,scale);
 c.fillStyle='#090909';c.fillRect(0,0,w,h);const r=containRect(img.naturalWidth,img.naturalHeight,w,h);c.drawImage(img,r.x,r.y,r.w,r.h);
 const issues:string[]=[];
 const unit=r.w/1080;
 function text(value:string,slot:number[],max:number,min:number,color:string,weight:number,align:CanvasTextAlign){
  if(!value.trim())return;
  const [x,y,bw,bh]=slot;const X=r.x+x*r.w,Y=r.y+y*r.h,W=bw*r.w,H=bh*r.h;
  const font=(n:number)=>weight+' '+n+'px Vazirmatn, Tahoma, Arial, sans-serif';
  const result=fitText(value,(v:string,n:number)=>{c.font=font(n);return c.measureText(v).width;},W,H,Math.floor(max*unit),Math.max(10,Math.floor(min*unit)));
  if(!result.ok){issues.push('متن در بخش '+(slot===t.title?'عنوان':slot===t.body?'بدنه':slot===t.tip?'نکته':'فوتر')+' جا نمی‌شود. متن را کوتاه کنید یا قالب دیگری انتخاب کنید.');return;}
  c.save();c.font=font(result.size);c.fillStyle=color;c.direction='rtl';c.textAlign=align;c.textBaseline='top';
  if(color!=='#16100A'){c.shadowColor='#000a';c.shadowBlur=4*unit;}
  const startY=Y+Math.max(0,(H-result.lines.length*result.step)/2);
  result.lines.forEach((line:string,i:number)=>c.fillText(line,align==='center'?X+W/2:X+W,startY+i*result.step));c.restore();
 }
 if(!t.bakedLogo&&logoOn){
  c.save();c.translate(r.x+r.w*.75,r.y+r.h*.105);c.scale(unit,unit);
  const g=c.createLinearGradient(0,-38,0,40);g.addColorStop(0,'#fff2b3');g.addColorStop(.5,'#D4AF37');g.addColorStop(1,'#8a5b16');c.fillStyle=g;c.beginPath();c.moveTo(-43,-17);c.lineTo(-49,-42);c.lineTo(-18,-25);c.lineTo(0,-52);c.lineTo(18,-25);c.lineTo(49,-42);c.lineTo(43,-17);c.closePath();c.fill();c.fillRect(-43,-11,86,4);c.font='bold 54px Georgia';c.textAlign='center';c.textBaseline='alphabetic';c.direction='ltr';c.fillText('YM',0,48);c.restore();
 }
 const align=t.align==='center'?'center':'right';
 text(d.title,t.title,64,32,t.titleColor,700,align);
 text(d.body,t.body,43,26,'#F7F5EF',400,align);
 text(d.tip,t.tip,34,24,'#F4D88A',700,align);
 text(d.handle,t.footer,22,16,'#F7F5EF',400,'center');
 return {ok:!issues.length,issues};
}
