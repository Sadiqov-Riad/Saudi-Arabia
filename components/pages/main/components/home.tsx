import Hero from "@/components/ui/hero";
import { CarouselSlider } from "./carousel";
import Destinations from "../../components/destinations";
import { HismaFeatured } from "./hisma-featured";
import { ExploreCTA } from "./explore-cta";

export default function HomePage() {
    return (
        <div className="bg-black">
            <Hero image="/explore.jpg" title="Explore Saudi Arabia" description="Saudi Arabia is rich in heritage and history. The country is home to hundreds of historically important sites." />
            <div className="container mx-auto mt-12 px-4">
                <CarouselSlider />
            </div>
            <Destinations />
            <div className="container mx-auto px-4 pb-16 md:pb-24">
                <HismaFeatured />
                <ExploreCTA />
            </div>
        </div>
    )
}