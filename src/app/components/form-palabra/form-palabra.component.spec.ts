import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPalabraComponent } from './form-palabra.component';

describe('FormPalabraComponent', () => {
  let component: FormPalabraComponent;
  let fixture: ComponentFixture<FormPalabraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormPalabraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPalabraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
