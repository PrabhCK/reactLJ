import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitProfileDocumentsComponent } from './unit-profile-documents.component';

describe('UnitProfileDocumentsComponent', () => {
  let component: UnitProfileDocumentsComponent;
  let fixture: ComponentFixture<UnitProfileDocumentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnitProfileDocumentsComponent]
    });
    fixture = TestBed.createComponent(UnitProfileDocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
