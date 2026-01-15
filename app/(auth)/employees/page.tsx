'use client'

import { axiosInstance, getEmployees } from '@/axios/axiosInstance'
import PaginationTable from '@/components/common/table/PaginationTable'
import { Employee } from '@/types/employee'
import React, { useEffect, useState } from 'react'

export default function page() {

  const [data, setData] = useState<Employee>()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData(query: string = '') {
    try {
      const response = await getEmployees(query)
      console.log(response)
    } catch (error) {
      alert('Something went wrong')
    }
  }


  return (
    <div className='m-4'>
      <h3 className='text-lg font-bold'> Employees</h3>
      <div className=' my-4 rounded bg-white p-5 h-full'>
        <PaginationTable />
      </div>
    </div>
  )
}
