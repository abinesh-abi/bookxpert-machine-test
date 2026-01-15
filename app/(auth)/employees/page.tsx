'use client'
import { axiosInstance, deleteEmployee, getEmployees } from '@/axios/axiosInstance'
import DeleteConfirmModal from '@/components/common/modals/DeleteConfirmModal'
import PaginationTable from '@/components/common/table/PaginationTable'
import { Employee } from '@/types/employee'
import { PaginatedApiResponse } from '@/types/table'
import { updateQueryParam } from '@/utils/utils'
import { DataTableColumn } from 'mantine-datatable'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { BiEdit, BiPrinter } from 'react-icons/bi'
import { TbTrash } from 'react-icons/tb'
import { CSVLink } from 'react-csv';

export default function page() {
  const route = useRouter()
  const [deleteToggle, setDeleteToggle] = useState<string | number | null>(null)
  const [nextUserCreateIndex, setNextUserCreateIndex] = useState<number | null>(null)

  const [data, setData] = useState<PaginatedApiResponse<Employee>>({
    data: [],
    first: 1,
    items: 0,
    last: 1,
    next: null,
    pages: 1,
    prev: null
  })
  const [previousQuery, setPreviousQuery] = useState('')

  const columns: DataTableColumn<Employee>[] = [
    { accessor: 'id', title: 'ID' },
    { accessor: 'employeeId', title: 'Employee ID' },
    { accessor: 'profileImage', title: 'Profile Image', render: (row) => <img className='rounded-full' src={row.profileImage} alt={row.fullName} width={50} /> },
    { accessor: 'fullName', title: 'Full Name' },
    { accessor: 'gender', title: 'Gender' },
    { accessor: 'dob', title: 'Date of Birth' },
    { accessor: 'state', title: 'State' },
    {
      accessor: 'active', title: 'Active', render: (row) => (row.active === 'true' ?
        <span className='py-0.5 px-3 bg-green-100 text-green-600 rounded-xl'>Active</span> :
        <span className='py-0.5 px-3 bg-gray-100 text-gray-600 rounded-xl'>inactive</span>
      )
    },
    {
      accessor: 'action', title: 'Action', render: (row) => {
        return <div className='flex gap-1'>
          <BiEdit className='text-blue-500' size={20} onClick={() => route.push('/employees/form/' + row.id)} />
          <TbTrash className='text-red-500' size={20} onClick={() => setDeleteToggle(row.id)} />
          <CSVLink data={[row]} filename={"data.csv"}>
            <BiPrinter className='text-green-500' size={20} />
          </CSVLink>
        </div>
      }
    }
  ]

  async function fetchData(query: string = previousQuery) {
    try {
      const response: PaginatedApiResponse<Employee> = await getEmployees(query)
      setPreviousQuery(query)
      setData(response)
      if (!nextUserCreateIndex) {
        setNextUserCreateIndex(++response.items)
      }
    } catch (error) {
      alert('Something went wrong')
    }
  }

  return (
    <div className='m-4'>
      <h3 className='text-lg font-bold'> Employees</h3>
      <div className=' my-4 rounded bg-white p-5 h-full'>
        <PaginationTable
          data={data}
          columns={columns}
          fetchData={fetchData}
          previousQuery={previousQuery}
          addNewData={{
            addNewFunction() {
              route.push('/employees/form/' + nextUserCreateIndex)
            },
          }}
          showPrintButton
        />
      </div>
      {
        deleteToggle &&
        <DeleteConfirmModal
          show={Boolean(deleteToggle)}
          deleteFn={async () => deleteEmployee(deleteToggle)}
          onCloseClick={() => {
            setDeleteToggle(null)
            fetchData()

          }}
        />
      }
    </div>
  )
}
