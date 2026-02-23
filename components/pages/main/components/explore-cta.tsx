import Image from "next/image";
import Link from "next/link";

export function ExploreCTA() {
    return (
        <section className="relative w-full min-h-[400px] md:min-h-[500px] mt-16 overflow-hidden rounded-3xl container mx-auto px-4 ">
            <Image
                src="/explore.jpg"
                alt="Explore Saudi Arabia"
                fill
                className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 lg:px-16 z-10">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                    Explore Saudi Arabia
                </h2>
                <Link
                    href="/destinations"
                    className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white text-black hover:bg-white/90 transition-colors shrink-0"
                    aria-label="Explore destinations"
                >
                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
