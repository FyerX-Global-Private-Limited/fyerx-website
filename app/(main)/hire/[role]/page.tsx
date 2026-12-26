import {HiringGuide} from "../HiringGuide";
import {notFound} from "next/navigation";
import {findRole} from "@/lib/network/roles";
import {isNetworkPreview} from "@/lib/network/preview";
import {photo} from "../HiringGuide";

export const dynamic = "force-dynamic";
type Props = {params:Promise<{role:string}>};
export async function generateMetadata({params}:Props) {
  const role = findRole((await params).role);
  if (!role) notFound();
  return {
    title:"Hire "+role.title+" in India | FyerX Talent", description:role.brief,
    openGraph:{title:"Hire "+role.title+" in India | FyerX",description:role.brief,images:["https://fyerx.com"+photo(role.slug)]},
    alternates:{canonical:"/hire/"+role.slug}, robots:{index:!await isNetworkPreview()}
  };
}

export default async function Hire({params}:Props){
  return <HiringGuide slug={(await params).role}/>;
}
