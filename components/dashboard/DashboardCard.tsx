import { ReactNode } from "react"

type Props = {
  name: string,
  value: number,
  icon: ReactNode,
  bgColorTailwind?: string
}
export default function DashboardCard({ bgColorTailwind, icon, name, value }: Props) {
  return (
    <div className={`${bgColorTailwind || 'bg-green-500'} w-full  p-5 rounded-lg flex gap-4 items-center text-white`}>
      <div>
        {icon}
      </div>
      <div>
        <p className="text-lg font-semibold ">{name}</p>
        <p className="text-xl font-semibold ">{value}</p>
      </div>
    </div>
  )
}
