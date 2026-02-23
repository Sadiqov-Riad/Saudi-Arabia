"use client";

import Image from "next/image";
import Link from "next/link";

export function NeomBanner() {
    return (
        <section className="container mx-auto px-4 mt-16 md:mt-24">
            <Link
                href="https://www.neom.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden"
            >
                <Image
                    src="/explore.jpg"
                    alt="NEOM"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-between p-6 md:p-12 z-10">
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white">
                        Made To Change NEOM
                    </h2>
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors shrink-0">
                        <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </div>
                </div>
            </Link>
        </section>
    );
}
