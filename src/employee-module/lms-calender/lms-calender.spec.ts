import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LmsCalender } from './lms-calender';

describe('LmsCalender', () => {
  let component: LmsCalender;
  let fixture: ComponentFixture<LmsCalender>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LmsCalender]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LmsCalender);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
