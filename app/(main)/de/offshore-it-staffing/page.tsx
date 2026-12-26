import {Landing, metadataFor} from "../../offshore-staffing/Landing";

const path = "/de/offshore-it-staffing";
export const generateMetadata = () => metadataFor(path);
export default function Page(){
  return <Landing path={path}/>;
}
