"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, MoveHorizontal } from "lucide-react";
import land from "./land.json";
import s from "./Atlas.module.css";

const journeys = [
  { city: "London", lat: 51.5, lon: -0.12, accent: "#c5acff",
    title: "Enterprise AI", end: "& IT services", action: "Explore our services", href: "#services",
    copy: "Our engineers in Bengaluru build AI applications, implement ServiceNow and connect SAP with Salesforce. Work with us on a project or bring a specialist into your team." },
  { city: "New York", lat: 40.7, lon: -74, accent: "#ffab82",
    title: "Offshore teams", end: "in India", action: "Compare hiring options", href: "#consulting",
    copy: "Tell us which platforms you use and when your teams need to overlap. We’ll check project experience, availability and working hours before you interview." },
  { city: "Singapore", lat: 1.35, lon: 103.8, accent: "#81ebd5",
    title: "Connected", end: "operations", action: "Explore the shipment workflow", href: "#industry",
    copy: "A container misses its sailing. Which customers need a call? We connect shipping updates with open orders so dispatchers can see which deliveries are at risk." }
];

const rad = Math.PI / 180;
// Latitude scanlines from Natural Earth 1:110m land (public domain).
const dots = land.flatMap(([lat, ...spans]) => {
  const points = [];
  const radius = Math.cos(lat * rad);
  for (let i = 0; i < spans.length; i += 2) {
    for (let lon = spans[i]; lon < spans[i+1]; lon += 1 / radius) {
      points.push({ x: radius * Math.sin(lon * rad), y: Math.sin(lat * rad), z: radius * Math.cos(lon * rad) });
    }
  }
  return points;
});

