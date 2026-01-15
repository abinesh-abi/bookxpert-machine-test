
import { Loader } from "@mantine/core";

export default function FullLoading() {
    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-400 bg-opacity-20">
            <Loader color="blue" />
        </div>
    )
}
