"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, MoveHorizontal } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import land from "./land.json";
import s from "./Atlas.module.css";

const destinations = [
  ["New York", "America/New_York"],
  ["London", "Europe/London"],
  ["Frankfurt", "Europe/Berlin"],
  ["Bengaluru", "Asia/Kolkata"],
  ["Singapore", "Asia/Singapore"]
];
const platforms = [
  ["Salesforce","enterprise-platforms/salesforce"],
  ["AWS","cloud-devops/platform-engineering"],
  ["SAP","enterprise-platforms/sap"],
  ["Python","data-ai/ai-enablement"],
  ["ServiceNow","enterprise-platforms/servicenow"],
  ["Snowflake","data-ai/data-engineering-platforms"],
  ["Kubernetes","cloud-devops/devops-ci-cd"]
];
const rad = Math.PI/180;
function vector(lat:number,lon:number) {
  const radius = Math.cos(lat*rad);
  return {x:radius*Math.sin(lon*rad),y:Math.sin(lat*rad),z:radius*Math.cos(lon*rad)};
}
// Natural Earth land scanlines. Project only the visible hemisphere.
const dots = land.flatMap(([lat,...edges])=>{
  const row = [];
  for(let i=0;i<edges.length;i+=2) {
    for(let lon=edges[i];lon<edges[i+1];lon+=1.18/Math.cos(lat*rad)) row.push(vector(lat,lon));
  }
  return row;
});
const hubs = [[13,77.6],[51.5,0],[40.7,-74],[50,8],[1,104],[37,-122],[25,55],[35,139],[43,-79],[53,-6],[19,73],[48,2],[22,114],[52,5],[28,77],[41,-87]].map(([lat,lon])=>vector(lat,lon));
const routes = [[0,1],[0,3],[1,2],[6,11],[4,0],[3,7],[2,5],[8,9],[12,14],[10,13],[15,1],[7,4],[6,0],[11,8]];

function draw(ctx:CanvasRenderingContext2D,angle:number,clock:number) {
  const sin=Math.sin(angle),cos=Math.cos(angle);
  ctx.setTransform(1.5,0,0,1.5,900,858);
  ctx.clearRect(-600,-572,1200,580);
  const project=(p:typeof hubs[number])=>{
    const depth=p.x*sin+p.z*cos;
    return {x:520*(p.x*cos-p.z*sin),y:520*(depth*.045-p.y),z:depth+.045*p.y};
  };
  const globe=ctx.createRadialGradient(160,-160,40,0,0,520);
  globe.addColorStop(0,"#f9deec");
  globe.addColorStop(.7,"#e0d8ff");
  globe.addColorStop(.94,"#ccbdff");
  globe.addColorStop(1,"#efeaff");
  ctx.fillStyle=globe;
  ctx.beginPath();
  ctx.arc(0,0,520,0,Math.PI*2);
  ctx.fill();
  const ink=ctx.createLinearGradient(0,-520,0,-30);
  ink.addColorStop(0,"#6559a140");
  ink.addColorStop(.4,"#5033a8");
  ink.addColorStop(1,"#a54684");
  ctx.fillStyle=ink;
  ctx.beginPath();
  for(const dot of dots) {
    const {x,y,z}=project(dot);
    if(z<=0||y>0) continue;
    const r=.65+z*1.95;
    ctx.moveTo(x+r,y);
    ctx.arc(x,y,r,0,Math.PI*2);
  }
  ctx.fill();
  const pins=hubs.map(project);
  routes.forEach(([from,to],i)=>{
    const a=pins[from],b=pins[to];
    if(a.z<=0||b.z<=0) return;
    ctx.globalAlpha=Math.min(1,Math.min(a.z,b.z)*5);
    const cx=(a.x+b.x)/2,cy=Math.max(-565,Math.min(a.y,b.y)-80-Math.abs(a.x-b.x)*.18);
    ctx.strokeStyle=["#643aea99","#cf156e99","#146eb599"][i%3];
    ctx.lineWidth=1.7;
    ctx.beginPath();
    ctx.moveTo(a.x,a.y);
    ctx.quadraticCurveTo(cx,cy,b.x,b.y);
    ctx.stroke();
    const t=(clock/(2900+i*105)+i*.17)%1;
    const x=a.x+(b.x-a.x)*t,y=a.y*(1-t)**2+2*cy*t*(1-t)+b.y*t*t;
    ctx.beginPath();
    ctx.arc(x,y,4.4,0,2*Math.PI);
    ctx.fillStyle="white";
    ctx.fill();
    ctx.stroke();
  });
  pins.forEach(({x,y,z},i)=>{
    if(z<=0) return;
    ctx.globalAlpha=Math.min(1,z*5);
    ctx.fillStyle=i===0?"#980044":"#5638d7";
    ctx.beginPath();
    ctx.arc(x,y,i===0?9:5,0,2*Math.PI);
    ctx.fill();
    ctx.strokeStyle="white";
    ctx.lineWidth=2;
    ctx.stroke();
    ctx.globalAlpha*=.24;
    ctx.beginPath();
    ctx.arc(x,y,10+6*Math.sin(clock/500+i),0,2*Math.PI);
    ctx.fill();
  });
  ctx.globalAlpha=1;
}

