import Image from "next/image";
import Link from "next/link";
import { GitHubUser } from "@/types/github-user.type";

interface MembersCardProps {
  user: GitHubUser;
}

export default function MembersCard({ user }: MembersCardProps) {
    return (
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800 opacity-50"></div>
            
            {/* Content */}
            <div className="relative p-6 flex flex-col items-center">
                {/* Avatar */}
                <div className="relative mb-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white dark:ring-gray-700 shadow-lg group-hover:ring-gray-400 transition-all duration-300">
                        <Image 
                            src={user.avatar_url} 
                            alt={user.login}
                            width={96}
                            height={96}
                            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                  
                </div>

                {/* User Info */}
                <div className="text-center mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
                       {user.login}
                    </h3>
                    <p className="text-base text-gray-500 dark:text-gray-400">
                        ID: {user.id}
                    </p>
                    <span className="inline-block mt-2 px-3 py-1 text-sm font-medium bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full">
                        {user.type}
                    </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 w-full">
                    <Link 
                        href={user.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2 bg-gray-800 dark:bg-white text-white dark:text-gray-900 rounded-lg text-base font-medium hover:bg-gray-700 dark:hover:bg-gray-100 transition-colors text-center"
                    >
                        View Profile
                    </Link>
                </div>

                {/* Stats Section */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 w-full">
                    <div className="flex justify-around text-center">
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500 dark:text-gray-400 mb-1">Repos</span>
                            <div className="w-8 h-8 mx-auto bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500 dark:text-gray-400 mb-1">Followers</span>
                            <div className="w-8 h-8 mx-auto bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500 dark:text-gray-400 mb-1">Following</span>
                            <div className="w-8 h-8 mx-auto bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}