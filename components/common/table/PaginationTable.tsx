'use client'
import { PaginationTableType } from '@/types/table'
import { deleteQueryParam, updateQueryParam } from '@/utils/utils'
import { DataTable } from 'mantine-datatable'
import { ChangeEvent, useEffect, useState } from 'react'
import { CSVLink } from 'react-csv'
import { BiPlus, BiPrinter } from 'react-icons/bi'
import { IoSearch } from 'react-icons/io5'

export default function PaginationTable({ columns, data, addNewData, fetchData, previousQuery, disablePagination, disableSearchAndFilter, showPrintButton }: PaginationTableType<any>) {
    const [page, setPage] = useState(disablePagination ? 0 : 1)
    /**search */
    const [search, setSearch] = useState<string>('');
    const [isMounded, setIsMounded] = useState(false)

    /**filter */
    const [filterGender, setFilterGender] = useState('')
    const [filterStatus, setFilterStatus] = useState('')

    useEffect(() => { /** initial filter search */
        if (!isMounded) {
            setIsMounded(true);
            return;
        } else {
            let query = updateQueryParam(previousQuery || '', '_page', page)
            query = updateQueryParam(query, 'search', search)
            // if (filterStatus.columnAccessor) query = updateQueryParam(query, 'filter_field', filterStatus?.columnAccessor)
            // if (filterStatus.columnAccessor) query = updateQueryParam(query, 'filter_order', filterStatus.direction == 'asc' ? '1' : '-1')

            fetchData && fetchData(query)
        }
        // return () => {
        //     debouncedSearch.cancel();
        // };
    }, [isMounded])


    function handleFilter(e: ChangeEvent<HTMLSelectElement>) {
        const value = e.target.value
        const name = e.target.name

        let query = updateQueryParam(previousQuery || '', '_page', 1)

        if (value) {
            query = updateQueryParam(query, name, value)
        } else {

            query = deleteQueryParam(query, name)
        }

        // if (name === "gender") {
        //     if (value) {

        //         let query = updateQueryParam(previousQuery || name, name, 1)
        //     }
        // }

        fetchData(query)

        if (name === 'gender') {
            setFilterGender(value)
        } else setFilterStatus(value)
    }


    return (
        <>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center'>
                    {
                        !disableSearchAndFilter &&
                        <>
                            <input type="text"
                                className=" w-auto rounded h-9 px-2 border-2 border-gray-300"
                                placeholder={'Search here'}
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value)
                                    let query = updateQueryParam(previousQuery || '', 'fullName', e.target.value)
                                    query = updateQueryParam(query, '_page', 1)
                                    // query = updateQueryParam(query, 'pagesize', pageSize)
                                    fetchData(query)
                                }} />

                            <select name='gender' value={filterGender} onChange={handleFilter}>
                                <option value={''} >All gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                            <select name='active' value={filterStatus} onChange={handleFilter}>
                                <option value={''}>All Status</option>
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </>
                    }
                </div>

                <div className='flex gap-3 items-center'>
                    {
                        showPrintButton &&
                        <CSVLink data={data.data || []} filename={"data.csv"} className='bg-green-600 text-white p-2 rounded-lg'>
                            <BiPrinter className='' size={30} />
                        </CSVLink>
                    }

                    {
                        // (addNewData && handlePermissionCheck()) &&
                        addNewData &&
                        <button className="px-4 py-2 rounded-md text-white font-bold bg-blue-700"
                            onClick={() => {
                                addNewData.addNewFunction()
                            }}
                        >

                            <div className='flex gap-1 items-center'>
                                <BiPlus size={30} />{addNewData.addNewText || "Add New"}
                            </div>

                        </button>
                    }
                </div>
            </div>
            <DataTable
                withTableBorder
                borderRadius="sm"
                withColumnBorders
                striped
                highlightOnHover
                // provide data
                records={data.data}
                // define columns
                columns={columns}
                onPageChange={(e) => {
                    setPage(e)
                    const query = updateQueryParam(previousQuery || '', '_page', e)
                    fetchData(query)
                }}
                page={page}
                totalRecords={data.items}
                recordsPerPage={10}
            />
        </>
    )
}
