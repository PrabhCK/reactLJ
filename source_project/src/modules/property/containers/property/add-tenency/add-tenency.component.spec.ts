import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTenencyComponent } from './add-tenency.component';

describe('AddTenencyComponent', () => {
  let component: AddTenencyComponent;
  let fixture: ComponentFixture<AddTenencyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddTenencyComponent]
    });
    fixture = TestBed.createComponent(AddTenencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
