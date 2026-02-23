"use client";

import SectionHeader from "../../components/section-header";
import { useEffect, useState } from "react";
import MembersCard from "./members-card";
import { GitHubUser } from "@/types/github-user.type";

const GITHUB_USERS_API = "https://api.github.com/users?per_page=30";

export default function MembersPage() {
    const [users, setUsers] = useState<GitHubUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(GITHUB_USERS_API);
                if (!response.ok) {
                    throw new Error("Failed to fetch GitHub users");
                }
                const data: GitHubUser[] = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) {
        return (
            <section  className="container mx-auto py-12 md:py-16 px-4">
                <div className="flex justify-center items-center min-h-[300px]">
                    <div className="animate-pulse flex flex-col gap-4">
                        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="h-64 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="container mx-auto py-12 md:py-16 px-4">
                <div className="text-center text-red-500 dark:text-red-400 py-12">
                    <p className="text-xl font-medium">{error}</p>
                </div>
            </section>
        );
    }

    return (
        <section  className="container mx-auto py-12 md:py-16 px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {users.map((user) => (
                    <MembersCard key={user.id} user={user} />
                ))}
            </div>
        </section>
    )
}