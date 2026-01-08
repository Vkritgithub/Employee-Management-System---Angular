import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from './../../services/employee.service';
import { Component, OnInit } from '@angular/core';



@Component({
  selector: 'app-employee-list',
  imports: [CommonModule,RouterModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit{
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
  }

  deleteEmployee(id: number) {
  if (confirm('Are you sure you want to delete this employee?')) {
    this.employeeService.deleteEmployee(id);
    this.employees = this.employeeService.getEmployees();
  }
}


}
