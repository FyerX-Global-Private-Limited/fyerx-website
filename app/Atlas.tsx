"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import land from "./land.json";
import s from "./Atlas.module.css";

const regions = [
  {name:"North America", places:[
    {name:"New York",lat:40.7,lon:-74},
    {name:"Toronto",lat:43.7,lon:-79},
    {name:"Chicago",lat:41.9,lon:-87.6},
    {name:"Dallas",lat:32.8,lon:-96.8},
    {name:"San Francisco",lat:37.8,lon:-122},
    {name:"Mexico City",lat:19.4,lon:-99}
  ]},
  {name:"Europe", places:[
    {name:"London",lat:51.5,lon:0},
    {name:"Dublin",lat:53.3,lon:-6},
    {name:"Paris",lat:48.9,lon:2.3},
    {name:"Frankfurt",lat:50.1,lon:8.7},
    {name:"Amsterdam",lat:52.4,lon:4.9},
    {name:"Stockholm",lat:59.3,lon:18}
  ]},
  {name:"Middle East", places:[
    {name:"Dubai",lat:25.2,lon:55.3},
    {name:"Abu Dhabi",lat:24.5,lon:54.4},
    {name:"Riyadh",lat:24.7,lon:46.7},
    {name:"Doha",lat:25.3,lon:51.5},
    {name:"Muscat",lat:23.6,lon:58.4},
    {name:"Manama",lat:26.2,lon:50.6}
  ]},
  {name:"Asia Pacific", places:[
    {name:"Singapore",lat:1.3,lon:103.8},
    {name:"Mumbai",lat:19,lon:72.9},
    {name:"Hyderabad",lat:17.4,lon:78.5},
    {name:"Manila",lat:14.6,lon:121},
    {name:"Tokyo",lat:35.7,lon:139.7},
    {name:"Sydney",lat:-33.9,lon:151.2}
  ]},
  {name:"Africa", places:[
    {name:"Cairo",lat:30,lon:31},
    {name:"Nairobi",lat:-1.3,lon:36.8},
    {name:"Cape Town",lat:-33.9,lon:18.4},
    {name:"Lagos",lat:6.5,lon:3.4},
    {name:"Accra",lat:5.6,lon:-0.2},
    {name:"Johannesburg",lat:-26,lon:28}
  ]},
  {name:"South America", places:[
    {name:"São Paulo",lat:-23.6,lon:-46.6},
    {name:"Bogotá",lat:4.7,lon:-74},
    {name:"Santiago",lat:-33.4,lon:-70.7},
    {name:"Buenos Aires",lat:-34.6,lon:-58.4},
    {name:"Lima",lat:-12,lon:-77},
    {name:"Montevideo",lat:-34.9,lon:-56.2}
  ]}
];
const cities=regions.flatMap(region=>region.places);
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
const tilt = 16*rad;

