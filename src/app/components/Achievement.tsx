'use client';
import {useState,type CSSProperties} from 'react';
import type {Award,Lesson} from '../../lib/tarot';
function text(ctx:CanvasRenderingContext2D,value:string,x:number,y:number,width:number,size:number,color:string,font='Georgia'){ctx.fillStyle=color;ctx.textAlign='center';ctx.font='700 '+size+'px '+font;const words=value.split(/\s+/);const lines:string[]=[];let line='';for(const word of words){const next=line?line+' '+word:word;if(ctx.measureText(next).width>width&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);lines.slice(0,3).forEach((l,i)=>ctx.fillText(l,x,y+i*size*1.2,width));}
export default function Achievement({lesson,award,index,name}:{lesson:Lesson;award:Award;index:number;name:string}){
 const [feedback,setFeedback]=useState('');
 function download(){
  try{
   const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;const c=canvas.getContext('2d');if(!c)throw Error('Canvas is not available');
   const gradient=c.createLinearGradient(0,0,1080,1920);gradient.addColorStop(0,'#211437');gradient.addColorStop(.55,'#0b101d');gradient.addColorStop(1,'#201a2e');c.fillStyle=gradient;c.fillRect(0,0,1080,1920);
   const glow=c.createRadialGradient(540,660,10,540,660,560);glow.addColorStop(0,lesson.color+'54');glow.addColorStop(1,'#00000000');c.fillStyle=glow;c.fillRect(0,0,1080,1300);
   c.strokeStyle=lesson.color;c.lineWidth=4;c.strokeRect(42,42,996,1836);c.globalAlpha=.5;c.lineWidth=2;c.strokeRect(66,66,948,1788);c.globalAlpha=1;
   c.strokeStyle=lesson.color+'99';for(let i=0;i<3;i++){c.beginPath();c.arc(540,645,300-i*35,0,Math.PI*2);c.stroke();}for(let i=0;i<24;i++){const a=i*Math.PI/12;const r=320;c.beginPath();c.moveTo(540+Math.cos(a)*r,645+Math.sin(a)*r);c.lineTo(540+Math.cos(a)*(r+22),645+Math.sin(a)*(r+22));c.stroke();}
   text(c,'H E A L X Y Z',540,164,900,54,lesson.color,'Arial');text(c,'TAROT ACADEMY',540,240,900,32,'#e9e1f0','Arial');
   text(c,lesson.symbol,540,750,720,270,lesson.color,'Georgia');
   text(c,'CLASS '+String(index+1).padStart(2,'0')+'  •  PASSED',540,1050,900,36,lesson.color,'Arial');
   text(c,lesson.award,540,1190,850,78,'#fbf0dc');
   text(c,lesson.title,540,1405,850,42,'#e9e1f0','Arial');
   text(c,name.trim()||'HealXYZ Student',540,1500,850,40,'#e9e1f0','Arial');
   text(c,'LEVEL '+(index+2)+'  •  '+award.score+'%  •  +100 XP',540,1620,870,40,lesson.color,'Arial');
   text(c,new Date(award.earnedAt).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'}),540,1720,850,30,'#e9e1f0','Arial');
   text(c,'Learning achievement • Not an accredited credential',540,1810,880,23,'#e9e1f0','Arial');
   canvas.toBlob(blob=>{if(!blob){setFeedback('Could not create image.');return;}const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='healxyz-'+lesson.id+'-level-'+(index+2)+'.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);setFeedback('Your 1080 × 1920 card is ready.');},'image/png');
  }catch{setFeedback('Your browser could not export the card.');}
 }
 return <div className="achievement-wrap"><div className="achievement" style={{'--card-accent':lesson.color} as CSSProperties}><div className="achievement-inner"><div className="card-top"><span>HEALXYZ</span><span>ACADEMY</span></div><div className="award-orb"><span>{lesson.symbol}</span></div><div className="award-main"><span>CLASS {String(index+1).padStart(2,'0')} • PASSED</span><h3>{lesson.award}</h3><p>{lesson.title}</p><p className="award-name">{name.trim()||'HealXYZ Student'}</p><strong>LEVEL {index+2} · {award.score}%</strong><small>+100 XP · {new Date(award.earnedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</small></div><span className="award-foot">LEARNING ACHIEVEMENT</span></div></div><button className="button secondary full" onClick={download}>Download 9:16 card ↓</button><p className="muted small-text" aria-live="polite">{feedback}</p></div>;
}