function Globe({ route }: { route: typeof journeys[number] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(86);
  const [paused, setPaused] = useState(false);
  const drag = useRef<number | null>(null);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const target = (77.6 + route.lon) / 2;
    const tilt = (route.lat + 13) / 2 * rad;
    let time = 0;
    let frame = 0;
    let visible = false;
    let last = 0;
    let moving = true;

    function draw(c: CanvasRenderingContext2D) {
      const scale = el.width / 720;
      c.setTransform(scale,0,0,scale,360*scale,360*scale);
      c.clearRect(-360,-360,720,720);
      const angle = rotation.current * rad;
      const sin = Math.sin(angle), cos = Math.cos(angle);
      const up = Math.sin(tilt), front = Math.cos(tilt);
      const radius = 284;
      const sea = c.createRadialGradient(86,105,60,0,0,radius);
      sea.addColorStop(0,"#10102a");
      sea.addColorStop(.75,"#252160");
      sea.addColorStop(.965,"#4938ad");
      sea.addColorStop(1,route.accent);
      c.fillStyle = sea;
      c.beginPath();
      c.arc(0,0,radius,0,2*Math.PI);
      c.fill();
      const ink = c.createLinearGradient(-180,-220,160,240);
      ink.addColorStop(0,"#fff6ff");
      ink.addColorStop(.54,route.accent);
      ink.addColorStop(1,"#6f69d2");
      c.fillStyle = ink;
      c.beginPath();
      for (const p of dots) {
        const depth = p.z*cos + p.x*sin;
        const z = depth*front + p.y*up;
        if (z < 0) continue;
        const x = radius*(p.x*cos-p.z*sin);
        const y = radius*(depth*up-p.y*front);
        const size = .44 + z*1.28;
        c.moveTo(x+size,y);
        c.arc(x,y,size,0,Math.PI*2);
      }
      c.fill();

      function project(lat:number, lon:number) {
        const delta = lon*rad-angle;
        const depth = Math.cos(lat*rad)*Math.cos(delta);
        const y = Math.sin(lat*rad);
        return { x:radius*Math.cos(lat*rad)*Math.sin(delta), y:radius*(depth*up-y*front), visible:depth*front+y*up>0 };
      }
      const a = project(12.97,77.6);
      const b = project(route.lat,route.lon);
      if (a.visible && b.visible) {
        const cx = (a.x+b.x)/2, cy = Math.min(a.y,b.y)-145;
        c.beginPath();
        c.moveTo(a.x,a.y);
        c.quadraticCurveTo(cx,cy,b.x,b.y);
        c.strokeStyle = "#fff";
        c.lineWidth = 2;
        c.stroke();
        const t = (time/3000+.35)%1;
        c.fillStyle = "#ffac6c";
        c.shadowColor = "#ff8050";
        c.shadowBlur = 13;
        c.beginPath();
        c.arc(a.x+(b.x-a.x)*t, a.y*(1-t)**2+2*cy*t*(1-t)+b.y*t*t,7,0,Math.PI*2);
        c.fill();
        c.shadowBlur = 0;
      }
      for (const [point, label, offset] of [[a,"Bengaluru",40],[b,route.city,-40]] as const) {
        if (!point.visible) continue;
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(point.x,point.y,10,0,Math.PI*2);
        c.fill();
        c.fillStyle = "#a3004a";
        c.beginPath();
        c.arc(point.x,point.y,6,0,Math.PI*2);
        c.fill();
        const x = Math.min(275,Math.max(-275,point.x));
        c.font = "600 21px Arial";
        c.textAlign = "center";
        const width = c.measureText(label).width+34;
        c.fillStyle = "#111125";
        c.beginPath();
        c.roundRect(x-width/2,point.y+offset-21,width,42,21);
        c.fill();
        c.fillStyle = "#fff";
        c.fillText(label,x,point.y+offset+7);
      }
    }

    function tick(now:number) {
      frame = 0;
      if (!visible) return;
      const dt = Math.min(60, now-last);
      if (dt >= 32 || paused || motion.matches) {
        last = now;
        if (moving && drag.current === null) {
          time += dt;
          const diff = target + Math.sin(time/3300)*7 - rotation.current;
          rotation.current += paused || motion.matches ? target-rotation.current : diff*.105;
        }
        draw(ctx!);
      }
      if (moving && !paused && !motion.matches) requestDraw();
    }
    function requestDraw() {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    }
    function move(e:PointerEvent) {
      if (drag.current === null) return;
      rotation.current -= (e.clientX-drag.current)*150/el.clientWidth;
      drag.current = e.clientX;
      moving = false;
      requestDraw();
    }
    function start(e:PointerEvent) {
      el.setPointerCapture(e.pointerId);
      drag.current = e.clientX;
    }
    function end() {
      drag.current = null;
      moving = true;
      requestDraw();
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      requestDraw();
    });
    observer.observe(el);
    el.addEventListener("pointerdown",start);
    el.addEventListener("pointermove",move);
    el.addEventListener("lostpointercapture",end);
    motion.addEventListener("change",requestDraw);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener("pointerdown",start);
      el.removeEventListener("pointermove",move);
      el.removeEventListener("lostpointercapture",end);
      motion.removeEventListener("change",requestDraw);
    };
  },[route,paused]);

  return <div className={s.map}>
    <canvas ref={canvas} width={1080} height={1080} aria-label={"Bengaluru to "+route.city} role="img" />
    <div className={s.caption}><MoveHorizontal/> Drag to rotate
      <button type="button" aria-label={paused?"Play globe":"Pause globe"} onClick={()=>setPaused(!paused)}>
        {paused?<Play/>:<Pause/>}
      </button>
    </div>
  </div>;
}

export default function Atlas({ showLogistics }: { showLogistics: () => void }) {
  const [index,setIndex] = useState(0);
  const route = journeys[index];
  return <section className={s.atlas} aria-label="FyerX global services">
    <div className={s.layout}>
      <div className={s.content}>
        <div className={s.eyebrow}>FyerX Global</div>
        <div aria-live="polite">
          <div key={route.city} className={s.intro}>
            <h1>{route.title}<br/><em style={{color:route.accent}}>{route.end}</em></h1>
            <p>{route.copy}</p>
            <a href={route.href} onClick={index===2?showLogistics:undefined}>{route.action}<ArrowRight/></a>
          </div>
        </div>
      </div>
      <Globe route={route}/>
      <div className={s.routes}>
        {["Enterprise AI","IT staffing","Digital operations"].map((name,i)=>
          <button type="button" key={name} onClick={()=>setIndex(i)} aria-pressed={i===index}
            style={{borderColor:i===index?route.accent:undefined}}>
            {name}
          </button>)}
      </div>
    </div>
  </section>;
}
