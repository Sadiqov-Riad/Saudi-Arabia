interface SectionHeaderProps {
    title: string;
    description: string;
    variant?: "light" | "dark";
}

export default function SectionHeader({ title, description, variant = "light" }: SectionHeaderProps) {
    const isDark = variant === "dark";
    return (
        <div className="max-w-[566px] mx-auto text-center">
            <h2 className={`text-[40px] md:text-[48px] font-bold ${isDark ? "text-white" : "text-gray-900 dark:text-white"}`}>{title}</h2>
            <p className={`text-xl md:text-2xl ${isDark ? "text-white" : "text-gray-600 dark:text-gray-300"}`}>{description}</p>
        </div>
    )
}

