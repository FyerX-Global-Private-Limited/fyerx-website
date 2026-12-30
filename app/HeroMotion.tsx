"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Repeat2 } from "lucide-react";
import s from "./home.module.css";

type Pen = CanvasRenderingContext2D;
const {sin,cos,PI}=Math;
const actions=[
  ["Expand layers","Fold layers"],
  ["Reroute shipment","Restore route"],
  ["Open the arches","Join the arches"]
];

function shadow(ctx:Pen){
  ctx.save();
  ctx.translate(0,267);
  ctx.scale(1,.115);
  const shade=ctx.createRadialGradient(0,0,0,0,0,300);
  shade.addColorStop(0,"#33186140");
  shade.addColorStop(1,"#33186100");
  ctx.fillStyle=shade;
  ctx.fillRect(-300,-300,600,600);
  ctx.restore();
}

// Back-to-front cross sections of a continuous twisted loop.
function sculpture(ctx:Pen,t:number,open:number,x:number,y:number){
  shadow(ctx);
  ctx.rotate(-.62+y*.22);
  const pitch=.64+.12*sin(t*.5)+x*.15;
  for(let i=0;i<=144;i++){
    const a=-PI/2+Math.ceil(i/2)*PI/72*(i%2?1:-1);
    const radius=209+open*37+16*cos(3*a+t);
    const twist=a*1.5+t*.38+x*1.2;
    const size=105+18*sin(a*3+t)-open*28;
    const hue=295+94*cos(a+.55)+23*sin(t*.36);
    ctx.save();
    ctx.translate(radius*cos(a),radius*sin(a)*pitch);
    ctx.transform(cos(a),pitch*sin(a),0,.78,0,0);
    ctx.rotate(twist);
    const glass=ctx.createLinearGradient(-size,-size,size,size);
    const shine=.44+.27*sin(a*2+t);
    glass.addColorStop(0,"#fff");
    glass.addColorStop(.06,"hsl("+hue+" 100% 70%)");
    glass.addColorStop(shine-.08,"hsl("+(hue-18)+" 90% 34%)");
    glass.addColorStop(shine,"hsl("+hue+" 100% 80%)");
    glass.addColorStop(shine+.1,"hsl("+hue+" 99% 50%)");
    glass.addColorStop(.94,"hsl("+(hue+25)+" 90% 29%)");
    glass.addColorStop(1,"#fff3e5");
    ctx.fillStyle=glass;
    ctx.beginPath();
    ctx.roundRect(-size,-size,2*size,2*size,36);
    ctx.fill();
    ctx.lineWidth=2;
    ctx.strokeStyle="#ffffff95";
    ctx.stroke();
    ctx.restore();
  }
}

function block(ctx:Pen,x:number,y:number,w:number,h:number,colors:string[]){
  const d=w/2;
  ctx.save();
  ctx.translate(x,y);
  const faces=[
    [-w,0,0,d,0,d-h,-w,-h],
    [w,0,0,d,0,d-h,w,-h],
    [-w,-h,0,d-h,w,-h,0,-d-h]
  ];
  faces.forEach((points,i)=>{
    ctx.beginPath();
    for(let j=0;j<8;j+=2) ctx.lineTo(points[j],points[j+1]);
    ctx.closePath();
    ctx.fillStyle=colors[i];
    ctx.fill();
    ctx.strokeStyle="#93deff3d";
    ctx.stroke();
  });
  ctx.restore();
}

function freight(ctx:Pen,t:number,open:number,x:number,y:number){
  ctx.translate(0,58+y*22);
  ctx.transform(1,x*.08,0,1,0,0);
  const bend=1-2*open;
  const route=(col:number)=>bend*Math.min(2,4-Math.abs(col));
  for(let depth=-8;depth<=8;depth++){
    for(let col=-4;col<=4;col++){
      const row=depth-col;
      if(Math.abs(row)>4) continue;
      const distance=Math.abs(row-route(col));
      const h=distance<.6?18:30+Math.max(0,distance-1)*(24+15*sin(col*2+row+t));
      const color=distance<.6?["#09658b","#147492","#69fbea"]:["#172a50","#104161","#2d6486"];
      block(ctx,(col-row)*43,depth*21.5,40,h,color);
    }
  }
  const px=(col:number)=>(col-route(col))*43;
  const py=(col:number)=>(col+route(col))*21.5-125;
  ctx.beginPath();
  for(let i=-4;i<=4;i++) ctx.lineTo(px(i),py(i));
  ctx.lineJoin="round";
  ctx.strokeStyle="#ffb754";
  ctx.lineWidth=4;
  ctx.stroke();
  for(const i of [-4,4]){
    ctx.fillStyle="#ffc47c";
    ctx.fillRect(px(i)-1,py(i),2,107);
    block(ctx,px(i),py(i),10,10,["#ffa12f","#ffc46e","#fff"]);
  }
  const position=(t*.95+3)%8-4;
  block(ctx,px(position),py(position),31,37,["#fc6739","#ffad51","#fff4c7"]);
}

