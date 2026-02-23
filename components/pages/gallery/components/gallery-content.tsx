"use client";

import Image from "next/image";
import Link from "next/link";
import { WhatsAppCTA } from "../../destinations/components/whatsapp-cta";

export default function GalleryContent() {
    return (
        <div className="bg-black pb-16 md:pb-24">
            {/* Saudi, a kingdom that inspires */}
            <section className="container mx-auto px-4 mt-16 md:mt-24 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                    Saudi, a kingdom that inspires
                </h2>
                <p className="text-white/80 text-xl md:text-2xl max-w-2xl mx-auto">
                    A uniquely Saudi experience awaits in Arabia
                </p>
            </section>

            {/* Traditions of Saudi Arabia */}
            <section className="container mx-auto px-4 mt-16 md:mt-24">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Traditions of Saudi Arabia</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="relative h-[300px] md:h-[380px] rounded-3xl overflow-hidden">
                        <Image src="/explore.jpg" alt="Traditional Saudi attire" fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>
                    <div className="relative p-6 rounded-3xl">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Language</h3>
                        <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-6">
                            Arabic is the official language and primary language for transactions, while English serves as an informal second language. Road signs are bilingual throughout the country.
                        </p>
                        <Link href="#" className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-white/50 hover:bg-white/10 transition-colors">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Culture */}
            <section className="container mx-auto px-4 mt-16 md:mt-24">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Culture</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="relative p-6 rounded-3xl order-2 md:order-1">
                        <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-6">
                            Saudi Arabia has a rich heritage as a historic trade hub and the birthplace of Islam. The kingdom has undergone a remarkable cultural transformation to fit the contemporary world while preserving its unique identity.
                        </p>
                        <Link href="#" className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-white/50 hover:bg-white/10 transition-colors">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                    <div className="relative h-[300px] md:h-[380px] rounded-3xl overflow-hidden order-1 md:order-2">
                        <Image src="/hisma.jpg" alt="Desert landscape" fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>
                </div>
            </section>

            {/* Currency & Payments */}
            <section className="container mx-auto px-4 mt-16 md:mt-24">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Currency & Payments</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 md:p-8 rounded-3xl">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Currency Exchange</h3>
                        <p className="text-white/80 text-lg md:text-xl leading-relaxed">
                            Sending or receiving money in Saudi Arabia is straightforward. Options include online transfers, bank services, and regulated exchange bureaus. All financial services are overseen by the Saudi Arabian Monetary Authority.
                        </p>
                    </div>
                    <div className="p-6 md:p-8 rounded-3xl">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Send and receive money</h3>
                        <p className="text-white/80 text-lg md:text-xl leading-relaxed">
                            Banks throughout Saudi Arabia offer currency exchange services. Exchange bureaus are conveniently located at airports, shopping centers, and major commercial areas.
                        </p>
                    </div>
                </div>
            </section>

            {/* WhatsApp CTA */}
            <div className="mt-16 md:mt-24">
                <WhatsAppCTA />
            </div>

            {/* Rules of Behaviour KSA */}
            <section className="container mx-auto px-4 mt-16 md:mt-24">
                <Link
                    href="#"
                    className="group relative block w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden"
                >
                    <Image
                        src="/explore.jpg"
                        alt="Rules of Behaviour KSA"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 flex items-center justify-between p-6 md:p-12 z-10">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white">
                            Rules of Behaviour KSA
                        </h2>
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors shrink-0">
                            <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    </div>
                </Link>
            </section>
        </div>
    );
}
