'use client';
import DestinationCard from "@/components/ui/destination-card";
import SectionHeader from "./section-header";
import { useMobile } from "@/hooks/use-mobile";
import { useTablet } from "@/hooks/use-tablet";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Destination } from "@/types/destination.type";



interface DestinationsProps {
    seeMoreHref?: string;
}

export default function Destinations({ seeMoreHref = "/destinations" }: DestinationsProps) {
    const [destinations, setDestinations] = useState<Destination[]>([]);

    useEffect(() => {
        const fetchDestinations = async () => {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destinations`);
            if (!response.ok) {
                return;
            }
            const data: Destination[] = await response.json();
            setDestinations(data);
        }
        fetchDestinations();
    }, [])

    const isMobile = useMobile();
    const isTablet = useTablet();

    if (isMobile || isTablet) {
        return (
            <section className="mt-12 container mx-auto px-4">
                <SectionHeader variant="dark"
                    title="Best Destinations"
                    description="Explore the enchanting landscapes of Saudi Arabia, from the breathtaking deserts to the stunning coastal shores."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
                    {destinations.map((destination) => (
                        <Link href={destination.href} key={destination.id}>
                            <DestinationCard
                                {...destination}
                                height={420}
                            />
                        </Link>
                    ))}
                </div>
                <div className="flex justify-end mt-6">
                    <Link href={seeMoreHref} className="text-white text-lg md:text-xl font-semibold hover:underline">
                        See More
                    </Link>
                </div>
            </section>
        )
    }


    return (
        <section className="mt-12 container mx-auto px-4">
            <SectionHeader variant="dark"
                title="Best Destinations"
                description="Explore the enchanting landscapes of Saudi Arabia, from the breathtaking deserts to the stunning coastal shores."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
                {
                    destinations.map((destination, index) => (
                        <Link href={destination.href} key={destination.id}>
                            <DestinationCard
                                {...destination}
                                height={index % 2 === 0 ? 672 : 420}
                            />
                        </Link>
                    ))
                }
            </div>
            <div className="flex justify-end mt-6">
                <Link href={seeMoreHref} className="text-white text-lg md:text-xl font-semibold hover:underline">
                    See More
                </Link>
            </div>
        </section>
    )
}
