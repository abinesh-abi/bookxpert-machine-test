import { CONFIG } from "@/config/config";
import { Dashboard, Employee } from "@/types/employee";
import { PaginatedApiResponse } from "@/types/table";
import axios, { AxiosResponse } from "axios";

const url = CONFIG.SERVER_URL;
// axiosInstance
export const axiosInstance = axios.create({
  baseURL: url,
});

export async function getEmployees(query: string) {
  try {
    const response = await axiosInstance.get(`/employees/${query}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function retrieveEmployees(id: string, query: string = "") {
  try {
    const response = await axiosInstance.get(`/employees/${id}/${query}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}
export async function postEmployees(
  body: Record<string, any>,
  query: string = ""
) {
  try {
    const response = await axiosInstance.post(`/employees/${query}`, body);
    return response.data;
  } catch (error) {
    throw error;
  }
}
export async function patchEmployees(
  id: string | Number,
  body: Record<string, any>,
  query: string = ""
) {
  try {
    const response = await axiosInstance.patch(
      `/employees/${id}/${query}`,
      body
    );
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function deleteEmployee(id: string | number) {
  try {
    const response = await axiosInstance.delete(`/employees/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getDashboardData() {
  try {
    /** fetching apis because of using moc server */
    const response = await Promise.all([
      getEmployees("?_page=1"),
      getEmployees("?_page=1&search=&active=true"),
    ]);

    const first10Results: PaginatedApiResponse<Employee> = response[0];
    const activeEmployeesResult: PaginatedApiResponse<Employee> = response[1];

    const totalEmployees = first10Results.items;
    const activeEmployees = activeEmployeesResult.items;
    const inactiveEmployees = totalEmployees - activeEmployees;
    const first10Employees = first10Results.data;

    const output: Dashboard = {
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      first10Employees,
    };
    return output;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
