import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenantSearchComponent } from './tenant-search.component';

describe('TenantSearchComponent', () => {
  let component: TenantSearchComponent;
  let fixture: ComponentFixture<TenantSearchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TenantSearchComponent]
    });
    fixture = TestBed.createComponent(TenantSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
