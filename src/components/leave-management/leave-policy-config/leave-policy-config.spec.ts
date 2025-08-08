import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeavePolicyConfig } from './leave-policy-config';

describe('LeavePolicyConfig', () => {
  let component: LeavePolicyConfig;
  let fixture: ComponentFixture<LeavePolicyConfig>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeavePolicyConfig]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeavePolicyConfig);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
