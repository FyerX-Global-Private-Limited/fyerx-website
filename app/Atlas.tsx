"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import land from "./land.json";
import s from "./Atlas.module.css";

const cities = [
  {name:"Bengaluru", zone:"Asia/Kolkata", lat:13, lon:77.6},
  {name:"New York", zone:"America/New_York", lat:40.7, lon:-74},
  {name:"London", zone:"Europe/London", lat:51.5, lon:0},
  {name:"Frankfurt", zone:"Europe/Berlin", lat:50, lon:8.7},
  {name:"Dubai", zone:"Asia/Dubai", lat:25, lon:55.3},
  {name:"Singapore", zone:"Asia/Singapore", lat:1.3, lon:103.8}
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

const hubs = cities.map(city => vector(city.lat,city.lon));
const tilt = 28*rad;

function paint(ctx:CanvasRenderingContext2D, angle:number, clock:number, active:number) {
  const sin=Math.sin(angle), cos=Math.cos(angle);
  const project=(p:typeof hubs[number])=>{
    const depth=p.x*sin+p.z*cos;
    return {
      x:460*(p.x*cos-p.z*sin),
      y:460*(depth*Math.sin(tilt)-p.y*Math.cos(tilt)),
      z:depth*Math.cos(tilt)+p.y*Math.sin(tilt)
    };
  };
  ctx.setTransform(1.25,0,0,1.25,700,700);
  ctx.clearRect(-560,-560,1120,1120);
  const ocean=ctx.createRadialGradient(-205,-300,20,0,0,460);
  ocean.addColorStop(0,"#414896");
  ocean.addColorStop(.65,"#151834");
  ocean.addColorStop(.95,"#10132b");
  ocean.addColorStop(1,"#494d94");
  ctx.fillStyle=ocean;
  ctx.beginPath();
  ctx.arc(0,0,460,0,Math.PI*2);
  ctx.fill();
  const landColour=ctx.createLinearGradient(-150,-460,150,460);
  landColour.addColorStop(0,"#eeeaff");
  landColour.addColorStop(.6,"#888be9");
  landColour.addColorStop(1,"#383c70");
  ctx.fillStyle=landColour;
  for(const dot of dots){
    const p=project(dot);
    if(p.z<=0) continue;
    const size=1+3.5*p.z;
    ctx.fillRect(p.x-size/2,p.y-size/2,size,size);
  }

  const pins=hubs.map(project);
  const start=pins[0];
  for(let i=1;i<pins.length;i++){
    const end=pins[i];
    if(end.z<=0 || start.z<=0) continue;
    const selected=i===active;
    const peak=Math.min(start.y,end.y)-Math.min(260,Math.abs(start.x-end.x)*.46+64);
    ctx.strokeStyle=selected?"#ffd399":"#b1baff77";
    ctx.lineWidth=selected?3:1.6;
    ctx.beginPath();
    ctx.moveTo(start.x,start.y);
    ctx.quadraticCurveTo((start.x+end.x)/2,peak,end.x,end.y);
    ctx.stroke();
    const t=(clock/3600+i*.25)%1;
    ctx.fillStyle=selected?"#fff7d4":"#ceceff";
    ctx.beginPath();
    ctx.arc(start.x+(end.x-start.x)*t,start.y*(1-t)**2+2*peak*t*(1-t)+end.y*t*t,selected?7:3,0,Math.PI*2);
    ctx.fill();
  }
  pins.forEach(({x,y,z},i)=>{
    if(z<=0) return;
    const label=i===0||i===active;
    ctx.fillStyle=label?"#ffb870":"#d4d1ff";
    ctx.beginPath();
    ctx.arc(x,y,label?10:5,0,Math.PI*2);
    ctx.fill();
    if(!label) return;
    ctx.strokeStyle="white";
    ctx.lineWidth=3;
    ctx.stroke();
    ctx.font="600 32px Arial";
    ctx.textAlign="center";
    const name=cities[i].name;
    const w=ctx.measureText(name).width+38;
    const left=Math.max(-550,Math.min(550-w,x-w/2));
    const top=y+(i===0?23:-82);
    ctx.fillStyle="#090b20";
    ctx.beginPath();
    ctx.roundRect(left,top,w,58,17);
    ctx.fill();
    ctx.fillStyle="white";
    ctx.fillText(name,left+w/2,top+40);
  });
}

export default function Atlas(){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [active,select]=useState(2);
  const [paused,pause]=useState(false);
  const [today,setToday]=useState<number>();
  const [minutes,setMinutes]=useState(17*60);
  const angle=useRef(38*rad);
  const clock=useRef(0);
  useEffect(()=>{
    const refresh=()=>setToday(Math.floor((Date.now()+330*60000)/86400000)*86400000);
    refresh();
    const timer=setInterval(refresh,60000);
    return ()=>clearInterval(timer);
  },[]);
  useEffect(()=>{
    const el=canvas.current!;
    const context=el.getContext("2d");
    if(!context) return;
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0, previous=0, visible=false;
    const target=(cities[0].lon+cities[active].lon)*rad/2;
    function render(now:number){
      frame=0;
      if(!visible) return;
      const dt=Math.min(50,now-previous);
      previous=now;
      const moving=!paused&&!reduce.matches;
      if(moving) clock.current+=dt;
      angle.current=moving?target+(angle.current-target)*Math.exp(-dt/290):target;
      paint(context!,angle.current,clock.current,active);
      if(moving) schedule();
    }
    function schedule(){
      if(!frame && visible) frame=requestAnimationFrame(render);
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
    observer.observe(el);
    reduce.addEventListener("change",schedule);
    return ()=>{
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change",schedule);
    };
  },[active,paused]);

  function time(zone:string) {
    if(today===undefined) return "– –";
    const instant=new Date(today+(minutes-330)*60000);
    const local=instant.toLocaleTimeString("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit"});
    const day=instant.toLocaleDateString("en-GB",{timeZone:zone});
    return day===new Date(today).toLocaleDateString("en-GB",{timeZone:"UTC"}) ? local : "Yesterday · "+local;
  }
  return <section className={s.world} id="global">
    <div className={s.inner}>
      <div className={s.map}>
        <canvas ref={canvas} width={1400} height={1400} aria-hidden="true"/>
        <button onClick={()=>pause(!paused)} aria-label={paused?"Play routes":"Pause routes"}>
          {paused?<Play/>:<Pause/>}
        </button>
      </div>
      <div className={s.plan}>
        <small>Global delivery</small>
        <h2>When can our teams meet?</h2>
        <p>Choose a city and adjust the time in Bengaluru to plan today’s handover.</p>
        <label>Bengaluru <b>{time(cities[0].zone)} IST</b>
          <input type="range" min={540} max={1260} step={30} value={minutes}
            aria-label="Bengaluru time" aria-valuetext={time(cities[0].zone)} onChange={e=>setMinutes(+e.target.value)}/>
        </label>
        {cities.slice(1).map(({name,zone},i)=>
          <button key={zone} onClick={()=>select(i+1)} aria-pressed={active===i+1}>
            {name}<b>{time(zone)}</b>
          </button>)}
      </div>
    </div>
  </section>;
}
