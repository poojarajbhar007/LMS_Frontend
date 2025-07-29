import {Component, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatExpansionModule} from '@angular/material/expansion';
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import {MatFormFieldModule} from '@angular/material/form-field';


@Component({
  selector: 'app-leave-types',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, MatMenuModule,
    MatButtonModule, MatIconModule, MatExpansionModule, MatInputModule, MatSelectModule,MatFormFieldModule],
  templateUrl: './leave-types.html',
  styleUrl: './leave-types.css'
})
export class LeaveTypes {
    carryForwardAllowed: boolean = false;
    encashmentAllowed: boolean = false;
advanceNotice: number = 3;

  onToggleCarryForward() {
    this.carryForwardAllowed = !this.carryForwardAllowed;
    console.log('Carry Forward toggled:', this.carryForwardAllowed);
  }
  onToggleEncashment(){
    this.encashmentAllowed = !this.encashmentAllowed;
    console.log('Encashment toggled:', this.encashmentAllowed);
  }
   accrualDays: number = 0;
  accrualPeriod: string = '';
readonly panelOpenState = signal(false);
  paidUnpaidControl = new FormControl('');
}
