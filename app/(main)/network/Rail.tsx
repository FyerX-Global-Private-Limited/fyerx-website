"use client";

import {useRef, useState, useEffect, type ReactNode} from "react";
import {ArrowLeft, ArrowRight} from "lucide-react";
import s from "./network.module.css";

export function Rail({title, children, wide=false, groups=[]}:{
  title:string; children:ReactNode[]; wide?:boolean; groups?:string[];
}) {
  const ref=useRef<HTMLDivElement>(null);
  const [filter,setFilter]=useState("All");
  const [edges,setEdges]=useState([true,false]);
  useEffect(()=>{
    const row=ref.current!;
    function update(){
      setEdges([row.scrollLeft<2,row.scrollWidth-row.clientWidth-row.scrollLeft<2]);
    }
    row.scrollLeft=0;
    const observer=new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll",update);
    return ()=>{observer.disconnect();row.removeEventListener("scroll",update)};
  },[filter]);
  function move(direction:number){
    const row=ref.current!;
    row.scrollBy({left:direction*(row.children[0].clientWidth+18),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  return <div className={s.rail}>
    <div className={s.line}><h2>{title}</h2>
      {!(edges[0]&&edges[1])&&<div className={s.arrows}>
        <button aria-label={"Previous "+title} disabled={edges[0]} onClick={()=>move(-1)}><ArrowLeft size={18}/></button>
        <button aria-label={"Next "+title} disabled={edges[1]} onClick={()=>move(1)}><ArrowRight size={18}/></button>
      </div>}
    </div>
    {!!groups.length&&<div className={s.tabs}>{["All",...new Set(groups)].map(label=>
      <button key={label} aria-pressed={label===filter} onClick={()=>setFilter(label)}>{label}</button>)}</div>}
    <div ref={ref} className={wide?s.wide:s.row}>
      {children.filter((_,index)=>filter==="All"||groups[index]===filter)}
    </div>
  </div>;
}

export function ResumeTool(){
  const prompts=["Target role","Tools you used","What you built","How you measured the result"];
  const [fields,setFields]=useState(["","","",""]);
  const draft=fields.map((value,i)=>prompts[i]+" - "+value).join("\n");
  return <details className={s.tool}>
    <summary>Build a r�sum� outline</summary>
    {prompts.map((prompt,i)=><label key={prompt}>{prompt}
      <input value={fields[i]} onChange={event=>setFields(fields.map((v,j)=>i===j?event.target.value:v))}/>
    </label>)}
    <a download="project-outline.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(draft)}>Download outline </a>
  </details>;
}
