import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamLeavePending } from './team-leave-pending';

describe('TeamLeavePending', () => {
  let component: TeamLeavePending;
  let fixture: ComponentFixture<TeamLeavePending>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamLeavePending]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamLeavePending);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
