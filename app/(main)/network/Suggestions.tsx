"use client";

import {useEffect,useId,useRef,useState} from "react";
import {createPortal} from "react-dom";
import {ArrowUpRight,Search} from "lucide-react";
import {useRouter} from "next/navigation";
import {roles} from "@/lib/network/roles";
import styles from "./Suggestions.module.css";

const skills = [...new Set(roles.flatMap(role=>[...role.skills,...role.technologies]))];
const normalize=(value:string)=>value.toLowerCase().replace(/[\s./-]+/g,"");
type Props={
  form?:string;
  initial?:string;
  guides?:{slug:string;title:string}[];
  onQuery?:(value:string)=>void;
};

export function Suggestions({form,initial="",guides,onQuery}:Props){
  const [value,setValue]=useState(initial);
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(-1);
  const [position,setPosition]=useState({top:0,left:0,width:0});
  const input=useRef<HTMLInputElement>(null);
  const id=useId();
  const router=useRouter();
  const query=normalize(onQuery?initial:value);
  const options=(guides??roles).map(role=>({
    label:role.title,kind:guides?"Hiring guide":"Role",url:guides?"/hire/"+role.slug:"/network?role="+role.slug+"#directory"
  }));
  if(!guides) for(const skill of skills) options.push({
    label:skill,kind:"Skill",url:"/network?q="+encodeURIComponent(skill)+"#directory"
  });
  const matches=query?options.filter(item=>normalize(item.label).includes(query))
    .sort((a,b)=>normalize(a.label).indexOf(query)-normalize(b.label).indexOf(query)||a.label.length-b.label.length).slice(0,6):[];
  const visible=open&&matches.length>0;
  useEffect(()=>{
    if(!visible)return;
    function place(){
      const rect=input.current?.parentElement?.getBoundingClientRect();
      if(!rect)return;
      setPosition({left:rect.left,width:rect.width,top:rect.bottom+8});
    }
    if((input.current?.getBoundingClientRect().bottom??0)>window.innerHeight-180){
      input.current?.scrollIntoView({block:"center"});
    }
    place();
    window.addEventListener("resize",place);
    window.addEventListener("scroll",place,true);
    return ()=>{
      window.removeEventListener("resize",place);
      window.removeEventListener("scroll",place,true);
    };
  },[visible]);
  function select(index:number){
    const match=matches[index];
    if(!match)return;
    setOpen(false);
    router.push(match.url);
  }
  return <>
    <input ref={input} form={form} name={guides?undefined:"q"} maxLength={120}
      type="search" role="combobox" autoComplete="off" spellCheck={false}
      placeholder={guides?"Find a role":"Search roles or skills"}
      aria-label={guides?"Find a hiring guide":"Search skills or roles"}
      aria-autocomplete="list" aria-expanded={visible} aria-controls={visible?id:undefined}
      aria-activedescendant={visible&&active>=0?id+active:undefined}
      value={onQuery?initial:value}
      onChange={event=>{
        setValue(event.target.value);
        onQuery?.(event.target.value);
        setOpen(true);setActive(-1);
      }}
      onFocus={()=>{setOpen(true);setActive(-1)}}
      onBlur={()=>setOpen(false)}
      onKeyDown={event=>{
        if(event.nativeEvent.isComposing)return;
        if(event.key==="Escape"&&visible){event.preventDefault();setOpen(false);return}
        if(event.key==="Enter"&&visible&&active>=0){event.preventDefault();select(active);return}
        if(!matches.length||!["ArrowDown","ArrowUp"].includes(event.key))return;
        event.preventDefault();
        setOpen(true);
        const next=event.key==="ArrowDown"?(active+1)%matches.length:active<=0?matches.length-1:active-1;
        setActive(next);
        requestAnimationFrame(()=>document.getElementById(id+next)?.scrollIntoView({block:"nearest"}));
      }}/>
    {visible&&createPortal(<ul role="listbox" id={id} aria-label="Search suggestions" className={styles.list} style={position}>
      {matches.map(({label,kind,url},index)=><li key={url} id={id+index} role="option"
        aria-selected={active===index} onMouseDown={e=>e.preventDefault()}
        onClick={()=>select(index)} onMouseEnter={()=>setActive(index)}>
        <Search size={16}/><span>{label}</span><small>{kind}</small><ArrowUpRight size={16}/>
      </li>)}
    </ul>,document.body)}
  </>;
}
