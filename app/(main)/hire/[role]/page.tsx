import {roleName} from "@/lib/hiring-titles";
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
  const title = `Hire ${roleName(role.title)} in India | FyerX`;
  return {
    title:{absolute:title}, description:role.brief,
    twitter:{title,description:role.brief},
    openGraph:{title,description:role.brief,images:["https://fyerx.com"+photo(role.slug)]},
    alternates:{canonical:"/hire/"+role.slug}, robots:{index:!await isNetworkPreview()}
  };
}

export default async function Hire({params}:Props){
  return <HiringGuide slug={(await params).role}/>;
}
