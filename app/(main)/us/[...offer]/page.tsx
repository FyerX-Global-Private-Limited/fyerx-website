import {offerings} from "@/data/offshore";
import {Landing, metadataFor} from "../../offshore-staffing/Landing";
import {notFound} from "next/navigation";
import {isUsOfferKey, usOffers, usPaths} from "@/data/us-offers";
import {UsOfferPage, usMetadata} from "../_components";

type Props = { params: Promise<{ offer: string[] }> };
const staffing = offerings.filter(p=>p.us || p.path===usPaths.staffing);
export const dynamicParams=false;

export function generateStaticParams(){
  const keys=new Set([...Object.keys(usOffers),...staffing.map(p=>p.path.slice(4))]);
  return [...keys].map(key=>({offer:key.split("/")}));
}

async function resolve({params}:Props){
  const key=(await params).offer.join("/");
  const page=staffing.find(p=>p.path==="/us/"+key);
  if(page) return {page};
  if(!isUsOfferKey(key)) notFound();
  return {key};
}

export async function generateMetadata(props:Props){
  const {page,key}=await resolve(props);
  if(page) return metadataFor(page.path);
  const selected=usOffers[key];
  return usMetadata(selected.path,selected.heading,selected.description);
}

export default async function Page(props:Props){
  const {page,key}=await resolve(props);
  if(page) return <Landing path={page.path}/>;
  return <UsOfferPage offerKey={key}/>;
}
