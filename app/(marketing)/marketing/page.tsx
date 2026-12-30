import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import { Actions, Closing, Directory, divisionMetadata } from "@/components/sections/division/Shared";
import s from "@/components/sections/division/division.module.css";
import { MARKETING_CASE_STUDIES as studies } from "@/data/marketing-case-studies";
import { TRUSTBAR_LOGOS } from "@/lib/trustbar-logos";
import { Pipeline, Audience } from "@/components/sections/division/Marketing";

import { CampaignDesk, Channels, Work, CreativeTest } from "@/components/sections/division/Showroom";
import {Operations, Strategy} from "@/components/sections/division/Studio";

export const generateMetadata = () => divisionMetadata("marketing");

const questions = [
  { q: "Can we start with an audit of current campaigns?", a: "Yes. We look at spend by channel, landing pages, tracking and recent leads with sales feedback. The first recommendation identifies what to keep, what to pause and what to test next." },
  { q: "What does your Bangalore team handle in-house?", a: "We plan positioning, design web experiences, produce campaign assets and manage search and paid media. If you have an internal creative team, we can take responsibility for distribution and measurement." },
  { q: "How do you measure B2B lead quality?", a: "Agree on a qualified account with sales before launch. Connect each enquiry to its campaign and follow its progress through meetings, opportunities and closed business. Review rejection reasons alongside acquisition cost." },
  { q: "Can you support a product launch across cities?", a: "Yes. We adapt the offer and landing page for each market, set up local search coverage and compare qualified demand by city before moving budget." },
  { q: "Where does AI fit in creative work?", a: "AI can group search terms, suggest content topics and draft variants from an approved brief. Editors review claims, product details and brand voice before publication." },
  { q: "What should we bring to a first meeting?", a: "Share your product, target customer, launch date and a recent example of a good enquiry. Existing reports help us identify where performance starts to fall away." },
];

export default function MarketingPage() {
  return <div className={s.division + " " + s.marketing}>
    <section className={s.poster}>
      <Channels />
      <h1>Make your brand <em>the one buyers remember.</em></h1>
      <p>FyerX is a digital marketing agency in Bangalore. We bring brand strategy, search, creative production and paid media together around the customers you want to win.</p>
      <Actions primary="Discuss a campaign" secondary="See our work" href="#work" />
      <div className={s.fan}>
        {[1,0,2].map(i => {
          const work = studies[i];
          return <Link href={"/marketing/case-studies/" + work.slug} key={work.slug} aria-label={"View " + work.clientName + " campaign"}>
            <Image priority src={work.imageSrc!} width={820} height={520} alt={work.clientName} />
            <span>{work.clientName} <ArrowUpRight /></span>
          </Link>;
        })}
      </div>
    </section>
    <div className={s.marquee}>
      {[0,1].map(copy => <div key={copy} aria-hidden={!!copy}>
        {TRUSTBAR_LOGOS.filter(logo => logo.img).map(logo => <Image unoptimized src={logo.img!} alt={logo.name} width={144} height={55} key={logo.name} />)}
      </div>)}
    </div>
    <CampaignDesk />
    <Audience />
    <CreativeTest />
    <Work />
    <Strategy />
    <Pipeline />
    <Operations />
    <Directory division="marketing" title="Digital marketing services" />
    <Closing division="marketing" questions={questions} heading="Planning your campaign" brief="What do you want your next customer to do?">
      <p>Tell us about the market, the product and what a successful campaign would change for your sales team.</p>
    </Closing>
  </div>;
}
