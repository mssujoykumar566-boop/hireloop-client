import Banner from "@/components/Banner";
import FeaturedJobs from "@/components/FeaturedJobs";
import Features from "@/components/Features";
import GlobeStats from "@/components/GlobeStats";
import Pricing from "@/components/Pricing";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
       <Banner/>
      <GlobeStats/>
      <FeaturedJobs/>
      <Features/>
      <Pricing/>
    </div>
  );
}
