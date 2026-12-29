import { BrandLogo } from "@/components/ui/BrandLogo";
import {findRole} from "@/lib/network/roles";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { directory, profileLabel, type Profile } from "@/lib/network/store";
import { listings } from "@/lib/network/preview";
import { Shortlist } from "./Shortlist";
import s from "./network.module.css";

export function Portrait({profile}:{profile:Profile}) {
  if (profile.id.startsWith("demo-")) {
    const index = Number(profile.id.slice(5));
    // The last two rows on the demo sheet are shorter than the first four.
    const rowCenters=[2,24,46,66,84.5,100];
    if(index>=60) return <span aria-hidden="true" style={{
      backgroundImage:"url(/network/wall.webp)",backgroundSize:"1000% auto",
      backgroundPosition:(index%10)*100/9+"% "+rowCenters[Math.floor((index-60)/10)]+"%"
    }}/>;
    const sheet = ["portraits","profilesB","profilesC"][Math.floor(index/20)];
    return <span aria-hidden="true" style={{
      backgroundImage:"url(/network/"+sheet+".webp)",backgroundSize:"500% auto",
      backgroundPosition:(index%5)*25+"% "+(index<20 ? 3.125+Math.floor(index/5)*31.25 : Math.floor(index%20/5)*100/3)+"%"
    }}/>;
  }
  if (profile.hasPhoto) return <Image unoptimized src={"/network/photo/"+profile.id} alt="" width={64} height={64} loading="lazy"/>;
  return <span>{profile.name.split(" ").map(n=>n[0]).join("")}</span>;
}

export function Cards({profiles,compact=false}:{profiles:Profile[];compact?:boolean}) {
  if (!profiles.length) return <div className={s.empty}>
    <h3>No matching profiles on display</h3>
    <p>Tell us which skills you need and when the project starts. Our recruiters can check availability beyond the public directory.</p>
    <Link prefetch={false} href="/contact?form=talent">Request a search <ArrowUpRight size={16}/></Link>
  </div>;
  return <div className={s.grid}>
    {profiles.map(p=><article key={p.id} id={"profile-"+p.id}>
      <div className={s.person}>
        <Portrait profile={p}/>
        <div><h3>{p.name}</h3>{profileLabel(p)}</div>
      </div>
      <div className={s.meta}><span><MapPin size={15}/>{p.city}</span><span><Clock3 size={15}/>{p.years} yrs</span></div>
      {compact && <strong className={s.work}>Project highlight</strong>}
      <p>{p.project}</p>
      <div className={s.tags}>{(compact?[...new Set(p.skills.split(",").map(skill=>skill.trim()))].slice(0,3):p.skills.split(",")).map((skill,i)=><span key={i}><BrandLogo label={skill.trim()} size={15} gap={4}/>{skill.trim()}</span>)}</div>
      <details className={s.more}>
        <summary>View profile</summary>
        {compact && <p>{[...new Set(p.skills.split(",").map(skill=>skill.trim()))].join(" · ")}</p>}
        <strong>{p.name} · {profileLabel(p)}</strong>
        <p>{p.years} years of experience · {p.city} · {p.availability}</p>
        <b>Suggested interview question</b>
        <p>{findRole(p.role)?.question}</p>
        <Link prefetch={false} href={"/hire/"+p.role}>View hiring guide ↗</Link>
      </details>
      <div className={s.line}>{p.id.startsWith("demo-") ? <Link href="/contact?form=talent"><small>Find similar talent ↗</small></Link> : <small>{p.availability}</small>}
        <Shortlist item={{id:p.id,label:p.name+" · "+profileLabel(p)}}/>
      </div>
    </article>)}
  </div>;
}

export async function FeaturedTalent() {
  const featured = directory({},true,3);
  if (!featured.total && directory({},false,1).total) return null;
  const profiles = featured.total ? featured.profiles : (await listings({},3)).profiles;
  if (!profiles.length) return null;
  return <section className={s.network}><div className={s.wrap}>
    <div className={s.line}><h2>{featured.total ? "Meet the FyerX talent network" : "Profile examples"}</h2><Link prefetch={false} href="/network">Explore all profiles ↗</Link></div>
    <Cards profiles={profiles}/>
  </div></section>;
}
