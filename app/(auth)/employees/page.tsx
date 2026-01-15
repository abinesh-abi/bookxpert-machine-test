'use client'

import { axiosInstance, getEmployees } from '@/axios/axiosInstance'
import PaginationTable from '@/components/common/table/PaginationTable'
import { Employee } from '@/types/employee'
import { PaginatedApiResponse } from '@/types/table'
import { DataTableColumn } from 'mantine-datatable'
import React, { useEffect, useState } from 'react'

export default function page() {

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
    { accessor: 'profileImage', title: 'Profile Image', render: (row) => <img src={row.profileImage} alt={row.fullName} width={50} /> },
    { accessor: 'fullName', title: 'Full Name' },
    { accessor: 'gender', title: 'Gender' },
    { accessor: 'dob', title: 'Date of Birth' },
    { accessor: 'state', title: 'State' },
    { accessor: 'active', title: 'Active', render: (row) => (row.active === 'true' ? 'Yes' : 'No') }
  ]

  async function fetchData(query: string = '') {
    try {
      const response = await getEmployees(query)
      setPreviousQuery(query)
      setData(response)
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

            },
          }}
        />
      </div>
    </div>
  )
}
