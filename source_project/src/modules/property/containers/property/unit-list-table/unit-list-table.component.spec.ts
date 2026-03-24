import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitListTableComponent } from './unit-list-table.component';

describe('UnitListTableComponent', () => {
  let component: UnitListTableComponent;
  let fixture: ComponentFixture<UnitListTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnitListTableComponent]
    });
    fixture = TestBed.createComponent(UnitListTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
