import {Landing, metadataFor} from "../Landing";

type Props = {params: Promise<{slug?:string[]}>};

async function pathFor({params}: Props){
  const {slug=[]}=await params;
  return ["/offshore-staffing",...slug].join("/");
}

export async function generateMetadata(props:Props){
  return metadataFor(await pathFor(props));
}

export default async function Page(props:Props){
  return <Landing path={await pathFor(props)}/>;
}