export default function Atlas() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const [paused,setPaused]=useState(false);
  const [date,setDate]=useState<Date>();
  const play=useRef(true);
  useEffect(()=>{
    setDate(new Date());
    const timer=setInterval(()=>setDate(new Date()),15000);
    return ()=>clearInterval(timer);
  },[]);
  useEffect(()=>{
    const el=canvas.current!;
    const ctx=el.getContext("2d");
    if(!ctx) return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,previous=0,clock=0,phase=0,speed=0,offset=0,lastMove=0;
    let dragging:number|null=null;
    let visible=false;
    function render(now:number) {
      frame=0;
      if(!visible) return;
      const elapsed=Math.min(40,now-previous);
      previous=now;
      const animate=play.current&&!reduced.matches;
      if(animate) {
        clock+=elapsed;
        if(dragging===null) {
          phase+=elapsed*.00017;
          offset+=speed*elapsed;
          speed*=Math.exp(-elapsed/250);
          if(now-lastMove>1600) offset*=Math.exp(-elapsed/1500);
        }
      }
      draw(ctx!, .28+1.17*Math.sin(phase)+offset,clock);
      if(animate) schedule();
    }
    function schedule(){
      if(!frame&&visible) frame=requestAnimationFrame(render);
    }
    function start(e:PointerEvent) {
      dragging=e.clientX;
      speed=0;
      lastMove=performance.now();
      el.setPointerCapture(e.pointerId);
    }
    function move(e:PointerEvent) {
      if(dragging===null) return;
      const delta=(dragging-e.clientX)*3/el.clientWidth;
      offset+=delta;
      speed=Math.max(-.003,Math.min(.003,delta/Math.max(10,performance.now()-lastMove)));
      dragging=e.clientX;
      lastMove=performance.now();
      schedule();
    }
    function stop(){
      dragging=null;
      offset=Math.atan2(Math.sin(offset),Math.cos(offset));
      lastMove=performance.now();
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
    observer.observe(el);
    el.addEventListener("pointerdown",start);
    el.addEventListener("pointermove",move);
    el.addEventListener("lostpointercapture",stop);
    el.addEventListener("play",schedule);
    reduced.addEventListener("change",schedule);
    return ()=>{
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown",start);
      el.removeEventListener("pointermove",move);
      el.removeEventListener("lostpointercapture",stop);
      el.removeEventListener("play",schedule);
      reduced.removeEventListener("change",schedule);
    };
  },[]);
  return <section className={s.world} data-paused={paused}>
    <h1>Enterprise AI & IT services<br/><em>for global teams</em></h1>
    <p>FyerX builds software, connects enterprise platforms and hires engineers in India for companies across the US, UK, Europe and Asia.</p>
    <div className={s.actions}>
      <a href="#engineering">Explore our services <ArrowRight/></a>
      <a href="#consulting">Hire specialists <ArrowRight/></a>
    </div>
    <div className={s.stage}>
      <canvas ref={canvas} width={1800} height={858} aria-label="Interactive world map of international collaboration" role="img"/>
      {platforms.map(([name,path],i)=><a key={name} href={"/technology/services/"+path}
        className={s.pin} aria-label={name+" services"} style={{left:[15,27,37,49,62,73,85][i]+"%",top:[68,43,66,30,54,38,69][i]+"%",animationDelay:-i*.7+"s"}}>
        <BrandLogo label={name} size={38}/><span>{name}</span>
      </a>)}
      <div className={s.motion}>
        <MoveHorizontal/> Drag to rotate
        <button aria-label={paused?"Play globe":"Pause globe"} onClick={()=>{
          play.current=paused;
          setPaused(!paused);
          canvas.current?.dispatchEvent(new Event("play"));
        }}>{paused?<Play/>:<Pause/>}</button>
      </div>
    </div>
    <div className={s.times} aria-label="Local times">
      {destinations.map(([name,timeZone])=><div key={name}>{name}<b>{date?.toLocaleTimeString("en-GB",{timeZone,hour:"2-digit",minute:"2-digit"})??"– –"}</b></div>)}
    </div>
  </section>;
}
