import Hero from "@/components/ui/hero";
import GalleryContent from "@/components/pages/gallery/components/gallery-content";

export default function Gallery() {
    return (
        <div className="bg-black">
            <Hero
                image="/about-us.jpg"
                title="About Us"
                description="Discover the country's hidden gems and breathtaking landscapes"
            />
            <GalleryContent />
        </div>
    )
}