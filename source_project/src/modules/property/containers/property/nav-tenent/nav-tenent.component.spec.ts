import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavTenentComponent } from './nav-tenent.component';

describe('NavTenentComponent', () => {
  let component: NavTenentComponent;
  let fixture: ComponentFixture<NavTenentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavTenentComponent]
    });
    fixture = TestBed.createComponent(NavTenentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
