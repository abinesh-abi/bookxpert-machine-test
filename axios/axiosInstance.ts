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
export async function postEmployees(query: string, body: Record<string, any>) {
  try {
    const response = await axiosInstance.post(`/employees/${query}`, body);
    return response.data;
  } catch (error) {
    throw error;
  }
}
export async function patchEmployees(
  id: string | Number,
  query: string,
  body: Record<string, any>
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
