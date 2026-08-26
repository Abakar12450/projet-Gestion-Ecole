import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeInfo } from './liste-info';

describe('ListeInfo', () => {
  let component: ListeInfo;
  let fixture: ComponentFixture<ListeInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
