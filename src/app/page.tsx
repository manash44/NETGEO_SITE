import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureStory from "@/components/FeatureStory";
import SplitFeature from "@/components/SplitFeature";
import Gallery from "@/components/Gallery";
import contentData from "@/data/content.json";
import { PageContent } from "@/types";

const content = contentData as PageContent;

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen selection:bg-[#ffcc00] selection:text-black">
      <Navbar />
      
      <div id="home">
        <Hero content={content.hero} />
      </div>
      
      <div id="explore">
        <FeatureStory content={content.stories[0]} />
      </div>

      <div id="magazine">
        <SplitFeature content={content.stories[1]} />
      </div>
      
      <div id="maps">
        <Gallery />
      </div>
    </main>
  );
}
