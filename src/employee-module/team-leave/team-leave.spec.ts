import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamLeave } from './team-leave';

describe('TeamLeave', () => {
  let component: TeamLeave;
  let fixture: ComponentFixture<TeamLeave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamLeave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamLeave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
