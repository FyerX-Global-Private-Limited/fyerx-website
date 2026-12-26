import { FeaturedTalent } from "./(main)/network/Cards";
import type { Metadata } from "next";
import MainHeader from "@/components/layout/main/Header";
import MainFooter from "@/components/layout/main/Footer";
import Hero from "@/components/sections/main/Hero";
import WhoWeAre from "@/components/sections/main/WhoWeAre";
import Capabilities from "@/components/sections/main/Capabilities";
import MainCapabilityAreas from "@/components/sections/main/MainCapabilityAreas";
import HowWeWork from "@/components/sections/main/HowWeWork";
import TrackRecord from "@/components/sections/main/TrackRecord";
import Leadership from "@/components/sections/main/Leadership";
import LatestBlogs from "@/components/sections/LatestBlogs";
import TestimonialsCTA from "@/components/sections/main/TestimonialsCTA";
import AiHiring from "@/components/sections/main/aihiring";
import SecurityControl from "@/components/sections/main/securitycontrol";
import Trust from "@/components/sections/main/trust";
import { metadataForPath } from "@/lib/seo";

const homepageMetadata = metadataForPath("/");

export const metadata: Metadata = {
  ...homepageMetadata,
  verification: {
    ...homepageMetadata.verification,
    other: {
      ...homepageMetadata.verification?.other,
      "msvalidate.01": "355E214250583797E5A4AF248FB4698B",
    },
  },
};

export default function Home() {
  return (
    <>
      <MainHeader />
      <main className="home-main home-main--home flex-1">
        <Hero />
        <WhoWeAre />
        <HowWeWork />
        <Capabilities />
        <MainCapabilityAreas />
        <TrackRecord />
        <AiHiring />
        <FeaturedTalent />
        <Leadership />
        {/* <Trust /> */}
        <SecurityControl />
        <div className="home-article-feeds min-w-0">
          <LatestBlogs />
          <LatestBlogs featured />
        </div>
        <TestimonialsCTA />
      </main>
      <MainFooter />
    </>
  );
}
