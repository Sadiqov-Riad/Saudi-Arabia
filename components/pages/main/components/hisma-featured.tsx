import Image from "next/image";
import Link from "next/link";

export function HismaFeatured() {
    return (
        <section className="relative w-full min-h-[600px] md:min-h-[700px] mt-16 overflow-hidden rounded-3xl container mx-auto px-4">
            <Image
                src="/hisma.jpg"
                alt="Hisma Desert"
                fill
                className="object-cover"
                priority
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 container mx-auto flex flex-col justify-end pb-12 md:pb-16 px-6 md:px-12 z-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 max-w-4xl">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl text-white">
                            <span className="font-serif italic">Hisma</span>{" "}
                            <span className="font-bold">Desert</span>
                        </h2>
                        <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed">
                            The Hisma Desert in Saudi Arabia is a realm of ethereal beauty that captivates the senses. 
                            Its vast expanse of golden sand dunes, sculpted by the winds of time, creates a mesmerizing 
                            landscape that stretches as far as the eye can see. As the sun sets, painting the sky with vivid hues.
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Image
                            src="/abdul.png"
                            alt="Wassam Al Muki"
                            width={48}
                            height={48}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white"
                        />
                        <div className="flex flex-col">
                            <span className="text-white font-bold text-base">Wassam Al Muki</span>
                            <span className="text-white/80 text-base">Traveler</span>
                        </div>
                    </div>
                </div>
                <Link
                    href="/destinations/hisma-desert"
                    className="inline-flex items-center gap-2 text-white font-medium mt-6 hover:underline"
                >
                    Learn more
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
