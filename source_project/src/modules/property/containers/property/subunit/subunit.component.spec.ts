import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubunitComponent } from './subunit.component';

describe('SubunitComponent', () => {
  let component: SubunitComponent;
  let fixture: ComponentFixture<SubunitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubunitComponent]
    });
    fixture = TestBed.createComponent(SubunitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
