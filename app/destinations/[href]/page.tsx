import { Destination } from "@/types/destination.type";
import Image from "next/image";
import { notFound } from "next/navigation";

interface PageProps {
    params: {
        href: string;
    }
}

export default async function DestinationPage({ params }: PageProps) {
    const { href } = await params;

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destinations`);

    if (!response.ok) {
        return notFound();
    }

    const destinations: Destination[] = await response.json();

    const destination = destinations.find((d) => d.href === `/destinations/${href}`);
    if (!destination) {
        return notFound();
    }

    return (
        <div>
            <h1>{destination.title}</h1>
            <p>{destination.description}</p>
            <Image src={destination.image} alt={destination.title} width={1000} height={1000} />
        </div>
    )
}
