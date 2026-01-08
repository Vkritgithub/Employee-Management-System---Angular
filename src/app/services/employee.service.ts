import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [];

  constructor() {
     const data = localStorage.getItem('employees');
    if (data) {
      this.employees = JSON.parse(data);
    }
  }
   private saveToStorage() {
    localStorage.setItem('employees', JSON.stringify(this.employees));
  }

  getEmployees(): Employee[] {
    return this.employees;
  }

  addEmployee(employee: Employee) {
    employee.id = Date.now();
    this.employees.push(employee);
    this.saveEmployees();
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(e => e.id === id);
  }

  updateEmployee(updatedEmployee: any) {
    const index = this.employees.findIndex(e => e.id === updatedEmployee.id);
    if (index !== -1) {
      this.employees[index] = updatedEmployee;
      this.saveEmployees();
    }
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter(e => e.id !== id);
    this.saveEmployees();
  }

  private saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(this.employees));
  }

  private loadEmployees() {
    const data = localStorage.getItem('employees');
    if (data) {
      this.employees = JSON.parse(data);
    }
  }
}
