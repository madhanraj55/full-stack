import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm implements OnInit {

  employeeForm: FormGroup;

  employeeId!: number;

  isEditMode = false;

  successMessage = '';

  errorMessage = '';

  departments: string[] = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Cyber Security',
    'Trainee'
  ];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.employeeForm = this.fb.group({

      name: ['', Validators.required],

      department: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      salary: [
        '',
        [
          Validators.required,
          Validators.min(1000)
        ]
      ]

    });

  }

  ngOnInit(): void {

    this.employeeId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (this.employeeId) {

      this.isEditMode = true;

      this.loadEmployee();

    }

  }

  loadEmployee(): void {

    this.employeeService
      .getEmployeeById(this.employeeId)
      .subscribe({

        next: (data) => {

          this.employeeForm.patchValue(data);

        },

        error: (error) => {

          this.errorMessage =
            'Failed to load employee';

          setTimeout(() => {

            this.errorMessage = '';

          }, 3000);

          console.log(error);

        }

      });

  }

  onSubmit(): void {

    if (this.employeeForm.valid) {

      if (this.isEditMode) {

        this.employeeService
          .updateEmployee(
            this.employeeId,
            this.employeeForm.value
          )
          .subscribe({

            next: () => {

              this.successMessage =
                'Employee Updated Successfully';

              this.errorMessage = '';

              setTimeout(() => {

                this.successMessage = '';

                this.router.navigate(['/employees']);

              }, 2000);

            },

            error: (error) => {

              this.errorMessage =
                'Failed to update employee';

              setTimeout(() => {

                this.errorMessage = '';

              }, 3000);

              console.log(error);

            }

          });

      } else {

        this.employeeService
          .addEmployee(this.employeeForm.value)
          .subscribe({

            next: () => {

              this.successMessage =
                'Employee Added Successfully';

              this.errorMessage = '';

              this.employeeForm.reset();

              setTimeout(() => {

                this.successMessage = '';

                this.router.navigate(['/employees']);

              }, 2000);

            },

            error: (error) => {

              this.errorMessage =
                'Failed to add employee';

              setTimeout(() => {

                this.errorMessage = '';

              }, 3000);

              console.log(error);

            }

          });

      }

    } else {

      this.employeeForm.markAllAsTouched();

    }

  }

}