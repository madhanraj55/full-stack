import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { EmployeeService } from '../../services/employee';

import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];

  filteredEmployees: Employee[] = [];

  searchText = '';

  successMessage = '';

  errorMessage = '';

  selectedDepartment = '';

  departments: string[] = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Cyber Security',
    'Trainee'
  ];

  constructor(
    private employeeService: EmployeeService
  ) {

  }

  ngOnInit(): void {

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data) => {

          this.employees = data;

          this.filteredEmployees = data;

        },

        error: (error) => {

          this.errorMessage =
            'Failed to load employees';

          setTimeout(() => {

            this.errorMessage = '';

          }, 3000);

          console.log(error);

        }

      });

  }

  filterEmployees(): void {

    this.filteredEmployees =
      this.employees.filter((employee) => {

        const matchesSearch =
          employee.name
            .toLowerCase()
            .includes(
              this.searchText.toLowerCase()
            );

        const matchesDepartment =
          this.selectedDepartment === '' ||
          employee.department ===
          this.selectedDepartment;

        return (
          matchesSearch &&
          matchesDepartment
        );

      });

  }

  deleteEmployee(id: number): void {

    const confirmDelete =
      confirm('Delete employee?');

    if (confirmDelete) {

      this.employeeService
        .deleteEmployee(id)
        .subscribe({

          next: () => {

            this.successMessage =
              'Employee Deleted Successfully';

            setTimeout(() => {

              this.successMessage = '';

            }, 3000);

          },

          error: (error) => {

            this.errorMessage =
              'Failed to delete employee';

            setTimeout(() => {

              this.errorMessage = '';

            }, 3000);

            console.log(error);

          }

        });

    }

  }

}