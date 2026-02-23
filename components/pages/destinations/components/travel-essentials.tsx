"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../../components/section-header";

const essentials = [
    {
        title: "About Saudi",
        image: "/explore.jpg",
        href: "#",
    },
    {
        title: "Safety Travel Tips",
        image: "/hisma.jpg",
        href: "#",
    },
];

export function TravelEssentials() {
    return (
        <section className="container mx-auto px-4 mt-16 md:mt-24" id="travel-essentials">
            <SectionHeader
                variant="dark"
                title="Travel Essentials"
                description="Everything you need to know before your trip"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                {essentials.map((item) => (
                    <Link
                        href={item.href}
                        key={item.title}
                        className="group relative h-[280px] md:h-[320px] rounded-3xl overflow-hidden"
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="absolute inset-0 flex items-center justify-between p-6 md:p-8 z-10">
                            <h3 className="text-2xl md:text-3xl font-bold text-white">{item.title}</h3>
                            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="flex justify-end mt-6">
                <Link href="#" className="text-white text-lg md:text-xl font-semibold hover:underline">
                    See More
                </Link>
            </div>
        </section>
    );
}
