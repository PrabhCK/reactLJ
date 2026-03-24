import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutSimpleComponent } from './layout-simple.component';

describe('LayoutSimpleComponent', () => {
  let component: LayoutSimpleComponent;
  let fixture: ComponentFixture<LayoutSimpleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LayoutSimpleComponent]
    });
    fixture = TestBed.createComponent(LayoutSimpleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
