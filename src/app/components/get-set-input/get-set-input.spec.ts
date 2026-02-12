import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetSetInput } from './get-set-input';

describe('GetSetInput', () => {
  let component: GetSetInput;
  let fixture: ComponentFixture<GetSetInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetSetInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetSetInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
