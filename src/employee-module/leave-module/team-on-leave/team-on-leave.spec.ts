import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamOnLeave } from './team-on-leave';

describe('TeamOnLeave', () => {
  let component: TeamOnLeave;
  let fixture: ComponentFixture<TeamOnLeave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamOnLeave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamOnLeave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
