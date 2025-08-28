import { CommonModule, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, forwardRef, HostListener, input, Input, NgZone, Output } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, ReactiveFormsModule, ValidationErrors, Validator } from '@angular/forms';

@Component({
  selector: 'app-lms-calender',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lms-calender.html',
  styleUrls: ['./lms-calender.css'],
  changeDetection: ChangeDetectionStrategy.Default,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => LmsCalender),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => LmsCalender),
      multi: true
    },
    DatePipe
  ]

})
export class LmsCalender implements ControlValueAccessor, Validator {


  @Output() dateRangeSelected = new EventEmitter<{ start: Date | null, end: Date | null }>();
  today = new Date();

  private _holidays: Date[] = [];
  showCalendar = false;
  currentMonth = new Date();
  startDate: Date | null = null;
  endDate: Date | null = null;

  disabledDates: Date[] = [
    new Date(2025, 7, 10),
    new Date(2025, 7, 18),
  ];
  weeks: (Date | null)[][] = [];

  @Input() set holidays(value: string[]) {
    this._holidays = (value || []).map(h => new Date(h));
  }
  get holidays(): Date[] {
    return this._holidays;
  }

  // 🔹 Store value internally
  private _value: { start: Date | null; end: Date | null } = { start: null, end: null };

  // callbacks from Angular forms
  private onChange: (value: any) => void = () => { };
  onTouched: () => void = () => { };
  private onValidatorChange: () => void = () => { };   // ✅ Keep reference

  disabled = false;

  constructor(private cdr: ChangeDetectorRef, private zone: NgZone) {
    this.buildCalendar();   // build once on init


  }

  writeValue(value: { start: Date | null; end: Date | null } | null): void {
    if (value) {
      this.startDate = value.start;
      this.endDate = value.end;
      this._value = value;
    } else {
      this.startDate = null;
      this.endDate = null;
      this._value = { start: null, end: null };
    }
    this.cdr.detectChanges();
    this.onValidatorChange();   // ✅ force re-validate on external write

  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value as { start: Date | null; end: Date | null } | null;

    if (!value || (!value.start && !value.end)) {
      return { required: true };
    }
    if (value.start && !value.end) {
      return { endDateMissing: true };
    }
    return null;
  }


  registerOnValidatorChange?(fn: () => void): void {
    this.onValidatorChange = fn;   // ✅ Save Angular’s callback
  }

  toggleCalendar() {
    this.showCalendar = !this.showCalendar;
    this.cdr.detectChanges(); // force update

  }

  private buildCalendar() {
    const firstDay = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth(), 1);
    const lastDay = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1, 0);

    const weeks: (Date | null)[][] = [];
    let week: (Date | null)[] = new Array(firstDay.getDay()).fill(null);

    for (let day = 1; day <= lastDay.getDate(); day++) {
      week.push(new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth(), day));
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length) {
      while (week.length < 7) week.push(null);
      weeks.push(week);
    }

    this.weeks = weeks;
  }



  prevMonth() {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() - 1, 1);
    this.buildCalendar();

  }

  nextMonth() {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1, 1);
    this.buildCalendar();

  }

  selectDate(date: Date | null, event?: MouseEvent) {
    if (!this.startDate || (this.startDate && this.endDate)) {
      // 🟢 Case 1: First click OR reselect after full range
      this.zone.run(() => {
        this.startDate = date;
        this.endDate = null;  // reset end date if previously selected
        // this.dateRangeSelected.emit({
        //   start: this.startDate,
        //   end: this.endDate
        // });

        this._value = { start: this.startDate, end: this.endDate };

        this.onChange(this._value);   // 🔹 Notify Angular forms
        this.onTouched();
        this.onValidatorChange();   // ✅ Trigger re-validation

      });
    } else if (!this.endDate) {
      this.zone.run(() => {
        this.endDate = date;
        this.showCalendar = false;

        // Emit only when both start and end are selected
        // this.dateRangeSelected.emit({
        //   start: this.startDate,
        //   end: this.endDate
        // });

        this._value = { start: this.startDate, end: this.endDate };

        this.onChange(this._value);   // 🔹 Notify Angular forms
        this.onTouched();
        this.onValidatorChange();   // ✅ Trigger re-validation

      });
    }
  }

  isDisabled(date: Date | string | null): boolean {
    if (!date) return true;

    const d = new Date(date);
    if (isNaN(d.getTime())) return true;

    const normalizedDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const todayNormalized = new Date(
      this.today.getFullYear(),
      this.today.getMonth(),
      this.today.getDate()
    );

    // 1️⃣ Disable past dates
    if (normalizedDate < todayNormalized) {
      return true;
    }

    // 2️⃣ Disable weekends
    const day = normalizedDate.getDay();
    if (day === 0 || day === 6) {
      return true;
    }

    // 3️⃣ Disable holidays (holidays now Date[])
    return this.holidays.some(holiday =>
      holiday.getFullYear() === normalizedDate.getFullYear() &&
      holiday.getMonth() === normalizedDate.getMonth() &&
      holiday.getDate() === normalizedDate.getDate()
    );
  }


  isSelected(date: Date | null) {
    if (!date) return false;
    return (
      (this.startDate && date.getTime() === this.startDate.getTime()) ||
      (this.endDate && date.getTime() === this.endDate.getTime())
    );
  }

  isInRange(date: Date | null) {
    if (!date || !this.startDate || !this.endDate) return false;
    return date.getTime() > this.startDate.getTime() && date.getTime() < this.endDate.getTime();
  }

  get displayValue() {

    if (this.startDate && !this.endDate) {
      return `${this.formatDate(this.startDate)} `;

    }

    if (this.startDate && this.endDate) {
      return `${this.formatDate(this.startDate)} - ${this.formatDate(this.endDate)}`;
    }
    return '';
  }

  formatDate(date: Date) {
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }


  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.date-range-picker')) {
      this.showCalendar = false;
      this.cdr.detectChanges();
    }
  }


}