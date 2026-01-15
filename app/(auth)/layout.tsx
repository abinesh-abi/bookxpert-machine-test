'use client'
import Header from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";
import { useRouter } from "next/navigation";
import { PropsWithChildren, useEffect, useState } from "react";

export default function layout({ children }: PropsWithChildren) {
    const route = useRouter()
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => {
        if (!isMounted) {
            setIsMounted(true)
            return
        } else {

            const user = localStorage && localStorage?.getItem('user')
            if (!user) {
                route.push('/login')
            }
        }

    }, [isMounted])
    if (!isMounted) return <></>
    return (
        <div className="flex h-screen bg-gray-100">

            <Sidebar />
            {/* <!-- Main content --> */}
            {/* <div className="flex flex-col flex-1 overflow-y-auto"> */}
            <div className="flex flex-col flex-1">
                <Header />
                <div className="p-4 w-full h-full overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    )
}
