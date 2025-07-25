import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingLeaveDetail } from './pending-leave-detail';

describe('PendingLeaveDetail', () => {
  let component: PendingLeaveDetail;
  let fixture: ComponentFixture<PendingLeaveDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingLeaveDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingLeaveDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
