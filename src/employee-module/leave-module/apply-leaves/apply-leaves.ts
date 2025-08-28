import { ChangeDetectorRef, Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { combineLatest, Observable, startWith } from 'rxjs';
import { EmployeeModuleService } from '../../../shared/services/core-services/employee-module-service';
import { ApplyLeaveResponse, Holiday, LeaveStat } from '../../../shared/models/employee-leaveModels/leave';
import { Employee } from '../../../shared/models/responseModels/Employee';
import { ToastrService } from 'ngx-toastr';
import { LmsCalender } from '../../lms-calender/lms-calender';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-apply-leaves',
  imports: [
    FormsModule,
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
    MatAutocompleteModule,
    LmsCalender,
    MatProgressSpinnerModule 
],
  templateUrl: './apply-leaves.html',
  styleUrl: './apply-leaves.css'
})
export class ApplyLeaves implements OnInit {
@ViewChild('dropdownWrapper', { static: false }) dropdownWrapper!: ElementRef;

  leaveForm: FormGroup;
  totalDays: number = 0;
  showPartialLeave = false;
  holiday: Holiday[] = [];
  holidays: string[] = []

  employeeCtrl = new FormControl();
  ccList: any[] = [];
  selectedEmployees: Employee[] = [];
  employees: Employee[] = [];
  isDisabled:boolean = false;

  selectedFile: File | null = null;

  leaveCards :LeaveStat[] =[];
  leaveData$!: Observable<LeaveStat[]>;
  selectedLeaveTypeData: any = null;

  dropdownOpen = false;
  searchTerm = '';

  selectedLeave: LeaveStat | null = null;
 
  manager!:Employee;
  manager$: Observable<Employee | null> | undefined ;
  isSubmitting = false;


  constructor(private fb: FormBuilder, private _employeService: EmployeeModuleService,
    private toastr: ToastrService,
    private cdRef: ChangeDetectorRef,
    private eRef: ElementRef
  ) {
    this.leaveForm = this.fb.group({

      leave_type_id: ['', Validators.required],
      start_date: [null, Validators.required],
      end_date: [null, Validators.required],
      days_requested: [0, Validators.required],
      reason: ['', Validators.required],
      partialLeave: [false],
      session_1: [null],
      session_2: [null],
      document: [null],
      cc: this.fb.array([]),
  leaveDates: this.fb.control<{ start: Date | null; end: Date | null } | null>(
    null,
    Validators.required
  ),
    });

    this.leaveForm.get('leaveDates')?.valueChanges.subscribe((range: { start: Date | null, end: Date | null }) => {
  if (range) {
    this.leaveForm.patchValue({
      start_date: range.start,
      end_date: range.end,
    }, { emitEvent: false }); // avoid infinite loop
  }
});
    this.leaveForm.valueChanges.subscribe(() => this.calculateLeaveDays());
    this._employeService.holiday$.subscribe(res => this.holidays = res.map(res => res.date));
  } 


@HostListener('document:mousedown', ['$event'])
clickOutside(event: Event) {
  const target = event.target as HTMLElement;
  
  if (this.dropdownWrapper && !this.dropdownWrapper.nativeElement.contains(target)) {
    this.dropdownOpen = false;
  }
}

  ngOnInit(): void {
    this._employeService.getAllEmployees()?.subscribe(
      {
        next: (res: any) => {
          this.employees = res.employees ;
          // this.employeeCtrl.setValue(this.employeeCtrl.value || '');
        }
      }
    )
    // this.leaveData$ =  this._employeService.leave$;
     this._employeService.leave$.subscribe((res:LeaveStat[]) => this.leaveCards = res) ;
     this.leaveForm.get('leave_type_id')!.valueChanges.subscribe(id => {
    this.selectedLeaveTypeData = this.leaveCards.find(lt => lt.leave_type_id === +id) || null;
  });

   this.manager$ = this._employeService.manager$

  }




