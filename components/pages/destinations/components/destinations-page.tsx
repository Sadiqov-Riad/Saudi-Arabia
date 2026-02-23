"use client";

import Destinations from "../../components/destinations";
import { TravelEssentials } from "./travel-essentials";
import { WhatsAppCTA } from "./whatsapp-cta";
import { NeomBanner } from "./neom-banner";

export default function DestinationsPageContent() {
    return (
        <div className="pb-16 md:pb-24">
            <Destinations seeMoreHref="#travel-essentials" />
            <TravelEssentials />
            <WhatsAppCTA />
            <NeomBanner />
        </div>
    );
}
