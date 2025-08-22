import { Component, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DOWNLOAD_EMPLOYEE_DATA } from '../../../shared/constants/urls';
import { EmployeeManagement } from '../../../shared/services/core-services/employee-management';
import { FetchResource } from '../../../shared/services/generic/fetch-resource';
import { ToastrService } from 'ngx-toastr';

interface FilePreviewRow {
  name: string;
  email: string;
  type: string;
  designation: string;
  department: string;
  status: string;
  joining_date: string;
  phone_number: string;
  dob: string;
  gender: string;
  bloodgroup: string;
  address: string;
  work_location: string;
  assigning_manager: string;
}

interface FileError {
  row: number;
  message: string;
}

interface FileValidationResult {
  preview: FilePreviewRow[];
  errors: FileError[];
  validRows: number;
  totalRows: number;
  duplicates: number;
}

@Component({
  selector: 'app-bulk-upload',
  imports: [CommonModule],
  templateUrl: './bulk-upload.html',
  standalone: true
})
export class BulkUpload {
  @Input() open: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() next = new EventEmitter<File>();
  
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  
  selectedFile: File | null = null;
  isDragOver: boolean = false;
  isUploading: boolean = false;
  showConfirmationScreen: boolean = false;
  filePreview: FilePreviewRow[] = [];
  fileErrors: FileError[] = [];
  validationResult: FileValidationResult | null = null;
  showPreview: boolean = false;

  constructor(
    private employeeService: EmployeeManagement,
    private fetchResource: FetchResource,
    private toastr: ToastrService
  ) {}

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  closeModal(): void {
    this.close.emit();
    this.resetForm();
  }