function arches(ctx:Pen,t:number,open:number,x:number,y:number){
  shadow(ctx);
  for(let i=0;i<27;i++){
    const u=i/26;
    const wave=sin(u*5+t+x*2);
    const h=320+58*wave+65*u;
    ctx.save();
    ctx.translate((u-.5)*(365+open*104),130+u*110+y*wave*30);
    ctx.transform(.72,.22,open*(u-.5)*.32,1,0,0);
    const metal=ctx.createLinearGradient(-145,0,145,0);
    const hue=335+u*62;
    metal.addColorStop(0,"hsl("+hue+" 87% 34%)");
    metal.addColorStop(.12,"hsl("+hue+" 94% 61%)");
    metal.addColorStop(.44,"#fff5d9");
    metal.addColorStop(.64,"hsl("+hue+" 90% 49%)");
    metal.addColorStop(1,"hsl("+hue+" 96% 28%)");
    ctx.beginPath();
    ctx.moveTo(-140,0);
    ctx.arc(0,-h+140,140,PI,2*PI);
    ctx.lineTo(140,0);
    ctx.lineTo(84,0);
    ctx.arc(0,-h+140,84,2*PI,PI,true);
    ctx.lineTo(-84,0);
    ctx.closePath();
    ctx.fillStyle=metal;
    ctx.fill();
    ctx.strokeStyle="#ffe8ca";
    ctx.stroke();
    ctx.restore();
  }
}

const scenes=[sculpture,freight,arches];
export default function HeroMotion({slide}:{slide:number}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [paused,pause]=useState(false);
  const [expanded,expand]=useState(false);
  const state=useRef({open:0,t:0,x:0,y:0});
  useEffect(()=>{
    const el=canvas.current!;
    const ctx=el.getContext("2d");
    if(!ctx) return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const pose=state.current;
    let frame=0,last=0,x=0,y=0,visible=false;
    function schedule(){
      if(!frame && visible) frame=requestAnimationFrame(draw);
    }
    function draw(now:number){
      frame=0;
      if(!visible || !ctx) return;
      const dt=Math.min(50,now-last);
      last=now;
      const animate=!paused&&!motion.matches;
      const ease=animate?1-Math.exp(-dt/175):1;
      if(animate) pose.t+=dt/1000;
      pose.open+=(Number(expanded)-pose.open)*ease;
      pose.x+=(x-pose.x)*ease;
      pose.y+=(y-pose.y)*ease;
      const scale=Math.min(el.width/760,el.height/660);
      ctx.resetTransform();
      ctx.clearRect(0,0,el.width,el.height);
      ctx.save();
      ctx.translate(el.width*.5,el.height*.47);
      ctx.scale(scale,scale);
      scenes[slide](ctx,pose.t,pose.open,pose.x,pose.y);
      ctx.restore();
      if(animate) schedule();
    }
    const resize=new ResizeObserver(()=>{
      const ratio=Math.min(2,devicePixelRatio);
      el.width=Math.round(el.clientWidth*ratio);
      el.height=Math.round(el.clientHeight*ratio);
      schedule();
    });
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
    function point(event:PointerEvent){
      if(motion.matches||paused) return;
      x=event.offsetX/el.clientWidth*2-1;
      y=event.offsetY/el.clientHeight*2-1;
    }
    function reset(){x=0;y=0}
    resize.observe(el);
    observer.observe(el);
    motion.addEventListener("change",schedule);
    el.addEventListener("pointermove",point);
    el.addEventListener("pointerleave",reset);
    return ()=>{
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change",schedule);
      el.removeEventListener("pointermove",point);
      el.removeEventListener("pointerleave",reset);
    };
  },[slide,paused,expanded]);
  return <div className={s.scene}>
    <canvas ref={canvas} aria-hidden="true" onClick={()=>expand(!expanded)}/>
    <div className={s.motion}>
      <button onClick={()=>expand(!expanded)}><Repeat2/>{actions[slide][Number(expanded)]}</button>
      <button aria-label={paused?"Play animation":"Pause animation"} onClick={()=>pause(!paused)}>
        {paused?<Play/>:<Pause/>}
      </button>
    </div>
  </div>;
}
