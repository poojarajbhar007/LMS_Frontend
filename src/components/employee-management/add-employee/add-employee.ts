import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee {
  @Input() open: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  step: number = 1;
  employeeForm: any = {};

  constructor(private router: Router) {}

  nextStep() { if (this.step < 2) this.step++; }
  prevStep() { if (this.step > 1) this.step--; }
  onClose() {
    this.close.emit();
  }
  onSave() { this.save.emit(this.employeeForm); }
}