  async downloadTemplate(): Promise<void> {
    window.location.href = DOWNLOAD_EMPLOYEE_DATA;
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.validateAndSetFile(file);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.validateAndSetFile(files[0]);
    }
  }

  validateAndSetFile(file: File): void {
    const allowedTypes = [
      'text/csv',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel'
    ];
    
    const allowedExtensions = ['.csv', '.xlsx', '.xls'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
      this.toastr.error('Please select a valid CSV or Excel file.', 'Error');
      return;
    }
    const maxSize = 5 * 1024 * 1024; 
    if (file.size > maxSize) {
      this.toastr.error('File size must be less than 5MB.', 'Error');
      return;
    }
    
    this.selectedFile = file;
    this.processFile(file);
  }

  async processFile(file: File): Promise<void> {
    this.filePreview = [];
    this.fileErrors = [];
    this.validationResult = null;
    this.showPreview = false;

    try {
      await this.parseFileContent(file);
      this.validateFileData();
      this.showPreview = true;
    } catch (error) {
      this.toastr.error('File processing failed. Please try again.', 'Error');
    }
  }

  private async parseFileContent(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const lines = content.split('\n');
          
          if (lines.length < 2) {
            reject(new Error('File must contain at least a header row and one data row'));
            return;
          }
          
          const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
          const dataRows = lines.slice(1).filter(line => line.trim() !== '');
          
          this.filePreview = dataRows.map((line, index) => {
            const values = this.parseCSVLine(line);
            const paddedValues = [...values];
            while (paddedValues.length < 14) {
              paddedValues.push('');
            }
            
            return {
              name: paddedValues[0] || '',
              email: paddedValues[1] || '',
              type: paddedValues[2] || '',
              designation: paddedValues[3] || '',
              department: paddedValues[4] || '',
              status: paddedValues[5] || '',
              joining_date: paddedValues[6] || '',
              phone_number: paddedValues[7] || '',
              dob: paddedValues[8] || '',
              gender: paddedValues[9] || '',
              bloodgroup: paddedValues[10] || '',
              address: paddedValues[11] || '',
              work_location: paddedValues[12] || '',
              assigning_manager: paddedValues[13] || ''
            };
          });
          
          resolve();
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsText(file);
    });
  }

  private parseCSVLine(line: string): string[] {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    
    result.push(current.trim());
    
    return result;
  }

  private validateFileData(): void {
    const errors: FileError[] = [];
    const emails = new Set<string>();
    let duplicates = 0;

    this.filePreview.forEach((row, index) => {
      const rowNumber = index + 2;
      
      if (!row.name || row.name.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Name is required` });
      } else if (!this.isValidFullName(row.name)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Please enter a valid full name (only letters, spaces, and dots allowed)` });
      }
      
      if (!row.email || row.email.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Email is required` });
      } else if (!this.isValidEmail(row.email)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid email format` });
      } else if (!this.isValidAcelucidEmail(row.email)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Email must end with @acelucid.com` });
      }
      
      if (!row.phone_number || row.phone_number.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Phone number is required` });
      } else if (!this.isValidPhoneNumber(row.phone_number)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid phone number (must be exactly 10 digits)` });
      }
      
      if (!row.department || row.department.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Department is required` });
      }
      
      if (!row.designation || row.designation.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Designation is required` });
      }
      
      if (!row.type || row.type.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Employment type is required` });
      } else if (!this.isValidEmploymentType(row.type)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid employment type (must be: Full-time, Part-time, Contract, or Intern)` });
      }
      
      if (!row.status || row.status.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Status is required` });
      }
      
      if (!row.assigning_manager || row.assigning_manager.trim() === '') {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Assigning manager is required` });
      }
      
      if (row.joining_date && row.joining_date.trim() !== '' && !this.isValidDate(row.joining_date)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid joining date format` });
      }
      
      if (row.dob && row.dob.trim() !== '' && !this.isValidDate(row.dob)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid date of birth format` });
      }
      
      if (row.gender && row.gender.trim() !== '' && !this.isValidGender(row.gender)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid gender (must be: Male, Female, or Other)` });
      }
      
      if (row.bloodgroup && row.bloodgroup.trim() !== '' && !this.isValidBloodGroup(row.bloodgroup)) {
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Invalid blood group (must be: A+, A-, B+, B-, AB+, AB-, O+, or O-)` });
      }
      
      if (row.email && emails.has(row.email.toLowerCase())) {
        duplicates++;
        errors.push({ row: rowNumber, message: `Row ${rowNumber}: Duplicate email address` });
      } else if (row.email) {
        emails.add(row.email.toLowerCase());
      }
    });

    this.fileErrors = errors;
    this.validationResult = {
      preview: this.filePreview,
      errors: errors,
      validRows: this.filePreview.length - errors.length,
      totalRows: this.filePreview.length,
      duplicates: duplicates
    };
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private isValidAcelucidEmail(email: string): boolean {
    return email.endsWith('@acelucid.com');
  }

  private isValidFullName(name: string): boolean {
    return !/[^a-zA-Z.\s]/.test(name);
  }

  private isValidPhoneNumber(phone: string): boolean {
    return /^[0-9]{10}$/.test(phone);
  }

  private isValidEmploymentType(type: string): boolean {
    const validTypes = ['full-time', 'part-time', 'contract', 'intern'];
    return validTypes.includes(type.toLowerCase());
  }

  private isValidGender(gender: string): boolean {
    const validGenders = ['male', 'female', 'other'];
    return validGenders.includes(gender.toLowerCase());
  }

  private isValidBloodGroup(bloodGroup: string): boolean {
    const validBloodGroups = ['a+', 'a-', 'b+', 'b-', 'ab+', 'ab-', 'o+', 'o-'];
    return validBloodGroups.includes(bloodGroup.toLowerCase());
  }

  private isValidDate(dateString: string): boolean {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date.getTime());
  }

  removeFile(): void {
    this.selectedFile = null;
    this.showPreview = false;
    this.showConfirmationScreen = false;
    this.filePreview = [];
    this.fileErrors = [];
    this.validationResult = null;
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  async onNext(): Promise<void> {
    if (!this.selectedFile) {
      return;
    }
    
    this.showConfirmationScreen = true;
  }

  async onConfirmImport(): Promise<void> {
    if (!this.selectedFile) return;
    
    this.isUploading = true;
    
    try {
      const result = await this.fetchResource.fetch<any>(
        this.employeeService.bulkUploadEmployees(this.selectedFile)
      ); 
      if (result) {
        this.next.emit(this.selectedFile);
        this.closeModal();
      } else {
        const error = this.fetchResource.error();
        if (error?.errObj && typeof error.errObj === 'object' && 'validation_errors' in error.errObj) {
          this.handleApiValidationErrors((error.errObj as any).validation_errors);
        } else if (error?.message) {
          this.toastr.error(error.message, 'Upload Failed');
        } else {
          this.toastr.error('Upload failed. Please try again.', 'Error');
        }
        this.closeModal();
      }
    } catch (error: any) {
      const fetchError = this.fetchResource.error();
      if (fetchError?.errObj && typeof fetchError.errObj === 'object' && 'validation_errors' in fetchError.errObj) {
        this.handleApiValidationErrors((fetchError.errObj as any).validation_errors);
      } else if (fetchError?.message) {
        this.toastr.error(fetchError.message, 'Upload Failed');
      } else {
        this.toastr.error('Upload failed. Please try again.', 'Error');
      }
      this.closeModal();
    } finally {
      this.isUploading = false;
    }
  }

  private handleApiValidationErrors(validationErrors: any): void {
    let errorMessage = '';
    
    Object.keys(validationErrors).forEach(rowKey => {
      const rowData = validationErrors[rowKey];
      const rowNumber = rowData.row;
      const employeeName = rowData.name || 'Unknown';
      const employeeEmail = rowData.email || 'Unknown';
      
      errorMessage += `<strong>Row ${rowNumber} (${employeeName} - ${employeeEmail}):</strong><br>`;
      
      if (rowData.errors) {
        Object.keys(rowData.errors).forEach(field => {
          const fieldErrors = rowData.errors[field];
          fieldErrors.forEach((error: string) => {
            errorMessage += `• <strong>${field}:</strong> ${error}<br>`;
          });
        });
      }
      
      if (Object.keys(validationErrors).length > 1) {
        errorMessage += '<br>';
      }
    });
    
    this.toastr.error(errorMessage, '', {
      timeOut: 15000,
      extendedTimeOut: 10000,
      closeButton: true,
      progressBar: true,
      enableHtml: true,
      positionClass: 'toast-top-right'
    });
  }

  onBackToPreview(): void {
    this.showConfirmationScreen = false;
  }

  hasErrors(): boolean {
    return this.fileErrors.length > 0;
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  private resetForm(): void {
    this.selectedFile = null;
    this.isDragOver = false;
    this.isUploading = false;
    this.showPreview = false;
    this.showConfirmationScreen = false;
    this.filePreview = [];
    this.fileErrors = [];
    this.validationResult = null;
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
