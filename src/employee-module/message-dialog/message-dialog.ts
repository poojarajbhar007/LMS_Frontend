import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from "@angular/material/input";


@Component({
  selector: 'app-message-dialog',
  imports: [CommonModule, MatDialogModule, FormsModule, MatInputModule,MatButtonModule ],
  templateUrl: './message-dialog.html',
  styleUrl: './message-dialog.css'
})
export class MessageDialog {

  message :string = '';

  constructor(
    private dialogRef:MatDialogRef<MessageDialog>,
    @Inject(MAT_DIALOG_DATA) public data :{title:string , msg:boolean }
  ){}



  close(){
    this.dialogRef.close()
  }

  submit(){
    this.dialogRef.close({msg:this.message, submit:true})
  }
}
