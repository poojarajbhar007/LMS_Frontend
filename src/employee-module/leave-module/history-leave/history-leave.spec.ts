import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryLeave } from './history-leave';

describe('HistoryLeave', () => {
  let component: HistoryLeave;
  let fixture: ComponentFixture<HistoryLeave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryLeave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryLeave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
