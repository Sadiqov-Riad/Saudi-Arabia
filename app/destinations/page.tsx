import Hero from "@/components/ui/hero";
import { Metadata } from "next";
import DestinationsPageContent from "@/components/pages/destinations/components/destinations-page";

export const metadata: Metadata = {
    title: "Destinations",
    description: "Discover the country's hidden gems and breathtaking landscapes",
};

export default function DestinationsPage() {
    return (
        <div className="bg-black">
            <Hero
                image="/destinations.png"
                title="Destinations"
                description="Saudi Arabia is rich in heritage and history. The country is home to hundreds of historically important sites."
            />
            <DestinationsPageContent />
        </div>
    )
}
