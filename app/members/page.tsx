import MembersPage from "@/components/pages/members/components/members";
import Hero from "@/components/ui/hero";

export default function Members() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
            <Hero
                image="/about-us.jpg"
                title="Our Members"
                description="Explore profiles of GitHub users from our community"
            />
            <MembersPage />
        </div>
    )
}