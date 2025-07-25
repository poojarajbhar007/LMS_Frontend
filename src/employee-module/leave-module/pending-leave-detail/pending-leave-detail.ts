import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pending-leave-detail',
  imports: [CommonModule],
  templateUrl: './pending-leave-detail.html',
  styleUrl: './pending-leave-detail.css'
})
export class PendingLeaveDetail {

   appliedDate = new Date('2025-07-09');
   approver = 'John Doe';

   approvalDate = '09 July, 2025';
   approvalTime = '11:11 PM';



  leave = {
    fromDate: new Date('2025-07-10'),
    toDate: new Date('2025-07-10'),
    duration: '01',
    session1: 1,
    session2: 2,
    balance: '01',
    type: 'Casual Leave - CL',
    reason:
      'Medical appointment and recovery period as recommended by my physician. I have attached the medical certificate for your reference.',
    contact: '67XXXXXXXX',
    attachment: {
      name: 'medical.certificate.pdf',
      size: '145 KB · PDF document',
      url: '/assets/files/medical.certificate.pdf',
    },
    ccRecipients: [
      'Olivia Martin(AL075)',
      'Olivia Martin(AL075)',
      'Olivia Martin(AL075)',
      'Olivia Martin(AL075)',
    ],
  };


  constructor(private route: ActivatedRoute) {}

ngOnInit() {
  const leaveId = this.route.snapshot.paramMap.get('id');
  console.log('Leave ID:', leaveId);
  // Use leaveId to fetch detail data
}


}
