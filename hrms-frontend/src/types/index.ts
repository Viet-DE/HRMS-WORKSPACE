export interface User {
  email: string;
  role: string;
}

export interface Employee {
  id?: number;
  type: 'LECTURER' | 'ADMINSTAFF';
  name: string;
  email: string;
  password?: string;
  employeeCode: string;
  
  dob: string;
  gender: string;
  address: string;
  phone: string;
  hireDate: string;
  baseSalary: number;
  department: string;
  
  // Polymorphic
  title?: string;
  courses?: string[];
  position?: string;
}