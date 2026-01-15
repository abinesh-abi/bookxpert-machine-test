'use client'

import { getDashboardData } from "@/axios/axiosInstance"
import PaginationTable from "@/components/common/table/PaginationTable"
import DashboardCard from "@/components/dashboard/DashboardCard"
import { Dashboard, Employee } from "@/types/employee"
import { DataTableColumn } from "mantine-datatable"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { FaUserCheck, FaUsers, FaUserXmark } from "react-icons/fa6"


export default function page() {
  const route = useRouter()
  const [data, setData] = useState<Dashboard>()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const result = await getDashboardData()
      setData(result)
    } catch (error) {

    }
  }
  const columns: DataTableColumn<Employee>[] = [
    { accessor: 'id', title: 'ID' },
    { accessor: 'employeeId', title: 'Employee ID' },
    { accessor: 'profileImage', title: 'Profile Image', render: (row) => <img className='rounded-full' src={row.profileImage} alt={row.fullName} width={50} /> },
    { accessor: 'fullName', title: 'Full Name' },
    { accessor: 'gender', title: 'Gender' },
    { accessor: 'dob', title: 'Date of Birth' },
    { accessor: 'state', title: 'State' },
    { accessor: 'active', title: 'Active', render: (row) => (row.active === 'true' ? 'Yes' : 'No') },
  ]

  return (
    <div className='m-4 h-full'>
      <h3 className='text-lg font-bold'> Dashboard</h3>
      <div className=' my-4 rounded bg-white p-5 h-full'>
        <div className="grid grid-cols-3 gap-4">
          <DashboardCard
            name="Total Employees"
            value={data?.totalEmployees || 0}
            icon={<FaUsers className="text-6xl" />}
          />
          <DashboardCard
            name="Active Employees"
            value={data?.activeEmployees || 0}
            icon={<FaUserCheck className="text-6xl" />}
            bgColorTailwind="bg-blue-500"
          />
          <DashboardCard
            name="Inactive Employees"
            value={data?.inactiveEmployees || 0}
            icon={<FaUserXmark className="text-6xl" />}
            bgColorTailwind="bg-violet-500"
          />

        </div>
        <div className="mt-6">
          <div className="flex justify-end my-4">
            <button
              className="rounded py-2 px-4 bg-blue-600 text-white"
              onClick={() => route.push('/employees/')}
            >View All</button>
          </div>
          <PaginationTable
            data={{
              data: data?.first10Employees || [],
            }}
            columns={columns}
            fetchData={fetchData}
            disablePagination
            disableSearchAndFilter
          />
        </div>
      </div>
    </div>
  )
}
