import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyLeaves } from './apply-leaves';

describe('ApplyLeaves', () => {
  let component: ApplyLeaves;
  let fixture: ComponentFixture<ApplyLeaves>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyLeaves]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplyLeaves);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
