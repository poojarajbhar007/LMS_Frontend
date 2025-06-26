import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleLanding } from './role-landing';

describe('RoleLanding', () => {
  let component: RoleLanding;
  let fixture: ComponentFixture<RoleLanding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleLanding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoleLanding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
