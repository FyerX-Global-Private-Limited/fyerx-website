import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { directory, profileLabel, type Profile } from "@/lib/network/store";
import { Shortlist } from "./Shortlist";
import s from "./network.module.css";

function Portrait({profile}:{profile:Profile}) {
  if (profile.id.startsWith("demo-")) {
    const index = Number(profile.id.slice(5));
    const sheet = ["portraits","profilesB","profilesC"][Math.floor(index/20)];
    return <span aria-hidden="true" style={{
      backgroundImage:"url(/network/"+sheet+".webp)",backgroundSize:"500% auto",
      backgroundPosition:(index%5)*25+"% "+(index<20 ? 3.125+Math.floor(index/5)*31.25 : Math.floor(index%20/5)*100/3)+"%"
    }}/>;
  }
  if (profile.hasPhoto) return <Image unoptimized src={"/network/photo/"+profile.id} alt="" width={64} height={64} loading="lazy"/>;
  return <span>{profile.name.split(" ").map(n=>n[0]).join("")}</span>;
}

export function Cards({profiles}:{profiles:Profile[]}) {
  if (!profiles.length) return <div className={s.empty}>
    <h3>No matching profiles on display</h3>
    <p>Tell us which skills you need and when the project starts. Our recruiters can check availability beyond the public directory.</p>
    <Link prefetch={false} href="/contact?form=talent">Request a search <ArrowUpRight size={16}/></Link>
  </div>;
  return <div className={s.grid}>
    {profiles.map(p=><article key={p.id}>
      <div className={s.person}>
        <Portrait profile={p}/>
        <div><h3>{p.name}</h3>{profileLabel(p)}</div>
      </div>
      <div className={s.meta}><span><MapPin size={15}/>{p.city}</span><span><Clock3 size={15}/>{p.years} yrs</span></div>
      <p>{p.project}</p>
      <div className={s.tags}>{p.skills.split(",").map((skill,i)=><span key={i}>{skill.trim()}</span>)}</div>
      <div className={s.line}><small>{p.availability}</small>
        <Shortlist item={{id:p.id,label:p.name+" · "+profileLabel(p)}}/>
      </div>
    </article>)}
  </div>;
}

export function FeaturedTalent() {
  const {profiles} = directory({},true,3);
  if (!profiles.length) return null;
  return <section className={s.network}><div className={s.wrap}>
    <div className={s.line}><h2>Meet the FyerX talent network</h2><Link prefetch={false} href="/network">Explore all profiles ↗</Link></div>
    <Cards profiles={profiles}/>
  </div></section>;
}