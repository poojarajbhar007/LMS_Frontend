import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaveTabs } from './leave-tabs';

describe('LeaveTabs', () => {
  let component: LeaveTabs;
  let fixture: ComponentFixture<LeaveTabs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveTabs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeaveTabs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
