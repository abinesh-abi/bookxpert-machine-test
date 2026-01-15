import Header from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";
import { PropsWithChildren } from "react";

export default function layout({ children }: PropsWithChildren) {
    return (
        <div className="flex h-screen bg-gray-100">

            <Sidebar />
            {/* <!-- Main content --> */}
            <div className="flex flex-col flex-1 overflow-y-auto">
                <Header />
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    )
}
