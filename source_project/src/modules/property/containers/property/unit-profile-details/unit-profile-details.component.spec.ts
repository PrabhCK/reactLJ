import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitProfileDetailsComponent } from './unit-profile-details.component';

describe('UnitProfileDetailsComponent', () => {
  let component: UnitProfileDetailsComponent;
  let fixture: ComponentFixture<UnitProfileDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnitProfileDetailsComponent]
    });
    fixture = TestBed.createComponent(UnitProfileDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
