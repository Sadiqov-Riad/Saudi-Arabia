import Link from "next/link";

const footerLinks = {
    about: [
        { label: "About us", href: "/members" },
        { label: "Features", href: "#" },
        { label: "News & Blogs", href: "#" },
    ],
    contact: [
        { label: "Instagram", href: "#" },
        { label: "Twitter", href: "#" },
        { label: "Facebook", href: "#" },
    ],
    support: [
        { label: "FAQs", href: "#" },
        { label: "Support Centre", href: "#" },
        { label: "Feedback", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-black py-12 md:py-16 mt-0">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <Link href="/" className="flex flex-col shrink-0">
                    <span className="text-2xl md:text-3xl font-serif italic text-white">Saudi</span>
                    <span className="text-base md:text-lg text-white/80">Welcome to Arabia</span>
                </Link>
                <div className="flex gap-12 md:gap-16">
                    <div>
                        <h4 className="text-white font-semibold mb-3 text-lg">About</h4>
                        <ul className="flex flex-col gap-2">
                            {footerLinks.about.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-white/80 hover:text-white text-base">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-3 text-lg">Contact</h4>
                        <ul className="flex flex-col gap-2">
                            {footerLinks.contact.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-white/80 hover:text-white text-base">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-3 text-lg">Support</h4>
                        <ul className="flex flex-col gap-2">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-white/80 hover:text-white text-base">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
