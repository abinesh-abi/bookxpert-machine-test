'use client'
import FullLoading from "@/components/common/loading/FullLoading";
import Header from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";
import { useRouter } from "next/navigation";
import { PropsWithChildren, useEffect, useState } from "react";

export default function layout({ children }: PropsWithChildren) {
    const route = useRouter()
    const [isMounted, setIsMounted] = useState(false)
    const [isUserLoading, setIsUserLoading] = useState(true)
    useEffect(() => {
        if (!isMounted) {
            setIsMounted(true)
            return
        } else {

            const user = localStorage && localStorage?.getItem('user')
            if (!user) {
                route.push('/login')
            } else {
                setIsUserLoading(false)
            }
        }

    }, [isMounted])
    return (
        <div className="flex h-screen bg-gray-100">
            {
                isUserLoading ? <FullLoading />
                    :
                    <>
                        <Sidebar />
                        {/* <!-- Main content --> */}
                        {/* <div className="flex flex-col flex-1 overflow-y-auto"> */}
                        <div className="flex flex-col flex-1">
                            <Header />
                            <div className="p-4 w-full h-full overflow-y-auto">
                                {children}
                            </div>
                        </div>
                    </>
            }
        </div>
    )
}