function paint(ctx:CanvasRenderingContext2D, angle:number, clock:number, active:number, chosen:string[]) {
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
  const start=pins[active];
  pins.forEach((end,i)=>{
    if(i===active || end.z<=0 || start.z<=0) return;
    const selected=chosen.includes(cities[i].name);
    const distance=Math.hypot(start.x-end.x,start.y-end.y);
    if(!selected && (i%6!==0 || distance<65)) return;
    const peak=Math.max(-525,Math.min(start.y,end.y)-distance*.35);
    ctx.strokeStyle=selected?"#ffca88":"#c4c7ff99";
    ctx.lineWidth=selected?3:1.7;
    ctx.beginPath();
    ctx.moveTo(start.x,start.y);
    ctx.quadraticCurveTo((start.x+end.x)/2,peak,end.x,end.y);
    ctx.stroke();
    const t=(clock/3300+i*.21)%1;
    ctx.fillStyle=selected?"#ffca88":"#fff";
    ctx.beginPath();
    ctx.arc(start.x+(end.x-start.x)*t,start.y*(1-t)**2+2*peak*t*(1-t)+end.y*t*t,5,0,Math.PI*2);
    ctx.fill();
  });
  pins.forEach(({x,y,z},i)=>{
    if(z<=0) return;
    const selected=chosen.includes(cities[i].name);
    ctx.fillStyle=selected?"#ffae64":"#e3e4ff";
    ctx.beginPath();
    ctx.arc(x,y,selected?10:5,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle="#252049";
    ctx.lineWidth=2;
    ctx.stroke();
  });
  if(start.z>0){
    ctx.font="600 34px Arial";
    ctx.textAlign="center";
    const name=cities[active].name;
    const w=ctx.measureText(name).width+44;
    const left=Math.max(-550,Math.min(550-w,start.x-w/2));
    const top=start.y-87;
    ctx.fillStyle="#090b20";
    ctx.beginPath();
    ctx.roundRect(left,top,w,60,15);
    ctx.fill();
    ctx.fillStyle="white";
    ctx.fillText(name,left+w/2,top+42);
  }
}

export default function Atlas(){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [region,setRegion]=useState(1);
  const [active,select]=useState(6);
  const [chosen,setChosen]=useState<string[]>([]);
  const [paused,pause]=useState(false);
  const angle=useRef(-.4);
  const clock=useRef(0);
  function toggle(name:string){
    select(cities.findIndex(city=>city.name===name));
    setChosen(items=>items.includes(name)?items.filter(item=>item!==name):[...items,name]);
  }
  useEffect(()=>{
    const el=canvas.current!;
    const context=el.getContext("2d");
    if(!context) return;
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0, previous=0, visible=false;
    let target=cities[active].lon*rad;
    let previousX:number|null=null;
    function drag(e:PointerEvent){
      if(previousX===null) return;
      target+=(previousX-e.clientX)*4/el.clientWidth;
      previousX=e.clientX;
      schedule();
    }
    function start(e:PointerEvent){
      previousX=e.clientX;
      el.setPointerCapture(e.pointerId);
    }
    function stop(){previousX=null}
    el.addEventListener("pointerdown",start);
    el.addEventListener("pointermove",drag);
    el.addEventListener("lostpointercapture",stop);
    function render(now:number){
      frame=0;
      if(!visible) return;
      const dt=Math.min(50,now-previous);
      previous=now;
      const moving=!paused&&!reduce.matches;
      if(moving) clock.current+=dt;
      const delta=target-angle.current;
      angle.current+=moving?Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt/210)):delta;
      paint(context!,angle.current,clock.current,active,chosen);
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
      el.removeEventListener("pointerdown",start);
      el.removeEventListener("pointermove",drag);
      el.removeEventListener("lostpointercapture",stop);
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change",schedule);
    };
  },[active,paused,chosen]);

  return <section className={s.world} id="global">
    <div className={s.inner}>
      <div className={s.map}>
        <canvas ref={canvas} width={1400} height={1400} aria-hidden="true"/>
        <button onClick={()=>pause(!paused)} aria-label={paused?"Play routes":"Pause routes"}>
          {paused?<Play/>:<Pause/>}
        </button>
      </div>
      <div className={s.plan}>
        <small>Global IT staffing</small>
        <h2>Deploy specialists across the globe</h2>
        <p>Where does your team need support? Pick project locations and we’ll plan the skills, working hours and staffing model with you.</p>
        <label>Region
          <select value={region} onChange={e=>{
            const index=Number(e.target.value);
            setRegion(index);
            select(cities.indexOf(regions[index].places[0]));
          }}>
            {regions.map(({name},i)=><option key={name} value={i}>{name}</option>)}
          </select>
        </label>
        <div className={s.options} key={region}>
          {regions[region].places.map(({name})=>
            <button key={name} aria-pressed={chosen.includes(name)} onClick={()=>toggle(name)}>{name}</button>)}
        </div>
        <div className={s.selection} aria-live="polite">
          {chosen.length?chosen.map(name=><button key={name} aria-label={"Remove "+name} onClick={()=>toggle(name)}>{name} ×</button>):"Choose across regions or tell us about another location."}
        </div>
        <a href={"/contact?form=talent"+(chosen.length?"&locations="+encodeURIComponent(chosen.join(", ")):"")}>Discuss staffing →</a>
      </div>
    </div>
  </section>;
}
