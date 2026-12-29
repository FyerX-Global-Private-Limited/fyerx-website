"use client";

import {Children, useEffect, useRef, useState, type ReactNode} from "react";
import {ArrowLeft, ArrowRight, Pause, Play} from "lucide-react";
import m from "./Spotlight.module.css";

export function Spotlight({label,children}:{label:string;children:ReactNode}) {
  const slides = Children.toArray(children);
  const [index,setIndex] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [visible,setVisible] = useState(false);
  const [hover,setHover] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const count = slides.length;
  const running = playing && visible && !hover && count > 1;
  useEffect(()=>{
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = ()=>setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change",sync);
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    if (host.current) observer.observe(host.current);
    return ()=>{observer.disconnect();motion.removeEventListener("change",sync);};
  },[]);
  useEffect(()=>{
    if (!running) return;
    const timer = setTimeout(()=>setIndex(i=>(i+1)%count),8000);
    return ()=>clearTimeout(timer);
  },[running,index,count]);
  function step(delta:number) {
    setPlaying(false);
    setIndex(i=>(i+delta+count)%count);
  }
  return <div className={m.show} ref={host} aria-label={label} role="group"
    onPointerEnter={event=>setHover(event.pointerType==="mouse")} onPointerLeave={()=>setHover(false)}>
    <div className={m.bar}>
      <b>{label}</b>
      {count>1 && <>
        <span>{index+1} / {count}</span>
        <button type="button" onClick={()=>step(-1)} aria-label={"Previous "+label}><ArrowLeft/></button>
        <button type="button" onClick={()=>{setPlaying(!playing);setHover(false);}} aria-label={(playing?"Pause ":"Play ")+label}>
          {playing?<Pause/>:<Play/>}
        </button>
        <button type="button" onClick={()=>step(1)} aria-label={"Next "+label}><ArrowRight/></button>
      </>}
    </div>
    <div className={m.track} key={index+"progress"}>{running&&<i/>}</div>
    <div className={m.pages} aria-live={playing?"off":"polite"} onFocus={()=>setPlaying(false)}>
      {slides.map((slide,i)=><div key={i} className={m.page} aria-hidden={i!==index}>{slide}</div>)}
    </div>
  </div>;
}
