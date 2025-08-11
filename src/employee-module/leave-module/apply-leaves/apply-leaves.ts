import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { map, Observable, startWith } from 'rxjs';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';
import { Holiday } from '../../../shared/models/employee-leaveModels/leave';
import { Employee } from '../../../shared/models/responseModels/Employee';

@Component({
  selector: 'app-apply-leaves',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSlideToggleModule,
    MatIconModule,
    MatButtonModule,
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule
  ],
  templateUrl: './apply-leaves.html',
  styleUrl: './apply-leaves.css'
})
export class ApplyLeaves implements OnInit {

  leaveForm: FormGroup;
  totalDays: number = 0;
  showPartialLeave = false;
  holiday: Holiday[] = [];
  holidays: string[] = []

  employeeCtrl = new FormControl();
  filteredEmployees!: Observable<any[]>;
  ccList: any[] = [];
  selectedEmployees: any[] = [];
  employees: Employee[] = []


  constructor(private fb: FormBuilder, private _employeService: EmployeeModuleService) {
    this.leaveForm = this.fb.group({

      leave_type_id: ['', Validators.required],
      start_date: [null, Validators.required],
      end_date: [null, Validators.required],
      days_requested: [0, Validators.required],
      reason: ['', Validators.required],
      partialLeave: [false],
      session_1: [],
      session_2: [ ],
      document: [null],
      cc: this.fb.array([]),

    });

    this.leaveForm.valueChanges.subscribe(() => this.calculateLeaveDays());



    this.filteredEmployees = this.employeeCtrl.valueChanges.pipe(
      startWith(''),
      map(value => this._filterEmployees(typeof value === 'string' ? value : value?.name || ''))
    );

    this._employeService.holiday$.subscribe(res => this.holidays = res.map(res => res.date))
  }

  ngOnInit(): void {
    this._employeService.getAllEmployees()?.subscribe(
      {
        next: (res: any) => {
          this.employees = res.employees;
          console.log(this.employees, 'emp')
          console.log(res, 'ee');

          this.employeeCtrl.setValue(this.employeeCtrl.value || '');

        }
      }
    )
  }




  private _filterEmployees(value: string): any[] {
    const filterValue = value.toLowerCase();
    return (this.employees || [])
      .filter(emp => !this.selectedEmployees.some(e => e.email === emp.email))
      .filter(emp =>
        emp.name.toLowerCase().includes(filterValue) ||
        emp.email.toLowerCase().includes(filterValue)
      );
  }

  displayEmployee(employee: any): string {
    return employee ? `${employee.name} (${employee.email})` : '';
  }

  addEmployee(event: MatAutocompleteSelectedEvent) {

    const selected = event.option.value;

    if (!this.selectedEmployees.some(e => e.email === selected.email)) {
      this.selectedEmployees.push(selected)

      this.ccList.push(selected);
      const ccArray = this.leaveForm.get('cc') as FormArray;
      ccArray.push(this.fb.control(selected.employee_id)); // store only the id

    }

    this.employeeCtrl.setValue('');

  }

  removeEmployee(emp: any) {
    this.selectedEmployees = this.selectedEmployees.filter(e => e !== emp);
  }




  calculateLeaveDays() {
    const from = new Date(this.leaveForm.value.start_date);
    const to = new Date(this.leaveForm.value.end_date);
    let days = 0;

    if (from && to && to >= from) {
      const current = new Date(from);

      while (current <= to) {
        const day = current.getDay(); // 0 = Sunday, 6 = Saturday
        const isWeekend = day === 0 || day === 6;

        const currentDateStr = current.toISOString().split('T')[0]; // 'yyyy-mm-dd'

        const isHoliday = this.holidays.includes(currentDateStr);

        if (!isWeekend && !isHoliday) {
          days += 1;
        }

        current.setDate(current.getDate() + 1);
      }

      // THIS IS ALTERNATE LOGIC 

      // if (this.leaveForm.value.partialLeave) {
      //   const session_1 = this.leaveForm.value.session_1;
      //   const session_2 = this.leaveForm.value.session_2;

      //   if (session_1 === 'second') days -= 0.5;
      //   if (session_2 === 'first') days -= 0.5;
      // }

      if (this.leaveForm.value.partialLeave) {
        const session_1 = this.leaveForm.value.session_1;
        const session_2 = this.leaveForm.value.session_2;

        if (session_1) {
          days -= 0.5;
        }

        if (session_2) {
          days -= 0.5;
        }
}
    }

    this.totalDays = days;
  }


  togglePartialLeave(event: any) {
    this.showPartialLeave = !this.showPartialLeave;
     this.leaveForm.patchValue({
    session_1: '',
    session_2: ''
  });
  }


  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.leaveForm.patchValue({ document: file });
    }
  }


  addCcUser(event: any) {
    const email = event.target.value;
    const user = this.employees.find(u => u.email === email);
    const ccArray = this.leaveForm.get('cc') as FormArray;

    if (user && !this.ccList.some(u => u.email === email)) {
      this.ccList.push(user);
      ccArray.push(this.fb.group(user));
    }
    event.target.value = '';
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  }




  onSubmit() {

    if (this.leaveForm.invalid) {
      console.log('form is invalid')
      return;
    }

    this.leaveForm.patchValue({
      days_requested: this.totalDays,
      start_date: this.formatDate(this.leaveForm.value.start_date),
      end_date: this.formatDate(this.leaveForm.value.end_date)
    });

    const formData = new FormData();

    // Append scalar fields
    formData.append('leave_type_id', this.leaveForm.value.leave_type_id);
    formData.append('start_date', this.leaveForm.value.start_date);
    formData.append('end_date', this.leaveForm.value.end_date);
    formData.append('days_requested', this.leaveForm.value.days_requested);
    formData.append('reason', this.leaveForm.value.reason);
    formData.append('partialLeave', this.leaveForm.value.partialLeave ? '1' : '0');
    formData.append('session_1', this.leaveForm.value.session_1);
    formData.append('session_2', this.leaveForm.value.session_2);

    // Append array fields (like cc)
    this.leaveForm.value.cc.forEach((id: string, index: number) => {
      formData.append(`cc[${index}]`, id);
    });

    // Append the file
    if (this.leaveForm.value.document) {
      formData.append('document', this.leaveForm.value.document);
    }

    console.log(this.leaveForm.value)

    this._employeService.applyLeave(formData)?.subscribe(
      (res) => console.log(res)
    )
  }

  // private formatDate(date: Date): string {
  // return date instanceof Date
  //   ? date.toISOString().split('T')[0]
  //   : date;
  // }

  formatDate(date: Date): string {
    return date ? date.toLocaleDateString('en-CA') : ''; // YYYY-MM-DD
  }



  dateFilter = (date: Date | null): boolean => {
    if (!date) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const day = date.getDay();
    const isWeekend = day === 0 || day === 6; // Sunday or Saturday

    const dateStr = date.toISOString().split('T')[0];

    return !isWeekend && !this.holidays.includes(dateStr) &&
    date >= today;

  };
}
