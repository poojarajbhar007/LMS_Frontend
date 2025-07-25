import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryLeaveDetail } from './history-leave-detail';

describe('HistoryLeaveDetail', () => {
  let component: HistoryLeaveDetail;
  let fixture: ComponentFixture<HistoryLeaveDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryLeaveDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryLeaveDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
