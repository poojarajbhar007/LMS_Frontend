import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamLeavePendingDetail } from './team-leave-pending-detail';

describe('TeamLeavePendingDetail', () => {
  let component: TeamLeavePendingDetail;
  let fixture: ComponentFixture<TeamLeavePendingDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamLeavePendingDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamLeavePendingDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
