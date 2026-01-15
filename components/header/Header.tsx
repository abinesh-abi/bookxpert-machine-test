'use client'
import { useRouter } from "next/navigation";
import { MdLogout } from "react-icons/md";

export default function Header() {
    const router = useRouter()
    function logout() {
        localStorage.removeItem('user')
        router.push('/login')
    }
    return (
        <div className="flex items-center justify-between h-16 bg-white border-b border-gray-200">
            <div className="flex items-center px-4">
                {/* <button className="text-gray-500 focus:outline-none focus:text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <input className="mx-4 w-full border rounded-md px-4 py-2" type="text" placeholder="Search" /> */}
                <p className="text-lg font-bold">Employee Management - assignment</p>
            </div>
            <div className="flex items-center pr-4">
                <button
                    onClick={logout}
                    className="flex items-center text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700">

                    <MdLogout />
                </button>
            </div>
        </div>
    )
}
