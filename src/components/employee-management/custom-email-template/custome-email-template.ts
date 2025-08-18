import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-custom-email-template',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custome-email-template.html',
  styleUrl: './custome-email-template.css',
  standalone: true
})
export class CustomEmailTemplate implements OnInit {
  @Input() open: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() saveChanges = new EventEmitter<any>();
  
  showPreview: boolean = false;
  isSaving: boolean = false;

  emailForm: FormGroup;
  availablePlaceholders = [
    { key: '{employee_name}', label: 'Employee name' },
    { key: '{employee_id}', label: 'Employee ID' },
    { key: '{company_name}', label: 'Company name' }
  ];

  constructor(private fb: FormBuilder) {
    this.emailForm = this.fb.group({
      subject: ['Welcome to Acelucid', [Validators.required, Validators.maxLength(100)]],
      body: [
        `Hi {employee_name},

Welcome to the team! We're excited to have you at {company_name}.

Your employee ID is {employee_id}.

You can access our employee portal to manage your leaves and personal information.

Best regards,
The {company_name} Team`,
        [Validators.required, Validators.maxLength(2000)]
      ],
      footer: [
        `Regards,
{company_name}`,
        [Validators.maxLength(500)]
      ]
    });
  }

  ngOnInit(): void {
    this.loadSavedTemplate();
  }

  loadSavedTemplate(): void {
    const savedTemplate = localStorage.getItem('emailTemplate');
    if (savedTemplate) {
      try {
        const template = JSON.parse(savedTemplate);
        this.emailForm.patchValue({
          subject: template.subject || 'Welcome to Acelucid',
          body: template.body || this.emailForm.get('body')?.value,
          footer: template.footer || this.emailForm.get('footer')?.value
        });
      } catch (error) {
        console.error('Error loading saved template:', error);
      }
    }
  }

  insertPlaceholder(placeholder: string): void {
    const bodyControl = this.emailForm.get('body');
    if (bodyControl) {
      const currentValue = bodyControl.value;
      const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
      const cursorPosition = textarea?.selectionStart || currentValue.length;
      
      const newValue = currentValue.slice(0, cursorPosition) + placeholder + currentValue.slice(cursorPosition);
      bodyControl.setValue(newValue);
      
      setTimeout(() => {
        if (textarea) {
          const newPosition = cursorPosition + placeholder.length;
          textarea.setSelectionRange(newPosition, newPosition);
          textarea.focus();
          
          textarea.classList.add('placeholder-inserted');
          setTimeout(() => {
            textarea.classList.remove('placeholder-inserted');
          }, 500);
        }
      }, 0);
    }
  }

  async onSaveChanges(): Promise<void> {
    if (this.emailForm.valid) {
      this.isSaving = true;
      
      try {
        const templateData = this.emailForm.value;
        
        localStorage.setItem('emailTemplate', JSON.stringify(templateData));
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        this.saveChanges.emit(templateData);
        
        this.closeModal();
      } catch (error) {
        console.error('Error saving template:', error);
      } finally {
        this.isSaving = false;
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  togglePreview(): void {
    this.showPreview = !this.showPreview;
  }

  getPreviewContent(): string {
    const subject = this.emailForm.get('subject')?.value || '';
    const body = this.emailForm.get('body')?.value || '';
    const footer = this.emailForm.get('footer')?.value || '';
    
    let previewBody = body
      .replace(/{employee_name}/g, 'John Doe')
      .replace(/{employee_id}/g, 'EMP001')
      .replace(/{company_name}/g, 'Acelucid');
    
    let previewFooter = footer
      .replace(/{company_name}/g, 'Acelucid');
    
    return `Subject: ${subject}\n\n${previewBody}\n\n${previewFooter}`;
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.emailForm.controls).forEach(key => {
      const control = this.emailForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.emailForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (field.errors['maxlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is too long`;
      }
    }
    return '';
  }
}
