import { CONFIG } from "@/config/config";
import axios from "axios";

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