  calculateLeaveDays() {
    const from = new Date(this.leaveForm.value.start_date);
    const to = new Date(this.leaveForm.value.end_date);

    let days = 0;

    const start = this.leaveForm.value.start_date;
    const end = this.leaveForm.value.end_date;

  if (!start || !end) {
    this.totalDays = 0;
    return;
  }

    if (from && to && to >= from) {
      const current = new Date(from);

      while (current <= to) {
        const day = current.getDay(); // 0 = Sunday, 6 = Saturday
        const isWeekend = day === 0 || day === 6;


        const currentDateStr = current.toLocaleDateString('en-CA'); // yyyy-mm-dd in local time
        const isHoliday = this.holidays.includes(currentDateStr);

        if (!isWeekend && !isHoliday) {
          days += 1;
        }

        current.setDate(current.getDate() + 1);
      }

     
      if (this.leaveForm.value.partialLeave) {
        const session_1 = this.leaveForm.value.session_1;
        const session_2 = this.leaveForm.value.session_2;
         const isSameDay =
         from.getFullYear() === to.getFullYear() &&
         from.getMonth() === to.getMonth() &&
          from.getDate() === to.getDate();

  // Case 1: Single-day leave
  if (isSameDay) {
    if (session_1 === 'second_half' || session_1 === 'first_half' ) {
      days -= 0.5; // Deduct only half day if any session is selected
    }

  } 
  
  // Case 2: Multi-day leave
  else {
    if (session_1 === 'second_half') {
      days -= 0.5; // First day second half → deduct half
    }
    if (session_2 === 'first_half') {
      days -= 0.5; // Last day first half → deduct half
    }
  }
}


    }

    this.totalDays = days;
  }


  togglePartialLeave(event: any) {
    this.showPartialLeave = !this.showPartialLeave;
     this.leaveForm.patchValue({
    session_1: null,
    session_2: null
  });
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
      return;
    }

    this.isDisabled = true;
    this.isSubmitting = true;

    this.leaveForm.patchValue({
      days_requested: this.totalDays,
      start_date: this.formatDate(this.leaveForm.value.start_date),
      end_date: this.formatDate(this.leaveForm.value.end_date)
    });

    console.log(this.leaveForm.value)

    const formData = new FormData();

    // Append scalar fields
    formData.append('leave_type_id', this.leaveForm.value.leave_type_id);
    formData.append('start_date', this.leaveForm.value.start_date);
    formData.append('end_date', this.leaveForm.value.end_date);
    formData.append('days_requested', this.leaveForm.value.days_requested);
    formData.append('reason', this.leaveForm.value.reason);
    formData.append('partialLeave', this.leaveForm.value.partialLeave ? '1' : '0');
    formData.append('session_1', this.leaveForm.value.session_1 || '');
    formData.append('session_2', this.leaveForm.value.session_2 || '');

    // Append array fields (like cc)
    this.leaveForm.value.cc.forEach((id: string, index: number) => {
      formData.append(`cc[${index}]`, id);
    });

    // Append the file
    if (this.leaveForm.value.document) {
      formData.append('document', this.leaveForm.value.document);
    }

