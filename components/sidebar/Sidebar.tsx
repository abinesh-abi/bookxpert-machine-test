import Link from "next/link";
import { PropsWithChildren } from "react";
import { FaUsers } from "react-icons/fa6";
import { MdDashboard } from "react-icons/md";

export default function Sidebar() {
    return (
        <>
            {/* sidbar */}
            <div className="hidden md:flex flex-col w-64 bg-gray-800">
                <div className="flex items-center justify-center h-16 bg-gray-900">
                    <span className="text-white font-bold uppercase">Bookxpert</span>
                </div>
                <div className="flex flex-col flex-1 overflow-y-auto">
                    <nav className="flex-1 px-2 py-4 bg-gray-800">
                        <Link href="/" className="flex items-center px-4 py-2 text-gray-100 hover:bg-gray-700">
                            <MdDashboard className="h-6 w-6 mr-2" />
                            Dashboard
                        </Link>
                        <Link href="/employees" className="flex items-center px-4 py-2 mt-2 text-gray-100 hover:bg-gray-700">
                            <FaUsers className="h-6 w-6 mr-2" />
                            Employees
                        </Link>
                    </nav>
                </div>
            </div>

        </>
    )
}
