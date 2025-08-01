import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamLeaveHistory } from './team-leave-history';

describe('TeamLeaveHistory', () => {
  let component: TeamLeaveHistory;
  let fixture: ComponentFixture<TeamLeaveHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamLeaveHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamLeaveHistory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
