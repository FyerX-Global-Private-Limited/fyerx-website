import { networkUser, profilePhoto } from "@/lib/network/store";

export async function GET(request: Request, {params}:{params:Promise<{id:string}>}) {
  const staff = new URL(request.url).searchParams.has("staff") && Boolean(await networkUser());
  const photo = profilePhoto((await params).id,staff);
  return new Response(photo ? new Uint8Array(photo) : null,{
    status:photo ? 200 : 404,
    headers:{"Cache-Control":"private, no-store","Content-Type":"image/webp","X-Robots-Tag":"noindex"}
  });
}