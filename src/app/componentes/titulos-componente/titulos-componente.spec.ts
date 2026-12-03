import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TitulosComponente } from './titulos-componente';

describe('TitulosComponente', () => {
  let component: TitulosComponente;
  let fixture: ComponentFixture<TitulosComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TitulosComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(TitulosComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
