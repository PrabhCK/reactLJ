import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PLevelsComponent } from './property.component';

describe('PLevelsComponent', () => {
  let component: PLevelsComponent;
  let fixture: ComponentFixture<PLevelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PLevelsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PLevelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
