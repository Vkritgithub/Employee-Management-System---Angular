// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-edit-employee',
//   imports: [],
//   templateUrl: './edit-employee.html',
//   styleUrl: './edit-employee.css',
// })
// export class EditEmployee {

// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-employee.html',
  styleUrls: ['./edit-employee.css']
})
export class EditEmployee implements OnInit {

  employeeForm!: FormGroup;
  employeeId!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    const employee = this.employeeService.getEmployeeById(this.employeeId);

    this.employeeForm = this.fb.group({
      id: [employee?.id],
      name: [employee?.name, Validators.required],
      email: [employee?.email, [Validators.required, Validators.email]],
      department: [employee?.department, Validators.required],
      salary: [employee?.salary, Validators.required]
    });
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      this.employeeService.updateEmployee(this.employeeForm.value);
      this.router.navigate(['/employees']);
    }
  }
}
