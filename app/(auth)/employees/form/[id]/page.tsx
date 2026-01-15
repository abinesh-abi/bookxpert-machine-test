'use client'

import { patchEmployees, postEmployees, retrieveEmployees } from "@/axios/axiosInstance";
import { Employee, EmployeeForm } from "@/types/employee";
import { base64FileConvert } from "@/utils/base64Utility";
import { STATE_LIST } from "@/utils/utils";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function page() {
    const { id } = useParams()
    const route = useRouter()
    const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<EmployeeForm>();
    const formData = watch()

    const [editData, setEditData] = useState<Employee | null>(null)
    const [imgPreview, setImgPreview] = useState<string>()

    useEffect(() => {
        if (typeof id === 'string') {
            fetchData(id)


            if (!editData?.id) { /** create employment id */
                setValue('employeeId', 'EMP' + id.padStart(4, '0'))
            }
        }



    }, [id, editData?.id])

    async function fetchData(id: string) {
        try {
            const result: Employee = await retrieveEmployees(id)
            reset(result)
            setImgPreview(result.profileImage)
            setEditData(result)
        } catch (error) {

        }
    }

    const onSubmit = async (data: EmployeeForm) => {
        try {
            const body = {
                ...data,
                profileImage: imgPreview,

            }
            if (editData?.id) {//edit
                const response = await patchEmployees(editData?.id, body)
                route.push('/employees/')
            } else {// create
                if (typeof id == 'string') {

                    const newBody = body as EmployeeForm & { id: string }
                    newBody.id = id
                    const response = await postEmployees(body)
                    route.push('/employees/')
                }
            }

        } catch (error) {
            alert('Error in submission')
        }
    }

    if (!id) return <div>404 , data not found</div>

    return (
        <div className='m-4'>
            <h3 className='text-lg font-bold'> Employee Form</h3>
            <div className=' my-4 rounded bg-white p-5 h-full'>


                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4"
                >
                    <div className="flex flex-col">
                        <label className="mb-1">Employee ID</label>
                        <input
                            {...register('employeeId', { required: true })}
                            className="rounded-md p-2 border border-gray-300 cursor-not-allowed disabled:bg-gray-300"
                            disabled
                        />
                        {errors.employeeId && <span className="text-red-600">This field is required</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1">Full Name</label>
                        <input
                            {...register('fullName', { required: true })}
                            className="rounded-md p-2 border border-gray-300"
                        />
                        {errors.fullName && <span className="text-red-600">This field is required</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1">Profile Image</label>
                        <input
                            type="file"
                            {...register('profileImage', { required: !imgPreview && true })}
                            className="rounded-md p-2 border border-gray-300"
                            onChange={async (e) => setImgPreview(e.target.files?.[0] && await base64FileConvert(e.target.files?.[0]))}
                            accept="image/*" // Restricts file types to images
                        />
                        {errors.profileImage && <span className="text-red-600">This field is required</span>}
                        {
                            imgPreview &&
                            <img src={imgPreview} alt="image" className="h-20 w-20 rounded mt-2" />
                        }
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-1">Gender</label>
                        <select
                            {...register('gender', { required: true })}
                            className="rounded-md p-2 border border-gray-300"
                        >
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                        {errors.gender && <span className="text-red-600">This field is required</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1">Date of Birth</label>
                        <input
                            type="date"
                            {...register('dob', { required: true })}
                            className="rounded-md p-2 border border-gray-300"
                        />
                        {errors.dob && <span className="text-red-600">This field is required</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1">State</label>
                        <select
                            {...register('state', { required: true })}
                            className="rounded-md p-2 border border-gray-300"
                        >
                            <option value="">Select</option>
                            {STATE_LIST.map(state => (
                                <option key={state} value={state}>
                                    {state}
                                </option>
                            ))}
                        </select>
                        {errors.state && <span className="text-red-600">This field is required</span>}
                    </div>


                    <div className="flex items-center gap-4">
                        <label className="mb-1">Active</label>
                        <input
                            type="checkbox"
                            {...register('active')}
                        />
                    </div>

                    <button
                        type="submit"
                        className="col-span-1 sm:col-span-2 lg:col-span-3 mt-4 bg-blue-500 text-white rounded-md p-2"
                    >
                        Submit
                    </button>
                </form>


            </div>
        </div>
    )
}
