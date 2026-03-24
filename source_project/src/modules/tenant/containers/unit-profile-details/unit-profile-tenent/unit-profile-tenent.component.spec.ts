import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitProfileTenentComponent } from './unit-profile-tenent.component';

describe('UnitProfileTenentComponent', () => {
  let component: UnitProfileTenentComponent;
  let fixture: ComponentFixture<UnitProfileTenentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnitProfileTenentComponent]
    });
    fixture = TestBed.createComponent(UnitProfileTenentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
