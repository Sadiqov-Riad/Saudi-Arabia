"use client";

const WHATSAPP_LINK = "https://wa.me/966500000000";

export function WhatsAppCTA() {
    return (
        <section className="container mx-auto px-4 mt-16 md:mt-24">
            <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full py-5 px-6 md:py-6 md:px-8 rounded-2xl bg-[#25D366] hover:bg-[#20BD5A] transition-colors"
            >
                <span className="text-white text-lg md:text-xl font-semibold">
                    Contact us on Whatsapp
                </span>
                <span className="px-6 py-2 rounded-full bg-white text-[#25D366] font-semibold border-2 border-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors shrink-0">
                    Start Chat
                </span>
            </a>
        </section>
    );
}