    this._employeService.applyLeave(formData)?.subscribe(
      {
        next:(res:ApplyLeaveResponse)=>{
      if (res?.success) {
        this.resetApplyForm();
        this.isDisabled = false;
        this.isSubmitting = false;
        this.cdRef.detectChanges();

      this.toastr.success(res.message || 'Leave applied successfully');
      this._employeService.getLeavesHistory();
      this._employeService.fetchEmployeeLeave();
    } else {
      this.toastr.error(res.message || 'Something went wrong');
    }        },
        error:(err: { error: { message: string; }; })=>{
           const errorMessage = err?.error?.message || 'Something went wrong';
           this.toastr.error(errorMessage);
           this.isDisabled = false;
           this.isSubmitting = false;
           this.cdRef.detectChanges();


        }

      }
    )
  }


 formatDate(date: any): string {
  if (!date) return '';

  const parsedDate = date instanceof Date ? date : new Date(date);
  if (isNaN(parsedDate.getTime())) return '';

  // Adjust for local timezone so UTC conversion won't shift the date
  parsedDate.setMinutes(parsedDate.getMinutes() - parsedDate.getTimezoneOffset());

  return parsedDate.toISOString().split('T')[0]; // YYYY-MM-DD
}



  dateFilter = (date: Date | null): boolean => {
    if (!date) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const day = date.getDay();
    const isWeekend = day === 0 || day === 6; // Sunday or Saturday

      const dateStr = date.toLocaleDateString('en-CA'); 


    return !isWeekend && !this.holidays.includes(dateStr) &&
    date >= today;

  };



onFileChange(event: Event) {

  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    const file = input.files[0];
    // this.selectedFile = input.files[0];
    const maxSize = 2 * 1024 * 1024; // 2MB in bytes

    if (file.size > maxSize) {
      // Set custom validation error
      // this.leaveForm.get('document')?.setErrors({ fileSize: true });
      this.toastr.error('File size exceeds 2MB', 'Error')
      this.selectedFile = null;
      this.leaveForm.patchValue({ document: null });
    } else {
      // Valid file - update form control
      this.selectedFile = file;
      this.leaveForm.patchValue({ document: this.selectedFile });
      // this.leaveForm.get('document')?.setErrors(null); // Clear error
    }
  }
  input.value = '';
}

removeFile() {
  this.selectedFile = null;

  this.leaveForm.patchValue({ document: null });
    // this.leaveForm.get('document')?.setErrors(null);

  //reset file input element
  (document.getElementById('fileUpload') as HTMLInputElement).value = '';
}

onCancel(){
  this.leaveForm.reset();
  this.selectedEmployees.length = 0;
  this.removeFile();

}


 toggleSelect(emp: Employee) {
    if (this.isSelected(emp)) {
      this.remove(emp);
    } else {
      this.selectedEmployees.push(emp);
       const ccArray = this.leaveForm.get('cc') as FormArray;
      ccArray.push(this.fb.control(emp.employee_id)); // store only the id
    }
  }

   remove(emp: Employee) {
    this.selectedEmployees = this.selectedEmployees.filter(e => e.email !== emp.email);
     const ccArray = this.leaveForm.get('cc') as FormArray;
      const index = ccArray.controls.findIndex(ctrl => ctrl.value === emp.employee_id);
  
  if (index !== -1) {
    ccArray.removeAt(index);
  }

  }
openDropdown() {
    this.dropdownOpen = true;
  }

  isSelected(emp: Employee): boolean {
    return this.selectedEmployees.some(e => e.email === emp.email);
  }


    filteredEmployees(): Employee[] {
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }


  selectLeave(leave: LeaveStat) {
    this.selectedLeave = leave;
    this.leaveForm.patchValue({ leave_type_id: leave.leave_type_id });

    //  this.leaveForm.get('leave_type_id')?.setValue(leave.leave_type_id);
      this.leaveForm.get('leave_type_id')?.markAsTouched(); 
  }


  onDateRangeSelected(range: { start: Date | null, end: Date|null }) {
  this.leaveForm.patchValue({
    start_date: range.start,
    end_date: range.end
  });
  }


  resetApplyForm() {
    this.leaveForm.reset({
    leave_type_id: '',
    start_date: null,
    end_date: null,
    days_requested: 0,
    reason: '',
    partialLeave: false,
    session_1: null,
    session_2: null,
    document: null,
    cc: [],
    leaveDates: null
  });

  this.leaveForm.markAsPristine();
  this.leaveForm.markAsUntouched();
  this.leaveForm.updateValueAndValidity();

    this.selectedLeave = null ;
    this.selectedFile = null;
    this.selectedEmployees = [];

  }


}
