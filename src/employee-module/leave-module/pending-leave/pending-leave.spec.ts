import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingLeave } from './pending-leave';

describe('PendingLeave', () => {
  let component: PendingLeave;
  let fixture: ComponentFixture<PendingLeave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingLeave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingLeave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
