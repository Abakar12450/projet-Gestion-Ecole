import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Authentifica } from './authentifica';

describe('Authentifica', () => {
  let component: Authentifica;
  let fixture: ComponentFixture<Authentifica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Authentifica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Authentifica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
