export type Employee = {
  id: number;
  employeeId: string;
  profileImage: string;
  fullName: string;
  gender: string;
  dob: string;
  state: string;
  active: "true" | "false";
};

export type EmployeeForm = {
  employeeId: string;
  fullName: string;
  gender: string;
  dob: string;
  state: string;
  active: "true" | "false";
  profileImage?: string;
};

export type Dashboard = {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  first10Employees: Employee[];
};
