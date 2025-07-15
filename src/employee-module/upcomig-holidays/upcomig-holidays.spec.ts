import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomigHolidays } from './upcomig-holidays';

describe('UpcomigHolidays', () => {
  let component: UpcomigHolidays;
  let fixture: ComponentFixture<UpcomigHolidays>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomigHolidays]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomigHolidays);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
