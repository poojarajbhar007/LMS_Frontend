import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-apply-leave',
  imports: [CommonModule,FormsModule, MatSelectModule , MatFormFieldModule,

    MatButtonModule,
    MatMenuModule,
    MatCheckboxModule,
    MatChipsModule,
    MatIconModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './apply-leave.html',
  styleUrl: './apply-leave.css'
})
export class ApplyLeave   implements OnInit {

 leaveForm!: FormGroup;
  managerList = [
    { name: 'Alice Smith', email: 'alice@example.com' },
    { name: 'Bob Jones', email: 'bob@example.com' }
  ];
  ccList: any[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.leaveForm = this.fb.group({
      leaveType: ['', Validators.required],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      fromSession: ['', Validators.required],
      toSession: ['', Validators.required],
      selectedManager: ['', Validators.required],
      cc: this.fb.array([]),
      reason: ['', [Validators.required, Validators.minLength(10)]],
        contact: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/) ]],
      attachment: [null]
    });
  }

  addCcUser(event: any) {
    const email = event.target.value;
    const user = this.managerList.find(u => u.email === email);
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

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.leaveForm.patchValue({ attachment: file });
    }
  }

  onSubmit() {
    if (this.leaveForm.invalid) {
      this.leaveForm.markAllAsTouched();
      return;
    }

    console.log(this.leaveForm.value);
    // Submit logic here
  }

  get f() {
    return this.leaveForm.controls;
  }

 
 

}


